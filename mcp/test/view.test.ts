import { describe, it, expect } from "vitest";
import { assistantView } from "../src/view.js";

// The shapes of GET /api/messages (one summary) and GET /api/messages/:id (src/admin/api.ts), each
// field holding something the sender could have written where the route has one.
const SENDER = "Ayşe Yılmaz, ayse@example.org, order 1234";
const summary = {
  id: "m1", app: "demo", app_version: "1.2.0", app_build: "42", platform: "ios", locale: "tr",
  user_ref: SENDER, status: "pending", received_at: "2026-12-08T00:00:00.000Z", last_activity_at: "2026-12-08T00:00:00.000Z",
  message: SENDER, has_error: true, reply_count: 2, image_count: 1,
};
const full = {
  id: "m1", app: "demo", app_version: "1.2.0", app_build: "42", platform: "ios", user_ref: SENDER, message: SENDER,
  client_ts: "2026-12-08T00:00:00.000Z", client_msg_id: SENDER, locale: "tr", last_error: SENDER, contact_email: "ayse@example.org",
  status: "pending", received_at: "2026-12-08T00:00:00.000Z", last_activity_at: "2026-12-08T00:00:00.000Z",
  notified_at: null, notify_error: SENDER, notify_attempts: 1, context: { note: SENDER },
  replies: [{ id: "r1", content: `Merhaba ${SENDER}` }, { id: "r2", content: "x" }],
  images: [{ id: "i1", url: `https://img.example.invalid/${SENDER}` }],
  some_field_added_later: SENDER,
};

describe("what the assistant sees of a message", () => {
  for (const [name, m] of [["a list summary", summary], ["a full message", full]] as const) {
    it(`${name} carries nothing the sender wrote`, () => {
      const v = assistantView(m);
      expect(JSON.stringify(v)).not.toMatch(/Ayşe|ayse@|1234/);
      expect(v).toEqual({
        id: "m1", app: "demo", app_version: "1.2.0", app_build: "42", platform: "ios", locale: "tr", status: "pending",
        received_at: "2026-12-08T00:00:00.000Z", last_activity_at: "2026-12-08T00:00:00.000Z",
        has_error: true, reply_count: 2, image_count: 1,
      });
    });
  }
});
