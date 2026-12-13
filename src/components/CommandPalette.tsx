"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Languages,
  Layers,
  Moon,
  Search,
  Send,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";
import { copyToClipboard } from "@/lib/clipboard";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id:
    | "go-work"
    | "go-about"
    | "go-stack"
    | "go-services"
    | "go-experience"
    | "copy-email"
    | "open-telegram"
    | "download-cv"
    | "open-github"
    | "open-linkedin"
    | "toggle-theme"
    | "toggle-lang";
  group: "navigation" | "actions" | "preferences";
  label: string;
  keywords: string;
  shortcut?: string;
  icon: typeof Search;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { locale, toggleLocale, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const closeDialog = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    } else {
      onClose();
    }
  }, [onClose]);

  const executeCommand = useCallback(
    async (id: CommandItem["id"]) => {
      closeDialog();

      if (id === "go-work") {
        document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
      } else if (id === "go-about") {
        document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
      } else if (id === "go-stack") {
        document.querySelector("#stack")?.scrollIntoView({ behavior: "smooth" });
      } else if (id === "go-services") {
        document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
      } else if (id === "go-experience") {
        document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
      } else if (id === "copy-email") {
        const ok = await copyToClipboard(PROFILE.email);
        showToast(
          ok ? t.toasts.emailCopied : t.toasts.copyFailed,
          ok ? "success" : "info"
        );
      } else if (id === "open-telegram") {
        window.open(PROFILE.telegramUrl, "_blank", "noopener,noreferrer");
      } else if (id === "download-cv") {
        const link = document.createElement("a");
        link.href = PROFILE.resumeUrl;
        link.download = "Suy-Piseth-CV.pdf";
        link.click();
      } else if (id === "open-github") {
        window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
      } else if (id === "open-linkedin") {
        window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
      } else if (id === "toggle-theme") {
        const next = toggleTheme();
        showToast(
          next === "dark" ? t.toasts.themeChangedDark : t.toasts.themeChangedLight,
          "info"
        );
      } else if (id === "toggle-lang") {
        const next = toggleLocale();
        showToast(
          next === "km"
            ? "បានប្តូរភាសាទៅជា ភាសាខ្មែរ"
            : "Switched language to English",
          "info"
        );
      }
    },
    [closeDialog, showToast, t, toggleLocale, toggleTheme]
  );

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: "go-work",
        group: "navigation",
        label: t.command.items.goWork,
        keywords: "work projects khqr pos portfolio case study",
        icon: FolderKanban,
      },
      {
        id: "go-about",
        group: "navigation",
        label: t.command.items.goAbout,
        keywords: "about craft bento phnom penh clock testimonial",
        icon: User,
      },
      {
        id: "go-stack",
        group: "navigation",
        label: t.command.items.goStack,
        keywords:
          "stack tech skills spring boot laravel nextjs react typescript postgresql mysql sqlite supabase neon vps railway render vercel netlify hostinger cpanel",
        icon: Layers,
      },
      {
        id: "go-services",
        group: "navigation",
        label: t.command.items.goServices,
        keywords: "services freelance seo geo ga4 ecommerce khqr payway wing custom web",
        icon: Sparkles,
      },
      {
        id: "go-experience",
        group: "navigation",
        label: t.command.items.goExperience,
        keywords:
          "experience education history rupp etec piseth java school process discovery build launch",
        icon: Briefcase,
      },
      {
        id: "copy-email",
        group: "actions",
        label: t.command.items.copyEmail,
        keywords: "email mail contact copy suyp8944@gmail.com",
        shortcut: "E",
        icon: Copy,
      },
      {
        id: "open-telegram",
        group: "actions",
        label: t.command.items.openTelegram,
        keywords: "telegram chat message PisethSuy cambodia",
        shortcut: "T",
        icon: Send,
      },
      {
        id: "download-cv",
        group: "actions",
        label: t.command.items.downloadCv,
        keywords: "cv resume pdf download hire",
        icon: Download,
      },
      {
        id: "open-github",
        group: "actions",
        label: t.command.items.openGithub,
        keywords: "github code repos leakseth",
        icon: ExternalLink,
      },
      {
        id: "open-linkedin",
        group: "actions",
        label: t.command.items.openLinkedin,
        keywords: "linkedin social profile recruiter",
        icon: ExternalLink,
      },
      {
        id: "toggle-theme",
        group: "preferences",
        label: t.command.items.toggleTheme,
        keywords: "theme dark light mode appearance color",
        icon: resolvedTheme === "dark" ? Sun : Moon,
      },
      {
        id: "toggle-lang",
        group: "preferences",
        label: t.command.items.toggleLang,
        keywords: "language khmer english translate en km ខ្មែរ",
        shortcut: locale === "en" ? "ខ្មែរ" : "EN",
        icon: Languages,
      },
    ],
    [locale, resolvedTheme, t]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setQuery("");
      setActiveIndex(0);
      onClose();
    };
    dialog.addEventListener("close", handleClose);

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

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const selected = filtered[safeIndex];
      if (selected) {
        void executeCommand(selected.id);
      }
    }
  };

  const groups: ("navigation" | "actions" | "preferences")[] = [
    "navigation",
    "actions",
    "preferences",
  ];

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label={t.nav.commandShortcut}
      className="studio-dialog mx-auto mt-[10vh] w-[calc(100%-1.5rem)] max-w-xl"
    >
      <div className="overflow-hidden rounded-3xl border border-line-strong bg-card shadow-2xl">
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <Search
            className="h-4 w-4 shrink-0 text-ink-muted"
            aria-hidden="true"
          />
          <label htmlFor="command-palette-input" className="sr-only">
            {t.command.placeholder}
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={t.command.placeholder}
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={closeDialog}
            aria-label={t.command.close}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-subtle text-ink-secondary hover:text-ink"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-[58dvh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              {t.command.noResults}
            </p>
          ) : (
            <div className="space-y-3">
              {groups.map((groupKey) => {
                const itemsInGroup = filtered.filter((a) => a.group === groupKey);
                if (itemsInGroup.length === 0) return null;

                return (
                  <div key={groupKey}>
                    <p className="px-3 pb-1.5 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                      {t.command.groups[groupKey]}
                    </p>
                    <ul className="space-y-0.5">
                      {itemsInGroup.map((item) => {
                        const globalIdx = filtered.findIndex((f) => f.id === item.id);
                        const isActive = globalIdx === safeIndex;
                        const Icon = item.icon;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => void executeCommand(item.id)}
                              onMouseEnter={() => setActiveIndex(globalIdx)}
                              className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-3.5 text-left text-sm font-medium transition-colors ${
                                isActive
                                  ? "bg-muted text-ink"
                                  : "text-ink-secondary hover:bg-muted/60 hover:text-ink"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <Icon
                                  className={`h-4 w-4 shrink-0 ${
                                    isActive ? "text-brand-blue" : "text-ink-muted"
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{item.label}</span>
                              </span>
                              {item.shortcut ? (
                                <kbd className="rounded-md border border-line bg-card px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                                  {item.shortcut}
                                </kbd>
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-line bg-subtle px-4 py-2.5 font-mono text-[11px] text-ink-muted sm:px-5">
          <span>{t.command.hintEnter}</span>
          <span>{t.command.hintEsc}</span>
        </div>
      </div>
    </dialog>
  );
}
