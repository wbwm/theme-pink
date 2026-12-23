import { RawHtml } from "@openrin/theme-sdk";
import { foldHtml, galleryClass, splitContentImages } from "../lib/content.ts";
import type { PinkLabels } from "../labels.ts";

interface Props {
  id: string;
  entryId?: number;
  authorName: string;
  avatar: string;
  dateLabel: string;
  isoDate: string;
  pinned?: boolean;
  badges?: string[];
  titleHtml?: string;
  contentHtml: string;
  href?: string;
  labels: PinkLabels;
  likers?: string[];
  fold?: boolean;
}

export function PinkPostCard({
  id,
  entryId,
  authorName,
  avatar,
  dateLabel,
  isoDate,
  pinned = false,
  badges = [],
  titleHtml,
  contentHtml,
  href,
  labels,
  likers = [],
  fold = true,
}: Props) {
  const split = splitContentImages(contentHtml);
  const body = fold ? foldHtml(split.html) : split.html;
  const hasAside = likers.length > 0 || entryId !== undefined;
  const hasTitle = Boolean(titleHtml?.trim());
  const hasBody = Boolean(body.trim());

  return (
    <article
      class="pk-post pk-clear"
      data-pk-post-id={id}
      data-pk-entry-id={entryId}
      data-date={isoDate}
      data-author={authorName}
    >
      <div class="pk-post-avatar">
        {avatar ? (
          <img src={avatar} alt={authorName} loading="lazy" draggable="false" />
        ) : (
          <div class="pk-avatar-fallback" aria-hidden="true" />
        )}
      </div>
      <div class="pk-post-main">
        <header class="pk-post-header">
          {href ? (
            <a class="pk-post-title pk-selectable" href={href}>
              {authorName}
            </a>
          ) : (
            <div class="pk-post-title pk-selectable">{authorName}</div>
          )}
          {pinned ? (
            <div class="pk-post-status sticky pk-txt-hide" title={labels.pinned}>
              {labels.pinned}
            </div>
          ) : null}
          {badges.length > 0 ? (
            <div class="pk-post-mark">
              {badges.map((b) => (
                <div class="pk-mark-block" key={b}>
                  {b}
                </div>
              ))}
            </div>
          ) : null}
        </header>

        <section class="pk-post-content pk-selectable">
          {hasTitle ? (
            <h1 class="pk-entry-title">
              <RawHtml html={titleHtml || ""} />
            </h1>
          ) : null}
          {hasBody ? <RawHtml html={body} /> : null}
          {split.images.length > 0 ? (
            <div class={`pk-post-gallery ${galleryClass(split.images.length)}`}>
              {split.images.map((src, i) => (
                <a href={src} target="_blank" rel="noopener noreferrer" key={`${src}-${i}`}>
                  <img src={src} alt="" loading="lazy" draggable="false" />
                </a>
              ))}
            </div>
          ) : null}
        </section>

        <footer class="pk-post-footer">
          <div class="pk-post-info pk-selectable">{dateLabel}</div>
          <div class="pk-post-fun">
            <div class="pk-fun-ico pk-txt-hide" data-pk-fun-ico="" aria-label="互动">
              互动
            </div>
            <div class="pk-fun-box">
              <div
                class="pk-fun-btn like"
                data-liketext={labels.like}
                data-likedtext={labels.unlike}
              >
                {labels.like}
              </div>
              <div class="pk-fun-btn comment">{labels.comment}</div>
            </div>
          </div>
        </footer>

        {hasAside ? (
          <aside class={`pk-post-aside${likers.length > 0 ? " pk-show" : ""}`}>
            <div
              class={`pk-fun-area pk-post-like${likers.length > 0 ? " pk-show" : ""}`}
              data-likers={likers.join(",")}
            >
              <ul class="pk-like-userslist">
                {likers.map((name, i) => (
                  <li class="pk-like-name" data-separator="," key={`${name}-${i}`}>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
            <div class="pk-fun-area pk-post-comment pk-show">
              <ul class="pk-comment-itemslist" />
            </div>
          </aside>
        ) : null}
        {entryId !== undefined ? (
          <div class="pk-comment-form">
            <textarea name="comment" maxlength="280" placeholder={labels.commentPlaceholder} />
            <div class="pk-comment-actions">
              <span class="pk-comment-tip">Ctrl + Enter</span>
              <button type="button">{labels.sendComment}</button>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
