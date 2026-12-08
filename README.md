# AI Agent Harness Generational Archive

Automated daily archival hub preserving **verbatim source snapshots, commit provenance, npm tarballs, and SHA-256 checksums** for every stable generation of major OSI open-source AI Coding Agent Harnesses.

开源 AI Agent Harness **多代源码与发版自动归档库**。每天自动检测主流开源 Agent Harness 的稳定新版本，将完整源码压缩包、对应 npm 包及校验清单永久留存到独立的 GitHub Release 中，方便跨代对比、离线恢复与针对特定模型做深度微调研究。

## Tracked Harnesses

<!-- CATALOG_START -->
_Archival catalog pending initial workflow run._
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
