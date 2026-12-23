import { RawHtml, type ThemePageProps } from "@openrin/theme-sdk";
import { BaseLayout } from "../layouts/BaseLayout.tsx";
import { getPinkLabels } from "../labels.ts";
import { safeImageUrl } from "../lib/settings.ts";
import type { FriendsPageSlots, FriendsPageViewModel } from "../types.ts";

export function Friends({ model, render, slots }: ThemePageProps<FriendsPageViewModel, FriendsPageSlots>) {
  const { site, friends } = model;
  const labels = getPinkLabels(site.locale);
  const noticeHtml = model.noticeHtml || "";

  return (
    <BaseLayout site={site} render={render} title={site.t("friends.title")}>
      <div class="pk-simple-page">
        <h1>{site.t("friends.title")}</h1>
        {noticeHtml ? (
          <div class="pk-friend-notice">
            <RawHtml html={noticeHtml} />
          </div>
        ) : null}
        {slots.friendApply ? <div class="pk-friend-notice">{slots.friendApply}</div> : null}
        {friends.length === 0 ? (
          <div class="pk-empty">{site.t("friends.empty")}</div>
        ) : (
          friends.map((friend) => {
            const avatar = safeImageUrl(friend.avatarUrl);
            return (
              <div class="pk-friend-card" key={friend.id}>
                {avatar ? <img src={avatar} alt={friend.name} loading="lazy" /> : null}
                <div class="pk-friend-main">
                  <a class="pk-friend-name" href={friend.siteUrl} target="_blank" rel="noopener noreferrer">
                    {friend.name}
                  </a>
                  <div class="pk-friend-desc">{friend.description}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </BaseLayout>
  );
}
