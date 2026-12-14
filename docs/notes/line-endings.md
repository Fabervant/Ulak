# Line endings

Most files are LF; some are CRLF (14 on 2026-11-15, three of them in `docs/`): read which with `git ls-files --eol`, never from a list. Write bytes, keep each file's own ending, and check `git diff --stat` for whole-file churn before committing.
