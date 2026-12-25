// Checks that crawlers.json and the CSV still have the shape the docs describe.
import { readFileSync } from 'node:fs'

const { crawlers, browser_agents, last_checked } = JSON.parse(readFileSync('crawlers.json', 'utf8'))
const purposes = new Set(['training', 'dataset', 'search', 'user', 'engine', 'ads'])
const problems = []
if (!/^\d{4}-\d{2}-\d{2}$/.test(last_checked)) problems.push('last_checked is not a date')
const seen = new Set()
for (const c of crawlers) {
  if (!c.token || !c.operator || !c.note) problems.push(`incomplete entry: ${JSON.stringify(c)}`)
  if (!purposes.has(c.purpose)) problems.push(`${c.token}: unknown purpose ${c.purpose}`)
  if (seen.has(c.token)) problems.push(`${c.token}: listed twice`)
  seen.add(c.token)
}
if (!browser_agents?.length) problems.push('browser_agents is missing')
for (const a of browser_agents ?? []) {
  if (!a.name || !a.operator || !a.note || !a.verify || !a.docs) problems.push(`incomplete browser agent: ${JSON.stringify(a)}`)
  if (a.token && seen.has(a.token)) problems.push(`${a.token}: listed as a crawler and a browser agent`)
}
const rows = readFileSync('data/uk-top-1000-2026-10.csv', 'utf8').trim().split('\n')
if (rows.length !== 1001) problems.push(`CSV has ${rows.length - 1} rows, expected 1000`)
if (rows[0].split(',').length !== 33) problems.push('CSV header does not have 33 columns')
for (const col of rows[0].split(',').filter((h) => h.startsWith('robots_') && h !== 'robots_txt')) {
  if (!seen.has(col.slice(7))) problems.push(`${col}: crawler is not in crawlers.json`)
}
for (const name of ['block-ai-training', 'allow-ai-search-block-training', 'block-ai-training-and-search']) {
  const blocked = readFileSync(`robots-snippets/${name}.txt`, 'utf8').split('Allow: /')[0]
  const wanted = ['__usage_ai-training', ...crawlers.filter((c) => ['training', 'dataset'].includes(c.purpose)).map((c) => c.token)]
  for (const token of wanted) if (!blocked.includes(`User-agent: ${token}\n`)) problems.push(`${name}.txt does not block ${token}`)
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log(`ok: ${crawlers.length} crawlers, ${browser_agents.length} browser agents, ${rows.length - 1} CSV rows`)
