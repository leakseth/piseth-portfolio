"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  Download,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useToast } from "@/context/ToastContext";
import { copyToClipboard } from "@/lib/clipboard";
import { GithubMark, LinkedinMark } from "@/components/BrandIcons";
import { InteractiveBrowserWindow } from "@/components/InteractiveBrowserWindow";

export function Hero() {
  const { locale, t } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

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
    <section
      id="top"
      className="relative px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Asymmetric Hero Grid: Left ~60% (7 cols), Right ~35-40% (5 cols) */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (60%) */}
          <div className="lg:col-span-7">
            {/* Status Availability Badge */}
            <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-semibold leading-snug text-ink shadow-xs sm:text-sm">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-brand-emerald opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-emerald" />
              </span>
              <span>{t.hero.availability}</span>
            </div>

            {/* Bold Editorial Headline */}
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {t.hero.headlineStart}{" "}
              <span className="text-brand-blue">{t.hero.headlineAccent}</span>
            </h1>

            {/* Concise Value-Driven Bio */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t.hero.bio}
            </p>

            {/* Primary Touch-Friendly CTA Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-card shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95"
              >
                <span>{t.hero.ctaWork}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-blue px-6 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:opacity-95"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaTelegram}</span>
              </a>
            </div>

            {/* Secondary Action Row: Copy Email, Download CV, GitHub, LinkedIn */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-muted/60 sm:text-sm"
              >
                {copied ? (
                  <Check
                    className="h-3.5 w-3.5 text-brand-emerald"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
                )}
                <span>{copied ? t.hero.ctaCopied : t.hero.ctaCopyEmail}</span>
              </button>

              <a
                href={PROFILE.resumeUrl}
                download="Suy-Piseth-CV.pdf"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-xs font-semibold text-ink transition-colors hover:border-line-strong hover:bg-muted/60 sm:text-sm"
              >
                <Download
                  className="h-3.5 w-3.5 text-ink-secondary"
                  aria-hidden="true"
                />
                <span>{t.hero.ctaDownloadCv}</span>
              </a>

              <div className="inline-flex items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                >
                  <GithubMark className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                >
                  <LinkedinMark className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (~35%): Developer Portrait Card with Subtle Tilt */}
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="studio-card relative rounded-3xl p-3 transition-transform duration-300 motion-safe:lg:rotate-1 motion-safe:hover:rotate-0">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.25rem] bg-muted">
                {!portraitFailed ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={PROFILE.profileImage}
                    alt={`${PROFILE.fullName} — ${PROFILE.role}`}
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* Graceful High-Craft Studio Portrait Fallback until /public/images/profile.jpg is added */
                  <div className="studio-grid-bg relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#EAEAE4] via-[#F7F7F3] to-[#DCE7FF] p-6 dark:from-[#1B202A] dark:via-[#14171D] dark:to-[#13213D]">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-line bg-card/85 px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary backdrop-blur-sm">
                        {PROFILE.brand}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-blue">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {PROFILE.yearsExperience[locale]}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-line-strong bg-card font-display text-3xl font-extrabold tracking-tight text-ink shadow-md">
                        SP
                      </div>
                      <p className="mt-4 font-display text-xl font-bold text-ink">
                        {locale === "km" ? PROFILE.khmerName : PROFILE.fullName}
                      </p>
                      <p className="mt-1 text-xs font-medium text-ink-secondary">
                        {t.hero.portraitRole}
                      </p>
                      <p className="mt-3 rounded-full border border-dashed border-line-strong bg-card/70 px-3 py-1 font-mono text-[10px] text-ink-muted">
                        {t.hero.portraitHint}
                      </p>
                    </div>

                    <div className="h-8" />
                  </div>
                )}

                {/* Floating Location Pill Badge */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/25 bg-card/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue/12 text-brand-blue">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold leading-tight text-ink">
                        {t.hero.basedIn}
                      </p>
                      <p className="font-mono text-[10px] text-ink-secondary">
                        {PROFILE.utcLabel} · {PROFILE.yearsExperience[locale]}
                      </p>
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-brand-emerald" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Anchor: Interactive Browser Window Card */}
        <div className="mt-12 sm:mt-16">
          <InteractiveBrowserWindow />
        </div>
      </div>
    </section>
  );
}
