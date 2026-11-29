export const siteConfig = {
  name: "Adam Leith",
  url: import.meta.env.PROD
    ? "https://www.adamleithp.com"
    : "http://localhost:1234",
  description: "The personal website of Adam Leith",
  image: "/adam-glasses.jpg",
};

export function pageMeta({
  title,
  description,
  path = "/",
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
}) {
  const url = `${siteConfig.url}${path}`;
  const image = `${siteConfig.url}${siteConfig.image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
