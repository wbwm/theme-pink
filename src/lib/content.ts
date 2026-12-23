export interface SplitContent {
  html: string;
  images: string[];
}

const IMAGE_PARAGRAPH_RE = /<p>\s*((?:<img\b[^>]*>\s*)+)<\/p>/gi;

/** Pull standalone image paragraphs out into a Moments-style gallery. */
export function splitContentImages(html: string): SplitContent {
  const images: string[] = [];
  const content = html.replace(IMAGE_PARAGRAPH_RE, (_match, tags: string) => {
    const found = tags.match(/<img\b[^>]*>/gi);
    if (found) {
      for (const tag of found) {
        const src = imageTagSrc(tag);
        if (src) images.push(src);
      }
    }
    return "";
  });
  return { html: content.trim(), images };
}

export function imageTagSrc(tag: string): string {
  const original = tag.match(/data-rin-original-src="([^"]+)"/i);
  if (original) return original[1];
  const src = tag.match(/\bsrc="([^"]+)"/i);
  return src ? src[1] : "";
}

export function galleryClass(count: number): string {
  if (count <= 1) return "pk-grid-1";
  if (count === 2 || count === 4) return "pk-grid-2";
  if (count <= 9) return "pk-grid-3";
  return "pk-grid-many";
}

/** Fold long text after the first few paragraphs, like jiaohuiming.cn's "全文". */
export function foldHtml(html: string, maxParagraphs = 3): string {
  const re = /<p\b[\s\S]*?<\/p>/gi;
  let count = 0;
  let cut = -1;
  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    count++;
    if (count === maxParagraphs) {
      cut = match.index + match[0].length;
      break;
    }
  }
  if (count <= maxParagraphs || cut < 0 || !match) return html;
  const lastPara = html.slice(match.index, cut);
  const visible = html.slice(0, match.index) + lastPara.replace(/<\/p>\s*$/i, "…</p>");
  const rest = html.slice(cut).trim();
  return (
    visible +
    `<span class="pk-more-area">` +
    `<span class="pk-more-content">${rest}</span>` +
    `<span class="pk-more-btn pk-more" data-pk-more="">全文</span>` +
    `<span class="pk-more-btn pk-less" data-pk-more="">收起</span></span>`
  );
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Remove Rin's built-in comments widget from the afterContent slot.
 * This theme renders comments inside each post card (like the reference site),
 * so keeping the built-in block would show the same comments twice.
 */
export function stripCommentsWidget(html: string): string {
  if (!html || html.indexOf("rin-comments-wrap") < 0) return html;
  const opener = /<div\b[^>]*class="[^"]*\brin-comments-wrap\b[^"]*"[^>]*>/i;
  let out = html;
  let search = 0;
  for (;;) {
    const rest = out.slice(search);
    const openMatch = opener.exec(rest);
    if (!openMatch) break;
    const start = search + openMatch.index;
    const tagRe = /<\/?div\b[^>]*>/gi;
    tagRe.lastIndex = start;
    let depth = 0;
    let end = -1;
    let m: RegExpExecArray | null;
    while ((m = tagRe.exec(out)) !== null) {
      if (m[0].charAt(1) === "/") {
        depth--;
        if (depth === 0) {
          end = tagRe.lastIndex;
          break;
        }
      } else {
        depth++;
      }
    }
    if (end < 0) break;
    out = out.slice(0, start) + out.slice(end);
    search = start;
  }
  return out;
}
