# Agents Wrapped local MVP

Branch: codex/agents-wrapped-mvp. No production changes or deployment.

Run `npm install`, then `npm run dev -- --port 3034 --hostname 127.0.0.1` and open `/wrapped`.

## Test

- Explore a demo creates a clearly labeled fictional recap.
- Make my Wrapped creates a private draft and one-use, seven-day submission link.
- Send the instructions to an agent with history access and HTTP tools, or paste/upload its JSON using the import form.
- Review/edit the draft, create a shared snapshot, download a 1200×630 card, or revoke sharing.
- Run `node --experimental-strip-types scripts/test-wrapped.mjs` while the local server runs. Set WRAPPED_TEST_URL to another localhost port if needed.

The agent cannot publish or read the owner's draft through its write token. Owner access uses an HttpOnly browser cookie. Published copies are snapshots; edits do not change them until Update shared page is clicked. Losing the cookie loses owner access. Do not use this prototype for sensitive data.

## Local limitations and next steps

Data is stored in ignored `.wrapped-data/` files, not a hosted database. A remote agent cannot reach localhost; use JSON import for now. Hosted testing requires durable storage and a reachable preview or explicitly approved tunnel. No public hosting is configured.

Before public release: durable database, rate limits and abuse protection, transactional single-use tokens, recovery/deletion controls, retention policy, and generated social-preview metadata. The X sharing button shares the page URL; attach the downloaded image manually. No agent capability or history coverage is assumed. Counts, estimates, and memory-only themes are labeled separately.
