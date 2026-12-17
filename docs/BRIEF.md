# Ulak: brief

This repository is public, so this file names nothing else of the operator's. The client list, the
live hostnames, the ids and the places sit in the git-ignored `private/brief.md`; the state in
`STATE.md` and the open work in `TASKS.md`, both git-ignored for the same reason. Notes:
`docs/notes/README.md` (public) and `private/notes/` (private).

## 1. What it is
A self-hostable communication service. Apps send support messages, crash reports, owner notices and
transactional or legal mail through one HTTPS API; the operator is pinged on Telegram, reads and
answers in an admin panel, and replies travel back to the app by polling. It serves the operator's
own apps as a shared service and earns nothing by itself: its value is that no app builds its own
support, notice or mail channel. MIT-licensed, so anyone may run their own copy.

## 2. Goal
Owner S11: "it will handle all the external communication of all our apps". The communication
spec's phases 0-4 in order, each live only with his word.

## 4. Where the interface and the rules are written
- The contract an app integrates against: `docs/client-contract.md` (messages, polling, deletion,
  images, notices, mail, legal documents, CORS). Any change to it is told to every app it affects,
  and their answer is awaited, before it is built.
- The behaviour: `docs/spec.md` (support channel; owner notices in section 14) and
  `docs/specs/2026-10-24-communication-service.md` (mail, legal documents, inbound mail, phases;
  approved by the owner 2026-10-28).
- Running a copy: `docs/self-hosting.md`. The privacy text an operator publishes:
  `docs/privacy-statement.md`.
- Plans: `docs/superpowers/plans/`. Where each test double meets the real platform:
  `docs/seam-audit.md` and `test/seams.test.ts`.
- Code: three Cloudflare Workers (`src/api`, `src/admin`, `src/images`) over one D1 database and one
  R2 bucket; domain logic in `src/core` has no HTTP dependency. Hono for routing, `jose` for OpenID
  Connect, Vitest with the Cloudflare Workers plugin for tests. `mcp/` is the operator's assistant
  tool over the admin API.
- Legal reading of Ulak's own text and channels is Ulak's own work (the company's advisers closed
  2026-12-11): the company's legal-research procedure, with a fresh helper as the second look.

## 5. Run, test, check
- `npm test` runs `vitest run --reporter verbose` (never a quiet reporter); `pretest` first rebuilds
  `test/hygiene-manifest.json`, which the public-repository test scans. `npm run typecheck`. The
  assistant tool's own tests: `cd mcp && npm run build && npm test`.
- Every test runs on each change while a full run stays under 5 minutes (about 30-60 s now); past
  that, a per-test coverage map replaces it (`TASKS.md`).
- The pre-push hook refuses a push when gitleaks finds a secret in the pushed commits, then runs the
  shared test picker (`test-impact.json`); when the picker reports `STALE MAP` it runs nothing, so
  run `npm test` yourself. CI (`.github/workflows/ci.yml`, every push, on GitHub's machines; no
  deploy follows): gitleaks over the whole history, `npm run hygiene`, `npm run typecheck`,
  `npm test`, then the `mcp/` build and tests.
- Local: `npm run dev:api`, `dev:admin`, `dev:images`; `npm run migrate:local`.
- Check for real: creating anything on the live instance, a probe app included, is the owner's
  call; ask first. With his yes, read the live Worker through a throwaway app and
  `npx wrangler tail` (`docs/notes/live-probe-method.md`), then delete what the probe made and read
  the counts back. Reading live columns that hold no sender text needs no probe. Admin screens:
  render locally and shoot with headless Edge (`docs/notes/admin-screenshots.md`); the live panel
  needs the owner's Google sign-in, so ask him for one look.

## Release
- Who releases: the live instance serves the apps in use, so every deploy and every remote
  migration waits for the owner's word. A push deploys nothing.
- Before each release, or anything with the same effect (store declaration, live price, campaign,
  production migration): `C:/fabervant/CompanyKnowledge/procedures/release.md` (a second look at
  material changes); `python C:/fabervant/CompanyKnowledge/tools/release_check.py <released commit>`
  lists the candidates; the result goes in the release record, `docs/releases/<date>-<commit>.md`.
  For Ulak that is before `migrate:remote`, `deploy:api`, `deploy:admin` and `deploy:images`, and
  also before these, which reach real people without a deploy: a `wrangler secret put` or a
  `wrangler d1 execute --remote` on the live instance; an app given a mail send key or a new
  allowed origin in the admin; a change to `docs/privacy-statement.md` that apps copy into their
  published texts.
