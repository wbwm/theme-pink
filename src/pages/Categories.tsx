import { buildLocalizedPath } from "@openrin/i18n/routing";
import type { ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import type { CategoriesPageViewModel } from "../types.ts";

export function Categories({ model, render }: ThemePageProps<CategoriesPageViewModel>) {
  const { site, categories } = model;
  const list = categories.length > 0 ? categories : (model.flatCategories ?? []);

  return (
    <BaseLayout site={site} render={render} title={site.t("archive.title")}>
      <div class="pk-simple-page">
        <h1>分类</h1>
        {list.length === 0 ? (
          <div class="pk-empty">{site.t("archive.empty")}</div>
        ) : (
          <ul class="pk-list">
            {list.map((cat) => (
              <li key={cat.id}>
                <a class="pk-list-title" href={buildLocalizedPath(`/categories/${cat.slug}`, site.locale, site.defaultLocale)}>
                  {cat.name}
                </a>
                <span class="pk-list-meta">{cat.postCount} 篇</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </BaseLayout>
  );
}
