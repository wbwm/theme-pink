import type { ThemeSiteViewModel } from "@openrin/theme-sdk";
import type { PinkLabels } from "../labels.ts";

interface Props {
  slug: string;
  passwordHint?: string | null;
  site: ThemeSiteViewModel;
  labels: PinkLabels;
}

export function PinkEntryLockCard({ slug, passwordHint, site, labels }: Props) {
  return (
    <div
      class="pk-entry-lock"
      data-rin-island="entry-unlock"
      data-hydrate="load"
      data-slug={slug}
      data-locale={site.locale}
    >
      <h2>{labels.protectedTitle}</h2>
      <p class="pk-muted">{labels.protectedDesc}</p>
      {passwordHint ? <p class="pk-muted">提示：{passwordHint}</p> : null}
      <form class="rin-entry-unlock-form pk-search-form" data-rin-unlock-form="">
        <input
          type="password"
          data-rin-unlock-input=""
          autocomplete="current-password"
          placeholder={labels.loginPass}
          aria-label={labels.loginPass}
          required
        />
        <button type="submit">{labels.submitLogin}</button>
      </form>
      <p class="pk-muted" data-rin-unlock-error="" role="alert" hidden />
    </div>
  );
}
