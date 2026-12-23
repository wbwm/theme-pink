import { STICKERS, STICKER_CDN, stickerChar } from "../lib/stickers.ts";

/** Strip comments and collapse whitespace from static inline JS at module load. */
function compactInlineJs(source: string): string {
  let out = "";
  let i = 0;
  let pendingSpace = false;
  const isWord = (c: string) => /[A-Za-z0-9_$]/.test(c);

  while (i < source.length) {
    const ch = source.charAt(i);
    if (ch === '"' || ch === "'" || ch === "`") {
      pendingSpace = false;
      const quote = ch;
      out += source.charAt(i++);
      while (i < source.length) {
        const c = source.charAt(i++);
        out += c;
        if (c === "\\" && i < source.length) out += source.charAt(i++);
        else if (c === quote) break;
      }
      continue;
    }
    if (ch === "/" && source[i + 1] === "/") {
      i += 2;
      while (i < source.length && source[i] !== "\n") i++;
      pendingSpace = true;
      continue;
    }
    if (ch <= " ") {
      pendingSpace = true;
      i++;
      continue;
    }
    if (ch === "}" && out[out.length - 1] === ";") out = out.slice(0, -1);
    if (pendingSpace) {
      const prev = out[out.length - 1] ?? "";
      if ((isWord(prev) && isWord(ch)) || (prev === ch && (ch === "+" || ch === "-"))) {
        out += " ";
      }
      pendingSpace = false;
    }
    out += ch;
    i++;
  }
  return out;
}

const STICKER_CLIENT_DATA = JSON.stringify(STICKERS.map((s) => [s.file, s.shortcode, stickerChar(s.file)]));

export const HEAD_PINK_SCRIPT = compactInlineJs(`(() => {
  var r = document.documentElement;
  r.classList.add("theme-pink", "pink-js");
  try {
    var s = localStorage.getItem("rin-theme-mode"),
      p = s === "light" || s === "dark" || s === "auto" ? s : "auto",
      d = p === "dark" || (p === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.colorPreference = p;
    r.dataset.colorMode = d ? "dark" : "light";
    r.classList.toggle("darkmode", d);
    r.classList.toggle("dark", d);
    r.classList.toggle("light", !d);
  } catch {}
})();`);

