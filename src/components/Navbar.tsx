"use client";

import { useState } from "react";
import { Command, Menu, Moon, Send, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";

interface NavbarProps {
  onOpenCommand: () => void;
}

export function Navbar({ onOpenCommand }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#work", label: t.nav.work },
    { href: "#about", label: t.nav.about },
    { href: "#stack", label: t.nav.stack },
    { href: "#services", label: t.nav.services },
  ];

  const handleToggleTheme = () => {
    const next = toggleTheme();
    showToast(
      next === "dark" ? t.toasts.themeChangedDark : t.toasts.themeChangedLight,
      "info"
    );
  };

  const handleLanguageChange = (nextLocale: "en" | "km") => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <div className="mx-auto max-w-5xl">
        <div className="studio-pill-nav flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="group inline-flex min-h-10 items-center gap-2 rounded-full px-2.5 text-sm font-bold tracking-tight text-ink sm:text-[15px]"
          >
            <span
              aria-hidden="true"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[11px] font-mono font-semibold text-card transition-transform duration-200 group-hover:scale-105"
            >
              P
            </span>
            <span className="font-display">{PROFILE.brand}</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-muted hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Desktop EN | ខ្មែរ Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden items-center rounded-full border border-line bg-muted/70 p-0.5 md:inline-flex"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                aria-pressed={locale === "en"}
                className={`min-h-8 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors ${
                  locale === "en"
                    ? "bg-card text-ink shadow-xs"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("km")}
                aria-pressed={locale === "km"}
                lang="km"
                className={`min-h-8 cursor-pointer rounded-full px-2.5 text-xs font-semibold transition-colors ${
                  locale === "km"
                    ? "bg-card text-ink shadow-xs"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                ខ្មែរ
              </button>
            </div>

            {/* Cmd + K Shortcut Trigger (Desktop) */}
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label={t.nav.commandShortcut}
              className="hidden min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-muted/70 px-3 text-xs font-mono font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink md:inline-flex"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>K</span>
            </button>

            {/* Dark / Light Theme Toggle */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={
                resolvedTheme === "dark" ? t.nav.themeToLight : t.nav.themeToDark
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-muted/70 text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {/* Primary CTA */}
            <a
              href="#contact"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-card transition-opacity hover:opacity-90 sm:px-4 sm:text-sm"
            >
              <span>{t.nav.letsTalk}</span>
            </a>

            {/* Mobile Menu Trigger (< 768px) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-muted/70 text-ink transition-colors hover:border-line-strong md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Menu (< 768px) */}
        {mobileOpen ? (
          <div
            id="mobile-nav-panel"
            className="studio-card mt-2.5 rounded-3xl p-4 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-2xl px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-muted"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-ink-muted" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
              <a
                href="#experience"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-2xl px-3.5 text-sm font-semibold text-ink transition-colors hover:bg-muted"
              >
                <span>{t.nav.experience}</span>
                <span className="font-mono text-xs text-ink-muted" aria-hidden="true">
                  →
                </span>
              </a>
            </nav>

            <div className="my-3 h-px bg-line" />

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Mobile Language Switcher */}
              <div
                role="group"
                aria-label="Language switcher"
                className="inline-flex items-center rounded-full border border-line bg-muted/70 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  aria-pressed={locale === "en"}
                  className={`min-h-9 cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors ${
                    locale === "en"
                      ? "bg-card text-ink shadow-xs"
                      : "text-ink-secondary"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("km")}
                  aria-pressed={locale === "km"}
                  lang="km"
                  className={`min-h-9 cursor-pointer rounded-full px-3 text-xs font-semibold transition-colors ${
                    locale === "km"
                      ? "bg-card text-ink shadow-xs"
                      : "text-ink-secondary"
                  }`}
                >
                  ខ្មែរ
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-muted/70 px-3 text-xs font-mono font-medium text-ink"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span>⌘K</span>
              </button>

              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-2xl bg-brand-blue px-4 text-sm font-semibold text-white"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaTelegram}</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
