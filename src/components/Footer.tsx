"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { copyToClipboard } from "@/lib/clipboard";
import { GithubMark, LinkedinMark } from "@/components/BrandIcons";

export function Footer() {
  const { locale, t } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      setCopied(true);
      showToast(t.toasts.emailCopied, "success");
      setTimeout(() => setCopied(false), 2200);
    } else {
      showToast(t.toasts.copyFailed, "info");
    }
  };

  return (
    <footer id="contact" className="px-4 pt-6 pb-12 sm:px-6 sm:pb-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-[#111318] px-6 py-12 text-white shadow-2xl transition-colors sm:px-12 sm:py-16 dark:border-white/15 dark:bg-gradient-to-br dark:from-[#1B2231] dark:via-[#161B26] dark:to-[#121620] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)]">
          {/* Subtle Top Rim Highlight (Dark Mode Studio Elevation) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent dark:block"
          />

          {/* Subtle Ambient Studio Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-3xl dark:h-80 dark:w-80 dark:bg-[#3B82F6]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#10B981]/15 blur-3xl dark:h-80 dark:w-80 dark:bg-[#10B981]/20"
          />

          <div className="relative max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-white/80 uppercase">
              <span className="h-2 w-2 rounded-full bg-brand-emerald" aria-hidden="true" />
              {t.footer.badge}
            </p>

            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
              {t.footer.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              {t.footer.subtitle}
            </p>

            {/* Primary Contact Triggers */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-transform hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.telegramCta}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? t.hero.ctaCopied : t.footer.emailCta}</span>
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Suy-Piseth-CV.pdf"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-transparent px-5 text-sm font-semibold text-white/85 transition-colors hover:border-white/30 hover:text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.cvCta}</span>
              </a>
            </div>
          </div>

          {/* Footer Bottom Meta & Social Links */}
          <div className="relative mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-white/60 sm:text-sm">
              © 2026 {locale === "km" ? PROFILE.khmerName : PROFILE.fullName} (
              <span className="font-mono text-white/80">{PROFILE.brand}</span>).{" "}
              {t.footer.copyright}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-white/75 sm:text-sm">
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Telegram</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <GithubMark className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <LinkedinMark className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
