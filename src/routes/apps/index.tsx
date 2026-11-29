import { createFileRoute, Link } from "@tanstack/react-router";
import { H1, H3 } from "@/components/ui/typography";
import { pageMeta, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/apps/")({
  head: () =>
    pageMeta({
      title: `Apps | ${siteConfig.name}`,
      description: "Playground for different apps",
      path: "/apps",
    }),
  component: AppsPage,
});

function AppsPage() {
  return (
    <div className="container py-12 sm:py-16 space-y-6">
      <H1>Apps</H1>
      <ul>
        <li>
          <Link
            to="/apps/dynamic-form-builder"
            className="block -mx-3 rounded-md px-3 py-3 space-y-1 transition-colors hover:bg-gray-900"
          >
            <H3>Dynamic form builder (POC)</H3>
            <p className="text-[11px] leading-5 text-gray-400">
              Generate highly functional forms from a JSON API with React hook
              form, yup validation.
            </p>
          </Link>
        </li>
      </ul>
    </div>
  );
}
