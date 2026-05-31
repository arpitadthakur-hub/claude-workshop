# Project: claude-workshop

# Purpose:
A hands-on web workshop project for learning and demonstrating modern front-end development with Claude.

# Stack:
- HTML5, CSS3, and modern JavaScript (ES modules)
- Vite for the dev server and build tooling
- Vitest for unit testing

# Style rules:
- Rule 1 (naming & formatting): Use camelCase for variables and functions, PascalCase for components/classes, and kebab-case for file names. Indent with 2 spaces; prefer single quotes and semicolons.
- Rule 2 (file structure): Keep source in `src/`, static assets in `public/`, and tests alongside code as `*.test.js`. One component or module per file.
- Rule 3 (testing): Every new module ships with a Vitest test. Run the full suite before committing; do not merge with failing or skipped tests.

# Key commands:
- run: `npm run dev` — start the Vite dev server at http://localhost:5173
- test: `npm test` — run the Vitest suite

# Important notes:
- This is a teaching/workshop codebase: prefer clear, well-commented code over clever one-liners.
- Keep dependencies minimal — justify any new package before adding it.
- Never commit secrets; use a `.env` file (git-ignored) for any keys.
