import type { PinkLabels } from "../labels.ts";

interface Props {
  labels: PinkLabels;
  showMisc: boolean;
  footerText: string;
}

export function PinkMisc({ labels, showMisc, footerText }: Props) {
  return (
    <>
      {showMisc ? (
        <div id="pk-misc" aria-label="快捷操作">
          <div id="pk-appearance" class="pk-txt-hide" data-pk-appearance="" title={labels.appearance}>
            {labels.appearance}
          </div>
          <div id="pk-likeit" class="pk-like pk-txt-hide" title={labels.likeIt}>
            {labels.likeIt}
          </div>
          <div id="pk-totop" class="pk-txt-hide" title={labels.toTop}>
            {labels.toTop}
          </div>
        </div>
      ) : null}

      <div id="pk-other">
        <div class="pk-other-ico" aria-hidden="true" />
        <div class="pk-other-text">赞 · 设计</div>
        {footerText ? <div class="pk-other-text">{footerText}</div> : null}
      </div>

      <div id="pk-viewer" data-pk-viewer="" aria-hidden="true">
        <div class="pk-viewer-image">
          <img src="" alt="" />
        </div>
        <div class="pk-viewer-tools">
          <span data-pk-viewer-close="">{labels.closeViewer}</span>
        </div>
        <div class="pk-viewer-nav">
          <span data-pk-viewer-prev="">‹</span>
          <span data-pk-viewer-next="">›</span>
        </div>
        <div class="pk-viewer-count" />
      </div>
    </>
  );
}
