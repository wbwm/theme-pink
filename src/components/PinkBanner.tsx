import type { ThemeSiteViewModel } from "@openrin/theme-sdk";
import type { PinkLabels } from "../labels.ts";

interface Props {
  site: ThemeSiteViewModel;
  labels: PinkLabels;
  homeHref: string;
  avatar: string;
  subtitle: string;
  showAvatar: boolean;
}

export function PinkBanner({ site, homeHref, avatar, subtitle, showAvatar }: Props) {
  return (
    <header id="pk-banner">
      <div id="pk-banner-bg" aria-hidden="true" />
      <div id="pk-banner-info">
        <div class="pk-name">
          <a class="pk-name-link" href={homeHref} title={site.siteName}>
            <strong class={site.locale === "en" ? "en" : "zh"}>{site.siteName}</strong>
          </a>
        </div>
        {showAvatar ? (
          <div
            class="pk-avatar"
            role="img"
            aria-label={site.siteName}
            style={avatar ? { backgroundImage: `url("${avatar.replace(/["\\]/g, "\\$&")}")` } : undefined}
          />
        ) : null}
      </div>
      {subtitle ? <div id="pk-banner-subinfo">{subtitle}</div> : null}
    </header>
  );
}
