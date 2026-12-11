# poc-renovate-workflow

Centralized Renovate workflow managing grouped `minor` + `patch` dependency updates (excluding `major`) for:

- `XPEHO/poc-renovate-java`
- `XPEHO/poc-renovate-node`
- `XPEHO/poc-renovate-python`
- `XPEHO/poc-renovate-rust`

## Setup

1. Push all 5 repositories under `XPEHO/` on GitHub (or edit `repositories` in `config.js`).
2. Add repository secret `RENOVATE_TOKEN` in `poc-renovate-workflow` (Fine-grained PAT or GitHub App token with `Contents: Read and write` and `Pull requests: Read and write` on the 4 target repos).
3. Run workflow manually via **Actions -> Renovate -> Run workflow** with `dry_run=full` first, then `dry_run=false` to open grouped PRs.
