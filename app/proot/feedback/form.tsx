"use client";

import { useState, type FormEvent } from "react";

import Label from "app/components/label";
import UnderlineLink from "app/components/underline-link";
import styles from "./feedback.module.scss";

type Props = { version: string; macos: string; mac: string };
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export default function FeedbackForm({ version, macos, mac }: Props) {
  const [state, setState] = useState<State>({ kind: "idle" });
  const system = [version && `Proot ${version}`, macos && `macOS ${macos}`, mac].filter(Boolean).join(" · ");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setState({ kind: "sending" });
    try {
      const response = await fetch("/api/proot-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: data.get("message"),
          email: data.get("email"),
          website: data.get("website"),
          version,
          macos,
          mac,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
      setState({ kind: "sent" });
    } catch (error) {
      setState({ kind: "error", message: error instanceof Error ? error.message : "Something went wrong." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className={styles.sent} role="status">
        <Label shape="circle">Sent</Label>
        <h2>Thank you.</h2>
        <p>
          It's on its way. If you left an email address, I'll reply there.{" "}
          <UnderlineLink href="/proot" tone="indigo" persistent>
            Back to Proot
          </UnderlineLink>
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <label className={styles.field}>
        <Label shape="square">What's on your mind?</Label>
        <textarea
          name="message"
          required
          minLength={3}
          maxLength={5000}
          rows={7}
          placeholder="What happened, what you expected, or what you'd like Proot to do."
        />
      </label>

      <label className={styles.field}>
        <Label shape="triangle">Your email (optional)</Label>
        <input type="email" name="email" autoComplete="email" placeholder="Only if you'd like a reply" />
      </label>

      {/* Hidden from people; bots fill it in and get quietly ignored. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className={styles.trap} aria-hidden="true" />

      {system && (
        <p className={styles.system}>
          Sent along so I can reproduce problems: <span>{system}</span>
        </p>
      )}

      {state.kind === "error" && (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
