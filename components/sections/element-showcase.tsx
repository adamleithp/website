import { cn } from "@/lib/utils";
import { ErrorBoundary } from "./error-boundary";

export function ElementShowcase({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-6 p-6 border border-gray-800 rounded", className)}>
      <ErrorBoundary>{children}</ErrorBoundary>
    </div>
  );
}
