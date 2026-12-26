export type ProjectCategory =
  | 'All'
  | 'Serverless Pipelines'
  | 'EMR Integrations'
  | 'Calendar & Sync';

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface AppreciationItem {
  id: string;
  title: string;
  quote: string;
  recognizedBy: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  problem: string;
  solution: string;
  architectureSteps: string[];
  decisions: string[];
  outcome: string;
  stack: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  url: string;
}

export interface ArchitectureNode {
  id: string;
  step: string;
  title: string;
  layer: string;
  summary: string;
  patterns: string[];
  l2Checklist: string[];
  scopeTag: string;
  connections: string[];
}

export interface PortfolioData {
  profile: {
    name: string;
    roleLine: string;
    heroHeadline: string;
    heroLead: string;
    location: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    resumeUrl: string;
    availabilityNote: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    aiApproachNote: string;
  };
  pipelineStages: PipelineStage[];
  metrics: MetricItem[];
  experience: ExperienceItem[];
  appreciations: AppreciationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
