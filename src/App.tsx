/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection } from './components/ContactSection';
import {
  DEFAULT_EDUCATION,
  DEFAULT_EMAIL,
  type EducationDetails,
} from './types/portfolio';

const STORAGE_KEYS = {
  education: 'portfolio_education_v1',
  email: 'portfolio_email_v1',
  profilePhoto: 'portfolio_profile_photo_v1',
};

function readInitialEducation(): EducationDetails {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.education);
    if (!raw) return DEFAULT_EDUCATION;
    const parsed = JSON.parse(raw) as Partial<EducationDetails>;
    return {
      collegeName: parsed.collegeName || DEFAULT_EDUCATION.collegeName,
      degree: parsed.degree || DEFAULT_EDUCATION.degree,
      pursuingYear: parsed.pursuingYear || DEFAULT_EDUCATION.pursuingYear,
    };
  } catch {
    return DEFAULT_EDUCATION;
  }
}

function readInitialEmail(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.email) || DEFAULT_EMAIL;
  } catch {
    return DEFAULT_EMAIL;
  }
}

function readInitialPhoto(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.profilePhoto);
  } catch {
    return null;
  }
}

export default function App() {
  const [education, setEducation] = useState<EducationDetails>(readInitialEducation);
  const [email, setEmail] = useState<string>(readInitialEmail);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(readInitialPhoto);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.education, JSON.stringify(education));
    } catch {
      // Ignore storage quota errors
    }
  }, [education]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.email, email);
    } catch {
      // Ignore storage quota errors
    }
  }, [email]);

  useEffect(() => {
    try {
      if (profilePhoto) {
        window.localStorage.setItem(STORAGE_KEYS.profilePhoto, profilePhoto);
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.profilePhoto);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [profilePhoto]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B1020] text-[#F1F5F9]">
        <Navbar />

        <main>
          <HeroSection
            education={education}
            profilePhoto={profilePhoto}
            onUpdateProfilePhoto={setProfilePhoto}
          />
          <AboutSkillsSection />
          <ProjectsSection />
          <CredentialsSection
            education={education}
            onUpdateEducation={setEducation}
          />
          <ContactSection email={email} onUpdateEmail={setEmail} />
        </main>

        <footer className="border-t border-white/10 bg-[#090D1B] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <p className="text-xs text-slate-400">
              Padhmavathi P. <span className="mx-1.5" aria-hidden="true">·</span> AI &amp; ML Student Portfolio
            </p>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#skills" className="hover:text-white transition-colors">
                Skills
              </a>
              <a href="#projects" className="hover:text-white transition-colors">
                Projects
              </a>
              <a href="#credentials" className="hover:text-white transition-colors">
                Credentials
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 font-medium text-violet-300 hover:text-white transition-colors"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
