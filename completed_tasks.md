# Completed tasks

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
