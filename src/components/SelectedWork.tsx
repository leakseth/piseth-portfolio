"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Layers,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Store,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { GithubMark } from "@/components/BrandIcons";

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectVisualFallback({ project }: { project: ProjectItem }) {
  if (project.mockupType === "khqr-ecommerce") {
    return (
      <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFF4FF] via-[#FAFAFA] to-[#E6F7F0] p-5 dark:from-[#131C31] dark:via-[#161920] dark:to-[#0F2420]">
        <div className="w-full max-w-[270px] rounded-2xl border border-line bg-card p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-blue">
              <QrCode className="h-3 w-3" aria-hidden="true" />
              Spring Boot · Postgres
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-brand-emerald">
              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              Docker
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-subtle p-3">
            <div>
              <p className="font-mono text-[10px] text-ink-muted">ORDER TOTAL</p>
              <p className="font-display text-lg font-bold text-ink">$48.00</p>
              <p className="font-mono text-[10px] text-ink-secondary">RBAC Verified</p>
            </div>
            <div className="grid h-14 w-14 grid-cols-3 gap-1 rounded-xl border border-line bg-card p-2">
              <span className="rounded-xs bg-ink" />
              <span className="rounded-xs bg-brand-blue" />
              <span className="rounded-xs bg-ink" />
              <span className="rounded-xs bg-ink/40" />
              <span className="rounded-xs bg-ink" />
              <span className="rounded-xs bg-ink/30" />
              <span className="rounded-xs bg-ink" />
              <span className="rounded-xs bg-ink/50" />
              <span className="rounded-xs bg-brand-emerald" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "pos-erp") {
    return (
      <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EAFBF3] via-[#FAFAFA] to-[#EEF2FF] p-5 dark:from-[#0E241C] dark:via-[#161920] dark:to-[#131B2E]">
        <div className="w-full max-w-[290px] rounded-2xl border border-line bg-card p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Store className="h-3.5 w-3.5 text-brand-emerald" aria-hidden="true" />
              BrownPOS · ABA QR
            </span>
            <span className="rounded-full bg-brand-emerald/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-emerald">
              LIVE
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { branch: "Cash Session #14", pct: "w-[88%]", val: "$1,420" },
              { branch: "ABA QR Settled", pct: "w-[74%]", val: "68 Orders" },
              { branch: "Inventory Sync", pct: "w-[92%]", val: "MySQL OK" },
            ].map((row) => (
              <div key={row.branch} className="space-y-1">
                <div className="flex justify-between font-mono text-[10px] text-ink-secondary">
                  <span>{row.branch}</span>
                  <span className="font-semibold text-ink">{row.val}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className={`h-full rounded-full bg-brand-emerald ${row.pct}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "booking-app") {
    return (
      <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FFF4ED] via-[#FAFAFA] to-[#EFF4FF] p-5 dark:from-[#291810] dark:via-[#161920] dark:to-[#121D33]">
        <div className="w-full max-w-[270px] rounded-2xl border border-line bg-card p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-emerald/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-emerald">
              <CalendarCheck className="h-3 w-3" aria-hidden="true" />
              JWT Auth
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-brand-blue">
              <Bell className="h-3 w-3" aria-hidden="true" />
              Swagger
            </span>
          </div>
          <p className="mt-3 text-xs font-bold text-ink">Spring Security · Users</p>
          <div className="mt-2.5 space-y-1.5 font-mono text-[10px] text-ink-secondary">
            <div className="flex justify-between rounded-lg border border-line bg-subtle px-2.5 py-1.5">
              <span>ADMIN</span>
              <span className="text-brand-emerald">Active</span>
            </div>
            <div className="flex justify-between rounded-lg border border-line bg-subtle px-2.5 py-1.5">
              <span>USER</span>
              <span className="text-brand-blue">Verified</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "api-backend") {
    return (
      <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EEF2FF] via-[#FAFAFA] to-[#E6F7F0] p-5 dark:from-[#131A2E] dark:via-[#161920] dark:to-[#102420]">
        <div className="w-full max-w-[290px] rounded-2xl border border-line bg-[#111318] p-4 text-white shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#6EE7B7]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Spring Security · JWT
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-white/80">
              Swagger
            </span>
          </div>
          <div className="mt-3 space-y-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
              <span className="text-[#60A5FA]">POST /api/auth/login</span>
              <span className="text-[#6EE7B7]">200 OK</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
              <span className="text-[#A78BFA]">GET /api/courses</span>
              <span className="text-white/70">RBAC</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
              <span className="text-[#FDBA74]">POST /api/enroll</span>
              <span className="text-white/70">BCrypt</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === "clothing-shop") {
    return (
      <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F7F4EE] via-[#FAFAFA] to-[#EAFBF3] p-5 dark:from-[#1E1C1A] dark:via-[#161920] dark:to-[#0F241D]">
        <div className="w-full max-w-[280px] rounded-2xl border border-line bg-card p-4 shadow-md">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-ink">
              <ShoppingBag className="h-3.5 w-3.5 text-brand-emerald" aria-hidden="true" />
              Z-Shop Catalog
            </span>
            <span className="rounded-full bg-brand-blue/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-blue">
              React + TW
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { name: "Minimal Tee", price: "$18" },
              { name: "Linen Shirt", price: "$32" },
              { name: "Studio Tote", price: "$24" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-line bg-subtle p-2 text-center"
              >
                <div className="mx-auto mb-1.5 h-8 w-full rounded-lg bg-muted" />
                <p className="truncate text-[9px] font-semibold text-ink">{item.name}</p>
                <p className="font-mono text-[9px] text-ink-secondary">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="studio-grid-bg flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F2F2EE] via-[#FAFAFA] to-[#E8EEFF] p-5 dark:from-[#1B1F29] dark:via-[#161920] dark:to-[#141D31]">
      <div className="w-full max-w-[280px] rounded-2xl border border-line bg-card p-4 shadow-md">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
            <Layers className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
            Laravel Admin
          </span>
          <span className="font-mono text-[10px] text-ink-muted">Blade · MySQL</span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-7 w-7 rounded-lg bg-[#2563EB]" />
          <span className="h-7 w-7 rounded-lg bg-[#10B981]" />
          <span className="h-7 w-7 rounded-lg bg-[#BC4800]" />
          <span className="h-7 w-7 rounded-lg bg-ink" />
          <span className="ml-auto rounded-full bg-ink px-3 py-1 text-[10px] font-semibold text-card">
            CRUD
          </span>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const { locale, t } = useLanguage();
  const [imgFailed, setImgFailed] = useState(false);
  const content = project[locale];

  return (
    <article
      className={`studio-card studio-card-interactive group flex flex-col overflow-hidden rounded-3xl ${
        index % 2 === 1 ? "md:mt-12" : ""
      }`}
    >
      {/* Visual Preview / Image with Graceful Fallback */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-muted">
        {!imgFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={content.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <ProjectVisualFallback project={project} />
        )}

        {/* Corner Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-line bg-card/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-xs backdrop-blur-sm"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span className="font-semibold text-brand-blue">{project.number}.</span>
            <span>{content.category}</span>
          </span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
          {content.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
          {content.summary}
        </p>

        {/* Tech Tags */}
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-subtle px-3 py-1 font-mono text-[11px] font-medium text-ink-secondary"
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Action Row: Case Study + Direct GitHub Link */}
        <div className="mt-6 flex items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full text-sm font-semibold text-ink transition-colors hover:text-brand-blue"
          >
            <span>{t.work.viewCaseStudy}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${content.title} on GitHub`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-subtle px-3 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
          >
            <GithubMark className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const { t } = useLanguage();

  return (
    <section id="work" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">
            {t.work.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
            {t.work.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {t.work.subtitle}
          </p>
        </div>

        {/* 1-Column Mobile -> 2-Column Staggered Grid on Desktop */}
        <div className="mt-10 grid items-start gap-6 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* See more on GitHub CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-6 text-sm font-semibold text-ink shadow-xs transition-all hover:-translate-y-0.5 hover:border-line-strong hover:bg-muted/60"
          >
            <GithubMark className="h-4 w-4" />
            <span>{t.work.seeMoreGithub}</span>
            <ArrowUpRight className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
