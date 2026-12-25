# Satyam Prajapati | Data Engineering Portfolio

[**View my portfolio**](https://satyam7869.github.io/) · [LinkedIn](https://in.linkedin.com/in/satyamprajapati) · [Data Engineering with Satyam](https://datawithsatyam.hashnode.dev/)

I build data pipelines that turn messy source data into reliable reporting. At Innoscale, I used MySQL for operational reporting and data quality checks. My projects build on that experience: I work through ingestion, validation, transformation, and how the finished data will be used.

## Projects

| Project | What I built |
| --- | --- |
| [E-Commerce Sales ETL](https://github.com/satyam7869/Ecommerce-ETL-Project) · **Completed** | A PySpark pipeline for customer, order, and payment CSVs. It validates schemas, handles missing values and duplicates, joins the cleaned data, and writes CSV and Parquet outputs for reporting. |
| [E-Commerce Lakehouse](https://github.com/satyam7869/ecommerce-lakehouse) · **In progress** | A separate lakehouse project using AWS S3 and Databricks. The repo documents the source data, sample profiling, and Bronze-layer setup. |

## Writing

- [Data Engineering Tools (Astras): What They Do & Where They Fit](https://datawithsatyam.hashnode.dev/data-engineering-tools-astras-what-they-do-where-they-fit) — How tools fit together from ingestion to serving data.
- [Why I Chose Data Engineering](https://datawithsatyam.hashnode.dev/why-i-chose-data-engineering) — How reporting and technical work led me to data engineering.

## About this site

The portfolio is built with HTML, CSS, and vanilla JavaScript and hosted on GitHub Pages. The on-page pipeline is an interactive menu: follow **Ingest → Process → Transform → Serve** to explore the site. There’s also light and dark mode and Mini-Satyam, a small on-page guide.

To preview it locally, clone the repo and open `index.html` in your browser. Serve the checkout with a static HTTP server (for example, `python -m http.server 8000`) and open the homepage. No build step is required for canonical pages. GitHub Pages uses its built-in Jekyll publishing step only to recreate old compatibility URLs.

## 21 Days of Data Engineering

[Challenge hub](challenge/index.html) · [Day-wise source folders](challenge/)

Each day has a separate folder with its date, lesson, scripts, styles and related media. The original lesson URLs redirect to the organized folders. Shared components and images live in dedicated folders. Legacy redirect sources are organized under `redirects/`; GitHub Pages publishes them at their original URLs, preserving old bookmarks and shared links.

## Repository structure

```text
index.html             Homepage entry point
pages/
  home/                Homepage styles and scripts
  journey/             Interactive ETL story
  projects/            Project details and architecture viewer
  certifications/      Credential gallery
challenge/             21 day-wise lesson folders and challenge hub
shared/                Shared styles, mascot guide and effects
redirects/             Compatibility URL sources (published at old paths)
assets/                Images and diagrams, grouped by feature
```

`index.html` is the only HTML file at the repository root. The twelve legacy URLs are generated from `redirects/` using explicit Jekyll permalinks. Add new lessons only under the appropriate `challenge/day-NN/` folder; use canonical folder URLs for future links. Do not create root-level lesson HTML files or restore `.nojekyll`, which would disable compatibility URL generation.

## Interactive learning and measurement
The Data Lab uses a locally bundled SQL.js SQLite runtime with sample data and four verified exercises. Weekly scenarios rotate automatically; learner progress and drafts are held on the visitor’s device. The public site preserves Cloudflare Web Analytics and records browser-local activity. Google Analytics 4 (`G-2912KD54LW`) is installed on every live canonical page with basic consent mode: the Google tag is blocked until a visitor explicitly allows analytics. Custom events include resume_download (button click), project_open, demo_complete, lesson_complete, exercise_complete and return_day_signal; content_subject contains a predefined label only. Page views are native GA4 events; the enhanced measurement file_download event is separate and should not be added to resume_download. No visitor-entered SQL or personal information is sent in custom events. Ads storage/personalization/signals stay disabled. Analytics preferences remain available in each footer. Owner reports live in Google Analytics; no private dashboard is exposed. Future lesson pages must retain the consent script before shared/engagement.js and link to the canonical lesson.
