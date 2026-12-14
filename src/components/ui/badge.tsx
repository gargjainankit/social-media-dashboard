import { cn } from "@/lib/utils";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-bold text-[var(--primary-dark)]",
        className
      )}
      {...props}
    />
  );
}
