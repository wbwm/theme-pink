import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { SearchPageSlots, SearchPageViewModel } from "../types.ts";

export function Search({ model, render, slots }: ThemePageProps<SearchPageViewModel, SearchPageSlots>) {
  const { site } = model;
  const searchHref = buildLocalizedPath("/search", site.locale, site.defaultLocale);

  return (
    <BaseLayout site={site} render={render} title={site.t("search.title")}>
      <div class="pk-simple-page">
        <h1>{site.t("search.title")}</h1>
        <form class="pk-search-form" action={searchHref} method="get">
          <input type="search" name="q" defaultValue={model.initialQuery} placeholder={site.t("search.title")} />
          <button type="submit">搜索</button>
        </form>
        {slots.searchIsland ? <div>{slots.searchIsland}</div> : null}
      </div>
    </BaseLayout>
  );
}
