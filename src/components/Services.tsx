"use client";

import { Globe, ServerCog, ShoppingBag } from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_ICONS = {
  globe: {
    icon: Globe,
    boxClass: "bg-brand-blue/10 text-brand-blue border-brand-blue/20",
  },
  "shopping-bag": {
    icon: ShoppingBag,
    boxClass: "bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20",
  },
  server: {
    icon: ServerCog,
    boxClass: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
  },
} as const;

export function Services() {
  const { locale, t } = useLanguage();

  return (
    <section id="services" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {t.services.subtitle}
          </p>
        </div>

        {/* 3-Column Equal-Height Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERVICES.map((service) => {
            const content = service[locale];
            const iconMeta = SERVICE_ICONS[service.icon];
            const Icon = iconMeta.icon;

            return (
              <article
                key={service.id}
                className="studio-card studio-card-interactive flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${iconMeta.boxClass}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
                    {content.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {content.description}
                  </p>
                </div>

                {/* Bottom Tech & Capability Pills */}
                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
                  {service.pills.map((pill) => (
                    <li
                      key={pill}
                      className="rounded-full border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
