"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const isTerminal = language === "bash" || language === "shell" || language === "terminal";

  async function copyToClipboard() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="my-6 overflow-hidden rounded-md border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-3 py-2 sm:px-4">
        <span className="font-mono text-xs text-muted-foreground">{language || "Text"}</span>
        <button
          type="button"
          onClick={copyToClipboard}
          aria-label={copied ? "Copied" : "Copy code"}
          className="flex cursor-pointer items-center gap-1.5 rounded px-2 py-1.5 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="overflow-x-auto px-3 py-4 sm:px-4">
        <pre className="w-max min-w-full text-sm leading-relaxed">
          <code>
            {code.split("\n").map((line, index) => (
              <span key={index} className="flex">
                <span aria-hidden="true" className="mr-3 w-7 shrink-0 select-none text-right text-muted-foreground">
                  {index + 1}
                </span>
                <span>
                  {isTerminal && line.startsWith("$") ? (
                    <><span className="text-primary">$</span>{line.slice(1)}</>
                  ) : isTerminal && line.startsWith("#") ? (
                    <span className="text-muted-foreground">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
