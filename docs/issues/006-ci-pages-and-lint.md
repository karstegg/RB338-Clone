# Issue: CI + Pages + Lint

## Summary
Keep the GitHub Pages workflow and add a minimal CI job for presence checks, with a future ESLint configuration and docs lint.

## Acceptance Criteria
- Pages deploys `demos/phase-1-singlefile/` on push to `main`.
- CI verifies presence of demo and key docs; later, ESLint and link checks.

## Tasks
- Keep `.github/workflows/pages.yml` and `.github/workflows/ci.yml` maintained.
- Add ESLint config (Phase‑3) and wire into CI.
- Add link checker for docs (Phase‑3).
