# Check the tree after a crash

A mutation script restores in `finally`, which a crash never reaches. Read the reviewer's script and count each mutant's old and new text in the tree; the suite alone may not catch it. Session 8 found `src/core/apps.ts` left mutated.
