import type { PinkLabels } from "../labels.ts";

interface Props {
  labels: PinkLabels;
}

const STICKERS = [
  "😀", "😅", "😂", "🤩", "😘", "😜", "🥰", "😊",
  "👍", "👏", "🎉", "❤️", "🙏", "🤝", "✨", "🌹",
  "🐱", "🐶", "🌸", "☀️", "🌙", "🍀", "🍰", "☕",
];

/** Single global comment form, moved under a post by PinkScripts on "评论" click. */
export function PinkCommentForm({ labels }: Props) {
  return (
    <form
      id="pk-comment-form"
      class="pk-comment-form"
      data-pk-comment-form=""
      autocomplete="off"
      autocapitalize="off"
      autocorrect="off"
    >
      <div class="textarea">
        <span data-pk-comment-mirror="" />
        <textarea
          name="comment"
          maxlength="280"
          placeholder={labels.commentPlaceholder}
          aria-label={labels.commentPlaceholder}
        />
      </div>
      <div class="stickerarea" data-pk-sticker-area="">
        <div class="sticker-list">
          {STICKERS.map((emoji) => (
            <span class="sticker-img" data-pk-sticker={emoji} key={emoji}>
              {emoji}
            </span>
          ))}
        </div>
      </div>
      <div class="infoarea">
        <div class="input pk-left-flex">
          <div class="inp-avatar">
            <span class="avatar-img" data-pk-comment-avatar="" aria-hidden="true" />
          </div>
          <div class="inp-meta">
            <div class="meta-item">
              <input
                type="text"
                name="author"
                maxlength="32"
                placeholder="昵称 *"
                aria-label="昵称"
                data-pk-guest="author"
              />
              <span class="meta-summary-btn" data-pk-comment-toggle="" data-separator="|">
                收起
              </span>
            </div>
            <div class="meta-item meta-summary-hide">
              <input
                type="email"
                name="email"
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
                maxlength="4"
                placeholder="防冒充数字码"
                aria-label="防冒充数字码"
              />
            </div>
            <div class="meta-item meta-summary-hide">
              <input
                type="url"
                name="url"
                maxlength="70"
                placeholder="网站"
                aria-label="网站"
                data-pk-guest="url"
              />
            </div>
          </div>
        </div>
        <div class="button pk-right">
          <div class="btn-sticker pk-txt-hide" data-pk-sticker-toggle="" aria-label="表情">
            表情
          </div>
          <div class="btn-submit">
            <input type="submit" value={labels.sendComment} />
          </div>
        </div>
      </div>
    </form>
  );
}
