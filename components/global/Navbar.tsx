"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuHamburger, X } from "apen-icons";
import Logo from "@/components/global/Logo";
import ThemeToggle from "@/components/global/ThemeToggle";
import { nav, site } from "@/lib/site";
import { button } from "@/lib/ui";

const linkClass =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/25";

/** Floating pill navbar, matching the Apen UI <Navbar variant="floating">. */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 pb-2 md:px-6">
      {/* Blurs content scrolling past. Untinted and faded out, so the hero glow is not cut off at the navbar's edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 mask-b-from-60% mask-b-to-100% backdrop-blur-xl"
      />
      <nav className="relative flex h-14 w-full items-center justify-between gap-4 rounded-full bg-card/85 pr-2 pl-5 shadow-soft backdrop-blur-xl">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={`${site.name} home`}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <a href={site.links.apenApps} className={button({ size: "sm", className: "max-sm:hidden" })}>
            Main website
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className={button({ variant: "ghost", size: "icon", className: "md:hidden" })}
          >
            {open ? <X /> : <MenuHamburger />}
          </button>
        </div>

        {open && (
          <div
            className="absolute inset-x-0 top-full mt-2 flex animate-fade-in flex-col gap-1 rounded-3xl bg-popover p-2 text-popover-foreground shadow-xl md:hidden"
            onClick={() => setOpen(false)}
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
                {item.label}
              </a>
            ))}
            <a href={site.links.apenApps} className={button({ className: "mt-1 sm:hidden" })}>
              Main website
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
