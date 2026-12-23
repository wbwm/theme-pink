import type { ThemePageProps } from "@openrin/theme-sdk";
import { PinkCommentForm } from "../components/PinkCommentForm.tsx";
import { PinkPagination } from "../components/PinkPagination.tsx";
import { PinkPostCard } from "../components/PinkPostCard.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { escapeHtml } from "../lib/content.ts";
import { formatChineseDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { HomePageViewModel } from "../types.ts";

export function Home({ model, render }: ThemePageProps<HomePageViewModel>) {
  const { site, entries } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const page = Math.max(1, model.page ?? 1);
  const total = model.total ?? entries.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const author = entries[0]?.author?.displayName || site.siteName;
  const authorAvatar = entries[0]?.author?.avatarUrl || "";
  const commentAvatar = site.siteAvatar || "";

  return (
    <BaseLayout site={site} render={render} description={site.siteDescription}>
      <div
        id="pk-posts"
        class="pk-posts"
        data-pk-moments-api="/api/v1/moments?page=1&pageSize=20"
        data-pk-author={author}
        data-pk-avatar={authorAvatar}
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
            if (entry.summary?.trim()) parts.push(`<p>${escapeHtml(entry.summary.trim())}</p>`);
            if (entry.coverImage) {
              parts.push(`<p><img src="${escapeHtml(entry.coverImage)}" alt="" /></p>`);
            }
            return (
              <PinkPostCard
                key={entry.id}
                id={`e${entry.id}`}
                entryId={entry.id}
                authorName={entry.author?.displayName || author}
                avatar={entry.author?.avatarUrl || ""}
                isoDate={date}
                dateLabel={formatChineseDateInTz(date, tz)}
                pinned={entry.pinned}
                contentHtml={parts.join("")}
                href={href}
                labels={labels}
                fold={true}
              />
            );
          })
        )}
        <PinkCommentForm labels={labels} avatar={commentAvatar} />
        <PinkPagination
          page={page}
          totalPages={totalPages}
          labels={labels}
          basePath="/"
          locale={site.locale}
          defaultLocale={site.defaultLocale}
          autoload
        />
      </div>
    </BaseLayout>
  );
}
