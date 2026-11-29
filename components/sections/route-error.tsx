import {
  type ErrorComponentProps,
  Link,
  rootRouteId,
  useMatch,
  useRouter,
} from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const isRoot = useMatch({
    strict: false,
    select: (match) => match.id === rootRouteId,
  });

  return (
    <section role="alert" className="container py-16 space-y-4">
      <h1 className="text-base font-semibold text-gray-100">
        Something went wrong
      </h1>
      <p className="text-gray-400">
        This page failed to render. Try again, or head back home.
      </p>
      {import.meta.env.DEV && error instanceof Error ? (
        <pre className="bg-gray-900 text-red-300 p-3 rounded text-[11px] overflow-auto whitespace-pre-wrap">
          {error.message}
        </pre>
      ) : null}
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            reset();
            router.invalidate();
          }}
        >
          Try again
        </Button>
        {isRoot ? null : (
          <Button size="sm" variant="ghost" render={<Link to="/" />}>
            Go home
          </Button>
        )}
      </div>
    </section>
  );
}
