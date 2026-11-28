import { createFileRoute } from "@tanstack/react-router";
import { Smile } from "lucide-react";
import FormBuilder from "@/components/examples/dynamic-form-builder";
import { ErrorBoundary } from "@/components/sections/error-boundary";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Code, H1, H3, P } from "@/components/ui/typography";
import { pageMeta, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/apps/dynamic-form-builder")({
  head: () =>
    pageMeta({
      title: `App: Dynamic Form Builder | ${siteConfig.name}`,
      description:
        "Generate highly functional forms from a JSON API with React hook form, yup validation.",
      path: "/apps/dynamic-form-builder",
    }),
  component: FormBuilderPage,
});

const TODO: Array<[boolean, React.ReactNode]> = [
  [true, "Validation"],
  [true, "Generate react hook form schema from form items"],
  [
    true,
    <>
      Proof of concept <Smile size={14} className="stroke-green-500" />
    </>,
  ],
  [false, "Element: Textarea"],
  [false, "Element: Input file"],
  [false, "Element: Utilize subType for more complex form items and validation"],
  [false, "Drag and drop"],
  [false, "Nested elements"],
  [false, "Embeddable & Exportable"],
];

function FormBuilderPage() {
  return (
    <div className="container py-12 sm:py-16 space-y-6">
      <H1>Dynamic form builder</H1>
      <P>
        What&apos;s this? This is a proof of concept app that allows you to
        build highly dynamic forms from a JSON api. This includes validation
        provided by <Code>yup</Code> and <Code>react-hook-form</Code>
      </P>
      <P>
        Try editing the JSON on the left, and immediately see the resulting form
        on the right.
      </P>
      <ErrorBoundary>
        <FormBuilder />
      </ErrorBoundary>
      <Separator />
      <div className="space-y-3">
        <H3>Todo:</H3>
        <ul className="space-y-1.5 text-sm [&_li]:flex [&_li]:items-center [&_li]:gap-2">
          {TODO.map(([done, label], i) => (
            <li key={i}>
              <Checkbox checked={done} disabled /> {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
