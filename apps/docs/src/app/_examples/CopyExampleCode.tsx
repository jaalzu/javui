"use client";

import { useState, type MouseEvent } from "react";
import { CheckIcon, CopyIcon } from "@/icons";
import styles from "./Examples.module.css";

export function CopyExampleCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className={styles.exampleCodeCopy}
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy code"}
    >
      {copied ? <CheckIcon size="sm" /> : <CopyIcon size="sm" />}
    </button>
  );
}
