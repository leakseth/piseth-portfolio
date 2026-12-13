"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, ExternalLink, Send, X } from "lucide-react";
import { PROFILE, type ProjectItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { locale, t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);

    // Safari / fallback light-dismiss when native closedby="any" is unsupported
    const supportsClosedBy = "closedBy" in HTMLDialogElement.prototype;
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("click", handleBackdropClick);
      }
    };
  }, [onClose]);

  const content = project ? project[locale] : null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="case-study-title"
      className="studio-dialog studio-drawer m-0 ml-auto h-dvh w-full max-w-2xl"
    >
      {project && content ? (
        <div className="flex h-full flex-col overflow-hidden border-l border-line bg-card shadow-2xl sm:rounded-l-3xl">
          {/* Sticky Header */}
          <div className="flex items-start justify-between gap-4 border-b border-line bg-card/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
            <div>
              <p className="font-mono text-xs font-semibold text-brand-blue">
                {content.category} · {project.year}
              </p>
              <h2
                id="case-study-title"
                className="mt-1 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
              >
                {content.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t.work.caseStudy.close}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-subtle text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            <div className="overflow-hidden rounded-2xl border border-line bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={content.title}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {content.summary}
            </p>

            {/* Project Metadata Strip */}
            <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-line bg-subtle p-4 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  {t.work.caseStudy.client}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                  {content.client}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  {t.work.caseStudy.role}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                  {content.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-ink-muted uppercase">
                  {t.work.caseStudy.duration}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                  {content.duration}
                </dd>
              </div>
            </dl>

            {/* Impact Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {content.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-line bg-card p-3.5 text-center shadow-xs"
                >
                  <p className="font-display text-lg font-extrabold text-ink sm:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-secondary">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Challenge */}
            <div>
              <h3 className="font-display text-sm font-bold tracking-tight text-ink uppercase">
                {t.work.caseStudy.challenge}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {content.challenge}
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="font-display text-sm font-bold tracking-tight text-ink uppercase">
                {t.work.caseStudy.solution}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {content.solution}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            <div>
              <h3 className="font-display text-sm font-bold tracking-tight text-ink uppercase">
                {t.work.caseStudy.highlights}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {content.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <h3 className="font-display text-sm font-bold tracking-tight text-ink uppercase">
                {t.work.caseStudy.techStack}
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-subtle px-3 py-1 font-mono text-xs font-medium text-ink"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div className="flex flex-wrap items-center gap-3 border-t border-line bg-subtle px-5 py-4 sm:px-7">
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand-blue px-5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.work.caseStudy.discussTelegram}</span>
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-card px-5 text-sm font-semibold text-ink transition-colors hover:border-line-strong hover:bg-muted"
            >
              <span>{t.work.caseStudy.viewGithub}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
