import { useId, useState } from "react";
import { site } from "../data/content.js";

const field =
  "w-full border-0 border-b border-hairline bg-transparent px-0 py-2.5 text-[15px] text-ink " +
  "placeholder:text-muted outline-none transition-colors focus:border-ink";

/**
 * Collapsed by default: a muted one-liner. Opens into a minimal form
 * (underlined fields, pill button) that posts to Web3Forms.
 */
export function QuickNote({ accessKey, prompt, toggle, success }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const id = useId();

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (data.botcheck) return; // honeypot
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New note from ${data.name || "your portfolio"}`,
          from_name: "Portfolio",
          ...data,
        }),
      });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mt-6">
      <p className="m-0 text-[14px] text-muted">
        {prompt}{" "}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[14px] text-ink underline decoration-underline underline-offset-3 hover:decoration-ink"
        >
          {toggle}
        </button>{" "}
        <span
          aria-hidden="true"
          className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          ↓
        </span>
      </p>

      {/* 0fr → 1fr grid trick: smooth height animation without measuring. */}
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          {status === "sent" ? (
            <p className="m-0 pt-5 text-[15px]">{success}</p>
          ) : (
            <form onSubmit={onSubmit} className="flex max-w-[460px] flex-col gap-2 pt-3">
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <label className="sr-only" htmlFor={`${id}-name`}>Name</label>
              <input id={`${id}-name`} name="name" placeholder="Your name" autoComplete="name" className={field} />
              <label className="sr-only" htmlFor={`${id}-contact`}>Email or handle</label>
              <input
                id={`${id}-contact`}
                name="contact"
                required
                placeholder="Email or @handle to reply to"
                className={field}
              />
              <label className="sr-only" htmlFor={`${id}-message`}>Message</label>
              <textarea
                id={`${id}-message`}
                name="message"
                required
                rows={3}
                placeholder="What are you building?"
                className={`${field} resize-none`}
              />
              <div className="mt-3 flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-10 cursor-pointer items-center rounded-[999px] border-0 bg-ink px-5 font-[inherit] text-[14px] font-medium text-paper disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send"}
                </button>
                {status === "error" && (
                  <span className="text-[13px] text-muted">
                    Didn’t go through. Try{" "}
                    <a href={`mailto:${site.email}`} className="text-ink underline decoration-underline underline-offset-3">
                      email
                    </a>
                    .
                  </span>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
