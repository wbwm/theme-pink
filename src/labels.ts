import type { SupportedLocale } from "@openrin/contracts/lite";

export interface PinkLabels {
  skipToContent: string;
  user: string;
  login: string;
  loginName: string;
  loginPass: string;
  showPass: string;
  hidePass: string;
  submitLogin: string;
  hub: string;
  noMessages: string;
  loginToSeeMessages: string;
  contacts: string;
  play: string;
  pause: string;
  tryLuck: string;
  fullScreen: string;
  exitFullScreen: string;
  close: string;
  like: string;
  unlike: string;
  comment: string;
  reply: string;
  delete: string;
  fullText: string;
  likeIt: string;
  likedIt: string;
  toTop: string;
  prevPage: string;
  nextPage: string;
  loadMore: string;
  loading: string;
  loadFailed: string;
  retry: string;
  noMore: string;
  closeViewer: string;
  downloadImage: string;
  prevImage: string;
  nextImage: string;
  visitors: string;
  pinned: string;
  appearance: string;
  openAdmin: string;
  home: string;
  momentsTitle: string;
  friendsTitle: string;
  archiveTitle: string;
  tagsTitle: string;
  categoriesTitle: string;
  searchTitle: string;
  emptyFeed: string;
  commentPlaceholder: string;
  sendComment: string;
  copied: string;
  copyCode: string;
  protectedTitle: string;
  protectedDesc: string;
  edit: string;
  collapse: string;
  contactsGroup: string;
  contactsCount: string;
  loadingFriends: string;
  noFriends: string;
  applyAvatar: string;
  stickerCredit: string;
  moreStickers: string;
}

const zhCN: PinkLabels = {
  skipToContent: "跳转到正文",
  user: "用户",
  login: "登录",
  loginName: "用户名或电子邮箱",
  loginPass: "密码",
  showPass: "显示密码",
  hidePass: "隐藏密码",
  submitLogin: "登录",
  hub: "消息中心",
  noMessages: "暂无消息",
  loginToSeeMessages: "需要登录或输入电子邮箱才能查看收到的消息。",
  contacts: "通讯录",
  play: "播放",
  pause: "暂停",
  tryLuck: "试试手气",
  fullScreen: "全屏显示",
  exitFullScreen: "关闭全屏",
  close: "关闭",
  like: "赞",
  unlike: "取消",
  comment: "评论",
  reply: "回复",
  delete: "删除",
  fullText: "全文",
  likeIt: "我喜欢这里",
  likedIt: "谢谢！现在有{counter}个人喜欢这里了。",
  toTop: "回到顶部",
  prevPage: "上一页",
  nextPage: "下一页",
  loadMore: "加载更多",
  loading: "正在加载‥",
  loadFailed: "加载失败，请稍后重试",
  retry: "重试",
  noMore: "没有更多了",
  closeViewer: "关闭窗口",
  downloadImage: "下载图片",
  prevImage: "上一张",
  nextImage: "下一张",
  visitors: "位访客",
  pinned: "置顶",
  appearance: "外观切换",
  openAdmin: "管理后台",
  home: "首页",
  momentsTitle: "朋友圈",
  friendsTitle: "通讯录",
  archiveTitle: "归档",
  tagsTitle: "标签",
  categoriesTitle: "分类",
  searchTitle: "搜索",
  emptyFeed: "还没有内容",
  commentPlaceholder: "评论",
  sendComment: "发送",
  copied: "已复制",
  copyCode: "复制代码",
  protectedTitle: "内容已加密",
  protectedDesc: "请输入密码后查看完整内容。",
  edit: "编辑",
  collapse: "收起",
  contactsGroup: "好朋友",
  contactsCount: "{count}个朋友及联系人",
  loadingFriends: "加载中…",
  noFriends: "暂无朋友",
  applyAvatar: "申请头像",
  stickerCredit: "表情包来自",
  moreStickers: "收起或展开",
};

const zhTW: PinkLabels = {
  ...zhCN,
  skipToContent: "跳轉到正文",
  user: "用戶",
  loginName: "用戶名或電子郵箱",
  showPass: "顯示密碼",
  hidePass: "隱藏密碼",
  submitLogin: "登入",
  hub: "訊息中心",
  noMessages: "暫無訊息",
  loginToSeeMessages: "需要登入或輸入電子郵箱才能查看收到的訊息。",
  contacts: "通訊錄",
  play: "播放",
  pause: "暫停",
  tryLuck: "試試手氣",
  fullScreen: "全螢幕顯示",
  exitFullScreen: "關閉全螢幕",
  close: "關閉",
  like: "讚",
  unlike: "取消",
  comment: "留言",
  reply: "回覆",
  delete: "刪除",
  fullText: "全文",
  likeIt: "我喜歡這裡",
  likedIt: "謝謝！現在有{counter}個人喜歡這裡了。",
  toTop: "回到頂部",
  prevPage: "上一頁",
  nextPage: "下一頁",
  loadMore: "載入更多",
  loading: "正在載入‥",
  loadFailed: "載入失敗，請稍後重試",
  retry: "重試",
  noMore: "沒有更多了",
  closeViewer: "關閉視窗",
  downloadImage: "下載圖片",
  prevImage: "上一張",
  nextImage: "下一張",
  visitors: "位訪客",
  pinned: "置頂",
  appearance: "外觀切換",
  openAdmin: "管理後台",
  home: "首頁",
  momentsTitle: "朋友圈",
  friendsTitle: "通訊錄",
  archiveTitle: "歸檔",
  tagsTitle: "標籤",
  categoriesTitle: "分類",
  searchTitle: "搜尋",
  emptyFeed: "還沒有內容",
  commentPlaceholder: "留言",
  sendComment: "傳送",
  edit: "編輯",
  collapse: "收起",
  contactsGroup: "好朋友",
  contactsCount: "{count}個朋友及聯絡人",
  loadingFriends: "載入中…",
  noFriends: "暫無朋友",
  applyAvatar: "申請頭像",
  stickerCredit: "表情包來自",
  moreStickers: "收起或展開",
};

