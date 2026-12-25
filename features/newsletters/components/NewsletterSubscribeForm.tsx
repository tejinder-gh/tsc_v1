"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";
import { interestMessage, registerInterest } from "../domain/register-interest";

export interface NewsletterSubscribeFormProps {
  newsletterSlug: string;
  newsletterName: string;
  buttonLabel?: string;
  placeholder?: string;
  sourceContext?: string;
}

export function NewsletterSubscribeForm({
  newsletterSlug,
  newsletterName,
  buttonLabel = "Register interest",
  placeholder = "Enter your work email...",
  sourceContext = "newsletter-page",
}: NewsletterSubscribeFormProps) {
  const [email, setEmail] = useState("");
  const [botField, setBotField] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState({ title: "", body: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email?.includes("@")) {
      setErrorMessage("Please provide a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const result = await registerInterest({
      email,
      slugs: [newsletterSlug],
      sourceContext,
      botField, // Honeypot
    });

    if (result.registered.length === 0) {
      setStatus("error");
      setErrorMessage(result.error ?? "Something went wrong. Please try again.");
      return;
    }

    setSuccess(interestMessage(result, () => newsletterName));
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 p-4 rounded-[6px] bg-[var(--tsc-surface)] border border-[var(--tsc-line)] text-xs font-mono">
        <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[var(--tsc-positive)]" />
        <div>
          <p className="font-semibold text-sm text-[var(--tsc-ink)]">{success.title}</p>
          <p className="text-xs text-[var(--tsc-muted)] mt-0.5">{success.body}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 font-geist">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="botField"
          value={botField}
          onChange={(e) => setBotField(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-white px-3.5 py-2.5 rounded-[6px] border border-[var(--tsc-line-strong)] text-[var(--tsc-ink)] text-sm placeholder-[var(--tsc-muted)] focus:outline-none focus:border-[var(--tsc-ink)] focus:ring-1 focus:ring-[var(--tsc-ink)]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[6px] bg-[var(--tsc-ink)] hover:opacity-90 text-[var(--tsc-paper)] text-xs font-mono font-medium transition-all disabled:opacity-50 select-none cursor-pointer"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>{buttonLabel}</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {status === "error" && <p className="text-xs font-mono text-red-600">{errorMessage}</p>}
      <p className="text-[11px] font-mono text-[var(--tsc-muted)]">
        Your email goes to our team, so we know who wants this briefing. To be removed, write to{" "}
        {site.email}.
      </p>
    </form>
  );
}
