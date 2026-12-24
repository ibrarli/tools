import { cn } from "@/lib/ui";

interface FiltersProps {
  categories: { name: string; count: number }[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function Filters({ categories, activeCategory, onCategoryChange }: FiltersProps) {
  return (
    <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5 rounded-3xl bg-card p-3 shadow-soft">
      {categories.map(({ name, count }) => {
        const active = activeCategory === name;
        return (
          <button
            key={name}
            type="button"
            aria-pressed={active}
            disabled={!count && !active}
            onClick={() => onCategoryChange(name)}
            className={cn(
              "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors outline-none focus-visible:ring-4 focus-visible:ring-ring/25 disabled:opacity-40",
              active ? "bg-foreground text-background" : "bg-muted text-muted-foreground enabled:hover:bg-accent enabled:hover:text-foreground",
            )}
          >
            {name}
            <span className={cn("tabular-nums", active ? "opacity-70" : "opacity-60")}>{count}</span>
          </button>
        );
      })}
    </div>
  );
}
