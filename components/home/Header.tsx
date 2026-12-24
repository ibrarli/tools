import { ArrowRight } from "apen-icons";
import { site } from "@/lib/site";
import { button } from "@/lib/ui";

export default function Header() {
  return (
    <section className="relative isolate flex flex-col items-center gap-6 px-4 pt-20 pb-16 text-center sm:pt-28 md:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 mx-auto h-[28rem] max-w-5xl bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_srgb,var(--brand-orange)_22%,transparent),transparent_60%),radial-gradient(ellipse_at_70%_50%,color-mix(in_srgb,var(--brand-blue)_20%,transparent),transparent_60%)] blur-2xl"
      />
      <h1 className="max-w-4xl text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-7xl">
        Tools that make your professional life <span className="text-brand-gradient">easier</span>
      </h1>
      <p className="max-w-2xl text-lg text-balance text-muted-foreground">
        A centralized workspace of single-purpose utility applications built by{" "}
        <a
          href={site.links.apenApps}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-foreground transition-colors hover:text-primary"
        >
          Apen Apps
        </a>{" "}
        to streamline document generation, workflows, and your daily engineering tasks.
      </p>
      <a href="#tools" className={button({ size: "lg" })}>
        Browse tools <ArrowRight />
      </a>
    </section>
  );
}
