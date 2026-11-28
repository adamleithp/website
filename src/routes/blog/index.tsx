import { createFileRoute, redirect } from "@tanstack/react-router";

// The post list now lives on the home page.
export const Route = createFileRoute("/blog/")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
