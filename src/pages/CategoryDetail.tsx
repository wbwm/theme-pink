import type { ThemePageProps } from "@openrin/theme-sdk";
import { PinkPagination } from "../components/PinkPagination.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { CategoryDetailPageViewModel } from "../types.ts";

export function CategoryDetail({ model, render }: ThemePageProps<CategoryDetailPageViewModel>) {
  const { site, entries, category } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const page = Math.max(1, model.page ?? 1);
  const totalPages = Math.max(1, Math.ceil(Math.max(1, model.total) / Math.max(1, model.pageSize)));

  return (
    <BaseLayout site={site} render={render} title={category.name}>
      <div class="pk-simple-page">
        <h1>{category.name}</h1>
        {category.description ? <p class="pk-muted">{category.description}</p> : null}
        {entries.length === 0 ? (
          <div class="pk-empty">{site.t("archive.empty")}</div>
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
          basePath={`/categories/${category.slug}`}
          locale={site.locale}
          defaultLocale={site.defaultLocale}
        />
      </div>
    </BaseLayout>
  );
}
