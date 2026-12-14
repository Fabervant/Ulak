# Live-probe method

To learn what Ulak's deployed instance actually does, create a throwaway application with
`node scripts/add-app.mjs <id> --remote --images`, send the request, watch the Worker's own logs
with `npx wrangler tail -c wrangler.api.jsonc --format json`, then delete the application row and
read the counts back. The unhandled-error handler logs the platform's full message, which is where
the real error code appears; the API response only ever shows the mapped one.

**Why:** on 2026-09-08 this overturned a fix that had been written against documented behaviour and
would have shipped the bug it was meant to remove. Nothing else could have produced that evidence.

**How to apply:** a rejected upload writes no row and no object, so the footprint is the one
application row. Deleting it and reading back zero apps, zero messages, zero images and an empty
bucket is the proof it left nothing. Creating anything on the live instance is the owner's call —
ask first. See `test-double-defects.md` and `private/notes/credential-files.md`.
