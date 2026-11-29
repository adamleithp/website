import { format } from "date-fns";

// Absolute date only: relative ("3 months ago") text would differ between the
// prerendered HTML and the client, causing hydration mismatches.
export function BlogPostDate({ date }: { date: string }) {
  const value = new Date(Number(date) * 1000);
  return <time dateTime={value.toISOString()}>{format(value, "MMM d, yyyy")}</time>;
}