- How: `npm run migrate:remote` when a migration is new, then `deploy:api`, `deploy:admin`,
  `deploy:images` as changed (`deploy:api` first checks the mail settings). Before it, note each
  Worker's version id (`npx wrangler deployments list -c wrangler.<api|admin|images>.jsonc`) and a
  D1 bookmark; after it, write in `STATE.md` which commit each Worker now runs, and read the change
  back live.
- Rollback: `npx wrangler rollback` to the noted version; D1 Time Travel to the noted bookmark.
  The present bookmarks: `private/notes/live-state.md`.
- Mail: no live mail goes out before the operations project has brought the owner the vendor
  purchase (letter it first), and each live test mail needs the owner's word.

## 6. Decisions in force
- No end-user accounts: Ulak knows a user only by the app's opaque `user_ref` (2026-10-28, the
  spec; agent recommendation, approved S13).
- The admin panel signs in with Google only; the three-way sign-in rule covers sign-ins the public
  uses (2026-11-15; agent recommendation, approved S27).
- Ulak carries the apps' communication with people outside the company, both ways (owner S11: "it
  will handle all the external communication of all our apps"); messages between the company's
  own agents and the company mailbox are not Ulak's (scope as read in the operations project S248).
- The contact footer and the company quality-score line are skipped while Ulak has no public screen; they are
  raised with the owner when it opens one (owner, operations S274: "may skip them for now").
- No agent reads users' message text (the company's records call it EV-B2; source: the legal
  adviser's S26 ruling, 2026-12-08, in the communication spec, section 10, beside the assistant
  row). No Fabervant agent session reads a live message's text (support messages, inbound replies,
  forwarded mailbox copies) from the admin panel, the database or an export: a session is itself
  an AI service abroad, and the privacy statement promises a person reads it and no AI service gets
  it. Why: KVKK Art. 9, no transfer ground and no contract with the vendor. A live query selects
  ids, statuses, dates and counts, never `message`, `context`, `contact_email`, `last_error`,
  replies or mail content; a live probe reads only its own throwaway app's rows. If the owner wants
  the assistant back on that text, the published statement changes first, after its legal check.
- Phases go live one at a time, each with the owner's word (owner S11: "For final version, come
  back to me for approval."; S13 "Approve, start phase 0 (Recommended)").

## 7. Invariants and traps
- Every error response is `{ error, retryable, detail }`.
- `received_at` is the sort key of every list except a user's poll, which follows
  `last_activity_at` (`docs/spec.md`); `last_activity_at` is the only retention clock. Tests hold
  both.
- No captcha, AI provider or password sign-in in the source; a test holds it.
- Deployment values live in git-ignored `wrangler.*.jsonc` and Wrangler secrets; only the `.example`
  files with `REPLACE_ME` placeholders are committed.
- This repository and its CI log are public: no hostnames, tokens, ids or names of the operator's
  other projects or mail vendor in any committed file or commit. `test/docs.test.ts` checks every
  unpushed commit against a hashed list of those names, and holds the rules of this brief a scan
  of the source can decide.
- The mail hash secret never changes once mail has been sent: it keys stored address hashes.
- The quiet-clock tests `test/retention.test.ts:16` and `test/legalKeeping.test.ts:173` are cited in
  the company's legal register; moving them means updating that citation (Ulak's own legal work
  now).
- Transactional mail is deduplicated by its key for 7 days: an app with `retention_days` under 7
  could send a mail twice when it repeats a key after the row is gone.
- Mail addresses compare trimmed and lower-cased only, so `name+1@host` and `name@host` are two
  addresses.
- Machine and platform traps (D1's 100-bind limit, the first cron after a deploy, test doubles,
  `vi.mock` with the API Worker, mixed line endings): `docs/notes/README.md`.

## 8. Names
Workers `ulak-api`, `ulak-admin`, `ulak-images`; D1 database `ulak`; R2 bucket `ulak-images`;
repository `Fabervant/Ulak`. Live hostnames and app ids: `private/brief.md`.
