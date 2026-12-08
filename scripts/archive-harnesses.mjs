#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

function run(cmd, args, opts = {}) {
  return execFileSync(cmd, args, {
    encoding: "utf8",
    stdio: opts.inherit ? "inherit" : ["ignore", "pipe", "pipe"],
    maxBuffer: 64 * 1024 * 1024,
    ...opts,
  });
}

function tryRun(cmd, args, opts = {}) {
  try {
    return { ok: true, out: run(cmd, args, opts) };
  } catch (err) {
    return {
      ok: false,
      out: err?.stdout?.toString?.() ?? "",
      err: err?.stderr?.toString?.() ?? err?.message ?? String(err),
    };
  }
}

function parseVersionTuple(ver) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(ver);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function compareVersionsDesc(a, b) {
  const pa = parseVersionTuple(a);
  const pb = parseVersionTuple(b);
  if (!pa || !pb) return b.localeCompare(a);
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return pb[i] - pa[i];
  }
  return 0;
}

function sha256File(filePath) {
  const hash = createHash("sha256");
  hash.update(readFileSync(filePath));
  return hash.digest("hex");
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function detectRepoSlug(repoRoot) {
  if (process.env.GITHUB_REPOSITORY) return process.env.GITHUB_REPOSITORY;
  const url = run("git", ["-C", repoRoot, "remote", "get-url", "origin"]).trim();
  const m = /github\.com[:/]([^/]+\/[^/.]+)(?:\.git)?$/.exec(url);
  return m ? m[1] : "basionwang-bot/ai-harness-archive";
}

function parseArgs(argv) {
  const out = { harness: "all", tag: "", latest: 1, dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--harness" && argv[i + 1]) {
      out.harness = argv[++i].trim();
    } else if (arg === "--tag" && argv[i + 1]) {
      out.tag = argv[++i].trim();
    } else if (arg === "--latest" && argv[i + 1]) {
      out.latest = Math.max(1, Number.parseInt(argv[++i], 10) || 1);
    } else if (arg === "--dry-run") {
      out.dryRun = true;
    }
  }
  return out;
}

function listUpstreamMatchingTags(harness) {
  const url = `https://github.com/${harness.upstreamRepo}.git`;
  const regex = new RegExp(harness.tagRegex);
  const raw = run("git", ["ls-remote", "--tags", "--refs", url]);
  const matches = [];
  for (const line of raw.split(/\r?\n/)) {
    const parts = line.trim().split(/\s+/);
    if (parts.length !== 2) continue;
    const tag = parts[1].replace(/^refs\/tags\//, "");
    const m = regex.exec(tag);
    if (!m || !m[1]) continue;
    matches.push({ tag, version: m[1] });
  }
  matches.sort((a, b) => compareVersionsDesc(a.version, b.version));
  return matches;
}

function releaseExists(repoRoot, releaseTag) {
  return tryRun("gh", ["release", "view", releaseTag], { cwd: repoRoot }).ok;
}

function updateReadme(repoRoot, harnesses) {
  const repoSlug = detectRepoSlug(repoRoot);
  const catalogRoot = join(repoRoot, "catalog");
  mkdirSync(catalogRoot, { recursive: true });

  const summaryLines = [
    "| Harness | Upstream | License | Latest Archived | Commit | Generations | Latest Release |",
    "| :--- | :--- | :--- | :--- | :--- | :---: | :--- |",
  ];

  const recentEntries = [];

  for (const h of harnesses) {
    const dir = join(catalogRoot, h.id);
    let manifests = [];
    if (existsSync(dir)) {
      manifests = readdirSync(dir)
        .filter((f) => f.endsWith(".json"))
        .map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")))
        .sort((a, b) => compareVersionsDesc(a.version, b.version));
    }
    const latest = manifests[0];
    if (latest) {
      for (const item of manifests) recentEntries.push(item);
      summaryLines.push(
        `| **${h.name}** (\`${h.id}\`) | [\`${h.upstreamRepo}\`](https://github.com/${h.upstreamRepo}) | \`${h.license}\` | \`v${latest.version}\` | [\`${latest.commitSha.slice(0, 10)}\`](https://github.com/${h.upstreamRepo}/commit/${latest.commitSha}) | ${manifests.length} | [\`${latest.releaseTag}\`](https://github.com/${repoSlug}/releases/tag/${latest.releaseTag}) |`,
      );
    } else {
      summaryLines.push(
        `| **${h.name}** (\`${h.id}\`) | [\`${h.upstreamRepo}\`](https://github.com/${h.upstreamRepo}) | \`${h.license}\` | _pending_ | — | 0 | — |`,
      );
    }
  }

  recentEntries.sort((a, b) => (b.commitDate || "").localeCompare(a.commitDate || ""));
  const historyLines = [
    "",
    "### Recent Archived Generations",
    "",
    "| Harness | Version | Upstream Tag | Commit Date | Source Archive | Release |",
    "| :--- | :--- | :--- | :--- | :--- | :--- |",
    ...recentEntries.slice(0, 30).map((m) => {
      const sizeStr = m.sourceArchive?.size ? formatBytes(m.sourceArchive.size) : "—";
      const pkgCount = (m.npmPackages || []).filter((p) => p.archived).length;
      const pkgNote = pkgCount > 0 ? ` + ${pkgCount} npm` : "";
      return `| \`${m.harnessId}\` | \`v${m.version}\` | \`${m.upstreamTag}\` | ${(m.commitDate || "").slice(0, 10)} | ${sizeStr}${pkgNote} | [\`${m.releaseTag}\`](https://github.com/${repoSlug}/releases/tag/${m.releaseTag}) |`;
    }),
  ];

  const readmePath = join(repoRoot, "README.md");
  const readme = readFileSync(readmePath, "utf8");
  const startMarker = "<!-- CATALOG_START -->";
  const endMarker = "<!-- CATALOG_END -->";
  const startIdx = readme.indexOf(startMarker);
  const endIdx = readme.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1) {
    throw new Error("README.md is missing CATALOG_START / CATALOG_END markers");
  }
  const block =
    recentEntries.length > 0
      ? [...summaryLines, ...historyLines].join("\n")
      : summaryLines.join("\n");
  const updated =
    readme.slice(0, startIdx + startMarker.length) + "\n" + block + "\n" + readme.slice(endIdx);
  writeFileSync(readmePath, updated, "utf8");
}

