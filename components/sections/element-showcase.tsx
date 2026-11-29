import { ErrorBoundary } from "./error-boundary";

// Showcases always span the article width. Posts may pass a className
// (e.g. "max-w-64"), but it was never applied and squeezes embedded code
// blocks, so it is intentionally ignored.
export function ElementShowcase({
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="my-6 space-y-6 p-6 border border-gray-800 rounded">
      <ErrorBoundary>{children}</ErrorBoundary>
    </div>
  );
}
