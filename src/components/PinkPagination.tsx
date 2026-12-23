import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { SupportedLocale } from "@openrin/contracts/lite";
import type { PinkLabels } from "../labels.ts";

interface Props {
  page: number;
  totalPages: number;
  labels: PinkLabels;
  basePath: string;
  locale: SupportedLocale;
  defaultLocale: SupportedLocale;
}

export function PinkPagination({ page, totalPages, labels, basePath, locale, defaultLocale }: Props) {
  if (totalPages <= 1) return null;
  const href = (p: number) => {
    const base = buildLocalizedPath(basePath, locale, defaultLocale);
    return p <= 1 ? base : `${base.replace(/\/$/, "")}?page=${p}`;
  };

  return (
    <nav id="pk-navigation" class="pk-navigation" aria-label="分页">
      {page > 1 ? (
        <a href={href(page - 1)}>{labels.prevPage}</a>
      ) : (
        <span class="pk-nav-disabled">{labels.prevPage}</span>
      )}
      <span class="pk-nav-disabled">{labels.autoLoad}</span>
      {page < totalPages ? (
        <a href={href(page + 1)}>{labels.nextPage}</a>
      ) : (
        <span class="pk-nav-disabled">{labels.nextPage}</span>
      )}
    </nav>
  );
}
