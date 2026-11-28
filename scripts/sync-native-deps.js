import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const TARGETS = [
  { os: 'linux', cpu: 'x64' },
  { os: 'win32', cpu: 'x64' },
];

/**
 * Selects the Linux x64 (glibc) and Windows x64 optional native packages from
 * package-lock.json so a shared NTFS working copy works on both OSes without
 * reinstalling after every reboot.
 */
export function selectDualOsPackages(lock) {
  const packages = lock?.packages ?? {};
  const selected = [];

  for (const [pkgPath, meta] of Object.entries(packages)) {
    if (!pkgPath.startsWith('node_modules/') || !meta?.optional) continue;
    if (!meta.resolved || !meta.integrity) continue;
    if (!Array.isArray(meta.os) || !Array.isArray(meta.cpu)) continue;
    if (pkgPath.endsWith('-musl')) continue;

    const matchesTarget = TARGETS.some(
      (target) => meta.os.includes(target.os) && meta.cpu.includes(target.cpu),
    );
    if (matchesTarget) {
      selected.push({ pkgPath, resolved: meta.resolved, integrity: meta.integrity });
    }
  }

  return selected;
}

function readTarString(buffer, offset, length) {
  let end = offset;
  const max = offset + length;
  while (end < max && buffer[end] !== 0) end += 1;
  return buffer.toString('utf8', offset, end);
}

function parsePaxPath(payload) {
  let offset = 0;
  while (offset < payload.length) {
    const space = payload.indexOf(0x20, offset);
    if (space === -1) break;
    const len = Number.parseInt(payload.toString('utf8', offset, space), 10);
    if (!Number.isFinite(len) || len <= 0) break;
    const record = payload.toString('utf8', space + 1, offset + len - 1);
    if (record.startsWith('path=')) return record.slice(5);
    offset += len;
  }
  return null;
}

/**
 * Extracts regular files from an npm package tar buffer into destDir,
 * stripping the leading "package/" directory and blocking path traversal.
 */
export function extractTar(tarBuffer, destDir) {
  const resolvedDest = path.resolve(destDir);
  let offset = 0;
  let overrideName = null;

  while (offset + 512 <= tarBuffer.length) {
    const header = tarBuffer.subarray(offset, offset + 512);
    offset += 512;

    if (header.every((byte) => byte === 0)) break;

    const name = readTarString(header, 0, 100);
    const sizeText = readTarString(header, 124, 12).trim();
    const size = sizeText ? Number.parseInt(sizeText, 8) : 0;
    const typeFlag = String.fromCharCode(header[156]);
    const prefix = readTarString(header, 345, 155);

    const dataStart = offset;
    const dataEnd = dataStart + size;
    offset += Math.ceil(size / 512) * 512;

    if (dataEnd > tarBuffer.length) {
      throw new Error('Truncated tar archive');
    }

    if (typeFlag === 'x') {
      const paxPath = parsePaxPath(tarBuffer.subarray(dataStart, dataEnd));
      if (paxPath) overrideName = paxPath;
      continue;
    }

    if (typeFlag === 'L') {
      overrideName = readTarString(tarBuffer, dataStart, size).replace(/\0+$/, '');
      continue;
    }

    const rawPath = (overrideName || (prefix ? `${prefix}/${name}` : name)).replace(/\\/g, '/');
    overrideName = null;

    if (typeFlag !== '0' && typeFlag !== '\0') continue;

    const stripped = rawPath.replace(/^\.?\//, '').replace(/^package\//, '');
    if (!stripped || stripped.endsWith('/')) continue;

    const targetPath = path.resolve(resolvedDest, stripped);
    if (!targetPath.startsWith(`${resolvedDest}${path.sep}`)) {
      throw new Error(`Unsafe tar entry path: ${rawPath}`);
    }

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, tarBuffer.subarray(dataStart, dataEnd));
  }
}

function verifyIntegrity(buffer, integrity) {
  const dash = integrity.indexOf('-');
  if (dash <= 0) throw new Error(`Unsupported integrity format: ${integrity}`);
  const algorithm = integrity.slice(0, dash);
  const expected = integrity.slice(dash + 1);
  const actual = crypto.createHash(algorithm).update(buffer).digest('base64');
  if (actual !== expected) {
    throw new Error(`Integrity mismatch (${algorithm})`);
  }
}

export async function syncNativeDeps(root = process.cwd()) {
  if (process.env.CI || process.env.VERCEL) return { skipped: true, installed: [] };
  if (process.arch !== 'x64' || (process.platform !== 'linux' && process.platform !== 'win32')) {
    return { skipped: true, installed: [] };
  }

  const lockPath = path.join(root, 'package-lock.json');
  if (!fs.existsSync(lockPath)) return { skipped: true, installed: [] };

  const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
  const needed = selectDualOsPackages(lock).filter(
    ({ pkgPath }) => !fs.existsSync(path.join(root, pkgPath, 'package.json')),
  );

  if (!needed.length) return { skipped: false, installed: [] };

  const installed = [];

  for (const pkg of needed) {
    const destDir = path.join(root, pkg.pkgPath);
    const tempDir = `${destDir}.tmp-${process.pid}`;
    try {
      const response = await fetch(pkg.resolved);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching ${pkg.resolved}`);
      }
      const gzipped = Buffer.from(await response.arrayBuffer());
      verifyIntegrity(gzipped, pkg.integrity);

      fs.rmSync(tempDir, { recursive: true, force: true });
      fs.mkdirSync(tempDir, { recursive: true });
      extractTar(zlib.gunzipSync(gzipped), tempDir);

      fs.rmSync(destDir, { recursive: true, force: true });
      fs.renameSync(tempDir, destDir);
      installed.push(pkg.pkgPath);
    } catch (error) {
      fs.rmSync(tempDir, { recursive: true, force: true });
      console.warn(`[dual-os] Skipped ${pkg.pkgPath}: ${error.message}`);
    }
  }

  return { skipped: false, installed };
}

const canonicalPath = (target) => {
  try {
    return fs.realpathSync(target);
  } catch {
    return path.resolve(target);
  }
};

const isMain = (() => {
  if (!process.argv[1]) return false;
  const entry = canonicalPath(process.argv[1]);
  const self = canonicalPath(fileURLToPath(import.meta.url));
  return process.platform === 'win32'
    ? entry.toLowerCase() === self.toLowerCase()
    : entry === self;
})();

if (isMain) {
  const { installed } = await syncNativeDeps();
  if (installed.length) {
    console.log(`[dual-os] Synced companion native packages: ${installed.join(', ')}`);
  }
}
