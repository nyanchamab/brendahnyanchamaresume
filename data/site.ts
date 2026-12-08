// Single source of truth for all personal information shown on the site.
// Replace every value marked `TODO:` with your real details before publishing.
//
// TS GOTCHA: initialize empty arrays as `[] as SomeType[]`, NOT
// `[] satisfies SomeType[]` — the latter infers `never[]` and then every
// property access on an element fails to type-check.

export interface SocialLinks {
  email: string;
  github: string;
  linkedin: string;
}

export interface Skill {
  /** Skill name, e.g. "TypeScript". */
  name: string;
}

export interface SkillGroup {
  heading: string;
  items: Skill[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface Availability {
  available: boolean;
  label: string;
}

export interface Certification {
  name: string;
  issuer: "AWS" | "Cisco";
  year?: number;
}

export interface ExperienceEntry {
  role: string;
  org: string;
  location?: string;
  /** e.g. "April 2026"; use "" when unknown. */
  start: string;
  /** e.g. "Present" or "October 2026"; use "" when unknown. */
  end: string;
  bullets: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  start: string;
  end: string;
  note?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  headline: string;
  location: string;
  phone: string;
  tagline: string;
  /** Short intro shown under the name in the sticky sidebar. */
  intro: string;
  bio: string;
  url: string;
  basePath: string;
  availability: Availability;
  social: SocialLinks;
}

export const site: SiteConfig = {
  name: "Brendah Nyanchama Onsombi",
  headline: "IT Professional",
  location: "Nairobi, Kenya",
  phone: "+254 741 170 937",
  tagline:
    "Information Technology graduate with experience in AWS cloud technologies, AI-powered solutions and application development. Skilled in cloud infrastructure, AWS security, CloudFormation and REST API integration, with practical exposure to Amazon Bedrock and enterprise IT operations.",
  intro:
    "I work across AWS cloud technologies, AI-powered solutions and application development.",
  bio:
    "Information Technology graduate with experience in AWS cloud technologies, AI-powered solutions and application development. Skilled in cloud infrastructure, AWS security, CloudFormation and REST API integration, with practical exposure to Amazon Bedrock and enterprise IT operations. Holds AWS and Cisco certifications, with a strong interest in cloud architecture, AI engineering and technical consulting.",
  // Real production URL (GitHub Pages). Host is LOWERCASE — GitHub Pages paths
  // are case-sensitive. Repo: brendahnyanchamaresume.
  url: "https://nyanchamab.github.io/brendahnyanchamaresume",
  // Resolved at build time. Set NEXT_PUBLIC_BASE_PATH=/brendahnyanchamaresume
  // for GitHub Pages; leave it unset for a root deployment (Vercel).
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  availability: {
    available: true,
    label: "Open to opportunities across cloud, AI, and application development",
  },
  social: {
    email: "nyanchamabrendah3@gmail.com",
    github: "https://github.com/nyanchamab",
    linkedin: "https://www.linkedin.com/in/brendah-nyanchama-8823b4251/",
  },
};

export const skills: SkillGroup[] = [
  {
    heading: "Cloud platforms & infrastructure",
    items: [
      { name: "Amazon EC2" },
      { name: "Amazon S3" },
      { name: "Amazon RDS and Aurora" },
      { name: "AWS IAM" },
      { name: "Amazon CloudWatch" },
      { name: "AWS CloudFormation" },
      { name: "Serverless computing" },
      { name: "Docker" },
      { name: "Load balancers" },
    ],
  },
  {
    heading: "Artificial intelligence",
    items: [
      { name: "Amazon Bedrock" },
      { name: "Foundation models" },
      { name: "Bedrock Guardrails" },
      { name: "Prompt engineering" },
      { name: "Knowledge Bases" },
      { name: "Retrieval-Augmented Generation (RAG)" },
    ],
  },
  {
    heading: "Cloud security",
    items: [
      { name: "AWS IAM" },
      { name: "Amazon GuardDuty" },
      { name: "AWS Security Hub" },
      { name: "AWS CloudTrail" },
      { name: "Identity and access management" },
      { name: "Cloud security fundamentals" },
    ],
  },
  {
    heading: "Monitoring & operations",
    items: [
      { name: "Zabbix" },
      { name: "Grafana" },
      { name: "Amazon CloudWatch" },
    ],
  },
  {
    heading: "Development & collaboration",
    items: [
      { name: "React.js" },
      { name: "REST API integration" },
      { name: "Bash scripting" },
      { name: "Cron" },
      { name: "User Acceptance Testing (UAT)" },
      { name: "Technical documentation" },
      { name: "Stakeholder communication" },
      { name: "Requirements analysis" },
      { name: "Cross-functional collaboration" },
      { name: "Problem-solving" },
      { name: "Vendor coordination" },
    ],
  },
];

// Count-up stats intentionally EMPTY — hidden for this cloud-support portfolio.
export const stats: Stat[] = [] as Stat[];

// Certification years are omitted because the current CV does not list them.
export const certifications: Certification[] = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "AWS" },
  { name: "AWS Certified Cloud Practitioner", issuer: "AWS" },
  { name: "AWS Certified AI Practitioner", issuer: "AWS" },
  { name: "AWS Certified Generative AI Developer - Professional", issuer: "AWS" },
  { name: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco" },
  { name: "Cisco Certified Support Technician (CCST)", issuer: "Cisco" },
];

// Experience — newest first.
export const experience: ExperienceEntry[] = [
  {
    role: "Cloud Support Engineering Associate",
    org: "AWS",
    location: "Nairobi, Kenya",
    start: "April 2026",
    end: "October 2026",
    bullets: [
      "Contributed to a six-person team developing Cost Spike Narrator, an AI-powered solution using Amazon Bedrock foundation models to identify AWS billing anomalies and explain cost irregularities in plain language for non-technical stakeholders.",
      "Used AWS CloudFormation to provision the project's cloud environment and developed Amazon QuickSight dashboards to analyse and report on project errors and failures.",
      "Collaborated with a cross-region team developing AI assistants using Amazon Bedrock, applying Bedrock Guardrails to support responsible AI interactions through sensitive-information filtering, content controls and restricted-topic filtering.",
      "Used Amazon GuardDuty, AWS Security Hub and AWS CloudTrail in internal test labs to investigate security findings, review account activity and assess AWS resources against security and compliance requirements.",
      "Deployed workloads on EC2 in internal test projects, and documented troubleshooting findings from AWS labs as reusable technical procedures.",
    ],
  },
  {
    role: "IT Operations Associate",
    org: "Kenya Airways",
    location: "Nairobi, Kenya",
    start: "June 2025",
    end: "April 2026",
    bullets: [
      "Configured severity-based Zabbix alerting across 12 Tier 1 business applications and integrated Grafana dashboards, establishing centralised monitoring and improving visibility into application availability, infrastructure health and incident escalation.",
      "Developed the React.js frontend of an internal Performance Management System as part of an eight-developer team, integrating REST APIs and contributing to feature reviews and User Acceptance Testing (UAT).",
      "Collaborated with business analysts and developers to review and refine requirements, identify gaps and coordinate clarification before feature development.",
      "Supported business-critical enterprise applications, including flight management systems and SAP, by monitoring service health, investigating application and connectivity issues, documenting technical findings and coordinating escalations with vendors.",
      "Developed Bash scripts and scheduled them using cron to detect failed task executions, supporting proactive issue identification and reducing reliance on manual checks.",
    ],
  },
];

export const education: EducationEntry = {
  degree: "BSc Information Technology",
  institution: "Kenyatta University",
  start: "September 2021",
  end: "December 2025",
  note: "Second Class Honours, Upper Division",
};

// Resume section anchors and the route to the full project archive.
export const nav: NavItem[] = [
  { label: "Professional summary", href: "#about" },
  { label: "Professional experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
  { label: "All projects", href: "/projects" },
];

/**
 * Prepend the configured base path to a raw `public/` asset reference.
 * `next/link` and `next/image` already apply basePath automatically, so this
 * is only needed for hand-written asset URLs (favicon, OG image, CV, etc.).
 */
export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.basePath}${normalized}`;
}
