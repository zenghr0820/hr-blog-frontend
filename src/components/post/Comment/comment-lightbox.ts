import type { FancyboxOptions } from "@fancyapps/ui";

/**
 * 评论区图片灯箱的统一配置。
 *
 * 1. 关闭缩略图条（Thumbs 是 Carousel 的插件，需要嵌套在 Carousel 下配置）：
 *    评论区的图片查看器只需要看当前这张图，缩略图条没有实际意义。
 *
 * 2. 排除评论头像：bind 的选择器里 `img:not(a img)` 只能排除"被 <a> 包裹"的图片，
 *    而评论头像在没有填写个人网站时是裸 <img>（不套 <a>），会被 groupAll 卷进同一个图集，
 *    导致计数器显示成 "1/6"（把评论者的头像也算作图集图片）。
 *    这里通过给头像加标记类，在选择器中一并排除。
 */
export const COMMENT_IMAGE_LIGHTBOX_OPTIONS: Partial<FancyboxOptions> = {
  Carousel: {
    Thumbs: false,
  },
};

/**
 * 评论头像的标记类，用于把头像从图片灯箱图集中排除。
 * 评论正文里用户上传的图片仍然可以正常点击放大。
 */
export const COMMENT_AVATAR_CLASS = "comment-avatar-excluded";

/**
 * 评论区图片灯箱的绑定选择器。
 * - `img:not(a img)`：排除被 <a> 包裹的图片（头像常带个人网站链接）
 * - `:not(.anzhiyu-owo-emotion)`：排除表情
 * - `:not(.${COMMENT_AVATAR_CLASS})`：排除未带链接的裸头像 <img>
 */
export const COMMENT_IMAGE_LIGHTBOX_SELECTOR = `img:not(a img):not(.anzhiyu-owo-emotion):not(.${COMMENT_AVATAR_CLASS})`;
