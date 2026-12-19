# Completed tasks

## Session 40 — 2026-12-19

- **False "down" alarms fixed and live (`a7af4e1`):** the status check went red the moment a message passed its retention, though the cleanup is hourly; it now goes red 90 minutes after a message or an unclaimed image falls due. Two tests failed first, then 566 of 566 passed; CI success. Admin Worker deployed on his S40 "yes" to "Shall I deploy the status check fix to Ulak's live admin panel?"; read back live (200, the renamed field). Record: `docs/releases/2026-12-19-a7af4e1.md`.
- **Empty image store explained:** the 90-day rule deleted the first test messages. The operations project confirmed it from the backup: the image dated 20 Sep 07:35 UTC, the third alarm began 19 Dec 07:39. Its copy job now accepts an empty store.
- **His order to check every Cockpit list:** done against the live service, the code and the other projects' files; nothing could be closed, three missing lines added to the to-do list, and stale facts corrected.
- **A client's player-feedback question answered by letter (five points):** no new feature needed. Open before it builds: how he reads ten languages, and its own legal check for players aged 13 to 17.
- Not done: whether the first client still wants owner notices (asked by letter); phase 2 still waits on his mail forward test.

## Session 39 — 2026-12-17

- **Three operations-project letters settled (`09fb7e0`):** `docs/BRIEF.md` Release now sends each release, and anything with the same effect, to `procedures/release.md` and `release_check.py` first, with the result in `docs/releases/<date>-<commit>.md`; it names `migrate:remote` and the three deploys, and four ways that reach people without a deploy (`wrangler secret put`, remote `d1 execute`, an app's send key or allowed origin in the admin, the privacy-statement template). `.githooks/pre-push` uses `C:/fabervant/CompanyKnowledge/tools` (T1); the letter said no old path was left, it was, and the operations project agreed. Run: the hook's dry run and the real push, all picked tests passed (40 s); CI success on `09fb7e0`.
- **Cost record:** with the operations project's fixed writer (its S486 letter) `docs/task-cost-history.md` rewritten and committed; `test/docs.test.ts` 163 passed, no private names in it. S38's known problem closed.
- Not done: the owner's order to check every list on the Cockpit panel (letter of 2026-12-15) not yet worked on.

## Session 38 — 2026-12-14

- **R53 backup line in the privacy template, by our own legal reading (legal-research procedure; a fresh helper as the second look, twice):** `docs/privacy-statement.md` gains "Backup copies": daily encrypted copies on `{{BACKUP_LOCATION}}`, deleted data gone within 32 days while copying succeeds, nothing erased before a newer copy is checked, a restore deletes again; the "deleted at that moment / at once" lines and "Where" point to it; `docs/self-hosting.md` explains the placeholder (`d421c83`). The planned "kept up to 30 days" was short: images reach about day 32, D1 copies about day 31 (the operations project's `scripts/m_backup_pull.py:296, 317-321, 448-475`). KVKK art. 5(2)(f) and 12(1) read from mevzuat.gov.tr 1.5.6698.pdf this session. The restore promise is a manual duty, recorded in `private/brief.md`.
- Letter to the operations project (`2026-12-14-ulak-s38-r53-backup-line-in-privacy-statement-two-findings.md`): 32 not 30 in its sources note; stale runbook line on Telegram alerts; erasure only on a proven run; its wrap-up cost tool writes names of the vendor and other projects into Ulak's public `docs/task-cost-history.md`.
- Not done: `docs/task-cost-history.md` left uncommitted (fails `test/docs.test.ts:81`, public-repo hygiene) until the operations project answers. `npm test`: 560 passed, 1 failed, the failure that file alone.

## Session 37 — 2026-12-14

- **Move to the new setup (the operations project's S485 letter; his S462 and S485):** the old brief became `docs/BRIEF.md` (adds Goal, Release, and the no-agent-reads-message-text rule in Decisions with its source); notes moved to `docs/notes/` (public) and the git-ignored `private/notes/` (what names clients, hostnames, ids or the vendor); the to-do and put-off lists moved to `TASKS.md`, the state to `STATE.md`; no item dropped, the move check prints "all there". The short session file, `STATE.md` and `TASKS.md` are git-ignored: the session file's required first line names another of the operator's projects. `ops/additions.json`, `skipped_issues.md` and `autoMemoryDirectory` removed; `test-impact.json` lists the three new files as none; the hygiene test's comment points at the brief. Lines that sent work to the closed legal adviser now name it Ulak's own work.

## Session 36 — 2026-12-09

- **Brief test gaps (the operations project's S455 letter, roadmap R37), all eight fixed:** `CLAUDE.md` section 5 now says a live probe app is the owner's call and asks first; `/v1/notify` added to `docs/client-contract.md` (section Owner notices, endpoint table) and the brief points at `docs/spec.md` section 14; the brief gains CI's steps, the `mcp/` test command, the run-every-test rule and the picker's STALE MAP, the two live-mail preconditions, and two mail traps (7-day idempotency vs `retention_days` under 7; addresses compare trimmed and lower-cased only).
- **Private brief:** the second client's full hold (list order, DELETE answer, poll floor; the first client told too); who waits on whom; live versions read 2026-12-09: all three Workers run commit `9ef9bb8`, `main` ahead by `185f5ca` (not deployed); no app holds a send key (read live); the uptime monitor on the admin status path.
- **Records:** `docs/spec.md` intro no longer says the assistant reads messages; `memory/todo.md` outside waits filled; memory live-state and index lines corrected; `ops/additions.json` gains the fact entry.
- Letters: the operations project answered in one line; its S455 letter archived. Not done: the backup line to Counsel (next session).

## Session 35 — 2026-12-09

- **Project brief (roadmap R27, R46):** `CLAUDE.md` rewritten as the brief: what Ulak is, where the client contract and specs are, run/test/release/check, Decisions sorted (no end-user accounts S13, Google-only admin S27, external communication S11, footer and quality-score line skipped while no public screen, owner operations S274), invariants and traps. State, goal, the client list (four apps), hostnames and identifiers moved to the git-ignored `private/brief.md`, which `CLAUDE.md` imports, because the repository is public; `.gitignore` gains `private/`. The public-repository name test caught one line and it was reworded.
- **Letters:** the operations project told in one line that the brief is written; its S452 letter (first R53 copy and restore check passed) archived.
- **Additions register:** `ops/additions.json` created; the brief rewrite is entered as the roadmap's, not an agent rule.
- **Not done:** the privacy-template backup line to Counsel, now unblocked; the next session's first item.

## Session 34 — 2026-12-09

- **R53 backup of D1 and R2 (the operations project runs it):** answered its plan by letter: the copy may run now,
  and the legal adviser reviews the privacy-template line ("encrypted backup copies, kept up to 30 days") after the
  first copy. No deletion log. The SELECT dump should carry `d1_migrations` and every CREATE from `sqlite_master`;
  the schema has no BLOB columns or triggers (migrations 0001-0008). `memory/todo.md` R53 line updated.
- **[K24] old scratch in tmp/ cleared:** owner S34: "you may clear the old scratch files". 263 files (old logs, a
  commit message, an admin-panel screenshot, its render scripts and a throwaway browser profile) moved through
  safe_delete.py to the restorable holding folder. Kept per his S21 answer: `tmp/s20/test_mail.py` and
  `tmp/comms-research.md`.
- **Not finished:** the backup copy waits on the owner's two read-only Cloudflare tokens.
- No code changed.

## Session 33 — 2026-12-08

- **[K23] done (`185f5ca`):** `CLEARED` exported from `src/core/mail/outbox.ts`; `webhook.ts` uses it instead of its
  own copy. New test (`test/mail.test.ts`, "every event clears the same columns...") fills every listed column and
  checks all four event types empty them; red on a copy missing one column. A bounce fixture in the same file held a
  drifted copy (no `next_attempt_at`); it uses the shared list now.
- **Legal ruling, the assistant reads no public text (`e137185`, `7014e42`):** the MCP read tools return only an
  allow-list (`mcp/src/view.ts`: app, version, platform, locale, status, dates, error flag, reply and image counts),
  test red when `message` is allowed. The bridge was configured nowhere on the operator's PC, so nothing had been
  flowing. Spec section 12, the communication spec's section 10 row (plus the reviewer's condition: no agent session
  reads message text from the panel, the database or an export) and the phase 2 gate list changed; the privacy
  template's "Why" now says a person reads and writes the reply and no AI service gets the message (reviewed and
  cleared before the change). Two client apps whose own pages still name the assistant were lettered.
- **Hygiene gap closed (`6a88437`):** `scripts/hygiene-manifest.mjs` also scans each changed file as every commit not
  yet on a remote left it; proven on a scratch branch (a name added then removed went red on the first commit).
- **CLAUDE.md:** the own-codebase line deleted; the global rules carry it (`d13539f`).
- **Test audit (operations S420 rule):** one test changed after going red (`3abc5a3`, image served bytes; cause proven in
  `docs/seam-audit.md`); no claim rests on a stand-in. Google sign-in and Telegram delivery have no automated test
  against the real services, only hand checks. List given to the owner in S33.
- **Backup (operations R53):** conditions sent and accepted: 30-day rolling encrypted copy of D1 and R2, legal
  documents alone up to their keep date, the hash-secret file included, restore scratch deleted the same day; copies
  stay on a disk inside the operator's PC. Operations runs it.
- **17 letters read, acted on, archived** (two live replies saved as letters); the rest needed nothing (no model
  choice, nothing sold, no counter, staff exemption from the test split with full runs 40-58 s).

## Session 32 — 2026-12-02

- **[K20] done:** his pick "Yes, make it now (Recommended)": a fourth notices-only app made on the live instance
  (retention 90, images off, no origins, no mail), read back live from the apps table; its unused message key in
  `.secrets/`. His three steps (notice key, owner-notices tick, key to the client) are on his Cockpit list.
- **Notices client finished:** he made the notice key, ticked the box and delivered the key; read back live
  (`notify_enabled` 1, notice key set). Its first notice (201, row in the notices table) reached his Telegram: he confirmed
  it in S32 (his words in the session record).
- **His order S32, admin keys:** "If an app doesn't have an existing key, that warning shouldn'T appear." and "when a new
  key is created, it should appear on a proper pop-up with a button with copy icon next to it, a reminder that this is
  the last time the key will be shown and a 'x' sign at the top right ... clicking outside of the pop-up also closes the
  pop-up." Done (`9ef9bb8`): first notice or send key posts without a question; shown-once keys and tokens open in the
  pop-up (x, outside click, copy button with icon, last-time reminder); every confirm pop-up gained the x and the outside
  click; the CSP allows one script, the copy button's, by its sha256. A test caught the template escaping the script.
  545 + 149 + 3 passed; rendered and screenshot locally. Deployed on his "Deploy now (Recommended)": admin 63a3083a
  (previous 64fcdced); live CSP hash matches the script, signed-out `/apps` redirects to sign-in, `/api` answers 401.
- **[K21] K232 dropped:** the operations project's S396 letter, his S395 yes.
- **Folder move (the operations project's S395 letter):** `.claude/settings.json` memory setting points at the new folder
  (`66ee16c`); the old folder held only an empty `memory` folder and was removed on his S32 word ("if not, please delete it").
- **One clean-up (the operations project's S397 letter), deleted or rewritten:**
  - memory/ulak-rate-limits-settled.md deleted: it rested only on "agent addition (unapproved)", revoked by his S385 words.
  - memory/todo.md [K21] K232 line deleted: dropped by the S396 letter (his S395 yes).
  - memory/todo.md mail-volume line deleted: both clients answered (one: volume uncounted and low; the other: none
    through Ulak); the remainder folded into the vendor credit line.
  - memory/todo.md legal lines: the legal reads now go to the new legal project (global CLAUDE.md); read 10 and the
    AI-assistant row handed to it by letter. Three company-internal waits moved from Outside waits to To do.
  - memory/ulak-privacy-vendor-values.md: the legal review goes to the legal project (global CLAUDE.md).
  - memory/ulak-own-project-questions-only.md: its "a checker offers his words" line deleted (LATER is gone, S396).
  - memory notes for credentials and the first two clients: the old folder path replaced by the new one.
  - Kept, unsure: every CLAUDE.md `## Decisions` bullet, skipped_issues.md (2 entries), the other notes. No runbooks exist.
- **Mailbox:** 10 letters read, acted on, archived; the legal project lettered (phase 2 reads), operations told live.

## Earlier months

- [2026-11](completed_tasks/2026-11.md)
- [2026-10](completed_tasks/2026-10.md)
- [2026-09](completed_tasks/2026-09.md)
