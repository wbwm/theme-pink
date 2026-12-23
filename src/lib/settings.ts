import type { ThemeSiteViewModel } from "@openrin/theme-sdk";

export function readSettingString(site: ThemeSiteViewModel, key: string, fallback = ""): string {
  const value = site.themeSettings[key];
  return typeof value === "string" ? value.trim() : fallback;
}

export function readSettingBool(site: ThemeSiteViewModel, key: string, fallback: boolean): boolean {
  const value = site.themeSettings[key];
  return typeof value === "boolean" ? value : fallback;
}

export function safeImageUrl(raw: string): string {
  const s = raw.trim();
  if (!s) return "";
  if (/^https?:\/\/[^\s<>"']+$/i.test(s) || /^\/[^\s<>"']*$/.test(s)) return s;
  return "";
}

export function getBannerImage(site: ThemeSiteViewModel, dark: boolean): string {
  if (dark) {
    const darkImage = safeImageUrl(readSettingString(site, "bannerImageDark"));
    if (darkImage) return darkImage;
  }
  return safeImageUrl(readSettingString(site, "bannerImage"));
}

export function getSiteAvatar(site: ThemeSiteViewModel): string {
  const configured = safeImageUrl(readSettingString(site, "siteAvatar"));
  if (configured) return configured;
  return safeImageUrl(site.siteAvatar ?? "");
}
