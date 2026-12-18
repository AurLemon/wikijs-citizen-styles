# wikijs-citizen-styles

[中文](README.md)

![Image 1](https://s2.loli.net/2025/04/15/U19BySrJWaEFkzY.png)
[Citizen](https://github.com/StarCitizenTools/mediawiki-skins-Citizen/)-style override stylesheet for Wiki.js.

Wiki.js is quite bright by default, and I do not really like its default blue + black styling.

The repository name includes Citizen because this stylesheet borrows some CSS ideas from [mediawiki-skins-Citizen](https://github.com/StarCitizenTools/mediawiki-skins-Citizen/).

## Installation

Use one file matching your Wiki.js major version. The screenshot above shows v2.

| Wiki.js | Output               | Installation                                                                        |
| ------- | -------------------- | ----------------------------------------------------------------------------------- |
| 2.x     | `dist/wikijs-v2.css` | In Theme, wrap the CSS in a style element in Body HTML Injection.                   |
| 3.x     | `dist/wikijs-v3.css` | Paste the CSS directly into the site's theme CSS injection field without HTML tags. |

Remove the old theme's style element when migrating. Keep unrelated injections and font imports. Omit the initial charset declaration when appending CSS after existing imports. The reading layout, navigation, table of contents and search follow the Wiki.js appearance switch. Verified on Wiki.js 3.10.1.

## Build and customization

Run `pnpm install --frozen-lockfile`, then `pnpm build` or `pnpm build-css`. Each entry point (`src/v2/styles.scss` and `src/v3/styles.scss`) loads modules in its own folder. Rebuild after editing and update the site's injection.

Set `--cover-font-family` and the HSL components `--color-primary-override__h`, `--color-primary-override__s`, `--color-primary-override__l` in the corresponding `_tokens.scss`. For v3, adjust the light and dark palettes there and Highlight.js in `_code.scss`.

## Prism example for v2

To customize code block colors, put the following CSS after the original stylesheet. `::selection` controls the global selected text color, the `code[class*='language-']::selection` group controls selected text color inside code blocks, and the `.token.*` group controls code highlighting colors.

```css
/* Global selected text color */
::selection {
	background: rgba(255, 128, 192, 0.32);
}

/* Selected text color inside code blocks */
code[class*='language-']::selection,
code[class*='language-'] ::selection,
pre[class*='language-']::selection,
pre[class*='language-'] ::selection {
	background: rgba(255, 128, 192, 0.32);
}

/* Comments and document declarations */
.token.cdata,
.token.comment,
.token.doctype,
.token.prolog {
	color: #787878;
}

/* Booleans, numbers, tag names, and deleted content */
.token.boolean,
.token.deleted,
.token.number,
.token.tag {
	color: #cf694a;
}

/* Keywords, constants, built-ins, properties, selectors, and symbols */
.token.builtin,
.token.constant,
.token.keyword,
.token.property,
.token.selector,
.token.symbol {
	color: #f9ee9a;
}

/* Strings, attribute values, URLs, variables, and inserted content */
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

/* CSS at-rules */
.token.atrule {
	color: #7386a5;
}

/* Regular expressions and important markers */
.token.important,
.token.regex {
	color: #e9c163;
}

/* HTML/XML tags, attribute names, and punctuation */
.language-markup .token.attr-name,
.language-markup .token.punctuation,
.language-markup .token.tag {
	color: #ad895c;
}
```
