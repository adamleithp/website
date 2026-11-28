# adamleithp.com

Personal site built with [TanStack Start](https://tanstack.com/start) (TanStack Router + Vite), Tailwind CSS v4, Base UI and MDX.

```bash
pnpm install
pnpm dev        # http://localhost:1234
pnpm build      # prerenders every page to dist/client
pnpm preview    # serve the production build on :3232
pnpm typecheck
```

- Posts live in `content/*.mdx`. Only `published: true` posts are listed and prerendered.
- MDX is compiled at build time (`vite.config.ts`); post metadata comes from the `virtual:posts` module (`plugins/posts.ts`).
- ```` ```tsx filepath="path/to/file.tsx" ```` code blocks are filled from that file at build time (`plugins/remarkCodeImport.ts`).
- Analytics: PostHog, configured through `VITE_POSTHOG_KEY` / `VITE_POSTHOG_HOST` in `.env`.
