# TailorLM Website — Agent Guide

Public Astro 7 static website for TailorLM (`tailorlm.mcocdaa.com`). Static output (`dist/`) with zero UI framework and no backend runtime.

## Navigation & Upward Workspace Check

- **Overview & Scripts**: [README.md](README.md) — read before editing service descriptions, build scripts, or bilingual copy.
- **Deployment Guide**: [deploy/README.md](deploy/README.md) — read before modifying Nginx, Docker, or Cloudflare Pages configs.
- **Parent / Umbrella Workspace Check**: Directory-based rule loaders stop at `.git`. Before cross-repo integration, copy alignment, or release work, run `git rev-parse --show-superproject-working-tree` and check `../AGENTS.md` (if present in a multi-repo checkout).

## Non-Negotiable Local Invariants

1. **L1 Public Hygiene**: This is a public repository. Never commit internal operational state, private credentials, ICP registration secrets, client data, PII, model weights, or machine-local absolute home paths.
2. **EN `/` + `/zh/` 1:1 Parity**: English lives at `/` and Chinese at `/zh/` (`/en/*` 301-redirects via `public/_redirects`). Keep structure, sections, and semantics 1:1 synced across EN and ZH.
3. **Single Currency per Locale**: Display USD (`$`) exclusively on English `/` pages and CNY (`¥`) exclusively on Chinese `/zh/` pages. Never mix currencies on the same page.
4. **`self-001` Honesty Boundary**: `self-001` is an internal Gate-2 rehearsal benchmark. Never present it as a paid client case, and always keep its residual failures and Gate-4 gaps transparent.
5. **Metrics Single Source of Truth**: Store all `self-001` and benchmark metrics exclusively in [src/data/samples.ts](src/data/samples.ts); render crisp business/domain labels in human-facing components rather than raw code identifiers.
6. **CI vs. CD Separation**: `.github/workflows/ci.yml` runs fast checks only (`push`/`pull_request`); Cloudflare Pages deploys run strictly in `.github/workflows/deploy.yml` (`v*` tags / `workflow_dispatch`).

## Verification

```bash
NODE_OPTIONS=--max-old-space-size=2048 pnpm build
```
