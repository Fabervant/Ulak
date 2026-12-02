import { html, raw } from "hono/html";
import type { HtmlEscapedString } from "hono/utils/html";

export const CSS = `
body{font:14px/1.45 system-ui,sans-serif;margin:0;background:#f6f7f9;color:#1c1f24}
header{background:#1f2a3a;color:#fff;padding:.6rem 1rem;display:flex;flex-wrap:wrap;gap:1rem;align-items:center}
header a{color:#fff;text-decoration:none} main{max-width:64rem;margin:1rem auto;padding:0 1rem}
table{width:100%;border-collapse:collapse;background:#fff} td,th{padding:.45rem .6rem;border-bottom:1px solid #e3e6ea;text-align:left;vertical-align:top}
pre{white-space:pre-wrap;word-break:break-word;background:#fff;border:1px solid #e3e6ea;padding:.6rem}
.badge{display:inline-block;padding:.1rem .45rem;border-radius:.6rem;background:#e3e6ea;font-size:12px}
.pending{background:#ffe8a3} form.inline{display:inline} textarea,input,select{font:inherit;width:100%;box-sizing:border-box;margin:.2rem 0 .6rem}
.narrow{width:auto} button{font:inherit;padding:.35rem .8rem} .apps a{margin-right:.8rem} .warn{color:#8a1c1c} code{user-select:all}
a.button{display:inline-block;padding:.35rem .8rem;border:1px solid #8f959e;border-radius:3px;background:#f0f1f3;color:#1c1f24;text-decoration:none} a.button.warn{color:#8a1c1c}
.dialog{display:none;position:fixed;inset:0;z-index:10;padding:1rem;align-items:center;justify-content:center;background:rgba(20,26,36,.45);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.dialog:target{display:flex} .dialog .box{position:relative;z-index:1;background:#fff;color:#1c1f24;border-radius:.5rem;padding:1.2rem 2.4rem 1.2rem 1.2rem;width:100%;max-width:28rem;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.dialog .backdrop{position:absolute;inset:0} .dialog .close{position:absolute;top:.4rem;right:.6rem;font-size:1.4rem;line-height:1;color:#1c1f24;text-decoration:none}
.dialog .actions{display:flex;gap:1rem;align-items:center;justify-content:flex-end} .dialog .actions a{color:#1c1f24;text-decoration:underline}
.dialog .key{display:flex;gap:.5rem;align-items:stretch} .dialog .key pre{flex:1;margin:0} .dialog .key button{display:flex;gap:.3rem;align-items:center;white-space:nowrap}
`;

/** The one script the panel runs: the copy button of a shown-once key. The CSP allows it by its hash alone. */
export const COPY_SCRIPT = `for(const b of document.querySelectorAll("button[data-copy]"))b.addEventListener("click",()=>navigator.clipboard.writeText(document.getElementById(b.dataset.copy).textContent).then(()=>{b.lastChild.textContent=" Copied"}));`;
let copyHash: Promise<string> | undefined;
export const copyScriptHash = () =>
  (copyHash ??= crypto.subtle.digest("SHA-256", new TextEncoder().encode(COPY_SCRIPT)).then((d) => btoa(String.fromCharCode(...new Uint8Array(d)))));

const COPY_ICON = html`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>`;

/** Our pop-up: over the dimmed, blurred page, an x at the top right, and a click outside the box closes it.
 *  Every close names a fragment nothing has, so the page keeps its scroll. */
const dialog = (id: string, inner: HtmlEscapedString | Promise<HtmlEscapedString>) =>
  html`<section class="dialog" id="${id}" role="dialog" aria-labelledby="${id}-q">
      <a class="backdrop" href="#_" aria-label="Close"></a>
      <div class="box"><a class="close" href="#_" aria-label="Close">&times;</a>${inner}</div>
    </section>`;

/** A shown-once key or token: the post that made it redirects to `#shown`, which opens this pop-up. */
export function keyDialog(title: string, note: string, key: string) {
  return html`${dialog(
      "shown",
      html`<p id="shown-q"><strong>${title}</strong></p>
        <p>${note}</p>
        <div class="key"><pre><code id="shown-key">${key}</code></pre><button type="button" data-copy="shown-key">${COPY_ICON}<span> Copy</span></button></div>
        <p class="warn">This is the last time this key is shown. Copy it now; it cannot be shown again.</p>`,
    )}
    <script>${raw(COPY_SCRIPT)}</script>`;
}

/** An action that destroys or cuts something off asks first: its button opens a dialog over the
 *  dimmed, blurred page, and only the dialog's own button posts. CSS `:target` opens it, since the
 *  CSP allows no script; Cancel targets a fragment nothing has, so the page keeps its scroll. `id` must be unique on the page. */
export function confirmAction(id: string, label: string, question: string, action: string, csrf: string) {
  return html`<a class="button warn" href="#${id}">${label}</a>
    ${dialog(
      id,
      html`<p id="${id}-q">${question}</p>
        <form class="actions" method="post" action="${action}">
          <input type="hidden" name="csrf" value="${csrf}" /><a href="#_">Cancel</a><button class="warn">${label}</button>
        </form>`,
    )}`;
}

export function layout(title: string, body: HtmlEscapedString | Promise<HtmlEscapedString>, csrf: string): HtmlEscapedString | Promise<HtmlEscapedString> {
  return html`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>${title} · Ulak</title>
        <style>
          ${CSS}
        </style>
      </head>
      <body>
        <header>
          <strong>Ulak</strong><a href="/">Messages</a><a href="/outbox">Outbox</a><a href="/legal">Legal</a><a href="/apps">Apps</a><a href="/tokens">Tokens</a>
          <form class="inline" method="post" action="/auth/logout" style="margin-left:auto">
            <input type="hidden" name="csrf" value="${csrf}" /><button>Sign out</button>
          </form>
          ${confirmAction("confirm-logout-all", "Sign out everywhere", "Sign out on every device, this one included?", "/auth/logout-all", csrf)}
        </header>
        <main>${body}</main>
      </body>
    </html>`;
}