function archiveGeneration(repoRoot, harnesses, harness, entry, dryRun) {
  const { tag: upstreamTag, version } = entry;
  const releaseTag = `${harness.id}-v${version}`;

  if (releaseExists(repoRoot, releaseTag)) {
    console.log(`[skip] ${releaseTag} already archived.`);
    return false;
  }

  console.log(`\n=== Archiving ${harness.id} (${harness.upstreamRepo}@${upstreamTag}) -> ${releaseTag} ===`);
  const upstreamUrl = `https://github.com/${harness.upstreamRepo}.git`;
  const workDir = join(tmpdir(), `harness-archive-${harness.id}-${version}-${Date.now()}`);
  const srcDir = join(workDir, "src");
  const outDir = join(workDir, "out");
  mkdirSync(outDir, { recursive: true });

  try {
    console.log(`Cloning ${upstreamUrl} @ ${upstreamTag} (--depth 1)...`);
    run("git", [
      "clone",
      "--depth",
      "1",
      "--branch",
      upstreamTag,
      "--single-branch",
      upstreamUrl,
      srcDir,
    ]);

    const commitSha = run("git", ["-C", srcDir, "rev-parse", "HEAD"]).trim();
    const commitDate = run("git", ["-C", srcDir, "show", "-s", "--format=%cI", "HEAD"]).trim();

    const sourceTarName = `${harness.id}-v${version}-source.tar.gz`;
    const sourceTarPath = join(outDir, sourceTarName);
    run("git", [
      "-C",
      srcDir,
      "archive",
      "--format=tar.gz",
      `--prefix=${harness.id}-v${version}/`,
      "-o",
      sourceTarPath,
      "HEAD",
    ]);
    const sourceSize = statSync(sourceTarPath).size;
    console.log(`Created ${sourceTarName} (${formatBytes(sourceSize)})`);

    const npmPackages = [];
    for (const pkg of harness.npmPackages || []) {
      const spec = `${pkg}@${version}`;
      const packRes = tryRun("npm", ["pack", spec, "--pack-destination", outDir]);
      if (!packRes.ok) {
        console.warn(`[warn] npm pack skipped for ${spec}: ${packRes.err.trim()}`);
        npmPackages.push({ name: pkg, version, archived: false });
        continue;
      }
      const filename = packRes.out
        .trim()
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .at(-1);
      const fullPath = join(outDir, filename);
      const integrityRes = tryRun("npm", ["view", spec, "dist.integrity"]);
      console.log(`Downloaded ${filename} (${formatBytes(statSync(fullPath).size)})`);
      npmPackages.push({
        name: pkg,
        version,
        archived: true,
        filename,
        size: statSync(fullPath).size,
        sha256: sha256File(fullPath),
        npmIntegrity: integrityRes.ok ? integrityRes.out.trim() : null,
      });
    }

    const assetFiles = readdirSync(outDir)
      .filter((f) => f.endsWith(".tar.gz") || f.endsWith(".tgz"))
      .sort();

    const manifest = {
      harnessId: harness.id,
      harnessName: harness.name,
      vendor: harness.vendor,
      upstreamRepo: harness.upstreamRepo,
      upstreamUrl: `https://github.com/${harness.upstreamRepo}`,
      upstreamTag,
      upstreamReleaseUrl: `https://github.com/${harness.upstreamRepo}/releases/tag/${encodeURIComponent(upstreamTag)}`,
      license: harness.license,
      version,
      releaseTag,
      commitSha,
      commitDate,
      archivedAt: new Date().toISOString(),
      sourceArchive: {
        filename: sourceTarName,
        size: sourceSize,
        sha256: sha256File(sourceTarPath),
      },
      npmPackages,
    };

    writeFileSync(join(outDir, "MANIFEST.json"), `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

    const checksumLines = [...assetFiles, "MANIFEST.json"].map((file) => {
      const digest = sha256File(join(outDir, file));
      return `${digest}  ${file}`;
    });
    writeFileSync(join(outDir, "SHA256SUMS.txt"), `${checksumLines.join("\n")}\n`, "utf8");

    if (dryRun) {
      console.log(`[dry-run] Would publish ${releaseTag}`);
      return true;
    }

    const catalogDir = join(repoRoot, "catalog", harness.id);
    mkdirSync(catalogDir, { recursive: true });
    writeFileSync(
      join(catalogDir, `v${version}.json`),
      `${JSON.stringify(manifest, null, 2)}\n`,
      "utf8",
    );
    updateReadme(repoRoot, harnesses);

    run("git", ["-C", repoRoot, "add", `catalog/${harness.id}/v${version}.json`, "README.md"]);
    const status = run("git", ["-C", repoRoot, "status", "--porcelain"]).trim();
    if (status) {
      run("git", ["-C", repoRoot, "commit", "-m", `archive(${harness.id}): record v${version}`]);
      run("git", ["-C", repoRoot, "push", "origin", "HEAD"]);
    }

    const notesLines = [
      `## ${harness.name} \`v${version}\` Generational Archive`,
      "",
      `- **Upstream:** [\`${harness.upstreamRepo}@${upstreamTag}\`](${manifest.upstreamReleaseUrl})`,
      `- **Commit SHA:** \`${commitSha}\` (${commitDate})`,
      `- **License:** \`${harness.license}\``,
      "",
      "### Archived Artifacts",
      `- \`${sourceTarName}\` (${formatBytes(sourceSize)}) — verbatim upstream source tree`,
      ...npmPackages
        .filter((p) => p.archived)
        .map((p) => `- \`${p.filename}\` (${formatBytes(p.size)}) — \`${p.name}@${p.version}\``),
      "- `MANIFEST.json` — provenance metadata & checksums",
      "- `SHA256SUMS.txt` — SHA-256 verification file",
    ];
    const notesPath = join(workDir, "NOTES.md");
    writeFileSync(notesPath, `${notesLines.join("\n")}\n`, "utf8");

    const uploadFiles = [...assetFiles, "MANIFEST.json", "SHA256SUMS.txt"].map((f) =>
      join(outDir, f),
    );
    run(
      "gh",
      [
        "release",
        "create",
        releaseTag,
        "--target",
        "main",
        "--title",
        `${harness.name} v${version}`,
        "--notes-file",
        notesPath,
        ...uploadFiles,
      ],
      { cwd: repoRoot, inherit: true },
    );

    console.log(`[done] Published ${releaseTag}`);
    return true;
  } finally {
    if (existsSync(workDir)) rmSync(workDir, { recursive: true, force: true });
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const repoRoot = resolve(process.cwd());
  const config = JSON.parse(readFileSync(join(repoRoot, "harnesses.json"), "utf8"));
  const allHarnesses = config.harnesses;

  const selected =
    args.harness === "all"
      ? allHarnesses
      : allHarnesses.filter((h) => h.id === args.harness);

  if (selected.length === 0) {
    throw new Error(`Unknown harness id: ${args.harness}`);
  }

  let totalArchived = 0;
  let failed = 0;

  for (const harness of selected) {
    try {
      let targets = [];
      if (args.tag) {
        const regex = new RegExp(harness.tagRegex);
        const m = regex.exec(args.tag);
        const ver = m?.[1] ?? args.tag.replace(/^v/, "");
        targets = [{ tag: args.tag, version: ver }];
      } else {
        const allTags = listUpstreamMatchingTags(harness);
        targets = allTags.slice(0, args.latest).reverse();
      }
      console.log(
        `[${harness.id}] Targets: ${targets.map((t) => `${t.tag} (v${t.version})`).join(", ") || "(none)"}`,
      );
      for (const entry of targets) {
        if (archiveGeneration(repoRoot, allHarnesses, harness, entry, args.dryRun)) {
          totalArchived += 1;
        }
      }
    } catch (err) {
      failed += 1;
      console.error(`[error] Failed archiving ${harness.id}:`, err?.message || err);
    }
  }

  console.log(`\nSummary: archived ${totalArchived} release(s), ${failed} harness error(s).`);
  if (failed > 0) process.exitCode = 1;
}

main();
