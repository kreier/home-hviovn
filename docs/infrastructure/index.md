# Lab Infrastructure

The `hv.io.vn` lab runs on two primary hosts located in **Hưng Vượng 1, Ho Chi Minh City**:

| Host | Visibility | Hardware Highlight | Key Services |
| :--- | :--- | :--- | :--- |
| [`server.home`](/infrastructure/server-home) | Internal LAN only | 3 GPUs, 22 GB combined VRAM | Ollama + Open WebUI, Grafana, WordPress |
| [`pi4.hv.io.vn`](/infrastructure/pi4) | Public & LAN subdomains | Raspberry Pi 4 (4 GB RAM) | Pi-hole DNS & ad-blocker, Ollama + Open WebUI, Grafana, WordPress |

## Internal DNS Resolution

Pi-hole running on `pi4.hv.io.vn` doubles as the local DNS server for the network. This allows friendly hostnames such as `llm.server.home`, `grafana.server.home`, and `wp.server.home` to resolve cleanly across all client devices without editing individual `/etc/hosts` files.
