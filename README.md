# wikijs-citizen-styles

[English](README_EN.md)

![图片1.png](https://s2.loli.net/2025/04/15/U19BySrJWaEFkzY.png)
[Citizen](https://github.com/StarCitizenTools/mediawiki-skins-Citizen/)（一个 MediaWiki 皮肤） 风格的 Wiki.js 覆盖样式表。

反正挺白的，Wiki.js 默认样式的蓝 + 黑我感觉有点不是非常的好看。

（仓库名带个 Citizen 是因为从 [mediawiki-skins-Citizen](https://github.com/StarCitizenTools/mediawiki-skins-Citizen/) 借了点 CSS 样式……）

## 安装

按 Wiki.js 主版本选一份文件。上图为 v2。

| Wiki.js | 产物                 | 安装位置                                                              |
| ------- | -------------------- | --------------------------------------------------------------------- |
| 2.x     | `dist/wikijs-v2.css` | 主题设置的正文 HTML 注入，用一对 `<style>` 和 `</style>` 包住文件内容 |
| 3.x     | `dist/wikijs-v3.css` | 站点主题设置的 CSS 注入，直接粘贴 CSS，不加 HTML 标签                 |

从 2.x 迁移时先移除旧主题的 style 标签，保留其他注入。若已有字体导入，保留在最前面，追加新 CSS 时略去开头的 `@charset "UTF-8";`。使用顶栏外观按钮切换浅色与深色。v3 在 3.10.1 上适配，覆盖阅读页、导航、目录和搜索。

## 编译与定制

运行 `pnpm install --frozen-lockfile` 和 `pnpm build`，也可以继续使用 `pnpm build-css`。入口为 `src/v2/styles.scss` 和 `src/v3/styles.scss`。修改对应目录中的 SCSS 模块，重新编译后更新站点注入。

在各自的 `_tokens.scss` 中修改 `--cover-font-family` 和主题色的三个分量 `--color-primary-override__h`、`--color-primary-override__s`、`--color-primary-override__l`。v3 的明暗配色分别定义在 `body.wiki-root` 和 `.body--dark`，代码高亮使用 Highlight.js，可在 `_code.scss` 中调整。

## v2 的 Prism 示例

如果想自定义代码块颜色，可以把下面的 CSS 放在原样式后面。`::selection` 控制全局选中文本颜色，`code[class*='language-']::selection` 这一组控制代码块内的选中文本颜色，`.token.*` 这一组控制代码高亮颜色。

```css
/* 全局选中文本颜色 */
::selection {
	background: rgba(255, 128, 192, 0.32);
}

/* 代码块内选中文本颜色 */
code[class*='language-']::selection,
code[class*='language-'] ::selection,
pre[class*='language-']::selection,
pre[class*='language-'] ::selection {
	background: rgba(255, 128, 192, 0.32);
}

/* 注释、文档声明 */
.token.cdata,
.token.comment,
.token.doctype,
.token.prolog {
	color: #787878;
}

/* 布尔值、数字、标签名、删除内容 */
.token.boolean,
.token.deleted,
.token.number,
.token.tag {
	color: #cf694a;
}

/* 关键字、常量、内置符号、属性、选择器 */
.token.builtin,
.token.constant,
.token.keyword,
.token.property,
.token.selector,
.token.symbol {
	color: #f9ee9a;
}

/* 字符串、属性值、URL、变量、插入内容 */
.language-css .token.string,
.style .token.string,
.token.attr-name,
.token.attr-value,
.token.char,
.token.entity,
.token.inserted,
.token.operator,
.token.string,
.token.url,
.token.variable {
	color: #919e6b;
}

/* CSS @ 规则 */
.token.atrule {
	color: #7386a5;
}

/* 正则表达式、important 标记 */
.token.important,
.token.regex {
	color: #e9c163;
}

/* HTML/XML 标签、属性名、标点 */
.language-markup .token.attr-name,
.language-markup .token.punctuation,
.language-markup .token.tag {
	color: #ad895c;
}
```

## 一些计划..

打算优化一下体验！弄个在线生成/复制 CSS 的网站，设置好自己的需求以后直接复制走，放到 Wiki.js 后台里面就行了！~~年底前弄好~~ ~~今年六月中弄好吧~~ ~~今年四月底弄好吧~~
