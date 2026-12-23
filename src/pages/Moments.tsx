import type { ThemePageProps } from "@openrin/theme-sdk";
import { PinkCommentForm } from "../components/PinkCommentForm.tsx";
import { PinkPagination } from "../components/PinkPagination.tsx";
import { PinkPostCard } from "../components/PinkPostCard.tsx";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { formatChineseDateInTz, resolveSiteTimeZone } from "../lib/format-time.ts";
import type { MomentsPageViewModel } from "../types.ts";

export function Moments({ model, render }: ThemePageProps<MomentsPageViewModel>) {
  const { site, moments } = model;
  const labels = getPinkLabels(site.locale);
  const tz = resolveSiteTimeZone(site);
  const page = Math.max(1, model.page ?? 1);
  const pageSize = Math.max(1, model.pageSize ?? 20);
  const total = model.total ?? moments.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const commentAvatar = moments[0]?.authorAvatar || site.siteAvatar || "";

  return (
    <BaseLayout site={site} render={render} title={labels.momentsTitle}>
      <div id="pk-posts" class="pk-posts">
        {moments.length === 0 ? (
          <div class="pk-simple-page">
            <div class="pk-empty">{site.t("moments.empty")}</div>
          </div>
        ) : (
          moments.map((moment) => (
            <PinkPostCard
              key={moment.id}
              id={`m${moment.id}`}
              authorName={moment.authorName || site.siteName}
              avatar={moment.authorAvatar || ""}
              isoDate={moment.createdAt}
              dateLabel={formatChineseDateInTz(moment.createdAt, tz)}
              contentHtml={moment.renderedHtml}
              labels={labels}
              fold={true}
            />
          ))
        )}
        <PinkCommentForm labels={labels} avatar={commentAvatar} />
        <PinkPagination
          page={page}
          totalPages={totalPages}
          labels={labels}
          basePath="/moments"
          locale={site.locale}
          defaultLocale={site.defaultLocale}
        />
      </div>
    </BaseLayout>
  );
}
