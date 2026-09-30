export interface ProjectTechnicalDetails {
  architecture: string;
  highlights: string[];
  backendImplementation?: string[];
  frontendImplementation?: string[];
  databaseDesign?: string[];
  verifiedChallenges?: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string; // Left blank in initial data as required, editable by user
  repositoryUrl: string;
  liveDemoUrl?: string; // Only shown when valid URL exists
  image?: string; // Left undefined or placeholder if no actual screenshot
  techStack: {
    backend: string[];
    frontend: string[];
    database: string[];
    tools: string[];
  };
  keyFeatures: string[]; // 3-5 verified key highlights
  technicalDetails: ProjectTechnicalDetails;
}

export interface SkillCategory {
  title: string;
  categoryKey: 'backend' | 'frontend' | 'database' | 'tools';
  description: string;
  items: string[];
}

export interface EducationInfo {
  school: string;
  degree: string;
  major: string;
  currentYear: string;
  gpa: string;
  highlights: string[];
}

export interface SocialLinks {
  github: string;
  email: string;
  linkedin: string;
  phone: string;
}

export interface PortfolioData {
  personal: {
    fullName: string;
    shortName: string;
    role: string;
    heroSubtitle: string;
    summary: string;
    hometown: string;
    personality: string;
    hobbies: string[];
    cvUrl: string; // Shows "Xem CV" button only when non-empty
    avatarUrl?: string; // Profile avatar image path
  };
  education: EducationInfo;
  skills: SkillCategory[];
  projects: Project[];
  social: SocialLinks;
}
