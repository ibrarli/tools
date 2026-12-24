import Image from "next/image";
import { ArrowRight } from "apen-icons";
import type { Tool } from "@/lib/tools";
import { button } from "@/lib/ui";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <article className="group relative flex flex-col gap-4 rounded-3xl bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0">
      <div className="flex items-start justify-between">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-muted">
          <Image src={tool.logoLight} alt="" width={26} height={32} className="h-8 w-auto dark:hidden" />
          <Image src={tool.logoDark} alt="" width={26} height={32} className="hidden h-8 w-auto dark:block" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
          {tool.status}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <h3 className="text-lg font-bold">{tool.name}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
      </div>

      {/* The link's ::after covers the card, so the whole card is clickable.
          No press scale here: it would shrink ::after to the button mid-click and lose the click. */}
      <a
        href={tool.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`Launch ${tool.name}`}
        className={button({ variant: "secondary", className: "w-full active:scale-none! after:absolute after:inset-0 after:rounded-3xl group-hover:bg-accent" })}
      >
        Launch application <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
      </a>
    </article>
  );
}
