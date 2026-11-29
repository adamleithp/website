import * as React from "react";
import { cn } from "@/lib/utils";

const labelVariants =
  "text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn(labelVariants, className)} {...props} />;
}

export { Label, labelVariants };
