import { useEffect, useState } from 'react'
import podaci from './sezone.json'
import { tabela, type Partija, type Sezona } from './liga.mjs'
import Ostrvo from './Ostrvo'

const sezone = podaci as unknown as Sezona[]
const trenutna = sezone[sezone.length - 1]
const unazad = [...sezone].reverse()

// Slika sezone: dovoljno je dodati fajl src/slike/sezona-4.jpg (ili png, webp).
const slike = import.meta.glob<string>('./slike/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, query: '?url', import: 'default',
})
const slikaSezone = (broj: number) =>
  Object.entries(slike).find(([put]) => put.toLowerCase().includes(`/sezona-${broj}.`))?.[1]

const datum = (d: string) => {
  const [g, m, dan] = d.split('-')
  return `${dan}.${m}.${g}.`
}
const brojPartija = (n: number) => {
  const par = n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)
  return `${n} ${par ? 'partije' : 'partija'}`
}

function useAdresa() {
  const [adresa, postavi] = useState(location.hash)
  useEffect(() => {
    const f = () => postavi(location.hash)
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return adresa
}

function Igrac({ ime }: { ime: string }) {
  return (
    <span className="igrac">
      <svg className={`kuca ${ime === 'Ćomi' ? 'comi' : ime.toLowerCase()}`} viewBox="0 0 20 20" aria-hidden="true">
        <path d="M2 9 10 2l8 7v9H2z" />
      </svg>
      {ime}
    </span>
  )
}

function Tabela({ sezona }: { sezona: Sezona }) {
  return (
    <>
      <table className="tabela">
        <thead>
          <tr>
            <th scope="col">Igrač</th>
            <th scope="col"><abbr title="Odigrane partije">Par.</abbr></th>
            <th scope="col"><abbr title="Prva mesta">1.</abbr></th>
            <th scope="col"><abbr title="Druga mesta">2.</abbr></th>
            <th scope="col"><abbr title="Treća mesta">3.</abbr></th>
            <th scope="col">Bodovi</th>
          </tr>
        </thead>
        <tbody>
          {tabela(sezona).map((r) => (
            <tr key={r.ime}>
              <th scope="row"><Igrac ime={r.ime} /></th>
              <td>{r.odigrano}</td>
              {r.mesta.map((n, i) => <td key={i}>{n}</td>)}
              <td><span className="zeton">{r.bodovi}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      {sezona.korekcija && <p className="napomena">{sezona.korekcija.napomena}</p>}
    </>
  )
}

function Partije({ partije }: { partije: Partija[] }) {
  if (!partije.length) return <p>Još nema odigranih partija.</p>
  return (
    <table className="partije">
      <thead>
        <tr>
          <th scope="col">Datum</th><th scope="col">Prvi</th><th scope="col">Drugi</th><th scope="col">Treći</th>
        </tr>
      </thead>
      <tbody>
        {[...partije].reverse().map((p, i) => (
          <tr key={i}>
            <td>{datum(p.datum)}</td>
            {[0, 1, 2].map((m) => (
              <td key={m}>{p.plasman[m]?.map((ime) => <Igrac key={ime} ime={ime} />) ?? '–'}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Pocetna() {
  const slika = slikaSezone(trenutna.broj)
  const poslednja = trenutna.partije[trenutna.partije.length - 1]
  return (
    <main>
      <section className="sezona">
        <div className="naslov">
          <h1>Sezona {trenutna.broj}</h1>
          <p className="ekstenzija">{trenutna.ekstenzija}</p>
          <p>
            {trenutna.sampion
              ? <>Šampion je <strong>{trenutna.sampion}</strong>. Sezona je završena {datum(poslednja.datum)}</>
              : poslednja
                ? <>{brojPartija(trenutna.partije.length)}, poslednja {datum(poslednja.datum)}</>
                : 'Sezona čeka prvu partiju.'}
          </p>
        </div>
        <div className="slika">
          {slika ? <img src={slika} alt={`Slika sezone ${trenutna.broj}`} /> : <Ostrvo sezona={trenutna.broj} />}
        </div>
        <div className="ploca">
          <Tabela sezona={trenutna} />
          <p className="napomena">
            Prvo mesto nosi 3 boda, drugo 2, treće 1. Ko podeli drugo mesto dobija 1 bod.
          </p>
        </div>
      </section>

      <section>
        <h2>Poslednje partije</h2>
        <div className="ploca"><Partije partije={trenutna.partije.slice(-3)} /></div>
      </section>

      <section>
        <h2>Prošle sezone</h2>
        <ul className="prosle">
          {unazad.slice(1).map((s) => (
            <li key={s.broj}>
              <a href={`#/istorija/${s.broj}`}>
                <span className="broj">Sezona {s.broj}</span>
                <span className="ekst">{s.ekstenzija}</span>
                <span className="sampion">Šampion <Igrac ime={s.sampion!} /></span>
                <span className="zbir">{tabela(s).map((r) => `${r.ime} ${r.bodovi}`).join(', ')}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

function Istorija({ otvorena }: { otvorena: number }) {
  useEffect(() => {
    if (otvorena !== trenutna.broj) document.getElementById(`sezona-${otvorena}`)?.scrollIntoView()
  }, [otvorena])
  return (
    <main>
      <h1>Istorija duela</h1>
      {unazad.map((s) => {
        const slika = slikaSezone(s.broj)
        return (
          <details key={`${s.broj}-${otvorena}`} id={`sezona-${s.broj}`} open={s.broj === otvorena}>
            <summary>
              <span className="broj">Sezona {s.broj}</span>
              <span className="ekst">{s.ekstenzija}, {brojPartija(s.partije.length)}</span>
              {s.sampion && <span className="sampion">Šampion <Igrac ime={s.sampion} /></span>}
            </summary>
            <div className="sadrzaj">
              {slika && <img src={slika} alt={`Slika sezone ${s.broj}`} loading="lazy" />}
              <Tabela sezona={s} />
              <h2>Partije</h2>
              <Partije partije={s.partije} />
            </div>
          </details>
        )
      })}
    </main>
  )
}

export default function App() {
  const adresa = useAdresa()
  const istorija = adresa.startsWith('#/istorija')
  useEffect(() => { if (!location.hash.startsWith('#/istorija/')) scrollTo(0, 0) }, [istorija])
  return (
    <>
      <header>
        <a className="znak" href="#/">
          <img src="/logo.svg" alt="" width="72" height="72" />
          <span>Catan Liga Srbije</span>
        </a>
        <nav aria-label="Glavni meni">
          <a href="#/" aria-current={istorija ? undefined : 'page'}>Tabela</a>
          <a href="#/istorija" aria-current={istorija ? 'page' : undefined}>Istorija duela</a>
        </nav>
      </header>
      {istorija ? <Istorija otvorena={Number(adresa.split('/')[2]) || trenutna.broj} /> : <Pocetna />}
    </>
  )
}
