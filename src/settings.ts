import type { ThemeSettingsSchema } from "@openrin/contracts/lite";

export const themePinkSettingsSchema: ThemeSettingsSchema = [
  {
    key: "bannerImage",
    label: "Banner Image",
    description: "Cover image URL for the top banner. Leave empty to use the built-in artwork.",
    i18n: {
      "zh-CN": { label: "封面背景图", description: "顶部 banner 背景图链接，留空使用内置封面" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "bannerImageDark",
    label: "Dark Banner Image",
    description: "Optional cover image URL for dark mode.",
    i18n: {
      "zh-CN": { label: "深色封面背景图", description: "深色模式下的顶部 banner 背景图，留空沿用普通封面" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "bannerPosition",
    label: "Banner Position",
    description: "Background horizontal position, e.g. 0 or 50%.",
    i18n: {
      "zh-CN": { label: "封面水平位置", description: "背景图水平位置，如 0 或 50%" },
    },
    type: "text",
    defaultValue: "0",
  },
  {
    key: "siteAvatar",
    label: "Site Avatar",
    description: "Avatar URL shown at the bottom-right of the banner and on posts.",
    i18n: {
      "zh-CN": { label: "站点头像", description: "banner 右下角与动态流显示的头像链接，留空使用站点头像" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "siteSubtitle",
    label: "Banner Subtitle",
    description: "Motto shown under the banner, right aligned.",
    i18n: {
      "zh-CN": { label: "封面签名", description: "banner 下方右对齐的个性签名，留空使用站点描述" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "footerText",
    label: "Footer Note",
    description: "Small fixed text at the bottom-left of the screen.",
    i18n: {
      "zh-CN": { label: "左下角文字", description: "屏幕左下角固定的小字，例如备案号" },
    },
    type: "text",
    defaultValue: "",
  },
  {
    key: "showBar",
    label: "Show Top Bar",
    i18n: { "zh-CN": { label: "显示顶部工具栏" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showMisc",
    label: "Show Floating Buttons",
    i18n: { "zh-CN": { label: "显示右下角悬浮按钮" } },
    type: "boolean",
    defaultValue: true,
  },
  {
    key: "showBackdrop",
    label: "Show Patterned Backdrop",
    i18n: { "zh-CN": { label: "显示页面线稿背景" } },
    type: "boolean",
    defaultValue: true,
  },
];
