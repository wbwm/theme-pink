import {
  InlineScript,
  InlineStyle,
  type ThemeRenderContext,
  type ThemeSiteViewModel,
} from "@openrin/theme-sdk";
import { HEAD_PINK_SCRIPT } from "./PinkScripts.ts";
import { getBannerImage, getSiteAvatar, readSettingString } from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
  render: ThemeRenderContext;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType: "website" | "article";
  hasMath?: boolean;
  canonicalPath?: string;
  rssHref: string;
  showBackdrop: boolean;
}

function inferFaviconMimeType(href: string): string | undefined {
  const clean = href.split(/[?#]/, 1)[0]?.toLowerCase() ?? "";
  if (clean.endsWith(".webp")) return "image/webp";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".svg")) return "image/svg+xml";
  if (clean.endsWith(".ico")) return "image/x-icon";
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  if (clean.endsWith(".avif")) return "image/avif";
  return undefined;
}

function cssUrl(value: string): string {
  return `url("${value.replace(/["\\]/g, "\\$&")}")`;
}

export function PinkHead({
  site,
  render,
  title,
  description,
  ogImage,
  ogType,
  hasMath = false,
  canonicalPath,
  rssHref,
  showBackdrop,
}: Props) {
  const pageTitle = title ? `${title} · ${site.siteName}` : site.siteName;
  const pageDesc = description || site.siteDescription;
  const faviconHref = site.siteFavicon?.trim() || "";
  const canonicalUrl = `${render.origin}${canonicalPath ?? render.pathname}`;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith("http://") || ogImage.startsWith("https://")
      ? ogImage
      : `${render.origin}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`
    : getSiteAvatar(site) || "";

  const banner = getBannerImage(site, false);
  const bannerDark = getBannerImage(site, true);
  const position = readSettingString(site, "bannerPosition", "0");
  const avatar = getSiteAvatar(site);

  const vars: string[] = [];
  if (banner) vars.push(`--pk-banner-image: ${cssUrl(banner)};`);
  if (bannerDark) vars.push(`--pk-banner-image-dark: ${cssUrl(bannerDark)};`);
  if (position) vars.push(`--pk-banner-position: ${position};`);
  if (avatar) vars.push(`--pk-avatar-image: ${cssUrl(avatar)};`);
  if (!showBackdrop) vars.push(`--pk-backdrop: none;`);

  return (
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {faviconHref ? (
        <link rel="icon" href={faviconHref} type={inferFaviconMimeType(faviconHref)} />
      ) : (
        <link rel="icon" href="data:," />
      )}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:site_name" content={site.siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      {resolvedOgImage ? <meta property="og:image" content={resolvedOgImage} /> : null}
      <meta name="twitter:card" content={resolvedOgImage ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:image" content={resolvedOgImage} />
      <link rel="alternate" type="application/rss+xml" title={site.siteName} href={rssHref} />
      {site.localeLinks.map((link) => (
        <link rel="alternate" hreflang={link.locale} href={`${render.origin}${link.href}`} />
      ))}
      {hasMath ? (
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.25/dist/katex.min.css"
          crossorigin="anonymous"
        />
      ) : null}
      {render.headAssets}
      <InlineScript code={HEAD_PINK_SCRIPT} />
      <InlineStyle css={`:root{${vars.join("")}}`} />
      {render.headExtra}
    </head>
  );
}
