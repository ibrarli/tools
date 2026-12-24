export interface Tool {
  name: string;
  description: string;
  href: string;
  status: string;
  category: string;
  logoLight: string;
  logoDark: string;
}

export const tools: Tool[] = [
  {
    name: "Resume Builder",
    description: "Build, optimize, and export professional ATS-friendly resumes effortlessly.",
    href: "https://resume.apenapps.com",
    status: "Active",
    category: "Documents",
    logoLight: "/logo/apen-resume-light.svg",
    logoDark: "/logo/apen-resume-dark.svg",
  },
  {
    name: "Visa Doc",
    description: "Manage, review, and process required documents for global visa applications.",
    href: "https://visadoc.apenapps.com",
    status: "Active",
    category: "Documents",
    logoLight: "/logo/visadoc_logo.svg",
    logoDark: "/logo/visadoc_logo_dark.svg",
  },
];

export const categories = ["All", "Documents", "Developer Tools", "Utilities"];
