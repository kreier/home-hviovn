# solarmeter

- **Repository**: [github.com/hviovn/solarmeter](https://github.com/hviovn/solarmeter)
- **GitHub Pages**: [hviovn.github.io/solarmeter](https://hviovn.github.io/solarmeter/)
- **Type**: Original repository

## Overview

Updated solar monitoring pipeline that replaces the earlier IFTTT-based workflow with a **Cloudflare Worker**. The worker collects data and stores values **every two minutes**, then commits the collected data back to the repository as a **pull request** to preserve historic records.

## Related Repositories

- [aisvn-data/solarpower](https://github.com/aisvn-data/solarpower) — Early tinkering and documentation from May 2020.
- [kreier/solarmeter](https://github.com/kreier/solarmeter) — Software repository for the 4 data collectors (2020–2021).
- [aisvn-data/solardata](https://github.com/aisvn-data/solardata) — Analysis, cleaning, and visualization of collected solar data.
- [kreier/solar](https://github.com/kreier/solar) — Endpoint for measuring stations and historic solar visualization back to 2020 (plus temperature data back to 2015 in Hofkoh).
