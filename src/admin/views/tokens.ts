import { html } from "hono/html";
import type { AdminTokenRow } from "../../core/auth/admintoken";
import { confirmAction, keyDialog } from "./layout";

export function tokensView(tokens: AdminTokenRow[], csrf: string, created?: { name: string; token: string }) {
  return html`${created ? keyDialog(`Token ${created.name}`, "Put it where it will live: the admin API or the MCP server's config.", created.token) : ""}
    <table>
      <tr><th>name</th><th>created</th><th>last used</th><th>revoked</th><th></th></tr>
      ${tokens.map(
        (t) => html`<tr>
          <td>${t.name}</td>
          <td>${t.created_at}</td>
          <td>${t.last_used_at ?? "-"}</td>
          <td>${t.revoked_at ?? "-"}</td>
          <td>
            ${t.revoked_at
              ? ""
              : confirmAction(`revoke-${t.id}`, "Revoke", `Revoke the token ${t.name}? Whatever uses it loses access at once.`, `/tokens/${t.id}/revoke`, csrf)}
          </td>
        </tr>`,
      )}
    </table>
    <h3>New token</h3>
    <p>For the admin API and the MCP server. Full admin scope. Sign out everywhere does not revoke these: when a device is lost, revoke its token here too.</p>
    <form method="post" action="/tokens" autocomplete="off">
      <input type="hidden" name="csrf" value="${csrf}" />
      <input name="name" required placeholder="where it will live, e.g. laptop" />
      <button>Create</button>
    </form>`;
}
