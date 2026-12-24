import Link from "next/link";
import { ArrowRight, Mail } from "apen-icons";
import Logo from "@/components/global/Logo";
import ThemeToggle from "@/components/global/ThemeToggle";
import { contact, footerColumns, legalLinks, site } from "@/lib/site";
import { tools } from "@/lib/tools";
import { button } from "@/lib/ui";

const columns = [{ title: "Tools", links: tools.map((tool) => ({ href: tool.href, label: tool.name })) }, ...footerColumns];

const linkClass =
  "rounded-sm text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/25";

/** Card footer with link columns, matching the Apen UI site. */
export default function Footer() {
  return (
    <footer className="px-4 pt-8 pb-6 md:px-6">
      <div className="overflow-hidden rounded-3xl bg-card shadow-soft">
        <div className="grid gap-10 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="flex max-w-sm flex-col items-start gap-5">
            <Link href="/" aria-label={`${site.name} home`}>
              <Logo className="text-2xl" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Single-purpose utility apps for documents, workflows and everyday engineering tasks, built by Apen Apps.
            </p>
            <a href={`mailto:${contact.email}`} className={`${linkClass} inline-flex items-center gap-2`}>
              <Mail className="size-4" /> {contact.email}
            </a>
            <div className="flex items-center gap-2">
              <a href={contact.href} target="_blank" rel="noreferrer" className={button({ variant: "secondary" })}>
                Contact us <ArrowRight />
              </a>
              <ThemeToggle />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:contents">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
                <h2 className="text-sm font-bold">{column.title}</h2>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border px-6 py-5 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-10">
          <p>&copy; {new Date().getFullYear()} Apen Apps. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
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
      </div>
    </footer>
  );
}
