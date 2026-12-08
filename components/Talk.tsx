"use client";

import { useState } from "react";

type Props = {
  accessKey: string;
  email: string;
  label: string;
  always?: boolean; // show the note without a button to open it
  children?: React.ReactNode;
};

const TOPICS = [
  { name: "I'm hiring", hint: "What you're building, and what you need from an engineer." },
  { name: "Contract work", hint: "What needs building, and by when." },
  { name: "Something else", hint: "Say anything." },
];

type Status = "idle" | "sending" | "sent" | "error";

export function Talk({ accessKey, email, label, always = false, children }: Props) {
  const [open, setOpen] = useState(always);
  const [topic, setTopic] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [replyTo, setReplyTo] = useState("");

  const mail = `mailto:${email}`;

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const from = String(data.get("email") ?? "");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio: ${TOPICS[topic].name}`,
          from_name: "Portfolio site",
          email: from,
          message: String(data.get("message") ?? ""),
          botcheck: data.get("botcheck") ? "on" : "",
        }),
      });
      const body = await res.json();
      if (!body.success) throw new Error("rejected");
      setReplyTo(from);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  // No key yet: fall back to a plain email link.
  if (!accessKey) {
    return (
      <div className="ask">
        <a className="button" href={mail}>
          {label}
        </a>
        {children}
      </div>
    );
  }

  const note =
    status === "sent" ? (
      <p className="note sent" role="status">
        Sent. I&apos;ll write back to {replyTo}.
      </p>
    ) : (
      <form className="note" onSubmit={send}>
        <div className="topics">
          {TOPICS.map((t, i) => (
            <button key={t.name} type="button" aria-pressed={i === topic} onClick={() => setTopic(i)}>
              {t.name}
            </button>
          ))}
        </div>
        <textarea name="message" aria-label="Your message" placeholder={TOPICS[topic].hint} rows={4} maxLength={4000} required autoFocus={!always} />
        <input className="trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="note-foot">
          <input type="email" name="email" aria-label="Your email" placeholder="Your email, so I can reply" autoComplete="email" required />
          <button className="button" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </div>
        {status === "error" && (
          <p className="note-error" role="alert">
            That didn&apos;t send. Email me at <a href={mail}>{email}</a> and I&apos;ll get it.
          </p>
        )}
      </form>
    );

  if (always) {
    return (
      <>
        {note}
        <div className="ask">{children}</div>
      </>
    );
  }

  return (
    <>
      <div className="ask">
        <button className="button" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : label}
        </button>
        {children}
      </div>
      {open && note}
    </>
  );
}
