# vi.mock and the API Worker

The test config's main module is the API Worker, loaded before a test file's `vi.mock` exists. Such a test must `vi.resetModules()` and import the Worker afresh (see `test/notice.test.ts`), or the real module runs.
