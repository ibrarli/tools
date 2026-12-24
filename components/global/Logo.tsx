import { cn } from "@/lib/ui";

export default function Logo({ className = "text-lg" }: { className?: string }) {
  return (
    <span className={cn("font-heading font-bold tracking-tight", className)}>
      Apen <span className="text-brand-gradient">Tools</span>
    </span>
  );
}
