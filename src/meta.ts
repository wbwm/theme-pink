import type { ThemeMetadata } from "@openrin/contracts/lite";
import { themePinkSettingsSchema } from "./settings.ts";

export const themePinkMeta: ThemeMetadata = {
  id: "pink",
  name: "Pink",
  version: "1.0.0",
  description:
    "WeChat Moments style theme faithful to jiaohuiming.cn: 600px centered column, banner cover, avatar, social stream, like/comment bubbles and patterned backdrop.",
  i18n: {
    "zh-CN": {
      name: "朋友圈",
      description:
        "参考 jiaohuiming.cn 的微信朋友圈风格主题：600px 居中白栏、封面 banner、头像、动态流、点赞评论气泡与线稿纹理背景。",
    },
    "zh-TW": {
      name: "朋友圈",
      description:
        "參考 jiaohuiming.cn 的微信朋友圈風格主題：600px 置中白欄、封面 banner、頭像、動態流、點讚評論氣泡與線稿紋理背景。",
    },
  },
  author: "jjww.cc",
  builtInThemeToggle: true,
  settingsSchema: themePinkSettingsSchema,
};

export default themePinkMeta;
