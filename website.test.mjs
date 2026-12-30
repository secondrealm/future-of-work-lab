import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

const read = path => readFileSync(path, 'utf8')
const html = read('website/index.html')
const md = read('website/index.md')
const guide = read('website/AGENTS.md')
const directory = read('website/llms.txt')
const url = 'https://www.futureofworklab.org/'
const config = JSON.parse(read('vercel.json'))

test('canonical URLs, discovery and homepage links', () => {
  assert.ok(html.includes('rel="canonical" href="' + url + '"'))
  assert.ok(!html.includes('https://futureofworklab.org/'))
  assert.ok(read('website/sitemap.xml').includes('<loc>' + url + '</loc>'))
  for (const path of ['llms.txt', 'index.md', 'AGENTS.md']) {
    assert.ok(html.includes('href="/' + path + '"'))
    if (path.endsWith('.md')) assert.ok(directory.includes(url + path))
  }
  assert.ok(md.startsWith('# Future of Work Lab'))
  assert.ok(md.includes(url))
  for (const [, link] of html.matchAll(/<a href="([^"]+)"/g)) assert.ok(md.includes('](' + link + ')'))
})

test('scholarly identity and source records', () => {
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])['@graph']
  const { WebSite, ResearchProject, Person, ScholarlyArticle: paper } = Object.fromEntries(graph.map(item => [item['@type'], item]))
  assert.equal(WebSite.about['@id'], url + '#research')
  assert.equal(ResearchProject['@id'], WebSite.about['@id'])
  assert.equal(Person['@id'], 'https://www.secondrealm.com/#eric-rhodes')
  assert.deepEqual(paper.author, ResearchProject.founder)
  assert.equal(paper.author['@id'], Person['@id'])
  assert.equal(paper.creativeWorkStatus, 'Preprint')
  assert.equal(WebSite.mentions['@id'], paper.url)
  const citation = read('CITATION.cff')
  assert.equal(citation.match(/doi: "([^"]+)"/)[1], paper.url.slice('https://doi.org/'.length))
  assert.ok(citation.includes('year: ' + paper.datePublished))
  for (const text of [paper.name, paper.url, '299 workers']) {
    assert.ok([md, guide, directory].every(file => file.includes(text)))
  }
  for (const [, doi] of read('LICENSE.md').matchAll(/\((https:\/\/doi.org\/10.17605[^)]+)\)/g)) assert.ok(guide.includes(doi))
})

test('static publishing boundary and crawler policy', () => {
  assert.equal(config.outputDirectory, 'website')
  for (const file of readdirSync('website', {withFileTypes:true})) {
    assert.ok(file.isFile() && /\.(html|css|ico|png|txt|xml|md)$/.test(file.name))
  }
  const robots = read('website/robots.txt')
  assert.ok(robots.includes('User-agent: *\nAllow: /'))
  assert.equal(robots.match(/User-agent: Claude/g).length, 3)
  assert.ok(robots.includes('User-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nDisallow: /'))
  assert.ok(robots.includes('Sitemap: ' + url + 'sitemap.xml'))
  const rule = config.routes[0]
  assert.equal(rule.status, 403)
  assert.match('Mozilla/5.0 Claude-Agent/1.0', new RegExp(rule.has[0].value))
  assert.doesNotMatch('ClaudeBot', new RegExp(rule.has[0].value))
})
