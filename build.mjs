import { readFile, writeFile } from 'node:fs/promises'
import TurndownService from 'turndown'

// Only convert the published page. The research archive stays outside the web root.
const html = await readFile('website/index.html', 'utf8')
const body = html.match(/<body>([\s\S]+)<\/body>/)?.[1]
const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
if (!body || !url) throw Error('Missing homepage body or canonical URL')
const markdown = new TurndownService({ headingStyle: 'atx' })
markdown.addRule('omitDecorations', { filter: ['img', 'hr', 'script', 'style'], replacement: () => '' })
const page = markdown.turndown(body)
await writeFile('website/index.md', page + '\n\n[Canonical homepage](' + url + ')\n')
