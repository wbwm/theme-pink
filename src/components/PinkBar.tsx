import type { PinkLabels } from "../labels.ts";

interface Props {
  labels: PinkLabels;
  showBar: boolean;
  adminHref: string;
  friendsHref: string;
}

export function PinkBar({ labels, showBar, adminHref, friendsHref }: Props) {
  if (!showBar) return null;

  return (
    <>
      <div id="pk-bar" aria-label={labels.user}>
        <ul class="pk-bar-op">
          <li
            class="user pk-txt-hide"
            data-pk-dialog-trigger="user"
            aria-label={labels.user}
            title={labels.user}
          >
            {labels.user}
          </li>
        </ul>
        <div id="pk-bgm">
          <div class="button">
            <div
              class="status pk-txt-hide"
              data-pk-bgm=""
              data-play={labels.play}
              data-pause={labels.pause}
              aria-label={labels.play}
            >
              {labels.play}
            </div>
            <div class="progress" aria-hidden="true">
              <progress value="42" max="100" />
            </div>
          </div>
          <div class="change pk-txt-hide" data-pk-luck="" aria-label={labels.tryLuck}>
            {labels.tryLuck}
          </div>
        </div>
        <ul class="pk-bar-main">
          <li
            class="hub pk-txt-hide"
            data-pk-dialog-trigger="hub"
            aria-label={labels.hub}
            title={labels.hub}
          >
            {labels.hub}
          </li>
          <li
            class="contacts pk-txt-hide"
            data-pk-dialog-trigger="contacts"
            aria-label={labels.contacts}
            title={labels.contacts}
          >
            {labels.contacts}
          </li>
        </ul>
      </div>

      <div id="pk-dialog-wrapper" data-pk-dialog-wrapper="" data-current="">
        <div id="pk-dialog" role="dialog" aria-modal="true">
          <header id="pk-dialog-header">
            <div class="pk-dialog-title" data-pk-dialog-title="" />
            <div
              class="pk-dialog-btn pk-txt-hide"
              data-pk-dialog-fullscreen=""
              data-open={labels.fullScreen}
              data-close={labels.exitFullScreen}
            >
              {labels.fullScreen}
            </div>
            <div class="pk-dialog-btn pk-txt-hide" data-pk-dialog-close="">
              {labels.close}
            </div>
          </header>
          <section id="pk-dialog-frame" data-pk-dialog-frame="">
            <div class="pk-dialog-item" data-pk-dialog-item="user">
              <form action={adminHref} method="get">
                <div class="pk-login-input">
                  <label>{labels.loginName}</label>
                  <input type="text" readonly value="" aria-label={labels.loginName} />
                </div>
                <div class="pk-login-input">
                  <label>{labels.loginPass}</label>
                  <input type="password" readonly value="" aria-label={labels.loginPass} />
                </div>
                <button class="pk-login-submit" type="submit">
                  {labels.login}
                </button>
              </form>
            </div>
            <div class="pk-dialog-item" data-pk-dialog-item="hub">
              <div class="pk-dialog-empty">{labels.loginToSeeMessages}</div>
            </div>
            <div class="pk-dialog-item" data-pk-dialog-item="contacts">
              <div class="pk-contact-group">
                <div class="pk-contact-title">{labels.contacts}</div>
                <div class="pk-dialog-empty">
                  <a href={friendsHref}>{labels.friendsTitle}</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
