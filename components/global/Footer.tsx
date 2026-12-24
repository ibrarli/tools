import { nav, site } from "@/lib/site";

const links = [...nav, { href: site.links.contact, label: "Contact" }, { href: site.links.youtube, label: "YouTube" }];

export default function Footer() {
  return (
    <footer className="px-4 pb-6 md:px-6">
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl bg-card px-6 py-5 text-sm text-muted-foreground shadow-soft lg:flex-row">
        <p>&copy; {new Date().getFullYear()} Apen Apps. All rights reserved.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="hover:text-foreground">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href={site.links.apenApps}
          className="flex w-fit items-center gap-2.5 rounded-full transition-opacity hover:opacity-80"
        >
          <span>Made by</span>
          {/* eslint-disable-next-line @next/next/no-img-element -- the official SVG logo, shown as it is */}
          <img src="/brand/horizontal_color_light.svg" alt="Apen Apps" width={113} height={21} className="h-5 w-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/horizontal_color_dark.svg" alt="Apen Apps" width={113} height={21} className="hidden h-5 w-auto dark:block" />
        </a>
      </div>
    </footer>
  );
}
