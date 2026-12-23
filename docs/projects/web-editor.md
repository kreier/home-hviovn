# web-editor

- **Repository**: [github.com/hviovn/web-editor](https://github.com/hviovn/web-editor)
- **GitHub Pages**: [hviovn.github.io/web-editor](https://hviovn.github.io/web-editor/)
- **Primary Language**: Python (Flask)
- **License**: MIT
- **Type**: Original repository

## Overview

A browser-based dictionary editor backed by the `db` folder of [`kreier/timeline`](https://github.com/kreier/timeline). It organizes the 571 translation entries into categories so languages can be edited and used to generate updated timelines.

## Two Modes of Operation

### 1. Static GitHub Pages Mode

A GitHub Actions workflow clones the `timeline` repository during build, generates a static version of the editor, and deploys it to [hviovn.github.io/web-editor](https://hviovn.github.io/web-editor/).

- Stores edits in the browser's `localStorage`.
- Allows downloading edited dictionaries locally.
- Cannot run the Flask backend or push commits automatically to GitHub.

### 2. Local Flask Server

```bash
python -m pip install flask pandas
git clone https://github.com/kreier/timeline.git
python flask/web-editor.py
```

The Flask app clones or refreshes a timeline checkout in `workfolder/timeline`. You can override this with `TIMELINE_REPO_URL` and `TIMELINE_WORK_DIR`.

## Dictionary Categories

- **Text** (175 lines)
- **Bible** quotes or names (189 entries)
- **B9** names, numbers, and labels from Appendix B9 of the NWT (31 entries)
- **A6-A** and **A6-B** names of kings and prophets from Appendix A6 (55 entries)
- **Wikipedia** cross-language reference entries (44 entries)
- **Timespan** labels and related strings
