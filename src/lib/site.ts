// Site-wide metadata. VITE_SITE_URL comes from Netlify's URL at build time
// (vite.config.ts); absolute URLs are required for social previews.

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://srinivasnelapatla.netlify.app"
).replace(/\/$/, "");
export const SITE_NAME = "Srinivas Nelapatla";
export const SITE_TITLE = "Srinivas Nelapatla — Frontend & Mobile Application Developer";
export const SITE_DESCRIPTION =
  "Explore Srinivas Nelapatla's frontend and mobile work, including Vaaradhi News for Android and the Harglim Publishers bookstore.";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

/** Title, description, canonical URL and social-preview tags for one page. */
export function pageMeta({
  title,
  description,
  path,
  image = OG_IMAGE,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
