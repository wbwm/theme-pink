import { RawHtml, renderNode, type ThemePageProps } from "@openrin/theme-sdk";
import { PinkCommentForm } from "../components/PinkCommentForm.tsx";
import { PinkEntryLockCard } from "../components/PinkEntryLockCard.tsx";
import { PinkPostCard } from "../components/PinkPostCard.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { stripCommentsWidget } from "../lib/content.ts";
import { formatChineseDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { EntryPageSlots, EntryPageViewModel } from "../types.ts";

export function Entry({ model, render, slots }: ThemePageProps<EntryPageViewModel, EntryPageSlots>) {
  const { site, entry } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const date = entry.publishedAt || entry.updatedAt;
  const hasCode = entry.renderedHtml.includes("<pre");
  const hasMath = entry.renderedHtml.includes("data-rin-math=") || entry.renderedHtml.includes('class="katex');

  const contentHtml = entry.isProtected ? "" : entry.renderedHtml;
  const commentAvatar = site.siteAvatar || "";
  // Comments live inside the post card (same as the reference site). Rin's built-in
  // comments widget arrives via afterContent — strip it so comments are not duplicated.
  const afterHtml = slots.afterContent
    ? stripCommentsWidget(renderNode(slots.afterContent)).trim()
    : "";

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
          avatar={entry.author?.avatarUrl || ""}
          isoDate={date}
          dateLabel={formatChineseDateInTz(date, tz)}
          pinned={entry.pinned}
          contentHtml={contentHtml}
          labels={labels}
          fold={false}
        />
        <PinkCommentForm labels={labels} avatar={commentAvatar} />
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
        {afterHtml ? (
          <div class="pk-simple-page">
            <RawHtml html={afterHtml} />
          </div>
        ) : null}
      </div>
      {hasCode ? (
        <div hidden data-rin-prose-enhance="" data-copy-label={labels.copyCode} data-copied-label={labels.copied} />
      ) : null}
    </BaseLayout>
  );
}
