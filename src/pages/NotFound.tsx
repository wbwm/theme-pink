import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { NotFoundPageViewModel, ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";

export function NotFound({ model, render }: ThemePageProps<NotFoundPageViewModel>) {
  const { site } = model;
  const homeHref = buildLocalizedPath("/", site.locale, site.defaultLocale);

  return (
    <BaseLayout site={site} render={render} title="404">
      <div class="pk-simple-page">
        <h1>404</h1>
        <div class="pk-empty">
          <a href={homeHref}>返回首页</a>
        </div>
      </div>
    </BaseLayout>
  );
}
