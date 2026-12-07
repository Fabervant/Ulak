/** What the assistant may see of a message: nothing the sender wrote or can be reached by. The text,
 *  context, contact address, account reference, error text, images and replies stay on the admin
 *  surface; a field the API adds later stays out until it is named here. Legal ground: no personal text
 *  of the public goes to the assistant's vendor abroad (docs/specs/2026-10-24-communication-service.md,
 *  section 10). */
const SHOWN = ["id", "app", "app_version", "app_build", "platform", "locale", "status", "received_at", "last_activity_at"] as const;

const count = (v: unknown): number => (Array.isArray(v) ? v.length : 0);

export function assistantView(m: unknown): Record<string, unknown> {
  const r = (m ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of SHOWN) if (k in r) out[k] = r[k];
  out.has_error = "has_error" in r ? !!r.has_error : !!r.last_error;
  out.reply_count = typeof r.reply_count === "number" ? r.reply_count : count(r.replies);
  out.image_count = typeof r.image_count === "number" ? r.image_count : count(r.images);
  return out;
}
