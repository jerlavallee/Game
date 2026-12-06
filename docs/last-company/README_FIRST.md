# THE LAST COMPANY — Codex Development Package

Read in order:
1. `01_GAME_DESIGN.md` — authoritative gameplay specification.
2. `02_CONTENT_BIBLE.md` — hero, faction, boss and content catalogue.
3. `03_TECHNICAL_SPEC.md` — architecture and engineering requirements.
4. `04_CODEX_MASTER_PROMPT.md` — paste into Codex with the repository open.
5. `05_ACCEPTANCE_TESTS.md` — functional QA and release criteria.

The old standalone HTML prototype is not the source of truth. Reuse only sound ideas or assets; build a maintainable project from this specification.

The target is a complete playable game, not a vertical slice. Values not explicitly fixed in the design discussion are tuning defaults, not user-approved immutable rules. Keep them configurable and document them.

Recommended stack: TypeScript, Vite, Phaser 3, Vitest and Playwright. Host as a static site on GitHub Pages. Initial saves are local to the browser; no backend or login is required.
