import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps } from "react";

export function H1({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("scroll-m-20 text-lg font-bold tracking-tight", className)}
      {...props}
    />
  );
}
export function H2({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "scroll-m-20 text-sm font-semibold mt-8 first:mt-0",
        className,
      )}
      {...props}
    />
  );
}
export function H3({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("scroll-m-20 text-xs font-semibold", className)}
      {...props}
    />
  );
}
export function H4({ className, ...props }: ComponentProps<"h4">) {
  return (
    <h4
      className={cn("scroll-m-20 text-xs font-medium", className)}
      {...props}
    />
  );
}
export function P({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-xs leading-5 [&:not(:first-child)]:mt-4 font-light",
        className,
      )}
      {...props}
    />
  );
}
export function List({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("my-4 ml-5 list-disc text-xs [&>li]:mt-1.5", className)}
      {...props}
    />
  );
}
export function OrderedList({ className, ...props }: ComponentProps<"ol">) {
  return (
    <ol
      className={cn("my-4 ml-5 list-decimal text-xs [&>li]:mt-1.5", className)}
      {...props}
    />
  );
}
export function Blockquote({ className, ...props }: ComponentProps<"blockquote">) {
  return (
    <blockquote
      className={cn("mt-4 border-l-2 pl-4 italic text-xs", className)}
      {...props}
    />
  );
}
export function Code({ className, ...props }: ComponentProps<"code">) {
  return (
    <code
      className={cn("bg-gray-900 px-1 py-px rounded text-[11px]", className)}
      {...props}
    />
  );
}
export function Pre({ className, ...props }: ComponentProps<"pre">) {
  return (
    <pre
      className={cn(
        "my-4 bg-gray-900 text-white p-3 rounded text-[11px] leading-5 overflow-auto [&_code]:p-0 [&_code]:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}
export function Bold({ className, ...props }: ComponentProps<"strong">) {
  return <strong className={cn("font-semibold", className)} {...props} />;
}
export function Link({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn(
        "text-blue-500 hover:underline inline-flex gap-[2px] items-center",
        className,
      )}
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children} <ArrowUpRight size={12} strokeWidth={1.5} />
    </a>
  );
}
