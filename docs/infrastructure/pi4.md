# Raspberry Pi 4 (`pi4.hv.io.vn`)

The Raspberry Pi 4 (4 GB RAM) serves as the always-on utility and edge node for [`hv.io.vn`](https://hv.io.vn).

## Services & Subdomains

### Tiny Chat Interface — `llm.pi4.hv.io.vn`

An Open WebUI installation hosted on [llm.pi4.hv.io.vn](https://llm.pi4.hv.io.vn) connected to a local Ollama instance for lightweight experiments.

### Grafana Monitoring

Visualizes CPU, memory, and I/O utilization on the 4 GB Pi 4 node so resource limits stay easy to spot.

### Local WordPress — `wp.pi4.hv.io.vn`

A small WordPress instance accessible at [wp.pi4.hv.io.vn](https://wp.pi4.hv.io.vn). Because it runs locally in Ho Chi Minh City, page loads feel noticeably snappier than remote hosting in Germany (such as [saiht.de/blog](https://saiht.de/blog)).

### Pi-hole Network Filter & DNS — `pi4.hv.io.vn/admin`

Network-wide ad blocking and local DNS configuration live at [pi4.hv.io.vn/admin](https://pi4.hv.io.vn/admin).

- **Ad-blocking impact**: During the first days of operation, roughly **25%** of all DNS traffic was related to ad servers and blocked automatically.
- **Local DNS**: Maps internal hostnames (like `llm.server.home`) to lab services without modifying each client's `hosts` file.
- **Setup note**: Getting the configuration right took ~12 hours with an AI coding assistant — see [Setup & Local Development](/infrastructure/setup) for notes.
