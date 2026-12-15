# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.1] - 2026-12-15

### Added
- Added a single-screen hero landing page (`/`) with `HomeLayout`, `InstallTabs` (`uv`, `pip`, `poetry`), interactive CTA, and `llms.txt` footer link.
- Added a custom `404` page (`not-found.tsx`) using `MorphingText` and `InteractiveHoverButton`.
- Added the `/docs` overview (`index.mdx`), `/docs/llms-txt` guide (`llms-txt.mdx`), and Vercel Speed Insights (`@vercel/speed-insights`).

### Changed
- Moved documentation routes to `/docs` (`src/app/docs/[[...slug]]`) and moved the MCP server endpoint from `/api/mcp` to `/mcp`.
- Bumped `requires-python` to `>=3.10` and removed Python `3.8` / `3.9` classifiers in `pyproject.toml`.
- Standardized `/generate` and `/explain` backend error prefix from `# AI Error:` to `# Error:` and removed `-r pyproject.toml` from `Dockerfile`.
- Reused `AIResult` from `._gn` in `._xp` and made `.py` extension matching case-insensitive.
- Updated `sitemap.ts` (removing dynamic `new Date()`), `layout.tsx` (`RootProvider`), docs, READMEs, and `SDK.md` for Python `>=3.10`, separate `openpyxl`/`xlrd` Excel install, `cf()` / `sv()` / `xp()` behavior, `@thesvg/react` brand icons, and `saptarshiroy.com` links.

### Fixed
- Combined `prompt` with file contents in `xp()` when `data` is provided.
- Capped JSON previews to 5 rows (`.head(5)`), escaped `data` with `{data!r}`, and added `response.raise_for_status()` in `gn()` and `xp()`.
- Guarded `ex()` against `# Error`, `# AI Error`, and `# No result found` before printing/executing, and restored `copy.<filename>` backups on `BaseException`.
- Updated backend `generate_code()` to strip outer ```` ```py ```` / ```` ```python ```` / ```` ``` ```` fences cleanly.

### Removed
- Removed misleading `"safe-execution"` keyword from `pyproject.toml`.

## [0.5.0] - 2026-08-13

### Added
- Added `xp()` helper function to explain Python code and script files.
- Added `/explain` API route and explanation service.
- Added external `.md` prompt templates directory (`lib/app/prompts/`) for backend system and user prompts (`SYSTEM.md`, `EXPLAIN.md`, `USER.md`, `EXPLAIN_USER.md`).
- Added missing `/xp` documentation route layout wrapper (`layout.tsx`).

### Changed
- Modularized FastAPI backend into routes (`/generate`, `/explain`), service layers, and external prompt markdown templates.
- Standardized function order (`gn` ➔ `ex` ➔ `xp` ➔ `sv` ➔ `cf`) across all documentation pages, navigation items, search indexing, and README files.
- Standardized SDK documentation in `SDK.md` with detailed API signatures, parameter tables, and usage examples.
- Enhanced Python code block tokenizer in documentation site with inline comment support (`#[^\n]*`) and clean empty line rendering.
- Standardized null-safety handling (`or ""`) across backend code generation and explanation services.

## [0.4.1] - 2026-07-28

### Added
- Added `.python-version` file declaration pinned to Python 3.13.

### Changed
- Updated PyPI package classifiers to officially support Python 3.13.
- Updated Dockerfile base image to `python:3.13-slim`.

## [0.4.0] - 2026-06-17

### Added
- Added `sv()` helper command to save generated code strings directly to a file.
- Added package version `__version__` export to `__init__.py`.

### Changed
- Updated `ex()` execution logic to run code in the caller's global namespace (`sys._getframe(1).f_globals`) rather than internal module globals.
- Restructured code output: `gn()` is now silent by default, and `ex()` explicitly prints the generated code before running it.

## [0.3.3] - 2026-06-04

### Added
- Upgraded Python requirement to `>=3.8` in package configuration.

### Changed
- Restructured repository layout, separating the SDK & API (`lib`) and the documentation landing page (`web`).

## [0.3.2] - 2026-05-31

### Changed
- Updated the default generation model to `gemini-3.1-flash-lite`.

## [0.3.1] - 2026-05-30

### Added
- Added wildcard import support by exposing `__all__ = ["gn", "ex", "cf"]` in the package `__init__.py`.

## [0.3.0] - 2026-05-29

### Changed
- Updated `ex()` execution logic to run in `globals()` directly rather than a custom dictionary-based environment.
- Improved the `Shadow Copy Integrity` rollback flow: replaces the modified file with the backup on failure instead of just warning.

### Removed
- Removed heavy dependencies (`numpy`, `matplotlib`, `seaborn`) to keep the core library lightweight.
- Removed debug console prints of generated code from API response handling.

## [0.2.2] - 2026-05-28

### Changed
- Updated FastAPI API root response payload format to include versioning and status.
- Updated the package description in `pyproject.toml`.

## [0.2.1] - 2026-05-08

### Changed
- Refactored library files to hide internal module implementations from the public namespace (renamed modules with leading underscores: `_cf.py`, `_ex.py`, `_gn.py`).

## [0.2.0] - 2026-05-07

### Added
- Added custom configuration helper `cf()` to allow users to override Gemini API credentials and model selections per request.

## [0.1.3] - 2026-05-04

### Added
- Documented package installation via `uv` in the README.

## [0.1.2] - 2026-05-03

### Added
- Added `matplotlib` and `seaborn` dependencies to support visualization tasks in code execution.

## [0.1.1] - 2026-05-02

### Changed
- Minor package metadata updates.

## [0.1.0] - 2026-05-01

### Added
- Initial release of the `ranno` library.
- Core functions: `gn()` for code generation and `ex()` for direct execution.
- File type schema intelligence and auto-extraction using `magika`.
- Shadow copy backup rollback file protection.
