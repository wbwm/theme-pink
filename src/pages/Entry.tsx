import { RawHtml, type ThemePageProps } from "@openrin/theme-sdk";
import { PinkEntryLockCard } from "../components/PinkEntryLockCard.tsx";
import { PinkPostCard } from "../components/PinkPostCard.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { escapeHtml } from "../lib/content.ts";
import { formatChineseDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import { getSiteAvatar } from "../lib/settings.ts";
import type { EntryPageSlots, EntryPageViewModel } from "../types.ts";

export function Entry({ model, render, slots }: ThemePageProps<EntryPageViewModel, EntryPageSlots>) {
  const { site, entry } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const avatar = getSiteAvatar(site);
  const date = entry.publishedAt || entry.updatedAt;
  const badges = [
    ...(entry.category?.name ? [entry.category.name] : []),
    ...entry.tags.slice(0, 3).map((t) => t.name),
  ];
  const hasCode = entry.renderedHtml.includes("<pre");
  const hasMath = entry.renderedHtml.includes("data-rin-math=") || entry.renderedHtml.includes('class="katex');

  const contentHtml = entry.isProtected ? "" : entry.renderedHtml;

  return (
    <BaseLayout
      site={site}
      render={render}
      title={entry.title}
      description={entry.summary || site.siteDescription}
      ogType="article"
      ogImage={entry.coverImage || undefined}
      hasMath={hasMath}
    >
      <div id="pk-posts" class="pk-posts">
        <PinkPostCard
          id={`e${entry.id}`}
          entryId={entry.id}
          authorName={entry.author?.displayName || site.siteName}
          avatar={avatar}
          isoDate={date}
          dateLabel={formatChineseDateInTz(date, tz)}
          pinned={entry.pinned}
          badges={badges}
          titleHtml={escapeHtml(entry.title)}
          contentHtml={contentHtml}
          labels={labels}
          fold={false}
        />
        {entry.isProtected ? (
          <div class="pk-simple-page">
            <PinkEntryLockCard
              slug={entry.slug}
              passwordHint={entry.passwordHint}
              site={site}
              labels={labels}
            />
          </div>
        ) : null}
        {slots.afterContent ? <div class="pk-simple-page">{slots.afterContent}</div> : null}
        {model.comments && model.comments.length > 0 ? (
          <section class="pk-simple-page pk-entry-comments">
            <h2>
              {labels.comment}（{model.comments.length}）
            </h2>
            {model.comments.map((c) => (
              <div class="pk-comment-item" key={c.id}>
                <span class="pk-comment-name">{c.authorName}</span>
                <span class="pk-comment-date">{formatChineseDateInTz(c.createdAt, tz)}</span>
                <div class="pk-comment-content">
                  <RawHtml html={escapeHtml(c.content)} />
                </div>
              </div>
            ))}
          </section>
        ) : null}
      </div>
      {hasCode ? (
        <div hidden data-rin-prose-enhance="" data-copy-label={labels.copyCode} data-copied-label={labels.copied} />
      ) : null}
    </BaseLayout>
  );
}
