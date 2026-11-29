import { createFileRoute } from "@tanstack/react-router";
import { BlogPostList } from "@/components/sections/blog-post-list";
import { Separator } from "@/components/ui/separator";
import { Bold, H1, P } from "@/components/ui/typography";
import { getAllPosts } from "@/lib/posts";
import { pageMeta, siteConfig } from "@/lib/site";

export const Route = createFileRoute("/")({
  loader: () => ({ posts: getAllPosts() }),
  head: () =>
    pageMeta({
      title: siteConfig.name,
      description: "Blogging about web development, design, and more.",
    }),
  component: HomePage,
});

function ExternalLink({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`underline ${className}`}
    >
      {children}
    </a>
  );
}

function HomePage() {
  const { posts } = Route.useLoaderData();

  return (
    <div className="container py-12 sm:py-16 space-y-10">
      <section className="space-y-4">
        <img
          src="/adam-glasses.jpg"
          alt="Adam Leith"
          width={56}
          height={56}
          className="size-14 rounded-full"
        />
        <H1 className="text-gray-200">Adam Leith</H1>
        <P className="text-gray-300">
          I currently work as a UX Platform Engineer at{" "}
          <ExternalLink
            href="https://www.posthog.com"
            className="text-[rgba(247,165,1,1)] hover:text-[#947b49]"
          >
            PostHog
          </ExternalLink>
          . I specialize in building fast & accessible web applications using
          modern technologies with a high attention to detail in terms of design
          and user experience. I write about <Bold>frontend development</Bold>,{" "}
          <Bold>design</Bold> and <Bold>user experience</Bold>.
        </P>
        <P className="text-gray-300">
          More stuff from me on{" "}
          <ExternalLink
            href="https://dribbble.com/adamleithp/shots"
            className="text-[rgb(234,76,137)] hover:text-[rgb(181,65,104)]"
          >
            Dribbble
          </ExternalLink>
          ,{" "}
          <ExternalLink
            href="https://www.linkedin.com/in/adamleithp"
            className="text-[#2766BC] hover:text-[#1c4a8a]"
          >
            LinkedIn
          </ExternalLink>
          ,{" "}
          <ExternalLink
            href="https://github.com/adamleithp"
            className="text-[#f2f2f2] hover:text-[#adadad]"
          >
            GitHub
          </ExternalLink>
          , and{" "}
          <ExternalLink
            href="https://x.com/adamleithp"
            className="text-[#f2f2f2] hover:text-[#adadad]"
            label="X"
          >
            𝕏
          </ExternalLink>
          .
        </P>
      </section>

      <Separator />

      <section aria-labelledby="writing" className="space-y-3">
        <h2 id="writing" className="text-[11px] font-medium uppercase tracking-wider text-gray-500">
          Writing
        </h2>
        <BlogPostList posts={posts} />
      </section>
    </div>
  );
}
