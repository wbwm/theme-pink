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
            data-dialogsize="smalldialog"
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
            data-dialogsize="normaldialog"
            aria-label={labels.hub}
            title={labels.hub}
          >
            {labels.hub}
          </li>
          <li
            class="contacts pk-txt-hide"
            data-pk-dialog-trigger="contacts"
            data-dialogsize="normaldialog"
            aria-label={labels.contacts}
            title={labels.contacts}
          >
            {labels.contacts}
          </li>
        </ul>
      </div>

      <div id="pk-dialog-wrapper" data-pk-dialog-wrapper="" data-current="">
        <div id="pk-dialog" class="pk-dialog pk-smalldialog" role="dialog" aria-modal="true">
          <header id="pk-dialog-header">
            <div
              class="pk-dialog-fs pk-txt-hide"
              data-pk-dialog-fullscreen=""
              data-open={labels.fullScreen}
              data-close={labels.exitFullScreen}
              aria-label={labels.fullScreen}
              title={labels.fullScreen}
            >
              {labels.fullScreen}
            </div>
            <div
              class="pk-dialog-close pk-txt-hide"
              data-pk-dialog-close=""
              aria-label={labels.close}
              title={labels.close}
            >
              {labels.close}
            </div>
          </header>
          <section id="pk-dialog-frame" data-pk-dialog-frame="">
            <form
              id="pk-item-login"
              class="pk-bar-item"
              data-pk-dialog-item="user"
              action={adminHref}
              method="get"
              autocomplete="off"
              autocapitalize="off"
              autocorrect="off"
            >
              <div class="pk-input">
                <label for="pk-login-name">{labels.loginName}</label>
                <input
                  type="text"
                  name="log"
                  id="pk-login-name"
                  spellcheck="false"
                  maxlength="32"
                  required
                  value=""
                />
              </div>
              <div class="pk-input pk-clear">
                <label for="pk-login-pass">{labels.loginPass}</label>
                <input
                  class="pk-left"
                  type="password"
                  name="pwd"
                  id="pk-login-pass"
                  spellcheck="false"
                  maxlength="32"
                  required
                  value=""
                />
                <span
                  class="pk-passeye pk-right pk-txt-hide"
                  data-pk-pass-eye=""
                  data-on={labels.hidePass}
                  data-off={labels.showPass}
                  aria-label={labels.showPass}
                >
                  {labels.showPass}
                </span>
              </div>
              <div class="pk-submit pk-clear">
                <input class="pk-right" type="submit" id="pk-login-submit" value={labels.login} />
              </div>
            </form>
            <div id="pk-item-hub" class="pk-bar-item" data-pk-dialog-item="hub">
              <div class="pk-hub-header">{labels.loginToSeeMessages}</div>
            </div>
            <ol
              id="pk-item-contacts"
              class="pk-bar-item"
              data-pk-dialog-item="contacts"
              data-contacts-api="/api/v1/friends"
              data-group-name={labels.contactsGroup}
              data-count-template={labels.contactsCount}
              data-loading={labels.loadingFriends}
              data-empty={labels.noFriends}
              data-friends-href={friendsHref}
            >
              <li class="pk-link-loading">{labels.loadingFriends}</li>
            </ol>
          </section>
          <footer id="pk-dialog-footer" class="pk-dialog-footer" data-pk-dialog-footer="" />
        </div>
      </div>
    </>
  );
}
