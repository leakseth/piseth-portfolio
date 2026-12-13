"use client";

import { ArrowRight, Code2, Compass, Rocket } from "lucide-react";
import { EDUCATION, EXPERIENCES, WORK_PROCESS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const PROCESS_ICONS = {
  compass: Compass,
  code: Code2,
  rocket: Rocket,
} as const;

export function ExperienceProcess() {
  const { locale, t } = useLanguage();

  return (
    <section id="experience" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Cardless Minimalist 2-Column Vertical Timeline (Experience + Education) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Column: EXPERIENCE */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">
              {t.experience.expEyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
              {t.experience.expTitle}
            </h2>

            <ol className="mt-8 border-l border-neutral-200 dark:border-neutral-800 space-y-8">
              {EXPERIENCES.map((exp) => {
                const content = exp[locale];
                return (
                  <li key={exp.id} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 -left-[5.5px] h-2.5 w-2.5 rounded-full ${
                        exp.current
                          ? "bg-brand-emerald ring-4 ring-brand-emerald/20"
                          : "bg-neutral-400 dark:bg-neutral-600"
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-secondary">
                        {exp.period}
                      </span>
                      {exp.current ? (
                        <span className="rounded-full bg-brand-emerald/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-emerald">
                          {t.experience.presentBadge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {content.role}
                    </h3>

                    <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                      {content.company} · {content.location}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {content.summary}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {content.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-blue"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Column: EDUCATION */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-emerald uppercase">
              {t.experience.eduEyebrow}
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
              {t.experience.eduTitle}
            </h2>

            <ol className="mt-8 border-l border-neutral-200 dark:border-neutral-800 space-y-8">
              {EDUCATION.map((edu) => {
                const content = edu[locale];
                return (
                  <li key={edu.id} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1.5 -left-[5.5px] h-2.5 w-2.5 rounded-full ${
                        edu.current
                          ? "bg-brand-blue ring-4 ring-brand-blue/20"
                          : "bg-neutral-400 dark:bg-neutral-600"
                      }`}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink-secondary">
                        {edu.period === "Completed"
                          ? t.experience.completedBadge
                          : edu.period}
                      </span>
                      {edu.current ? (
                        <span className="rounded-full bg-brand-blue/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-blue">
                          {t.experience.presentBadge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {content.degree}
                    </h3>

                    <p className="mt-0.5 text-sm font-medium italic text-ink-secondary">
                      {content.institution}
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {content.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* 3-Step Work Process Timeline Strip */}
        <div className="mt-16 border-t border-line pt-14 sm:mt-20 sm:pt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-emerald uppercase">
                {t.experience.processEyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {t.experience.processTitle}
              </h3>
            </div>
          </div>

          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {WORK_PROCESS.map((item, idx) => {
              const Icon = PROCESS_ICONS[item.icon];
              const content = item[locale];
              return (
                <li
                  key={item.step}
                  className="studio-card relative flex flex-col justify-between rounded-3xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-line bg-subtle text-brand-blue">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-ink-muted">
                          {item.step}
                        </span>
                        {idx < WORK_PROCESS.length - 1 ? (
                          <ArrowRight
                            className="hidden h-4 w-4 text-ink-muted md:inline-block"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                    </div>

                    <h4 className="mt-5 font-display text-lg font-bold text-ink">
                      {content.title}
                    </h4>
                    <p className="font-mono text-xs font-medium text-brand-blue">
                      {content.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {content.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
