# Agents Wrapped

Six cards maximum: identity/message totals/active days, task mix, obsession, catchphrase, sharpest quote, and overall behavior with nicest quote. Unsupported cards and counts are omitted. JSON import accepts surrounding prose and code fences. Recaps are immutable.

## Storage and access

Hosted deployments use the existing Upstash Redis connection (UPSTASH_REDIS_REST_URL/TOKEN or KV_REST_API_URL/TOKEN) in the isolated `wrapped:v1:` namespace. Hosted writes fail closed when storage is unconfigured. Local development without Redis uses ignored `.wrapped-data` files.

Private owner access uses an HttpOnly, SameSite Strict cookie. Agent tokens expire after seven days, are indexed by hash, and permit one submission. Atomic revision checks prevent competing imports overwriting a recap. New drafts are limited to 20 per IP per hour on hosted storage. Recaps are stored until removed administratively; publishing creates a snapshot, and unpublishing immediately removes public access. Losing the owner cookie loses owner access. Public snapshots include evidence; prompts instruct agents to exclude sensitive details. Never import production user data for tests.

No site navigation link is added for the initial production test; open `/wrapped` directly. X sharing shares the URL; attach the downloaded image manually. This is agent-supplied analysis, not independently verified counts.

## Checks

- `node --experimental-strip-types scripts/test-wrapped-import.mjs`
- `node --experimental-strip-types scripts/test-wrapped.mjs` with localhost running.
- `npm run build -- --webpack`

Before promoting the staged build, verify hosted create/import/private access, duplicate submission, publish/unpublish and rendering using synthetic data only.
