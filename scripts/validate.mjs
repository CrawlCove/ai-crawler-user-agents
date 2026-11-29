// Checks that crawlers.json and the CSV still have the shape the docs describe.
import { readFileSync } from 'node:fs'

const { crawlers, last_checked } = JSON.parse(readFileSync('crawlers.json', 'utf8'))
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
const rows = readFileSync('data/uk-top-1000-2026-10.csv', 'utf8').trim().split('\n')
if (rows.length !== 1001) problems.push(`CSV has ${rows.length - 1} rows, expected 1000`)
if (rows[0].split(',').length !== 33) problems.push('CSV header does not have 33 columns')
for (const col of rows[0].split(',').filter((h) => h.startsWith('robots_') && h !== 'robots_txt')) {
  if (!seen.has(col.slice(7))) problems.push(`${col}: crawler is not in crawlers.json`)
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log(`ok: ${crawlers.length} crawlers, ${rows.length - 1} CSV rows`)
