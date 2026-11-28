import { Radio } from "@base-ui/react/radio";
import * as React from "react";
import { cn } from "@/lib/utils";

export function RadioGroupItem({
  className,
  hidden = false,
  ...props
}: React.ComponentProps<typeof Radio.Root> & { hidden?: boolean }) {
  return (
    <Radio.Root
      className={cn(
        "flex items-center justify-center rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
        hidden ? "visually-hidden opacity-0" : "size-4",
      )}
      {...props}
    >
      <Radio.Indicator
        className={
          hidden
            ? "visually-hidden opacity-0"
            : "flex size-full items-center justify-center data-unchecked:hidden after:block after:size-[9px] after:rounded-full after:bg-red-500 after:content-['']"
        }
      />
    </Radio.Root>
  );
}
