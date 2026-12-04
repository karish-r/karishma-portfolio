
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] =
    useState<ProjectItem | null>(null);

  const [resumeModalOpen, setResumeModalOpen] =
    useState(false);

  const openResume = () => setResumeModalOpen(true);

  const closeResume = () => setResumeModalOpen(false);

  return (
    <div className="min-h-screen bg-[#080C16] text-slate-100">

      {/* Skip Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <Navbar onOpenResume={openResume} />

      {/* Main Content */}
      <main id="main-content">
        <Hero />

        <AboutSection />

        <EducationSection />

        <SkillsSection />

        <ProjectsSection
          onSelectProject={setSelectedProject}
        />

        <CredentialsSection />

        <ResumeSection onViewResume={openResume} />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Resume Modal */}
      <ResumeModal
        open={resumeModalOpen}
        onClose={closeResume}
      />

    </div>
  );
}
