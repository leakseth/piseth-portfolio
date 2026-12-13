"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { BentoGrid } from "@/components/BentoGrid";
import { Services } from "@/components/Services";
import { ExperienceProcess } from "@/components/ExperienceProcess";
import { Footer } from "@/components/Footer";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { CommandPalette } from "@/components/CommandPalette";

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar onOpenCommand={openCommand} />

      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedWork onSelectProject={setSelectedProject} />
        <BentoGrid />
        <Services />
        <ExperienceProcess />
      </main>

      <Footer />

      <CaseStudyDrawer project={selectedProject} onClose={closeProject} />
      <CommandPalette open={commandOpen} onClose={closeCommand} />
    </div>
  );
}
