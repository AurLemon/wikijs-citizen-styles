import { mkdirSync, writeFileSync } from 'node:fs'
import { compile } from 'sass'

mkdirSync('dist', { recursive: true })
for (const version of ['v2', 'v3']) {
	// Keep the charset declaration and final LF byte-identical to the v2 release.
	const { css } = compile(`src/${version}/styles.scss`, {
		style: 'compressed',
		charset: false,
	})
	writeFileSync(`dist/wikijs-${version}.css`, '@charset "UTF-8";' + css + '\n')
}
