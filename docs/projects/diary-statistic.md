# diary-statistic

- **Repository**: [github.com/hviovn/diary-statistic](https://github.com/hviovn/diary-statistic)
- **GitHub Pages**: [hviovn.github.io/diary-statistic](https://hviovn.github.io/diary-statistic/)
- **Primary Language**: Python
- **Type**: Original repository

## Overview

Visualizes diary entries and writing activity in the style of GitHub contribution heatmaps (for example, 722 articles in 2025 across GitHub, Quartz, and WordPress; 49 articles in 2006).

## Pipeline Procedure

Two top-level scripts drive the project:

```bash
python scripts/generate_statistics.py
python scripts/manage_sources.py
```

> **Note:** `manage_sources.py` currently throws an error per the upstream README.

`generate_statistics.py` executes four sequential steps:

1. `step1_link_discovery.py`
2. `step2_content_extraction.py`
3. `step3_analysis.py`
4. `step4_generate_heatmap.py`

Processed output is written to `/frontend/assets/heatmap_data.json`.

## Tracked Categories

1. `diary`
2. `blog`
3. `legacy`
4. `subdomains`
5. `github`
6. `github_websites`
7. `google_sites`

## Tracked Metrics

The project tracks 7 summary metrics across all sources:

- Documents or projects
- Individual pages
- Days documented
- Total words
- Total sentences
- Total images
- Required total reading time
