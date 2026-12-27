export const IGRACI = ['Cobe', 'Ćomi', 'Krivi']

// Prvo mesto 3, drugo 2, treće 1. Podeljeno drugo mesto nosi po 1 bod.
export function bodoviZaMesto(mesto, podeljeno) {
  if (mesto === 1) return 3
  if (mesto === 2 && !podeljeno) return 2
  return 1
}

export function tabela(sezona) {
  const redovi = IGRACI.map((ime) => {
    const mesta = [0, 0, 0]
    let bodovi = sezona.korekcija?.bodovi[ime] ?? 0
    for (const { plasman } of sezona.partije) {
      const i = plasman.findIndex((grupa) => grupa.includes(ime))
      mesta[i]++
      bodovi += bodoviZaMesto(i + 1, plasman[i].length > 1)
    }
    return { ime, mesta, bodovi, odigrano: sezona.partije.length }
  })
  return redovi.sort(
    (a, b) => b.bodovi - a.bodovi || b.mesta[0] - a.mesta[0] || b.mesta[1] - a.mesta[1],
  )
}
