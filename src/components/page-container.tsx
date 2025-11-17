import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "container mx-auto flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-12 text-center",
        className
      )}
    >
      {children}
    </div>
  );
}
