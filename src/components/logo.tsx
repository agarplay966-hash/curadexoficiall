import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <h1
      className={cn(
        "text-5xl font-bold text-primary font-headline md:text-6xl",
        className
      )}
    >
      Curadex
    </h1>
  );
}
