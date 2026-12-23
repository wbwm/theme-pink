import type { SupportedLocale } from "@openrin/contracts/lite";
import { buildPaginationHref } from "@openrin/theme-sdk";
import type { PinkLabels } from "../labels.ts";

interface Props {
  page: number;
  totalPages: number;
  labels: PinkLabels;
  basePath: string;
  locale: SupportedLocale;
  defaultLocale: SupportedLocale;
  /** Feed pages (home / moments) use the reference site's bottom auto-load bar. */
  autoload?: boolean;
}

export function PinkPagination({
  page,
  totalPages,
  labels,
  basePath,
  locale,
  defaultLocale,
  autoload = false,
}: Props) {
  if (totalPages <= 1) return null;
  const href = (p: number) => buildPaginationHref(p, { basePath, locale, defaultLocale });
  const api = href(2).replace(/\/2$/, "/{index}");
  const isLast = page >= totalPages;

  return (
    <nav
      id="pk-navigation"
      class="pk-navigation"
      aria-label="分页"
      data-pk-pagination
      data-page={page}
      data-total-pages={totalPages}
    >
      {autoload ? (
        <div
          id="pk-autoload"
          class={`pk-autoload${isLast ? " last" : ""}`}
          data-pk-autoload=""
          data-indexdefault={page}
          data-totalpages={totalPages}
          data-normaltxt={labels.loadMore}
          data-waittxt={labels.loading}
          data-lasttxt={labels.noMore}
          data-api={api}
          role="button"
          tabindex={isLast ? undefined : 0}
          aria-disabled={isLast ? "true" : undefined}
        >
          {isLast ? labels.noMore : labels.loadMore}
        </div>
      ) : (
        <>
          {page > 1 ? (
            <a class="pk-nav-btn pk-nav-prev" href={href(page - 1)} rel="prev">
              {labels.prevPage}
            </a>
          ) : (
            <span class="pk-nav-btn pk-nav-disabled pk-nav-prev">{labels.prevPage}</span>
          )}
          <span class="pk-nav-status">
            {page} / {totalPages}
          </span>
          {page < totalPages ? (
            <a class="pk-nav-btn pk-nav-next" href={href(page + 1)} rel="next">
              {labels.nextPage}
            </a>
          ) : (
            <span class="pk-nav-btn pk-nav-disabled pk-nav-next">{labels.nextPage}</span>
          )}
        </>
      )}
    </nav>
  );
}
