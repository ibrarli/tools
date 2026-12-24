export const site = {
  name: "Apen Tools",
  url: "https://tools.apenapps.com",
  description: "A centralized hub for all utility tools developed by Apen Apps.",
  links: {
    apenApps: "https://www.apenapps.com",
    apenUi: "https://ui.apenapps.com",
    apenIcons: "https://icons.apenapps.com",
    createApen: "https://www.apenapps.com/developer/create-apen",
  },
};

export const nav = [
  { href: site.links.apenUi, label: "Apen UI" },
  { href: site.links.apenIcons, label: "Apen Icons" },
  { href: site.links.createApen, label: "create-apen" },
];

const apen = (path: string) => `${site.links.apenApps}${path}`;

/** The footer's link columns. The "Tools" column comes from lib/tools.ts. */
export const footerColumns = [
  {
    title: "Developers",
    links: [...nav, { href: apen("/developer"), label: "Developer hub" }],
  },
  {
    title: "Company",
    links: [
      { href: apen("/about"), label: "About" },
      { href: apen("/projects"), label: "Our work" },
      { href: apen("/business"), label: "Products" },
      { href: apen("/services"), label: "Services" },
      { href: apen("/blog"), label: "Blog" },
    ],
  },
  {
    title: "Follow us",
    links: [
      { href: "https://www.linkedin.com/company/apenapps", label: "LinkedIn" },
      { href: "https://www.github.com/apenapps", label: "GitHub" },
      { href: "https://www.youtube.com/@apenapps", label: "YouTube" },
      { href: "https://www.instagram.com/apenapps", label: "Instagram" },
      { href: "https://www.facebook.com/apenapps", label: "Facebook" },
    ],
  },
];

export const legalLinks = [
  { href: apen("/privacy-policy"), label: "Privacy" },
  { href: apen("/terms-of-service"), label: "Terms" },
  { href: apen("/cookie-policy"), label: "Cookies" },
];

export const contact = { href: apen("/contact"), email: "info@apenapps.com" };
