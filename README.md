# Diabolocom Tech Task

## Overview
- End-to-end web UI tests implemented with Playwright and TypeScript in `e2e/web_tests`.
- API tests implemented with pytest and httpx in `e2e/api_tests`.

## Prerequisites
- Node.js 18 or newer.
- `pnpm` package manager (project is configured with `packageManager=pnpm`).
  - Install: `corepack enable` or `npm install -g pnpm`.
- Python 3.13+
- `uv` Python package manager (https://docs.astral.sh/uv/).

## Setup
1. Clone the repository and move into it:
   ```bash
   git clone <repo-url>
   cd diabolocom-tech-task
   ```
2. Install workspace dependencies (runs package-specific postinstall hooks such as Playwright browser download and `uv sync`):
   ```bash
   pnpm install
   ```
   > If `uv` is not on your PATH, install it and re-run `pnpm install`, or run `cd e2e/api_tests && uv sync` manually.

## Running Tests
### All test suites
Run every test package concurrently:
```bash
pnpm test
```

### Web UI tests (Playwright)
- Execute the Playwright suite headless:
  ```bash
  pnpm --filter web_tests test
  ```
- Open the latest Playwright HTML report:
  ```bash
  pnpm --filter web_tests exec playwright show-report
  ```
- Update Playwright snapshots if assertions change:
  ```bash
  pnpm --filter web_tests run update-snapshots
  ```

### API tests (pytest + httpx)
- Run from the workspace root via pnpm:
  ```bash
  pnpm --filter api_tests test
  ```
- Or run directly with uv:
  ```bash
  cd e2e/api_tests
  uv run pytest
  ```
