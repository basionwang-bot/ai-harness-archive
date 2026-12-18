# AI Agent Harness Generational Archive

Automated daily archival hub preserving **verbatim source snapshots, commit provenance, npm tarballs, and SHA-256 checksums** for every stable generation of major OSI open-source AI Coding Agent Harnesses.

开源 AI Agent Harness **多代源码与发版自动归档库**。每天自动检测主流开源 Agent Harness 的稳定新版本，将完整源码压缩包、对应 npm 包及校验清单永久留存到独立的 GitHub Release 中，方便跨代对比、离线恢复与针对特定模型做深度微调研究。

## Tracked Harnesses

<!-- CATALOG_START -->
| Harness | Upstream | License | Latest Archived | Commit | Generations | Latest Release |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **Pi Agent Toolkit** (`pi`) | [`earendil-works/pi`](https://github.com/earendil-works/pi) | `MIT` | `v1.10.0` | [`23b38e60d3`](https://github.com/earendil-works/pi/commit/23b38e60d3506a7fefc2b31db65e680f4d7a8350) | 4 | [`pi-v1.10.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/pi-v1.10.0) |
| **OpenAI Codex CLI** (`codex`) | [`openai/codex`](https://github.com/openai/codex) | `Apache-2.0` | `v0.179.0` | [`def35dcf1e`](https://github.com/openai/codex/commit/def35dcf1e9d26e96d542cbe87d9db15d088cb6b) | 8 | [`codex-v0.179.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.179.0) |
| **Google Gemini CLI** (`gemini-cli`) | [`google-gemini/gemini-cli`](https://github.com/google-gemini/gemini-cli) | `Apache-2.0` | `v0.74.1` | [`b562fd5bb5`](https://github.com/google-gemini/gemini-cli/commit/b562fd5bb55fe49ecd85f68a8d96c9e14d81f2a0) | 4 | [`gemini-cli-v0.74.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/gemini-cli-v0.74.1) |
| **OpenCode** (`opencode`) | [`anomalyco/opencode`](https://github.com/anomalyco/opencode) | `MIT` | `v2.6.3` | [`af61279cc0`](https://github.com/anomalyco/opencode/commit/af61279cc079a90a911258eea4d20790a4ad2ac7) | 5 | [`opencode-v2.6.3`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.6.3) |
| **Kimi Code CLI** (`kimi-code`) | [`MoonshotAI/kimi-code`](https://github.com/MoonshotAI/kimi-code) | `MIT` | `v2.10.1` | [`a0315bcad0`](https://github.com/MoonshotAI/kimi-code/commit/a0315bcad0ffa29985da02296cf2f2f53a1a45b4) | 3 | [`kimi-code-v2.10.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/kimi-code-v2.10.1) |
| **Qwen Code** (`qwen-code`) | [`QwenLM/qwen-code`](https://github.com/QwenLM/qwen-code) | `Apache-2.0` | `v0.30.6` | [`7bb85f7084`](https://github.com/QwenLM/qwen-code/commit/7bb85f7084c9a3f81210c23cf6b1bf40cacbe70a) | 8 | [`qwen-code-v0.30.6`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.30.6) |

### Recent Archived Generations

| Harness | Version | Upstream Tag | Commit Date | Source Archive | Release |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `codex` | `v0.179.0` | `rust-v0.179.0` | 2026-12-17 | 24.82 MB + 1 npm | [`codex-v0.179.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.179.0) |
| `gemini-cli` | `v0.74.1` | `v0.74.1` | 2026-12-17 | 22.30 MB + 1 npm | [`gemini-cli-v0.74.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/gemini-cli-v0.74.1) |
| `opencode` | `v2.6.3` | `v2.6.3` | 2026-12-17 | 116.43 MB | [`opencode-v2.6.3`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.6.3) |
| `qwen-code` | `v0.30.6` | `v0.30.6` | 2026-12-17 | 118.97 MB + 1 npm | [`qwen-code-v0.30.6`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.30.6) |
| `opencode` | `v2.6.0` | `v2.6.0` | 2026-12-17 | 115.70 MB | [`opencode-v2.6.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.6.0) |
| `qwen-code` | `v0.30.5` | `v0.30.5` | 2026-12-17 | 118.23 MB + 1 npm | [`qwen-code-v0.30.5`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.30.5) |
| `kimi-code` | `v2.10.1` | `@moonshot-ai/kimi-code@2.10.1` | 2026-12-15 | 18.90 MB | [`kimi-code-v2.10.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/kimi-code-v2.10.1) |
| `gemini-cli` | `v0.74.0` | `v0.74.0` | 2026-12-15 | 22.29 MB + 1 npm | [`gemini-cli-v0.74.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/gemini-cli-v0.74.0) |
| `qwen-code` | `v0.30.3` | `v0.30.3` | 2026-12-15 | 116.79 MB + 1 npm | [`qwen-code-v0.30.3`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.30.3) |
| `codex` | `v0.178.0` | `rust-v0.178.0` | 2026-12-15 | 24.46 MB + 1 npm | [`codex-v0.178.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.178.0) |
| `qwen-code` | `v0.30.0` | `v0.30.0` | 2026-12-13 | 113.37 MB + 1 npm | [`qwen-code-v0.30.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.30.0) |
| `codex` | `v0.177.4` | `rust-v0.177.4` | 2026-12-12 | 23.93 MB + 1 npm | [`codex-v0.177.4`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.177.4) |
| `qwen-code` | `v0.29.10` | `v0.29.10` | 2026-12-12 | 109.80 MB + 1 npm | [`qwen-code-v0.29.10`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.29.10) |
| `pi` | `v1.10.0` | `v1.10.0` | 2026-12-11 | 21.93 MB + 4 npm | [`pi-v1.10.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/pi-v1.10.0) |
| `codex` | `v0.177.3` | `rust-v0.177.3` | 2026-12-11 | 23.93 MB + 1 npm | [`codex-v0.177.3`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.177.3) |
| `codex` | `v0.177.2` | `rust-v0.177.2` | 2026-12-11 | 23.93 MB | [`codex-v0.177.2`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.177.2) |
| `pi` | `v1.9.1` | `v1.9.1` | 2026-12-10 | 21.45 MB + 4 npm | [`pi-v1.9.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/pi-v1.9.1) |
| `qwen-code` | `v0.29.9` | `v0.29.9` | 2026-12-10 | 108.88 MB | [`qwen-code-v0.29.9`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.29.9) |
| `kimi-code` | `v2.10.0` | `@moonshot-ai/kimi-code@2.10.0` | 2026-12-10 | 18.34 MB | [`kimi-code-v2.10.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/kimi-code-v2.10.0) |
| `codex` | `v0.176.0` | `rust-v0.176.0` | 2026-12-10 | 20.97 MB | [`codex-v0.176.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.176.0) |
| `pi` | `v1.9.0` | `v1.9.0` | 2026-12-09 | 20.57 MB + 4 npm | [`pi-v1.9.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/pi-v1.9.0) |
| `opencode` | `v2.5.1` | `v2.5.1` | 2026-12-09 | 91.45 MB | [`opencode-v2.5.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.5.1) |
| `qwen-code` | `v0.29.8` | `v0.29.8` | 2026-12-09 | 108.29 MB | [`qwen-code-v0.29.8`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.29.8) |
| `opencode` | `v2.5.0` | `v2.5.0` | 2026-12-09 | 91.25 MB | [`opencode-v2.5.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.5.0) |
| `gemini-cli` | `v0.73.0` | `v0.73.0` | 2026-12-08 | 22.25 MB + 1 npm | [`gemini-cli-v0.73.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/gemini-cli-v0.73.0) |
| `codex` | `v0.175.0` | `rust-v0.175.0` | 2026-12-08 | 20.45 MB + 1 npm | [`codex-v0.175.0`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/codex-v0.175.0) |
| `opencode` | `v2.4.6` | `v2.4.6` | 2026-12-08 | 91.11 MB | [`opencode-v2.4.6`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/opencode-v2.4.6) |
| `kimi-code` | `v2.9.1` | `@moonshot-ai/kimi-code@2.9.1` | 2026-12-07 | 17.94 MB | [`kimi-code-v2.9.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/kimi-code-v2.9.1) |
| `qwen-code` | `v0.29.6` | `v0.29.6` | 2026-12-07 | 106.60 MB + 1 npm | [`qwen-code-v0.29.6`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/qwen-code-v0.29.6) |
| `gemini-cli` | `v0.72.1` | `v0.72.1` | 2026-12-07 | 22.25 MB + 1 npm | [`gemini-cli-v0.72.1`](https://github.com/basionwang-bot/ai-harness-archive/releases/tag/gemini-cli-v0.72.1) |
<!-- CATALOG_END -->

## Why Claude Code Is Not Mirrored Here (Compliance Note)

Anthropic's [`anthropics/claude-code`](https://github.com/anthropics/claude-code) and Claude Agent SDK are **not open-source software** (`license: null`, governed by Anthropic's Commercial Terms of Service; the repository does not contain the full proprietary CLI source). To stay strictly compliant with open-source licensing, this archive only mirrors **OSI-approved permissive open-source harnesses (`MIT` / `Apache-2.0`)**.

Within the open-source ecosystem, [`anomalyco/opencode`](https://github.com/anomalyco/opencode) (`MIT`) and [`earendil-works/pi`](https://github.com/earendil-works/pi) (`MIT`) serve as the primary fully open-source counterparts alongside official open-source harnesses from OpenAI (`openai/codex`), Google (`google-gemini/gemini-cli`), Moonshot AI (`MoonshotAI/kimi-code`), and Alibaba Qwen (`QwenLM/qwen-code`).

## How It Works

1. **Declarative Registry ([`harnesses.json`](harnesses.json))**: Lists each upstream open-source harness, its SPDX license, stable tag regex (automatically filtering out noisy daily `-alpha` / `-nightly` pre-releases), and optional npm packages.
2. **Daily Automated Archival ([`.github/workflows/archive-harnesses.yml`](.github/workflows/archive-harnesses.yml))**:
   - Runs every day at `03:30 UTC` (`11:30 CST`), and supports manual `workflow_dispatch` runs (for all harnesses, a single harness, or backfilling a specific historical tag).
   - Shallow-clones each newly released stable tag (`--depth 1`), packages the verbatim upstream tree via `git archive` into `<id>-v<version>-source.tar.gz`, downloads matching npm `.tgz` packages when available, writes `MANIFEST.json` + `SHA256SUMS.txt`, and publishes an immutable GitHub Release (`<id>-v<version>`).
   - Stores lightweight JSON manifests in `catalog/<id>/v<version>.json` and keeps this `README.md` table automatically up to date—so the Git repo stays tiny while GitHub Releases hold every generation's full source forever.

## Downloading Any Archived Generation

```bash
# Example: download OpenAI Codex v0.174.0 source + npm package + checksums
gh release download codex-v0.174.0 -R basionwang-bot/ai-harness-archive -D ./codex-v0.174.0
sha256sum -c ./codex-v0.174.0/SHA256SUMS.txt
```

## Dedicated Pi Git Mirror

For full browsable Git history and custom fine-tuning branches of `earendil-works/pi`, see [`basionwang-bot/mosen-pi-harness`](https://github.com/basionwang-bot/mosen-pi-harness).
