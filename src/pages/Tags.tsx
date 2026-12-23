import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { TagsPageViewModel } from "../types.ts";

export function Tags({ model, render }: ThemePageProps<TagsPageViewModel>) {
  const { site, tags } = model;

  return (
    <BaseLayout site={site} render={render} title={site.t("tags.title")}>
      <div class="pk-simple-page">
        <h1>{site.t("tags.title")}</h1>
        {tags.length === 0 ? (
          <div class="pk-empty">{site.t("tags.empty")}</div>
        ) : (
          <div class="pk-tag-cloud">
            {tags.map((tag) => (
              <a
                key={tag.id}
                href={buildLocalizedPath(`/tags/${tag.slug}`, site.locale, site.defaultLocale)}
              >
                {tag.name}
                {tag.count !== undefined ? ` (${tag.count})` : ""}
              </a>
            ))}
          </div>
        )}
      </div>
    </BaseLayout>
  );
}
