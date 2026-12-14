# Defects behind test doubles

Deploying Ulak on 2026-09-07 found four defects that 165 passing tests could not: each lived where
a test double differed from the real platform. An injected fetch hid a runtime rejection; a
config form was accepted but inert; a codec double stripped image metadata correctly while the
real codec did not. When a seam exists so a thing can be mocked, something must still exercise the
default that runs in production.

**Why:** a green suite over doubles measures the doubles, not the platform.

**How to apply:** the seams are audited as of 2026-09-08 — `docs/seam-audit.md` is the inventory
and `test/seams.test.ts` drives every production default. The audit found a fifth defect of the
same family and, in fixing it, a sixth trap: three implementations of the image service report one
undecodable file with three different numeric codes, so the fix keys on the shape of the error and
never on the number. When a platform value looks stable, probe the live system before encoding it.
See `live-probe-method.md`.
