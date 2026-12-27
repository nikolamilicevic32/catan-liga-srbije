// Zaustavlja build ako su podaci neispravni, da se na sajt ne objavi pogrešna tabela.
import fs from 'node:fs'
import { IGRACI, tabela } from '../src/liga.mjs'

const sezone = JSON.parse(fs.readFileSync(new URL('../src/sezone.json', import.meta.url), 'utf8'))
const greske = []
sezone.forEach((s, i) => {
  const gde = `Sezona ${s.broj}`
  if (s.broj !== i + 1) greske.push(`${gde}: očekivan broj ${i + 1}`)
  if (!s.ekstenzija) greske.push(`${gde}: nedostaje ekstenzija`)
  if (!s.sampion && i < sezone.length - 1) greske.push(`${gde}: stara sezona nema šampiona`)
  let prethodni = ''
  s.partije.forEach((p, j) => {
    const koja = `${gde}, partija ${j + 1}`
    const d = new Date(p.datum + 'T00:00:00Z')
    if (!/^\d{4}-\d\d-\d\d$/.test(p.datum) || isNaN(d) || d.toISOString().slice(0, 10) !== p.datum)
      greske.push(`${koja}: neispravan datum ${p.datum}`)
    if (p.datum < prethodni) greske.push(`${koja}: datum je pre prethodne partije`)
    prethodni = p.datum
    if ([...p.plasman.flat()].sort().join() !== [...IGRACI].sort().join())
      greske.push(`${koja}: svaki igrač mora biti upisan tačno jednom`)
    if (p.plasman[0].length !== 1) greske.push(`${koja}: mora postojati jedan pobednik`)
    if (p.plasman.some((g) => !g.length)) greske.push(`${koja}: prazno mesto`)
  })
  if (greske.length) return
  const t = tabela(s)
  if (s.sampion && s.sampion !== t[0].ime) greske.push(`${gde}: šampion je ${s.sampion}, a prvi je ${t[0].ime}`)
  console.log(`${gde}: ${t.map((r) => `${r.ime} ${r.bodovi}`).join(', ')} (${s.partije.length} partija)`)
})
if (greske.length) {
  console.error('\n' + greske.join('\n'))
  process.exit(1)
}