const en: PinkLabels = {
  skipToContent: "Skip to content",
  user: "User",
  login: "Sign in",
  loginName: "Username or email",
  loginPass: "Password",
  showPass: "Show password",
  hidePass: "Hide password",
  submitLogin: "Sign in",
  hub: "Notifications",
  noMessages: "No messages yet",
  loginToSeeMessages: "Sign in or enter your email to see messages.",
  contacts: "Contacts",
  play: "Play",
  pause: "Pause",
  tryLuck: "Surprise me",
  fullScreen: "Full screen",
  exitFullScreen: "Exit full screen",
  close: "Close",
  like: "Like",
  unlike: "Unlike",
  comment: "Comment",
  reply: "Reply",
  delete: "Delete",
  fullText: "More",
  likeIt: "I like this place",
  likedIt: "Thanks! {counter} people like this place now.",
  toTop: "Back to top",
  prevPage: "Previous",
  nextPage: "Next",
  loadMore: "Load more",
  loading: "Loading…",
  loadFailed: "Failed to load, please try again",
  retry: "Retry",
  noMore: "No more posts",
  closeViewer: "Close",
  downloadImage: "Download",
  prevImage: "Previous",
  nextImage: "Next",
  visitors: "visitors",
  pinned: "Pinned",
  appearance: "Appearance",
  openAdmin: "Dashboard",
  home: "Home",
  momentsTitle: "Moments",
  friendsTitle: "Friends",
  archiveTitle: "Archive",
  tagsTitle: "Tags",
  categoriesTitle: "Categories",
  searchTitle: "Search",
  emptyFeed: "Nothing here yet",
  commentPlaceholder: "Comment",
  sendComment: "Send",
  copied: "Copied",
  copyCode: "Copy code",
  protectedTitle: "Protected content",
  protectedDesc: "Enter the password to view this content.",
  edit: "Edit",
  collapse: "Collapse",
  contactsGroup: "Friends",
  contactsCount: "{count} friends & contacts",
  loadingFriends: "Loading…",
  noFriends: "No friends yet",
  applyAvatar: "Get avatar",
  stickerCredit: "Stickers from",
  moreStickers: "Show more or less",
};

const ja: PinkLabels = {
  ...en,
  skipToContent: "本文へ移動",
  user: "ユーザー",
  login: "ログイン",
  loginName: "ユーザー名またはメール",
  loginPass: "パスワード",
  showPass: "表示",
  hidePass: "隠す",
  submitLogin: "ログイン",
  hub: "メッセージ",
  noMessages: "メッセージはありません",
  loginToSeeMessages: "メッセージを見るにはログインしてください。",
  contacts: "連絡先",
  play: "再生",
  pause: "一時停止",
  tryLuck: "おまかせ",
  fullScreen: "全画面表示",
  exitFullScreen: "全画面を閉じる",
  close: "閉じる",
  like: "いいね",
  unlike: "取消",
  comment: "コメント",
  reply: "返信",
  delete: "削除",
  fullText: "続きを読む",
  likeIt: "ここが好きです",
  likedIt: "ありがとう！今{counter}人がここを好きです。",
  toTop: "トップへ",
  prevPage: "前へ",
  nextPage: "次へ",
  loadMore: "もっと読み込む",
  loading: "読み込み中…",
  loadFailed: "読み込みに失敗しました",
  retry: "再試行",
  noMore: "これ以上ありません",
  closeViewer: "閉じる",
  downloadImage: "ダウンロード",
  prevImage: "前の画像",
  nextImage: "次の画像",
  visitors: "人の来访问",
  pinned: "固定",
  appearance: "外観",
  openAdmin: "管理画面",
  home: "ホーム",
  momentsTitle: "モーメント",
  friendsTitle: "友達",
  archiveTitle: "アーカイブ",
  tagsTitle: "タグ",
  categoriesTitle: "カテゴリー",
  searchTitle: "検索",
  emptyFeed: "まだ内容がありません",
  commentPlaceholder: "コメント",
  sendComment: "送信",
};

const LOCALES: Record<string, PinkLabels> = {
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  en,
  ja,
};

export function getPinkLabels(locale: SupportedLocale | string): PinkLabels {
  return LOCALES[locale] ?? zhCN;
}
