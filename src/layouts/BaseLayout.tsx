import { buildLocalizedPath } from "@openrin/i18n/routing";
import { InlineScript, type SsrNode, type ThemeRenderContext, type ThemeSiteViewModel } from "@openrin/theme-sdk";
import { BODY_PINK_SCRIPT } from "../components/PinkScripts.ts";
import { PinkBanner } from "../components/PinkBanner.tsx";
import { PinkBar } from "../components/PinkBar.tsx";
import { PinkHead } from "../components/PinkHead.tsx";
import { PinkMisc } from "../components/PinkMisc.tsx";
import { getPinkLabels } from "../labels.ts";
import { getSiteAvatar, readSettingBool, readSettingString } from "../lib/settings.ts";

interface Props {
  site: ThemeSiteViewModel;
  render: ThemeRenderContext;
  headerActions?: SsrNode;
  title?: string;
  description?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  hasMath?: boolean;
  canonicalPath?: string;
  children?: SsrNode;
}

export function BaseLayout({
  site,
  render,
  title,
  description,
  ogImage,
  ogType = "website",
  hasMath = false,
  canonicalPath,
  children,
}: Props) {
  const labels = getPinkLabels(site.locale);
  const homeHref = buildLocalizedPath("/", site.locale, site.defaultLocale);
  const friendsHref = buildLocalizedPath("/friends", site.locale, site.defaultLocale);
  const rssHref = buildLocalizedPath("/rss.xml", site.locale, site.defaultLocale);
  const adminHref = "/admin/";
  const showBar = readSettingBool(site, "showBar", true);
  const showMisc = readSettingBool(site, "showMisc", true);
  const showBackdrop = readSettingBool(site, "showBackdrop", true);
  const avatar = getSiteAvatar(site);
  const subtitle = readSettingString(site, "siteSubtitle") || site.siteDescription;
  const footerText = readSettingString(site, "footerText");

  return (
    <html lang={site.locale} class="theme-pink" data-color-mode="light" data-color-preference="auto">
      <PinkHead
        site={site}
        render={render}
        title={title}
        description={description}
        ogImage={ogImage}
        ogType={ogType}
        hasMath={hasMath}
        canonicalPath={canonicalPath}
        rssHref={rssHref}
        showBackdrop={showBackdrop}
      />
      <body>
        <a class="pk-skip-link" href="#pk-posts">
          {labels.skipToContent}
        </a>
        <div id="pk-container" class="pk-container">
          <PinkBar
            labels={labels}
            showBar={showBar}
            adminHref={adminHref}
            friendsHref={friendsHref}
          />
          <PinkBanner
            site={site}
            labels={labels}
            homeHref={homeHref}
            avatar={avatar}
            subtitle={subtitle}
            showAvatar={true}
          />
          <main id="main">
            {render.pageBeforeMain ? <div class="rin-slot-before-main">{render.pageBeforeMain}</div> : null}
            {children}
            {render.pageAfterMain ? <div class="rin-slot-after-main">{render.pageAfterMain}</div> : null}
          </main>
        </div>
        <PinkMisc labels={labels} showMisc={showMisc} footerText={footerText} />
        <InlineScript code={BODY_PINK_SCRIPT} />
        {render.bodyEndAssets}
        {render.bodyEndExtra}
      </body>
    </html>
  );
}
