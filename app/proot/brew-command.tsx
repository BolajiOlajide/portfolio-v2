"use client";

import { useState } from "react";
import styles from "./proot.module.scss";

const COMMAND = "brew install --cask bolajiolajide/tap/proot";

export default function BrewCommand() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No clipboard access; the command is still there to select by hand.
    }
  };

  return (
    <div className={styles.brew}>
      <div className={styles.brewText}>
        <span className={styles.brewLabel}>Or with Homebrew</span>
        <code className={styles.brewCommand}>{COMMAND}</code>
      </div>
      <button type="button" className={styles.brewCopy} onClick={copy} aria-live="polite">
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
