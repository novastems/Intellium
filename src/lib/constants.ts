// src/lib/constants.ts

export const NAV_LINKS = [
  { label: "About", href: "#who-we-are" },
  { label: "Products", href: "#products" },
  { label: "Vision", href: "#philosophy" },
  { label: "Careers", href: "#" },
  { label: "Blog", href: "#" },
] as const;

export type ProductId = "lens" | "nova" | "atlas" | "aurora";

export interface Product {
  id: ProductId;
  name: string;
  tagline: string;
  description: string;
  accentColor: string;
  status: "available" | "comingSoon";
  href?: string;
  externalLink?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "lens",
    name: "LENS",
    tagline: "Research Discovery Platform",
    description:
      "A centralized ecosystem for academic knowledge, research discovery, and collaboration.",
    accentColor: "var(--color-lens)",
    status: "available",
    href: "https://lens-web-ver1.vercel.app",
    externalLink: true,
  },
  {
    id: "nova",
    name: "NOVA",
    tagline: "AI Assistant Platform",
    description:
      "Intelligent AI assistants designed to help you think, work, and create.",
    accentColor: "var(--color-nova)",
    status: "comingSoon",
  },
  {
    id: "atlas",
    name: "ATLAS",
    tagline: "Enterprise Intelligence",
    description:
      "AI-powered solutions for enterprises to automate, analyze, and accelerate.",
    accentColor: "var(--color-atlas)",
    status: "comingSoon",
  },
  {
    id: "aurora",
    name: "AURORA",
    tagline: "Data & Analytics Platform",
    description:
      "Transform raw data into meaningful insights with advanced analytics.",
    accentColor: "var(--color-aurora)",
    status: "comingSoon",
  },
];

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  active?: boolean;
}

export const TIMELINE: TimelineItem[] = [
  {
    year: "2023",
    title: "Intellium Founded",
    description: "The beginning of our mission to build intelligent systems.",
    active: true,
  },
  {
    year: "2026",
    title: "LENS Released",
    description:
      "Empowering researchers worldwide with AI-powered research discovery.",
    active: true,
  },
  {
    year: "2028",
    title: "AI Research Assistant",
    description:
      "Expanding our ecosystem with intelligent tools for deeper understanding.",
  },
  {
    year: "2028+",
    title: "Enterprise & Beyond",
    description:
      "Continuing to build, innovate, and impact the world through intelligent technology.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#who-we-are" },
      { label: "Our Vision", href: "#philosophy" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "LENS", href: "https://lens-web-ver1.vercel.app" },
      { label: "NOVA", href: "#products" },
      { label: "ATLAS", href: "#products" },
      { label: "AURORA", href: "#products" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "#" },
      { label: "Research", href: "#" },
      { label: "Newsroom", href: "#" },
      { label: "Support", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
] as const;