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
  contentHtml,
  href,
  labels,
  likers = [],
  fold = true,
}: Props) {
  const split = splitContentImages(contentHtml);
  const body = fold ? foldHtml(split.html) : split.html;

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
          <div class="pk-post-title pk-selectable" data-href={href}>
            {authorName}
          </div>
          {pinned ? (
            <div class="pk-post-status sticky pk-txt-hide" title={labels.pinned}>
              {labels.pinned}
            </div>
          ) : null}
        </header>

        <section class="pk-post-content pk-selectable">
          {body ? <RawHtml html={body} /> : null}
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
      </div>
    </article>
  );
}
