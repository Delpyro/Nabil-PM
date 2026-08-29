import { cn } from "@/lib/utils";

export function SectionIndex({
  index,
  label,
  className,
}: {
  index: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-3", className)}>
      <span className="label-mono text-gold">{index}</span>
      <span className="label-mono">{label}</span>
    </div>
  );
}
