---
publish: true
title: Data Analyst & Web Developer Intern
type: Experience
institution: Ministry of Post and Telecommunications (MPTC)
graphLabel: MPTC Internship
group: timeline
order: 1
logo: mptc-logo-opt.png
logoBg: rgba(255, 255, 255, 0.05)
year: July – October 2026
metrics: 3,700 Students & 369 Teachers • SII / DSI / LEI Composite Indices
tech: Python, Pandas, RegEx, React, Vite, PostgreSQL, SQL, Recharts, Tailwind CSS, Power BI
url: https://ctc-teacher-student-analyst-web.vercel.app/
linkText: Explore Live Analytics Platform
cert: "2-Mr. Heang Denis.pdf"
certLabel: View MPTC Certificate
reports:
  - label: Summary Report
    url: /mptc-summary-report.pdf
  - label: Detailed Report
    url: /mptc-detailed-report.pdf
  - label: Presentation Slide
    url: /HEANG_Denis_Slide_Final.pdf
  - label: Thesis Report
    url: /HEANG_Denis_Thesis_Report_2026.pdf
related:
  - Profile
---

## Summary

Conducted end-to-end cleaning and transformation of Google Forms survey data from 369 teachers and 3,700 students across Community Tech Centers (CTCs) using Python and RegEx. Built a bilingual Khmer/English analytics platform (React, Vite, Recharts, PostgreSQL) with dual teacher and student portals, SQL-level filters for school, grade, gender and age band, and three 0–100 composite indices — Student Impact, Digital Skills and Learning Experience — computed at query time from a 39-item Likert survey. Added risk, device-access and qualitative-feedback views, plus Power BI dashboards for leadership budget and infrastructure decisions. Also performed data entry to compile, audit, and organize all 2026 Bac II national examination results for CTC students.

## Highlights

- Cleaned and normalized Google Forms responses from 369 teachers and 3,700 students in Python and RegEx, mapping Khmer answer labels onto a consistent 0 / 0.5 / 1 scoring scale.
- Built bilingual teacher and student analyst portals in React, Vite, Recharts and Tailwind CSS, with a Khmer/English language toggle and mobile-responsive layouts.
- Computed the Student Impact (SII), Digital Skills (DSI) and Learning Experience (LEI) indices inside PostgreSQL at request time, using equal weighting across the survey's index items.
- Applied school, grade, gender and age-band filters inside SQL so every KPI, chart and theme query on a page describes the same cohort.
- Added risk, device-access and qualitative-feedback views, including theme rankings by distinct students rather than raw occurrences.
- Produced Power BI dashboards for MPTC leadership to review budget allocation, infrastructure and CTC timetable utilization.

## Details

Every dashboard figure is calculated from PostgreSQL at request time; no KPI value is hard-coded in the frontend. The three indices share one formula: each student's index is 100 × the mean of their item scores (1.00 yes, 0.50 no change, 0.00 no), and the cohort index is the mean of student indices so every student counts once. SII draws on 10 impact items, DSI on 10 capability items, and LEI on 13 items across infrastructure, teacher support, engagement and practical learning. Items excluded from the indices — perceived value and policy awareness — are reported separately, and risk items use inverted banding. Filter values are OR-ed within a filter and AND-ed across filters, and results are rounded to one decimal at the API boundary.
