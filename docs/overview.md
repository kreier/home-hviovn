# Overview

`hv.io.vn` is a test domain and homelab hub located in **Hưng Vượng 1, Thành Phố Hồ Chí Minh (Ho Chi Minh City), Vietnam**. It brings together local servers, Docker services, automation workflows, and public repositories hosted under [github.com/hviovn](https://github.com/hviovn).

## Ecosystem at a Glance

```mermaid
flowchart LR
  subgraph LAN["Local Network (Hưng Vượng 1)"]
    DNS["Pi-hole DNS & Ad Filter<br/>pi4.hv.io.vn/admin"]
    PI4["Raspberry Pi 4<br/>pi4.hv.io.vn"]
    SRV["Triple-GPU Server<br/>server.home (22 GB VRAM)"]
  end

  subgraph GH["GitHub (github.com/hviovn)"]
    ORIG["Original Projects<br/>solarmeter · diary-statistic · web-editor<br/>new-vocabulary · hien-travel · hello-world"]
    FORKS["Forked Projects<br/>timeline · benchmark · nbench"]
  end

  DNS --> PI4
  DNS --> SRV
  SRV -.->|"translategemma:27b<br/>(planned/experiment)"| FORKS
  ORIG --> PAGES["GitHub Pages<br/>hviovn.github.io/*"]
  FORKS --> PAGES
```

## Public Repositories

All 9 public repositories under [`github.com/hviovn`](https://github.com/hviovn) have GitHub Pages enabled:

| Repository | Type | Primary Language | Summary | Pages |
| :--- | :--- | :--- | :--- | :--- |
| [solarmeter](/projects/solarmeter) | Original | — | Cloudflare Worker solar data collector with PR-based history | [Live](https://hviovn.github.io/solarmeter/) |
| [diary-statistic](/projects/diary-statistic) | Original | Python | Visualize diary entries as GitHub-style activity heatmaps | [Live](https://hviovn.github.io/diary-statistic/) |
| [web-editor](/projects/web-editor) | Original | Python | Flask & static browser dictionary editor for `timeline` | [Live](https://hviovn.github.io/web-editor/) |
| [new-vocabulary](/projects/new-vocabulary) | Original | Python | Weekly Vietnamese vocabulary cards from the Watchtower | [Live](https://hviovn.github.io/new-vocabulary/) |
| [hien-travel](/projects/hien-travel) | Original | Zig | Travel tours in Điện Biên Phủ and Laos | [Live](https://hviovn.github.io/hien-travel/) |
| [hello-world](/projects/hello-world) | Original | Rust | First AI agent repository on GitHub | [Live](https://hviovn.github.io/hello-world/) |
| [timeline](/projects/timeline) | Fork | — | Human history overview rendered as a PDF with Python & `fpdf2` | [Live](https://hviovn.github.io/timeline/) |
| [benchmark](/projects/benchmark) | Fork | — | Hardware benchmark collection spanning back to 1992 | [Live](https://hviovn.github.io/benchmark/) |
| [nbench](/projects/nbench) | Fork | — | Linux/Unix BYTEmark CPU, FPU, and memory benchmark suite | [Live](https://hviovn.github.io/nbench/) |

## Infrastructure Highlights

- **[Triple-GPU `server.home`](/infrastructure/server-home)**: Internal compute server with 3 GPUs (22 GB combined VRAM) running local LLMs via Ollama & Open WebUI, Grafana monitoring, and a WordPress sandbox.
- **[Raspberry Pi 4 `pi4.hv.io.vn`](/infrastructure/pi4)**: Always-on 4 GB node running Pi-hole (DNS + ad filtering), a lightweight Ollama + Open WebUI chat interface, Grafana utilization metrics, and local WordPress.

## Why VitePress?

The original landing page at [hv.io.vn](https://hv.io.vn) was built with MkDocs Material. This repository provides a modern **VitePress** documentation site (built on Vite) with local search, clean URLs, dark mode, and structured pages for every server and linked project.
