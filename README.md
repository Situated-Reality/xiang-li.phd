# Xiang Li (李想) — Academic Homepage

Personal academic homepage of **Dr. Xiang Li (李想)**, Assistant Professor in the Department of Data and Systems Engineering (DASE) at The University of Hong Kong (HKU) and Director of the [Situated Reality Lab (SiR@HKU)](https://www.situated-reality.org/).

**Domain:** [www.xiang-li.phd](https://www.xiang-li.phd/)

## Structure

Zero-dependency static HTML, CSS, and vanilla JavaScript with an architectural spatial-line background canvas and SiR Lab typography:

- `/` — About (Bio, recent 6-month News + archive, Research Brief, Main Services)
- `/research/` — Research Pillars & Selected Works (interactive filters + link to SiR Lab Publications)
- `/experience/` — Appointments, Education, Teaching & Marginalia
- `/service/` — Honours & Awards, Academic Service & Invited Talks
- `/readings/` — Recommended HCI/XR Readings & Dagstuhl Seminar Note
- `/home/` & `/work-with-me/` — Legacy Google Sites redirects

## Local Preview

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deployment & DNS Setup

Published from the `main` branch via GitHub Pages with custom domain `www.xiang-li.phd` (`CNAME`).

To point `www.xiang-li.phd` from Google Sites to GitHub Pages at your DNS provider:

1. Update the `CNAME` record for `www` to point to:
   ```text
   situated-reality.github.io
   ```
2. *(Optional for apex `xiang-li.phd`)* Point `@` `A` records to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) so `xiang-li.phd` redirects to `www.xiang-li.phd`.
3. Once DNS propagates, enable **Enforce HTTPS** in GitHub repository **Settings → Pages**.
