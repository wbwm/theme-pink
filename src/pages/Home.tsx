import type { ThemePageProps } from "@openrin/theme-sdk";
import { PinkPagination } from "../components/PinkPagination.tsx";
import { PinkPostCard } from "../components/PinkPostCard.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { escapeHtml } from "../lib/content.ts";
import { formatChineseDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { getSiteAvatar } from "../lib/settings.ts";
import type { HomePageViewModel } from "../types.ts";

export function Home({ model, render }: ThemePageProps<HomePageViewModel>) {
  const { site, entries } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const page = Math.max(1, model.page ?? 1);
  const total = model.total ?? entries.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const avatar = getSiteAvatar(site);
  const author = entries[0]?.author?.displayName || site.siteName;

  return (
    <BaseLayout site={site} render={render} description={site.siteDescription}>
      <div
        id="pk-posts"
        class="pk-posts"
        data-pk-moments-api="/api/v1/moments?page=1&pageSize=20"
        data-pk-author={author}
        data-pk-avatar={avatar}
      >
        {entries.length === 0 ? (
          <div class="pk-simple-page">
            <div class="pk-empty">{site.t("entry.emptyPosts")}</div>
          </div>
        ) : (
          entries.map((entry) => {
            const href = entry.path || `/post/${entry.slug}`;
            const date = entry.publishedAt || entry.updatedAt;
            const parts: string[] = [];
            parts.push(`<p><a href="${escapeHtml(href)}">${escapeHtml(entry.title)}</a></p>`);
            if (entry.summary?.trim()) parts.push(`<p>${escapeHtml(entry.summary.trim())}</p>`);
            if (entry.coverImage) {
              parts.push(`<p><img src="${escapeHtml(entry.coverImage)}" alt="" /></p>`);
            }
            const badges = [
              ...(entry.category?.name ? [entry.category.name] : []),
              ...entry.tags.slice(0, 2).map((t) => t.name),
            ];
            return (
              <PinkPostCard
                key={entry.id}
                id={`e${entry.id}`}
                entryId={entry.id}
                authorName={author}
                avatar={avatar}
                isoDate={date}
                dateLabel={formatChineseDateInTz(date, tz)}
                pinned={entry.pinned}
                badges={badges}
                contentHtml={parts.join("")}
                href={href}
                labels={labels}
                fold={true}
              />
            );
          })
        )}

        <PinkPagination
          page={page}
          totalPages={totalPages}
          labels={labels}
          basePath="/"
          locale={site.locale}
          defaultLocale={site.defaultLocale}
        />
      </div>
    </BaseLayout>
  );
}
