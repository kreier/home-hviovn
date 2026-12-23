---
layout: home

hero:
  name: "hv.io.vn"
  text: "Homelab & Project Documentation"
  tagline: A Vite-powered documentation hub for the servers in Hưng Vượng 1, Ho Chi Minh City and the projects under github.com/hviovn.
  actions:
    - theme: brand
      text: Explore Overview
      link: /overview
    - theme: alt
      text: Browse Projects
      link: /projects/
    - theme: alt
      text: Infrastructure
      link: /infrastructure/

features:
  - icon: 🖥️
    title: Triple-GPU server.home
    details: Internal AI server with 3 GPUs and 22 GB combined VRAM running Ollama models (glm-4.7-flash, translategemma:27b, qwen3-vl:30b), Open WebUI, Grafana, and WordPress.
    link: /infrastructure/server-home
  - icon: 🍓
    title: Raspberry Pi 4 (pi4.hv.io.vn)
    details: 4 GB edge node hosting Open WebUI, Grafana, a fast local WordPress instance, and Pi-hole network-wide ad blocking & internal DNS.
    link: /infrastructure/pi4
  - icon: ☀️
    title: Solar & Data Pipelines
    details: Automated data collection and visualization including Cloudflare Worker-backed solarmeter and GitHub-style diary-statistic heatmaps.
    link: /projects/solarmeter
  - icon: 📚
    title: History, Language & Tooling
    details: Human history PDF timeline generator, browser-based dictionary web-editor, weekly Vietnamese vocabulary cards, and CPU/hardware benchmarks since 1992.
    link: /projects/
---
