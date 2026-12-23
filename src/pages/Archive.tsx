import type { ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { formatDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { ArchivePageViewModel } from "../types.ts";

export function Archive({ model, render }: ThemePageProps<ArchivePageViewModel>) {
  const { site, groups } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);

  return (
    <BaseLayout site={site} render={render} title={site.t("archive.title")}>
      <div class="pk-simple-page">
        <h1>{site.t("archive.title")}</h1>
        {groups.length === 0 ? (
          <div class="pk-empty">{site.t("archive.empty")}</div>
        ) : (
          groups.map((group) => (
            <section key={group.year}>
              <h2>{group.year}</h2>
              <ul class="pk-list">
                {group.entries.map((entry) => (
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
            </section>
          ))
        )}
      </div>
    </BaseLayout>
  );
}
