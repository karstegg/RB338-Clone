# Releases & Demo Publishing

This project publishes the browser demo via GitHub Pages and tracks versions with tags.

## Branching
- Main development: feature branches (`feat/*`), chores (`chore/*`), docs (`docs/*`).
- Open PRs to `main`; keep changes small and tested.

## Versioning & Tags
- Update `docs/CHANGELOG.md` for notable changes.
- After merging to `main`, tag a release:
  - v0.1.0 — initial scaffold and Phase‑1 demo
  - v0.2.0 — Phase‑2 (engine + sequencer parity)
- Commands:
  ```sh
  git tag v0.x.y
  git push --tags
  ```

## GitHub Pages (demo hosting)
- The workflow `.github/workflows/pages.yml` deploys the static demo from `demos/phase-1-singlefile/` on every push to `main`.
- First time only: ensure Pages is enabled (the workflow will create the `github-pages` environment automatically).
- After deploy, the job output shows the public URL (e.g., `https://<user>.github.io/<repo>/`).

## What gets deployed
- Artifact path: `demos/phase-1-singlefile/` (contains `index.html`).
- Future: add additional demos under `demos/` and adjust the workflow or provide a landing index.

## Release Checklist
- [ ] CHANGELOG updated
- [ ] Docs updated (README/SPEC/TESTS if applicable)
- [ ] Self‑tests passing in the demo
- [ ] Tag pushed
- [ ] Pages deploy succeeded
