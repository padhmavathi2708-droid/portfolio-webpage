export type SkillCategory = 'All' | 'Languages' | 'Web' | 'AI & Prompting';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  indexLabel: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  domain: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  hasInteractiveComparator?: boolean;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  indexLabel: string;
}

export interface EducationDetails {
  collegeName: string;
  degree: string;
  pursuingYear: string;
}

export const DEFAULT_EDUCATION: EducationDetails = {
  collegeName: 'Kamaraj College of Engineering and Technology, Viruthunagar',
  degree: 'B.Tech AIDS',
  pursuingYear: 'II Year',
};

export const DEFAULT_EMAIL = 'padhmavathi2708@gmail.com';
export const CONTACT_PHONE = '6369029283';
export const GITHUB_URL = 'https://github.com/padhmavathi2708-droid';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/padhmavathi-p-74414036a/';

export const SKILLS_DATA: SkillItem[] = [
  { id: 'python', name: 'Python', category: 'Languages', indexLabel: '01' },
  { id: 'c', name: 'C', category: 'Languages', indexLabel: '02' },
  { id: 'java', name: 'Java', category: 'Languages', indexLabel: '03' },
  { id: 'html', name: 'HTML', category: 'Web', indexLabel: '04' },
  { id: 'ai', name: 'Artificial Intelligence', category: 'AI & Prompting', indexLabel: '05' },
  { id: 'ml', name: 'Machine Learning', category: 'AI & Prompting', indexLabel: '06' },
  { id: 'prompt-engineering', name: 'Prompt Engineering', category: 'AI & Prompting', indexLabel: '07' },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'intentguard-ai',
    indexLabel: '01',
    title: 'IntentGuard AI',
    subtitle: 'Intelligent Digital Risk & Intent Protection System.',
    domain: 'Artificial Intelligence · Risk Protection',
    description:
      'An AI-focused project built to analyze digital interactions, surface potentially risky intent patterns, and support safer, more deliberate digital workflows.',
    highlights: [
      'Intent analysis and digital risk awareness architecture',
      'Structured classification of suspicious versus benign interaction cues',
      'Built with an emphasis on clarity, responsiveness, and practical user protection',
    ],
    imageUrl: '/src/assets/images/project_intentguard_ai_1796622218454.jpg',
    imageAlt: 'Isometric geometric shield visualization representing IntentGuard AI digital risk protection',
  },
  {
    id: 'magnitude-comparator',
    indexLabel: '02',
    title: 'Magnitude Comparator',
    subtitle: 'Website.',
    domain: 'Web Development · Digital Logic',
    description:
      'An interactive web application designed around magnitude comparison logic, allowing users to compare numeric and binary inputs clearly with immediate visual state feedback.',
    highlights: [
      'Clean web interface built with core frontend technologies',
      'Evaluates and clearly presents greater-than, equal-to, and less-than outcomes',
      'Designed for intuitive exploration of comparison logic on desktop and mobile',
    ],
    imageUrl: '/src/assets/images/project_magnitude_comparator_1796622218408.jpg',
    imageAlt: 'Isometric digital logic pathways comparing binary magnitudes A greater than, less than, and equal to B',
    hasInteractiveComparator: true,
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'infosys-java',
    issuer: 'Infosys Springboard',
    title: 'Programming using Java',
    indexLabel: '01',
  },
  {
    id: 'cisco-python',
    issuer: 'Cisco Networking Academy',
    title: 'Python Essentials 1',
    indexLabel: '02',
  },
];
