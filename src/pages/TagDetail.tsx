import type { ThemePageProps } from "@openrin/theme-sdk";
import { PinkPagination } from "../components/PinkPagination.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { TagDetailPageViewModel } from "../types.ts";

export function TagDetail({ model, render }: ThemePageProps<TagDetailPageViewModel>) {
  const { site, entries, tagName } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const page = Math.max(1, model.page ?? 1);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const total = model.total ?? entries.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <BaseLayout site={site} render={render} title={tagName}>
      <div class="pk-simple-page">
        <h1>{tagName}</h1>
        {entries.length === 0 ? (
          <div class="pk-empty">{site.t("tags.emptyDetail")}</div>
        ) : (
          <ul class="pk-list">
            {entries.map((entry) => (
              <li key={entry.id}>
                <a class="pk-list-title" href={entry.path || `/post/${entry.slug}`}>
                  {entry.title}
                </a>
                <span class="pk-list-meta">
                  {formatDateInTz(entry.publishedAt || entry.updatedAt, tz)}
                </span>
              </li>
            ))}
          </ul>
        )}
        <PinkPagination
          page={page}
          totalPages={totalPages}
          labels={labels}
          basePath={`/tags/${model.tagSlug}`}
          locale={site.locale}
          defaultLocale={site.defaultLocale}
        />
      </div>
    </BaseLayout>
  );
}