export const BODY_PINK_SCRIPT = compactInlineJs(`(() => {
  var d = document, w = window, r = d.documentElement,
    on = (t, e, f, o) => t.addEventListener(e, f, o),
    K = "rin-theme-mode",
    STICKER_DATA = ${STICKER_CLIENT_DATA},
    STICKER_CDN = "${STICKER_CDN}",
    darkMq = w.matchMedia("(prefers-color-scheme: dark)"),
    readPref = () => { try { return localStorage.getItem(K) || "auto"; } catch { return "auto"; } },
    savePref = (p) => { try { localStorage.setItem(K, p); } catch {} },
    apply = (p) => {
      var v = p === "light" || p === "dark" || p === "auto" ? p : "auto",
        dk = v === "dark" || (v === "auto" && darkMq.matches);
      r.dataset.colorPreference = v;
      r.dataset.colorMode = dk ? "dark" : "light";
      r.classList.toggle("darkmode", dk);
      r.classList.toggle("dark", dk);
      r.classList.toggle("light", !dk);
    };
  apply(readPref());
  on(darkMq, "change", () => { if (readPref() === "auto") apply("auto"); });

  // Helpers
  var esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(new RegExp(String.fromCharCode(34), "g"), "&quot;")
    .replace(new RegExp(String.fromCharCode(39), "g"), "&#39;");
  var safeUrl = (u) => {
    var s = typeof u === "string" ? u.trim() : "";
    if (!s) return "";
    if (s.indexOf("http://") === 0 || s.indexOf("https://") === 0) return s;
    if (s.charAt(0) === "/" && s.charAt(1) !== "/") return s;
    return "";
  };
  var decodeEntity = (s) => String(s == null ? "" : s)
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

  // Twemoji rendering for comment text (same image style as the reference site)
  var emojiMap = {};
  var emojiKeys = [];
  STICKER_DATA.forEach((x) => {
    var file = x[0], shortcode = x[1], ch = x[2];
    if (!ch) return;
    var item = { src: STICKER_CDN + file + ".svg", ch: ch };
    if (!emojiMap[ch]) { emojiMap[ch] = item; emojiKeys.push(ch); }
    if (shortcode && !emojiMap[shortcode]) { emojiMap[shortcode] = item; emojiKeys.push(shortcode); }
  });
  emojiKeys.sort((a, b) => b.length - a.length);
  var emojiRe = null;
  try { emojiRe = new RegExp(emojiKeys.join("|"), "g"); } catch (e) { emojiRe = null; }
  var emojiHtml = (text) => {
    var s = esc(text);
    if (!emojiRe) return s;
    return s.replace(emojiRe, (m) => {
      var item = emojiMap[m];
      if (!item) return m;
      return '<img class="emoji" style="height:1em;width:1em;margin:0 .05em 0 .1em;vertical-align:-.1em" src="' + item.src + '" loading="lazy" draggable="false" alt="' + m + '">';
    });
  };

  // Top bar scroll background & floating buttons
  var bar = d.querySelector("#pk-bar"),
    banner = d.querySelector("#pk-banner"),
    misc = d.querySelector("#pk-misc");
  var onScroll = () => {
    var y = w.scrollY || r.scrollTop || 0;
    if (bar && banner) bar.classList.toggle("pk-bar-background", y > Math.max(80, banner.offsetHeight - 60));
    if (misc) misc.classList.toggle("pk-show", y > 160);
  };
  on(w, "scroll", onScroll, { passive: true });
  onScroll();

  // Dialogs (login / hub / contacts) — reproduce the reference site's #bar-dialog
  var dialogWrap = d.querySelector("[data-pk-dialog-wrapper]"),
    dialog = d.querySelector("#pk-dialog"),
    dialogFooter = d.querySelector("[data-pk-dialog-footer]"),
    dialogFullBtn = d.querySelector("[data-pk-dialog-fullscreen]"),
    dialogCloseBtn = d.querySelector("[data-pk-dialog-close]"),
    contactsEl = d.querySelector("#pk-item-contacts"),
    contactsLoaded = false,
    contactsLoading = false,
    contactsTotal = 0;

  var renderContacts = (items) => {
    if (!contactsEl) return;
    var groupName = contactsEl.getAttribute("data-group-name") || "好朋友",
      countTpl = contactsEl.getAttribute("data-count-template") || "{count}",
      emptyText = contactsEl.getAttribute("data-empty") || "暂无朋友",
      friendsHref = contactsEl.getAttribute("data-friends-href") || "/friends",
      valid = [];
    (items || []).forEach((f) => {
      if (!f || !f.name) return;
      var url = safeUrl(f.siteUrl);
      if (!url) return;
      valid.push({ name: String(f.name), desc: f.description ? String(f.description) : "", url: url, avatar: safeUrl(f.avatarUrl) });
    });
    contactsTotal = valid.length;
    if (!valid.length) {
      contactsEl.innerHTML = '<li class="pk-link-empty"><a href="' + esc(friendsHref) + '">' + esc(emptyText) + '</a></li>';
      if (dialogFooter) dialogFooter.textContent = "";
      return;
    }
    var html = '<li class="pk-link-category open"><div class="pk-link-category-title"><em class="pk-link-category-name pk-left pk-ellipsis">' + esc(groupName) + '</em><i class="pk-link-category-btn pk-right pk-txt-hide">收起或展开</i></div><ul class="pk-link-category-list">';
    valid.forEach((f) => {
      html += '<li class="pk-link-item">' +
        (f.avatar ? '<img class="pk-link-img" src="' + esc(f.avatar) + '" loading="lazy" draggable="false" alt="">' : '<i class="pk-link-noimg"></i>') +
        '<a class="pk-link-title pk-ellipsis" rel="nofollow noopener noreferrer" href="' + esc(f.url) + '" target="_blank">' + esc(f.name) + '</a>' +
        '<span class="pk-link-description pk-ellipsis">' + esc(f.desc) + '</span></li>';
    });
    html += '</ul></li>';
    contactsEl.innerHTML = html;
    contactsEl.querySelectorAll("img.pk-link-img").forEach((img) => {
      on(img, "error", () => {
        var i = d.createElement("i");
        i.className = "pk-link-noimg";
        if (img.parentNode) img.parentNode.replaceChild(i, img);
      });
    });
    if (dialogFooter) dialogFooter.textContent = countTpl.replace("{count}", String(valid.length));
  };
  var loadContacts = () => {
    if (!contactsEl) return;
    if (contactsLoaded) {
      var countTpl = contactsEl.getAttribute("data-count-template") || "{count}";
      if (dialogFooter && contactsTotal > 0) dialogFooter.textContent = countTpl.replace("{count}", String(contactsTotal));
      return;
    }
    if (contactsLoading) return;
    contactsLoading = true;
    var api = contactsEl.getAttribute("data-contacts-api") || "/api/v1/friends";
    fetch(api)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        contactsLoaded = true;
        contactsLoading = false;
        renderContacts(data && Array.isArray(data.items) ? data.items : []);
      })
      .catch(() => {
        contactsLoading = false;
        if (contactsEl) contactsEl.innerHTML = '<li class="pk-link-empty"><a href="' + esc(contactsEl.getAttribute("data-friends-href") || "/friends") + '">' + esc(contactsEl.getAttribute("data-empty") || "暂无朋友") + '</a></li>';
      });
  };

  var openDialog = (name, size) => {
    if (!dialogWrap) return;
    dialogWrap.classList.add("pk-open");
    dialogWrap.setAttribute("data-current", name);
    if (dialog) {
      dialog.classList.toggle("pk-smalldialog", size !== "normaldialog");
      dialog.classList.toggle("pk-normaldialog", size === "normaldialog");
      dialog.classList.remove("pk-fullscreen");
    }
    if (dialogFullBtn) {
      dialogFullBtn.classList.remove("pk-fs");
      dialogFullBtn.setAttribute("aria-label", dialogFullBtn.getAttribute("data-open") || "全屏显示");
    }
    if (dialogFooter) dialogFooter.textContent = "";
    if (name === "contacts") loadContacts();
  };
  var closeDialog = () => {
    if (!dialogWrap) return;
    dialogWrap.classList.remove("pk-open");
    dialogWrap.setAttribute("data-current", "");
    if (dialog) dialog.classList.remove("pk-fullscreen");
    if (dialogFullBtn) dialogFullBtn.classList.remove("pk-fs");
  };
  d.querySelectorAll("[data-pk-dialog-trigger]").forEach((el) => {
    on(el, "click", (e) => {
      e.stopPropagation();
      openDialog(el.getAttribute("data-pk-dialog-trigger") || "user", el.getAttribute("data-dialogsize") || "smalldialog");
    });
  });
  if (dialogCloseBtn) on(dialogCloseBtn, "click", (e) => { e.stopPropagation(); closeDialog(); });
  if (dialogWrap) on(dialogWrap, "click", (e) => { if (e.target === dialogWrap) closeDialog(); });
  if (dialogFullBtn) on(dialogFullBtn, "click", (e) => {
    e.stopPropagation();
    if (!dialog) return;
    var fs = dialog.classList.toggle("pk-fullscreen");
    dialogFullBtn.classList.toggle("pk-fs", fs);
    dialogFullBtn.setAttribute("aria-label", fs ? (dialogFullBtn.getAttribute("data-close") || "关闭全屏") : (dialogFullBtn.getAttribute("data-open") || "全屏显示"));
  });

  // Login form: style is faithful; submitting goes to Rin's admin entry (never leaks credentials in URL)
  var loginForm = d.querySelector("#pk-item-login"),
    passInput = d.querySelector("#pk-login-pass"),
    passEye = d.querySelector("[data-pk-pass-eye]");
  if (passEye && passInput) on(passEye, "click", (e) => {
    e.stopPropagation();
    var show = passInput.getAttribute("type") === "password";
    passInput.setAttribute("type", show ? "text" : "password");
    passEye.classList.toggle("pk-off", show);
    passEye.setAttribute("aria-label", show ? (passEye.getAttribute("data-on") || "隐藏密码") : (passEye.getAttribute("data-off") || "显示密码"));
  });
  if (loginForm) on(loginForm, "submit", (e) => {
    e.preventDefault();
    w.location.href = loginForm.getAttribute("action") || "/admin/";
  });
  if (contactsEl) on(contactsEl, "click", (e) => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest(".pk-link-category-title")) {
      var cat = e.target.closest(".pk-link-category");
      if (cat) cat.classList.toggle("open");
    }
  });

  // BGM indicator & Surprise me
  var bgm = d.querySelector("#pk-bgm"),
    bgmBtn = bgm && bgm.querySelector("[data-pk-bgm]"),
    bgmBar = bgm && bgm.querySelector("progress"),
    bgmTimer = null, bgmVal = 0;
  if (bgmBtn) on(bgmBtn, "click", () => {
    var btn = bgmBtn.parentElement,
      playing = btn.classList.toggle("playing");
    bgmBtn.textContent = playing ? (bgmBtn.dataset.pause || "暂停") : (bgmBtn.dataset.play || "播放");
    if (bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
    if (playing) {
      bgmTimer = setInterval(() => {
        bgmVal = bgmVal >= 100 ? 0 : bgmVal + 0.6;
        if (bgmBar) bgmBar.value = bgmVal;
      }, 300);
    }
  });
  var luck = d.querySelector("[data-pk-luck]");
  if (luck) on(luck, "click", () => {
    var links = [...d.querySelectorAll("#pk-posts > article.pk-post[data-url]")].map((x) => x.getAttribute("data-url")).filter(Boolean);
    if (links.length) w.location.href = links[Math.floor(Math.random() * links.length)];
  });

  // Fun box (.. action bubble)
  var closeFunBoxes = (except) => {
    d.querySelectorAll(".pk-post.pk-funboxshow").forEach((a) => { if (a !== except) a.classList.remove("pk-funboxshow"); });
  };
  d.querySelectorAll("[data-pk-fun-ico]").forEach((ico) => {
    on(ico, "click", (e) => {
      e.stopPropagation();
      var art = ico.closest(".pk-post");
      if (!art) return;
      var show = !art.classList.contains("pk-funboxshow");
      closeFunBoxes(show ? art : null);
      art.classList.toggle("pk-funboxshow", show);
    });
  });
  on(d, "click", (e) => {
    if (!(e.target instanceof Element) || !e.target.closest(".pk-post-fun")) closeFunBoxes(null);
  });

  // More / less fold
  d.querySelectorAll("[data-pk-more]").forEach((btn) => {
    on(btn, "click", () => {
      var area = btn.closest(".pk-more-area");
      if (area) area.classList.toggle("pk-complete");
    });
  });

  // Likes (persist locally so state survives reloads)
  var likeKey = "pink-liked-ids";
  var readLikes = () => { try { var v = JSON.parse(localStorage.getItem(likeKey) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  var saveLikes = (arr) => { try { localStorage.setItem(likeKey, JSON.stringify(arr)); } catch {} };
  var liked = readLikes();
  var renderLikeBtn = (btn, isLiked) => {
    btn.classList.toggle("liked", isLiked);
    btn.textContent = isLiked ? (btn.dataset.likedtext || "取消") : (btn.dataset.liketext || "赞");
  };

  // Comment form refs (declared early so syncAside can see it)
  var cmtForm = d.querySelector("#pk-comment-form"),
    cmtTa = cmtForm && cmtForm.querySelector("textarea[name=comment]"),
    cmtMirror = cmtForm && cmtForm.querySelector("[data-pk-comment-mirror]"),
    cmtInputWrap = cmtForm && cmtForm.querySelector(".infoarea > .input"),
    cmtToggle = cmtForm && cmtForm.querySelector("[data-pk-comment-toggle]"),
    cmtStickerArea = cmtForm && cmtForm.querySelector("[data-pk-sticker-area]"),
    cmtStickerBtn = cmtForm && cmtForm.querySelector("[data-pk-sticker-toggle]"),
    cmtStickerList = cmtForm && cmtForm.querySelector("[data-pk-sticker-list]"),
    activePost = null, activeEntryId = "";

  var syncAside = (art) => {
    if (!art) return;
    var aside = art.querySelector(".pk-post-aside"),
      likeArea = art.querySelector(".pk-post-like"),
      cmtBox = art.querySelector(".pk-post-comment");
    if (!aside) return;
    var hasLikes = !!(likeArea && likeArea.classList.contains("pk-show")),
      hasComments = !!art.querySelector(".pk-comment-itemslist .pk-comment-container"),
      formOpen = !!(cmtForm && cmtForm.classList.contains("pk-show") && activePost === art);
    if (cmtBox) cmtBox.classList.toggle("pk-show", hasComments || formOpen);
    aside.classList.toggle("pk-show", hasLikes || hasComments || formOpen);
  };
  var renderAside = (art, names, isLiked) => {
    var likeArea = art.querySelector(".pk-post-like"),
      list = likeArea && likeArea.querySelector(".pk-like-userslist");
    if (!likeArea || !list) return;
    var all = names.slice();
    if (isLiked && all.indexOf("我") < 0) all.unshift("我");
    if (!isLiked) all = all.filter((n) => n !== "我");
    list.textContent = "";
    all.forEach((n) => {
      var li = d.createElement("li");
      li.className = "pk-like-name" + (n === "我" ? " me" : "");
      li.setAttribute("data-separator", ",");
      li.textContent = n;
      list.appendChild(li);
    });
    likeArea.classList.toggle("pk-show", all.length > 0);
    syncAside(art);
  };
  var toggleLike = (art, id, baseNames, btn) => {
    var next = liked.indexOf(id) < 0;
    liked = next ? liked.concat([id]) : liked.filter((x) => x !== id);
    saveLikes(liked);
    renderLikeBtn(btn, next);
    renderAside(art, baseNames, next);
    closeFunBoxes(null);
  };

  var resizeComment = () => {
    if (!cmtTa || !cmtMirror) return;
    cmtMirror.textContent = (cmtTa.value || cmtTa.placeholder || "") + " ";
    cmtTa.style.height = cmtMirror.offsetHeight + "px";
  };
  if (cmtForm && cmtTa) {
    resizeComment();
    on(cmtTa, "input", resizeComment);
    on(cmtForm, "focusin", () => cmtForm.classList.add("pk-focusholder"));
    on(cmtForm, "focusout", (e) => {
      if (!cmtForm.contains(e.relatedTarget)) cmtForm.classList.remove("pk-focusholder");
    });
    if (cmtToggle && cmtInputWrap) on(cmtToggle, "click", (e) => {
      e.preventDefault();
      var summary = cmtInputWrap.classList.toggle("pk-summary");
      cmtToggle.textContent = summary ? (cmtForm.getAttribute("data-edit-label") || "编辑") : (cmtForm.getAttribute("data-collapse-label") || "收起");
    });
    if (cmtStickerBtn && cmtStickerArea) on(cmtStickerBtn, "click", (e) => {
      e.preventDefault();
      cmtStickerArea.classList.toggle("pk-show");
    });
    if (cmtStickerList) on(cmtStickerList, "click", (e) => {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest("[data-pk-sticker-more]")) {
        cmtStickerList.classList.toggle("open");
        return;
      }
      var st = e.target.closest(".sticker-img");
      if (!st || !cmtTa) return;
      var ch = st.getAttribute("data-char") || "";
      if (!ch) {
        var file = st.getAttribute("data-file") || "";
        if (file) {
          try { ch = String.fromCodePoint.apply(null, file.split("-").map((h) => parseInt(h, 16))); } catch (err) { ch = ""; }
        }
      }
      if (!ch) return;
      var start = cmtTa.selectionStart, end = cmtTa.selectionEnd;
      if (typeof start !== "number") { start = cmtTa.value.length; end = start; }
      cmtTa.value = cmtTa.value.slice(0, start) + ch + cmtTa.value.slice(end);
      cmtTa.selectionStart = cmtTa.selectionEnd = start + ch.length;
      resizeComment();
      cmtTa.focus();
    });
    // Restore guest info
    try {
      var g = JSON.parse(localStorage.getItem("pink-guest") || "{}");
      ["author", "email", "url"].forEach((k) => {
        var inp = cmtForm.querySelector("[data-pk-guest='" + k + "']");
        if (inp && typeof g[k] === "string") inp.value = g[k];
      });
    } catch {}
    on(cmtForm, "keydown", (e) => {
      if (e.ctrlKey && e.key === "Enter") { e.preventDefault(); cmtForm.requestSubmit(); }
    });
    on(cmtForm, "submit", (e) => {
      e.preventDefault();
      if (!activePost) return;
      var val = cmtTa.value.trim();
      if (!val) { cmtTa.focus(); return; }
      var guest = {};
      ["author", "email", "url"].forEach((k) => {
        var inp = cmtForm.querySelector("[data-pk-guest='" + k + "']");
        guest[k] = inp ? inp.value.trim() : "";
      });
      if (!guest.author) {
        var nameInp = cmtForm.querySelector("[data-pk-guest='author']");
        if (nameInp) nameInp.focus();
        cmtForm.classList.add("pk-focusholder");
        return;
      }
      try { localStorage.setItem("pink-guest", JSON.stringify(guest)); } catch {}
      var payload = { entryId: Number(activeEntryId), content: val, guestName: guest.author };
      if (guest.email) payload.guestEmail = guest.email;
      if (guest.url) payload.guestWebsite = guest.url;
      var submitInput = cmtForm.querySelector("input[type=submit]"),
        oldVal = submitInput ? submitInput.value : "";
      if (submitInput) { submitInput.value = "..."; submitInput.disabled = true; }
      var targetPost = activePost;
      fetch("/api/v1/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then((res) => res.ok ? res.json() : null).then((data) => {
        if (!data || !data.comment) throw new Error("fail");
        var c = data.comment;
        appendComment(targetPost, c.authorName || guest.author, c.content || val);
        cmtTa.value = "";
        resizeComment();
        cmtForm.classList.remove("pk-show", "pk-focusholder");
        if (cmtStickerArea) cmtStickerArea.classList.remove("pk-show");
        if (cmtStickerList) cmtStickerList.classList.remove("open");
        if (activePost === targetPost) activePost = null;
        syncAside(targetPost);
      }).catch(() => {
        cmtTa.placeholder = "发送失败，请稍后重试";
        setTimeout(() => { cmtTa.placeholder = "评论"; }, 2500);
      }).finally(() => {
        if (submitInput) { submitInput.value = oldVal; submitInput.disabled = false; }
      });
    });
  }

  var appendComment = (art, name, content) => {
    if (!art) return;
    var ul = art.querySelector(".pk-comment-itemslist");
    if (!ul) return;
    var li = d.createElement("li");
    li.className = "pk-comment-container";
    var row = d.createElement("div");
    row.className = "pk-comment-item";
    var nm = d.createElement("span");
    nm.className = "pk-comment-name pk-selectable";
    nm.textContent = name || "访客";
    var tx = d.createElement("span");
    tx.className = "pk-comment-text pk-selectable";
    tx.setAttribute("data-separator", ":");
    tx.innerHTML = emojiHtml(content || "");
    row.appendChild(nm);
    row.appendChild(tx);
    li.appendChild(row);
    ul.appendChild(li);
  };

  var openCommentForm = (art) => {
    if (!cmtForm) return;
    if (cmtForm.classList.contains("pk-show") && activePost === art) {
      cmtForm.classList.remove("pk-show", "pk-focusholder");
      if (cmtStickerArea) cmtStickerArea.classList.remove("pk-show");
      if (cmtStickerList) cmtStickerList.classList.remove("open");
      var oldPost = activePost;
      activePost = null;
      syncAside(oldPost);
      return;
    }
    var prevPost = activePost;
    if (prevPost && prevPost !== art) {
      if (cmtStickerArea) cmtStickerArea.classList.remove("pk-show");
      if (cmtStickerList) cmtStickerList.classList.remove("open");
    }
    activePost = art;
    activeEntryId = art.getAttribute("data-pk-entry-id") || "";
    var ul = art.querySelector(".pk-comment-itemslist");
    if (ul) ul.insertBefore(cmtForm, ul.firstChild);
    else {
      var main = art.querySelector(".pk-post-main");
      if (main) main.appendChild(cmtForm);
    }
    cmtForm.classList.add("pk-show");
    syncAside(art);
    if (prevPost && prevPost !== art) syncAside(prevPost);
    resizeComment();
    if (cmtTa) cmtTa.focus();
  };

  // Like state + comment loading for server-rendered (or auto-loaded) cards
  var initPost = (art) => {
    if (!art || art.getAttribute("data-pk-inited")) return;
    art.setAttribute("data-pk-inited", "1");
    var id = art.getAttribute("data-pk-post-id"),
      likeBtn = art.querySelector(".pk-fun-btn.like"),
      cmtBtn = art.querySelector(".pk-fun-btn.comment"),
      likeArea = art.querySelector(".pk-post-like"),
      baseNames = (likeArea && likeArea.getAttribute("data-likers") || "").split(",").filter(Boolean),
      isLiked = liked.indexOf(id) >= 0;
    if (likeBtn) {
      renderLikeBtn(likeBtn, isLiked);
      on(likeBtn, "click", () => toggleLike(art, id, baseNames, likeBtn));
    }
    if (cmtBtn) on(cmtBtn, "click", () => { closeFunBoxes(null); openCommentForm(art); });
    if (isLiked) renderAside(art, baseNames, true);
    var eid = art.getAttribute("data-pk-entry-id");
    if (eid) {
      fetch("/api/v1/comments?entryId=" + encodeURIComponent(eid))
        .then((res) => res.ok ? res.json() : null)
        .then((data) => {
          var items = data && data.items;
          if (!Array.isArray(items) || !items.length) return;
          items.forEach((c) => appendComment(art, c.authorName || "访客", c.content || ""));
          syncAside(art);
        }).catch(() => {});
    }
  };
  d.querySelectorAll(".pk-post[data-pk-post-id]").forEach(initPost);

  // Merge moments into the home feed, sorted by date desc
  var feed = d.querySelector("#pk-posts"),
    momentApi = feed && feed.getAttribute("data-pk-moments-api");
  if (feed && momentApi) {
    fetch(momentApi)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        var items = data && data.items;
        if (!Array.isArray(items) || !items.length) return;
        var name = feed.getAttribute("data-pk-author") || "我",
          avatar = feed.getAttribute("data-pk-avatar") || "",
          isZh = (r.lang || "").indexOf("zh") === 0;
        var navEl = d.querySelector("#pk-navigation");
        items.forEach((m) => {
          var art = d.createElement("article");
          art.className = "pk-post pk-clear";
          art.setAttribute("data-pk-post-id", "m" + m.id);
          art.setAttribute("data-date", m.createdAt || "");
          var av = d.createElement("div"); av.className = "pk-post-avatar";
          var mAvatar = safeUrl(m.authorAvatar || "") || avatar;
          if (mAvatar) { var ai = d.createElement("img"); ai.src = mAvatar; ai.alt = m.authorName || name; ai.loading = "lazy"; av.appendChild(ai); }
          else { var af = d.createElement("div"); af.className = "pk-avatar-fallback"; av.appendChild(af); }
          var main = d.createElement("div"); main.className = "pk-post-main";
          var head = d.createElement("header"); head.className = "pk-post-header";
          var title = d.createElement("div"); title.className = "pk-post-title pk-selectable"; title.textContent = m.authorName || name;
          head.appendChild(title);
          var sec = d.createElement("section"); sec.className = "pk-post-content pk-selectable";
          sec.innerHTML = m.renderedHtml || "";
          var foot = d.createElement("footer"); foot.className = "pk-post-footer";
          var info = d.createElement("div"); info.className = "pk-post-info";
          var dt = m.createdAt ? new Date(m.createdAt) : null;
          info.textContent = dt && !isNaN(dt.getTime()) ? (isZh ? dt.getFullYear() + "年" + (dt.getMonth() + 1) + "月" + dt.getDate() + "日" : dt.toISOString().slice(0, 10)) : "";
          var fun = d.createElement("div"); fun.className = "pk-post-fun";
          var ico = d.createElement("div"); ico.className = "pk-fun-ico pk-txt-hide"; ico.setAttribute("data-pk-fun-ico", ""); ico.textContent = "互动";
          var box = d.createElement("div"); box.className = "pk-fun-box";
          var lb = d.createElement("div"); lb.className = "pk-fun-btn like"; lb.setAttribute("data-liketext", "赞"); lb.setAttribute("data-likedtext", "取消"); lb.textContent = "赞";
          var cb = d.createElement("div"); cb.className = "pk-fun-btn comment"; cb.textContent = "评论";
          box.appendChild(lb); box.appendChild(cb); fun.appendChild(ico); fun.appendChild(box);
          foot.appendChild(info); foot.appendChild(fun);
          var aside = d.createElement("aside"); aside.className = "pk-post-aside";
          var la = d.createElement("div"); la.className = "pk-fun-area pk-post-like";
          var ul = d.createElement("ul"); ul.className = "pk-like-userslist";
          la.appendChild(ul); aside.appendChild(la);
          var ca = d.createElement("div"); ca.className = "pk-fun-area pk-post-comment";
          var cul = d.createElement("ul"); cul.className = "pk-comment-itemslist";
          ca.appendChild(cul); aside.appendChild(ca);
          main.appendChild(head); main.appendChild(sec); main.appendChild(foot); main.appendChild(aside);
          art.appendChild(av); art.appendChild(main);
          var pid = "m" + m.id, mIsLiked = liked.indexOf(pid) >= 0;
          renderLikeBtn(lb, mIsLiked);
          if (mIsLiked) renderAside(art, [], true);
          on(lb, "click", () => toggleLike(art, pid, [], lb));
          on(cb, "click", () => { closeFunBoxes(null); openCommentForm(art); });
          on(ico, "click", (e) => {
            e.stopPropagation();
            var show = !art.classList.contains("pk-funboxshow");
            closeFunBoxes(show ? art : null);
            art.classList.toggle("pk-funboxshow", show);
          });
          if (navEl) feed.insertBefore(art, navEl); else feed.appendChild(art);
        });
        // Sort articles (skip sticky cards) by data-date desc
        var arts = [...feed.querySelectorAll("article.pk-post")],
          sticky = arts.filter((a) => a.querySelector(".pk-post-status.sticky")),
          rest = arts.filter((a) => a.querySelector(".pk-post-status.sticky") === null);
        rest.sort((a, b) => (b.getAttribute("data-date") || "").localeCompare(a.getAttribute("data-date") || ""));
        rest.forEach((a) => { if (navEl) feed.insertBefore(a, navEl); else feed.appendChild(a); });
        sticky.forEach((a) => { if (rest[0]) feed.insertBefore(a, rest[0]); else if (navEl) feed.insertBefore(a, navEl); else feed.appendChild(a); });
        // Fold long moments
        feed.querySelectorAll(".pk-post-content").forEach((sec) => {
          if (sec.textContent.length > 180 && !sec.querySelector(".pk-more-area")) {
            var ps = [...sec.querySelectorAll("p")], total = 0;
            ps.forEach((p, idx) => {
              total += p.textContent.length;
              if (total > 160 && idx < ps.length - 1) {
                p.appendChild(d.createTextNode("…"));
                var area = d.createElement("span"); area.className = "pk-more-area";
                var more = d.createElement("span"); more.className = "pk-more-content";
                ps.slice(idx + 1).forEach((q) => more.appendChild(q.cloneNode(true)));
                ps.slice(idx + 1).forEach((q) => q.remove());
                var btn = d.createElement("span"); btn.className = "pk-more-btn pk-more"; btn.setAttribute("data-pk-more", ""); btn.textContent = "全文";
                var less = d.createElement("span"); less.className = "pk-more-btn pk-less"; less.setAttribute("data-pk-more", ""); less.textContent = "收起";
                area.appendChild(more); area.appendChild(btn); area.appendChild(less);
                sec.appendChild(area);
                on(btn, "click", () => area.classList.add("pk-complete"));
                on(less, "click", () => area.classList.remove("pk-complete"));
              }
            });
          }
        });
      }).catch(() => {});
  }

  // Bottom auto-load (reference site's #autoload): click or scroll down to append the next page
  var autoEl = d.querySelector("[data-pk-autoload]");
  if (autoEl) {
    var alIndex = Number(autoEl.getAttribute("data-indexdefault") || "1") || 1,
      alMax = Number(autoEl.getAttribute("data-totalpages") || "0") || 0,
      alApi = autoEl.getAttribute("data-api") || "",
      alNormal = autoEl.getAttribute("data-normaltxt") || "加载更多",
      alWait = autoEl.getAttribute("data-waittxt") || "正在加载‥",
      alLast = autoEl.getAttribute("data-lasttxt") || "没有更多了",
      alLock = false, alDone = false, alBefore = 0;
    var alSet = (mode) => {
      if (mode === "last") {
        alDone = true;
        autoEl.classList.remove("wait");
        autoEl.classList.add("last");
        autoEl.textContent = alLast;
        autoEl.removeAttribute("tabindex");
        autoEl.setAttribute("aria-disabled", "true");
      } else if (mode === "wait") {
        autoEl.classList.add("wait");
        autoEl.textContent = alWait;
      } else {
        alDone = false;
        autoEl.classList.remove("wait", "last");
        autoEl.textContent = alNormal;
        autoEl.setAttribute("tabindex", "0");
        autoEl.removeAttribute("aria-disabled");
      }
    };
    if (alIndex >= alMax) alSet("last"); else alSet("normal");
    var alLoad = () => {
      if (alLock || alDone || !alApi || alIndex >= alMax) return;
      alLock = true;
      alSet("wait");
      var next = alIndex + 1;
      fetch(alApi.replace("{index}", String(next)), { headers: { "X-Requested-With": "fetch" } })
        .then((res) => res.ok ? res.text() : Promise.reject(new Error("http " + res.status)))
        .then((html) => {
          var doc = new DOMParser().parseFromString(html, "text/html"),
            items = [...doc.querySelectorAll("#pk-posts > article.pk-post")],
            feedEl = d.querySelector("#pk-posts"),
            anchor = d.querySelector("#pk-navigation");
          if (!feedEl || !items.length) throw new Error("empty");
          items.forEach((node) => {
            var pid = node.getAttribute("data-pk-post-id");
            if (pid && feedEl.querySelector('article[data-pk-post-id="' + pid.replace(/"/g, "") + '"]')) return;
            var art = d.importNode(node, true);
            if (anchor && anchor.parentNode === feedEl) feedEl.insertBefore(art, anchor);
            else feedEl.appendChild(art);
            initPost(art);
          });
          alIndex = next;
          alSet(alIndex >= alMax ? "last" : "normal");
        })
        .catch(() => { alSet("normal"); })
        .finally(() => { alLock = false; });
    };
    on(autoEl, "click", () => { if (!alDone) alLoad(); });
    on(autoEl, "keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        if (!alDone) alLoad();
      }
    });
    on(w, "scroll", () => {
      if (alDone || alLock) return;
      var y = w.scrollY || r.scrollTop || 0,
        wh = w.innerHeight || r.clientHeight;
      if (y > alBefore && autoEl.getBoundingClientRect().top < wh + 120) alLoad();
      alBefore = y;
    }, { passive: true });
  }

  // Image viewer
  var viewer = d.querySelector("[data-pk-viewer]"),
    viewerImg = viewer && viewer.querySelector("img"),
    viewerCount = viewer && viewer.querySelector(".pk-viewer-count"),
    gallery = [], gIndex = 0;
  var showViewer = (src, list, idx) => {
    if (!viewer || !viewerImg) return;
    gallery = list || [src]; gIndex = idx || 0;
    viewerImg.src = gallery[gIndex];
    viewer.classList.add("pk-show");
    if (viewerCount) viewerCount.textContent = gallery.length > 1 ? (gIndex + 1) + "/" + gallery.length : "";
  };
  var closeViewer = () => { if (viewer) viewer.classList.remove("pk-show"); };
  d.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return;
    var a = e.target.closest(".pk-post-gallery > a, .pk-post-content > p > img");
    if (!a) return;
    var all = [...d.querySelectorAll(".pk-post-gallery > a, .pk-post-content > p > img")],
      src = a.tagName === "IMG" ? a.getAttribute("src") : (a.querySelector("img") && a.querySelector("img").getAttribute("src"));
    if (!src) return;
    var urls = all.map((x) => x.tagName === "IMG" ? x.getAttribute("src") : (x.querySelector("img") && x.querySelector("img").getAttribute("src"))).filter(Boolean);
    showViewer(src, urls, urls.indexOf(src));
    e.preventDefault();
  });
  if (viewer) on(viewer, "click", (e) => {
    if (!(e.target instanceof Element)) return;
    if (e.target.closest("[data-pk-viewer-close]") || e.target.closest(".pk-viewer-image")) closeViewer();
    else if (e.target.closest("[data-pk-viewer-prev]")) { gIndex = (gIndex - 1 + gallery.length) % gallery.length; showViewer(gallery[gIndex], gallery, gIndex); }
    else if (e.target.closest("[data-pk-viewer-next]")) { gIndex = (gIndex + 1) % gallery.length; showViewer(gallery[gIndex], gallery, gIndex); }
  });
  on(d, "keydown", (e) => {
    if (e.key === "Escape") {
      closeViewer();
      closeDialog();
      closeFunBoxes(null);
      if (cmtForm && cmtForm.classList.contains("pk-show")) {
        cmtForm.classList.remove("pk-show", "pk-focusholder");
        if (cmtStickerArea) cmtStickerArea.classList.remove("pk-show");
        var p = activePost; activePost = null; syncAside(p);
      }
    }
    if (viewer && viewer.classList.contains("pk-show")) {
      if (e.key === "ArrowLeft") { gIndex = (gIndex - 1 + gallery.length) % gallery.length; showViewer(gallery[gIndex], gallery, gIndex); }
      if (e.key === "ArrowRight") { gIndex = (gIndex + 1) % gallery.length; showViewer(gallery[gIndex], gallery, gIndex); }
    }
  });

  // Floating buttons
  var appear = d.querySelector("[data-pk-appearance]");
  if (appear) on(appear, "click", () => {
    var next = r.classList.contains("darkmode") ? "light" : "dark";
    savePref(next);
    apply(next);
  });
  var likeit = d.querySelector("#pk-likeit"), likeCount = 20;
  try { likeCount = Number(localStorage.getItem("pink-likeit") || "20") || 20; } catch {}
  if (likeit) {
    if (likeCount > 20) likeit.classList.add("pk-liked");
    on(likeit, "click", () => {
      var next = likeit.classList.toggle("pk-liked");
      likeCount = next ? likeCount + 1 : Math.max(20, likeCount - 1);
      try { localStorage.setItem("pink-likeit", String(likeCount)); } catch {}
      likeit.title = next ? "谢谢！现在有" + likeCount + "个人喜欢这里了。" : "我喜欢这里";
    });
  }
  var totop = d.querySelector("#pk-totop");
  if (totop) on(totop, "click", () => w.scrollTo({ top: 0, behavior: "smooth" }));
})();`);
