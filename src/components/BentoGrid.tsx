"use client";

import { useEffect, useState } from "react";
import {
  Layers,
  ShieldCheck,
  SlidersVertical,
  Sparkles,
  Zap,
} from "lucide-react";
import { PROFILE, STACK_GROUPS, type StackGroup } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

type WidgetMode = "studio" | "edge" | "typesafe";
type StackFilter = StackGroup["id"];

const STACK_CATEGORY_DOT: Record<StackGroup["id"], string> = {
  backend: "bg-emerald-500",
  frontend: "bg-blue-500",
  databases: "bg-purple-500",
  deploy: "bg-amber-500",
};

function formatPhnomPenhTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function BentoGrid() {
  const { locale, t } = useLanguage();
  const [timeString, setTimeString] = useState<string | null>(null);
  const [widgetMode, setWidgetMode] = useState<WidgetMode>("studio");
  const [stackFilter, setStackFilter] = useState<StackFilter>("backend");
  const [deskImgFailed, setDeskImgFailed] = useState(false);

  useEffect(() => {
    const tick = () => setTimeString(formatPhnomPenhTime());
    const initial = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const cycleWidgetMode = () => {
    setWidgetMode((prev) =>
      prev === "studio" ? "edge" : prev === "edge" ? "typesafe" : "studio"
    );
  };

  const widgetStateConfig = {
    studio: {
      icon: Sparkles,
      title: t.bento.widgetStates.studio.title,
      desc: t.bento.widgetStates.studio.desc,
      iconBoxClass: "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/25",
      trayRingClass: "border-line hover:border-[#2563EB]/30",
    },
    edge: {
      icon: Zap,
      title: t.bento.widgetStates.edge.title,
      desc: t.bento.widgetStates.edge.desc,
      iconBoxClass: "bg-[#006C49] text-white shadow-sm shadow-[#006C49]/25",
      trayRingClass: "border-line hover:border-[#10B981]/35",
    },
    typesafe: {
      icon: ShieldCheck,
      title: t.bento.widgetStates.typesafe.title,
      desc: t.bento.widgetStates.typesafe.desc,
      iconBoxClass:
        "bg-[#1B1C1C] text-white dark:bg-white dark:text-[#111111] shadow-sm",
      trayRingClass: "border-line hover:border-line-strong",
    },
  }[widgetMode];

  const ActiveWidgetIcon = widgetStateConfig.icon;

  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Clean Stitch Section Header */}
        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#003EA8] uppercase sm:text-xs dark:text-brand-blue">
            {t.bento.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.bento.title}
          </h2>
        </div>

        {/* Alternating 2-Row Bento Grid: Row 1 (8 / 4) + Row 2 (4 / 8) */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Card 1 (Row 1 Left — 8 cols): Core Stack */}
          <div
            id="stack"
            className="studio-card h-auto rounded-3xl p-6 md:p-7 lg:col-span-8"
          >
            <div>
              <div className="flex items-center gap-2">
                <Layers
                  className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-brand-blue"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-ink-secondary">
                  {t.bento.stackTitle}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink sm:text-[22px]">
                {t.bento.stackSubtitle}
              </h3>

              {/* Segmented Control Category Filter Bar (4 Focused Tabs) */}
              <div className="mt-4 mb-4 border-b border-neutral-100 pb-4 dark:border-white/[0.08]">
                <div
                  role="tablist"
                  aria-label="Filter core tech stack by category"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-neutral-200/70 bg-neutral-100 p-1 dark:border-white/10 dark:bg-white/[0.05]"
                >
                  {STACK_GROUPS.map((group) => {
                    const isActive = stackFilter === group.id;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setStackFilter(group.id)}
                        className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition-all ${
                          isActive
                            ? "bg-white font-semibold text-[#111111] shadow-sm dark:bg-card dark:text-white dark:ring-1 dark:ring-white/10"
                            : "font-medium text-neutral-600 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                        }`}
                      >
                        {locale === "km" ? group.kmLabel : group.enLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stacked Grid Panels: Locks Exact Height to Tallest Tab with Zero Jump */}
              <div className="grid">
                {STACK_GROUPS.map((group) => {
                  const isActive = stackFilter === group.id;
                  const highlights =
                    locale === "km" ? group.kmHighlights : group.enHighlights;

                  return (
                    <div
                      key={group.id}
                      role={isActive ? "tabpanel" : undefined}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 flex flex-col justify-between transition-opacity duration-150 ${
                        isActive
                          ? "visible opacity-100"
                          : "pointer-events-none invisible opacity-0 select-none"
                      }`}
                    >
                      <ul className="flex flex-wrap content-start gap-2">
                        {group.items.map((item) => (
                          <li
                            key={`${group.id}-${item}`}
                            className="flex items-center gap-2 rounded-lg border border-neutral-200/80 bg-neutral-50/80 px-3 py-1.5 font-mono text-xs text-neutral-800 transition-colors hover:border-neutral-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:text-neutral-200 dark:hover:border-white/20 dark:hover:bg-white/[0.06]"
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${STACK_CATEGORY_DOT[group.id]}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-neutral-100 pt-4 sm:grid-cols-2 dark:border-neutral-800/60">
                        {highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${STACK_CATEGORY_DOT[group.id]}`}
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 2 (Row 1 Right — 4 cols): Phnom Penh Clock Photo Card */}
          <div className="studio-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl p-6 lg:col-span-4 lg:h-full lg:min-h-0">
            {!deskImgFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/images/phnom-penh-desk.jpg"
                alt="Phnom Penh minimalist developer workspace with dark city map on laptop"
                onError={() => setDeskImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#1C212B] via-[#12161E] to-[#0D1A2B]" />
            )}

            {/* Soft dark scrim for contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20"
            />

            {/* Top Row: Frosted ICT Pill + Glowing Emerald Status Dot */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[11px] font-medium text-white/95 backdrop-blur-md">
                {t.bento.clockZone}
              </span>

              <span
                className="relative flex h-2.5 w-2.5"
                aria-label={t.bento.clockStatus}
                title={t.bento.clockStatus}
              >
                <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/25" />
              </span>
            </div>

            {/* Bottom-Left: Live 24h Time + Phnom Penh, Cambodia */}
            <div className="relative z-10">
              <p className="font-display text-[34px] leading-none font-bold tracking-tight text-white tabular-nums drop-shadow-xs">
                {timeString ?? "--:--"}
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-white/85">
                {t.bento.clockCity}
              </p>
            </div>
          </div>

          {/* Card 3 (Row 2 Left — 4 cols): Performance (99+ Lighthouse) */}
          <div className="studio-card flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-ink-secondary">
                {t.bento.performanceLabel}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#D7F8E8] px-3 py-1 text-xs font-semibold whitespace-nowrap text-[#006C49] dark:bg-brand-emerald/15 dark:text-brand-emerald">
                {t.bento.lighthouseBadge}
              </span>
            </div>

            <div className="mt-6 flex items-center gap-5">
              {/* Crisp 70x70 SVG Lighthouse Ring */}
              <div className="relative flex h-[70px] w-[70px] shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 70 70"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="35"
                    cy="35"
                    r="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    className="text-brand-emerald/15"
                  />
                  <circle
                    cx="35"
                    cy="35"
                    r="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeDasharray="188.5"
                    strokeDashoffset="4"
                    className="text-[#006C49] dark:text-brand-emerald"
                  />
                </svg>
                <span className="absolute font-display text-[22px] font-bold text-[#006C49] tabular-nums dark:text-brand-emerald">
                  {t.bento.lighthouseScore}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {t.bento.lighthouseQuote}
              </p>
            </div>
          </div>

          {/* Card 4 (Row 2 Right — 8 cols): Horizontal Interactive Micro-Widget */}
          <div className="studio-card flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 md:flex-row md:items-center lg:col-span-8">
            <div className="max-w-md">
              <div className="flex items-center gap-2">
                <SlidersVertical
                  className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-brand-blue"
                  aria-hidden="true"
                />
                <span className="text-[13px] font-medium text-ink-secondary">
                  {t.bento.widgetEyebrow}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-[22px]">
                {t.bento.widgetTitle}
              </h3>

              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-secondary">
                {t.bento.widgetSubtitle}
              </p>
            </div>

            {/* Interactive Preview Sub-Card Tray */}
            <div
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border bg-[#F7F7F8] p-3.5 transition-all duration-300 sm:p-4 md:w-auto md:min-w-[300px] dark:bg-subtle ${widgetStateConfig.trayRingClass}`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${widgetStateConfig.iconBoxClass}`}
                >
                  <ActiveWidgetIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[15px] leading-tight font-semibold text-ink">
                    {widgetStateConfig.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {widgetStateConfig.desc}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={cycleWidgetMode}
                className="inline-flex min-h-9 shrink-0 items-center rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-ink shadow-xs transition-all hover:border-line-strong hover:bg-muted/60 active:scale-95"
              >
                {t.bento.widgetSwitch}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
