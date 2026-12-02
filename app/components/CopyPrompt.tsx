"use client";

import { useState } from "react";

declare global {
  interface Window {
    /** CrispStats, loaded in the root layout: call it to send a custom event. */
    crispstats?: ((name: string, props?: Record<string, unknown>) => void) & {
      id?: () => Promise<string | undefined>;
      identify?: (userId: string, traits?: Record<string, unknown> | null) => void;
    };
  }
}

/** Copy-to-clipboard button used inside PromptCard. */
export default function CopyPrompt({ text, title }: { text: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
      // CrispStats custom event, prompt title capped at 255 chars
      window.crispstats?.("copy_prompt", title ? { prompt: title.slice(0, 255) } : undefined);
    } catch {
      /* clipboard unavailable (e.g. non-secure context), ignore */
    }
  };

  return (
    <button type="button" className={`prompt-copy${copied ? " copied" : ""}`} onClick={copy}>
      {copied ? "✓ Copied" : "Copy prompt"}
    </button>
  );
}
