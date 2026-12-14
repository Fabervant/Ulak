# Notes

Facts the code cannot show. This repository is public: notes that name the operator's clients, hostnames, ids,
credentials or mail vendor sit in the git-ignored `private/notes/` (live state and rollback bookmarks, credential files,
the four clients, the mail vendor, a parked idea of the owner's).

- [D1 parameter limit](d1-param-limit.md): over 100 binds refused live only; use slices
- [First cron after a deploy](first-cron-unreliable.md): the first scheduled run may not fire
- [Line endings](line-endings.md): mixed LF/CRLF; check the diff stat for churn
- [vi.mock and the API Worker](vi-mock-api-worker.md): resetModules and re-import the Worker
- [Check the tree after a crash](check-tree-after-crash.md): a killed mutation run can leave a mutant
- [Defects behind test doubles](test-double-defects.md): the seams are audited
- [Admin screenshots](admin-screenshots.md): local render plus headless Edge; one live look from him
- [Live-probe method](live-probe-method.md): throwaway app plus wrangler tail, leaves nothing behind
- [The owner's corrections](owner-corrections.md): his words, one line each
