import type { PinkLabels } from "../labels.ts";
import { STICKERS, STICKER_CDN, stickerChar } from "../lib/stickers.ts";

interface Props {
  labels: PinkLabels;
  avatar?: string;
}

/** Single global comment form, moved into a post's comment list by PinkScripts on "评论" click. */
export function PinkCommentForm({ labels, avatar = "" }: Props) {
  return (
    <form
      id="pk-comment-form"
      class="pk-comment-form"
      data-pk-comment-form=""
      data-edit-label={labels.edit}
      data-collapse-label={labels.collapse}
      autocomplete="off"
      autocapitalize="off"
      autocorrect="off"
    >
      <div class="textarea">
        <span data-pk-comment-mirror="" />
        <textarea
          name="comment"
          spellcheck="false"
          maxlength="280"
          required
          placeholder={labels.commentPlaceholder}
          aria-label={labels.commentPlaceholder}
        />
      </div>
      <div class="stickerarea pk-stickers" data-pk-sticker-area="">
        <div class="sticker-list" data-pk-sticker-list="">
          {STICKERS.map((s) => (
            <img
              class="sticker-img"
              src={STICKER_CDN + s.file + ".svg"}
              data-file={s.file}
              data-shortcode={s.shortcode}
              data-char={stickerChar(s.file)}
              loading="lazy"
              draggable="false"
              role="button"
              alt=""
            />
          ))}
          <i class="sticker-btn more pk-txt-hide" data-pk-sticker-more="">
            {labels.moreStickers}
          </i>
        </div>
        <div class="sticker-meta">
          {labels.stickerCredit}
          <a
            href="https://twitter.github.io/twemoji/"
            target="_blank"
            rel="nofollow noopener noreferrer"
          >
            Twitter
          </a>
        </div>
      </div>
      <div class="infoarea pk-clear">
        <div class="input pk-left-flex">
          <div class="inp-avatar">
            <span
              class="avatar-img"
              data-pk-comment-avatar=""
              style={avatar ? { backgroundImage: `url("${avatar.replace(/["\\]/g, "\\$&")}")` } : undefined}
            />
            <a
              class="avatar-apply meta-summary-hide"
              href="https://www.gravatar.com"
              target="_blank"
              rel="nofollow noopener noreferrer"
            >
              {labels.applyAvatar}
            </a>
          </div>
          <div class="inp-meta">
            <div class="meta-item">
              <input
                class="meta-summary-name"
                type="text"
                name="author"
                spellcheck="false"
                maxlength="32"
                required
                placeholder="昵称 *"
                aria-label="昵称"
                data-pk-guest="author"
              />
              <span
                class="meta-summary-btn"
                data-pk-comment-toggle=""
                data-separator="|"
              >
                {labels.collapse}
              </span>
            </div>
            <div class="meta-item meta-summary-hide">
              <input
                type="email"
                name="email"
                spellcheck="false"
                maxlength="70"
                placeholder="邮箱 *"
                aria-label="邮箱"
                data-pk-guest="email"
              />
            </div>
            <div class="meta-item meta-summary-hide">
              <input
                type="text"
                name="code"
                spellcheck="false"
                maxlength="4"
                placeholder="防冒充数字码"
                aria-label="防冒充数字码"
              />
            </div>
            <div class="meta-item meta-summary-hide">
              <input
                type="url"
                name="url"
                spellcheck="false"
                maxlength="70"
                placeholder="网站"
                aria-label="网站"
                data-pk-guest="url"
              />
            </div>
          </div>
        </div>
        <div class="button pk-right">
          <div class="btn-sticker pk-left pk-txt-hide" data-pk-sticker-toggle="" aria-label="表情">
            表情
          </div>
          <div class="btn-submit pk-right">
            <input
              class="pk-ellipsis"
              type="submit"
              name="submit"
              value={labels.sendComment}
              aria-label={labels.sendComment}
            />
          </div>
        </div>
      </div>
    </form>
  );
}
