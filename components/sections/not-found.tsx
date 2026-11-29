import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function NotFound({ message }: { message?: string }) {
  return (
    <section className="container py-16 space-y-4">
      <h1 className="text-base font-semibold text-gray-100">Page not found</h1>
      <p className="text-gray-400">
        {message ?? "The page you're looking for doesn't exist."}
      </p>
      <Button size="sm" variant="secondary" render={<Link to="/" />}>
            Go home
          </Button>
    </section>
  );
}
