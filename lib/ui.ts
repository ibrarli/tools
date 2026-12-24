export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");

// Same variants and sizes as the Apen UI <Button>.
const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all outline-none select-none active:scale-[0.98] focus-visible:ring-4 focus-visible:ring-ring/25 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

const variants = {
  brand: "bg-brand-gradient text-white shadow-sm shadow-primary/25 hover:opacity-90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-accent",
  ghost: "hover:bg-accent hover:text-accent-foreground",
};

const sizes = {
  default: "h-10 px-5",
  sm: "h-8 px-3.5 text-xs",
  lg: "h-12 px-7 text-base",
  icon: "size-10",
};

export function button({
  variant = "brand",
  size = "default",
  className,
}: { variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}
