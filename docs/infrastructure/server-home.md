# Triple-GPU `server.home`

`server.home` is an internal-only compute server in the Hưng Vượng 1 lab equipped with **3 GPUs** and a combined **22 GB of VRAM**.

## Hosted AI Models (Ollama)

| Model | Size | Purpose & Notes |
| :--- | :--- | :--- |
| [`glm-4.7-flash`](https://ollama.com/library/glm-4.7-flash) | ~19 GB | Mixture-of-Experts (MoE) model with reasoning, achieving ~23 tokens/s on Open WebUI |
| [`translategemma:27b`](https://ollama.com/library/translategemma) | ~17 GB | Translation model covering 55 languages — candidate for translating the [`timeline`](/projects/timeline) project |
| [`qwen3-vl:30b`](https://ollama.com/library/qwen3-vl) | ~20 GB | Vision-language model in the Qwen family for extracting/understanding text in images via WebUI |

## Internal Subdomains

These subdomains are resolved internally via Pi-hole DNS on the Raspberry Pi 4:

- **`llm.server.home`** — Open WebUI interface for interacting with the local Ollama models hosted on `server.home`.
- **`grafana.server.home`** — Grafana dashboards visualizing server utilization (goal: combine CPU/system views like `btop` with GPU metrics like `nvtop`).
- **`wp.server.home`** — Small test installation of WordPress used for testing plugins and features locally.
