// Tabla koja stoji na mestu slike dok se slika sezone ne doda. Raspored zavisi od broja sezone.
const BOJE = ['#e8b02e', '#2f6e45', '#93b844', '#c4472b', '#7f8d99']
const POLJA = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4]
const BROJEVI = [5, 2, 6, 3, 8, 10, 9, 12, 11, 4, 8, 10, 9, 4, 5, 6, 3, 11]
const R = 40
const W = Math.sqrt(3) * R

function promesaj<T>(niz: T[], seme: number): T[] {
  const a = [...niz]
  let s = seme * 7919
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648
    const j = Math.floor((s / 2147483648) * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const sestougao = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const u = (Math.PI / 180) * (60 * i - 90)
    return `${(x + r * Math.cos(u)).toFixed(1)},${(y + r * Math.sin(u)).toFixed(1)}`
  }).join(' ')

export default function Ostrvo({ sezona }: { sezona: number }) {
  const polja = promesaj(POLJA, sezona)
  const brojevi = promesaj(BROJEVI, sezona + 11)
  const mesta = [3, 4, 5, 4, 3].flatMap((n, red) =>
    Array.from({ length: n }, (_, k) => ({ x: (k - (n - 1) / 2) * W, y: (red - 2) * R * 1.5 })),
  )
  let k = 0
  return (
    <svg className="ostrvo" viewBox="-200 -178 400 356" aria-hidden="true">
      {mesta.map((m, i) => <polygon key={i} points={sestougao(m.x, m.y, R + 11)} fill="#f3e2b3" />)}
      {mesta.map((m, i) => {
        const pustinja = i === 9
        const n = pustinja ? 0 : k++
        const broj = brojevi[n]
        const crven = broj === 6 || broj === 8
        const tacke = 6 - Math.abs(7 - broj)
        return (
          <g key={i}>
            <polygon points={sestougao(m.x, m.y, R - 2)} fill={pustinja ? '#d9bd7c' : BOJE[polja[n]]} />
            {pustinja ? (
              <path d={`M${m.x - 9} ${m.y + 16}h18l-4-20a7 7 0 1 0-10 0z`} fill="#0a3542" />
            ) : (
              <g fill={crven ? '#a93218' : '#0a3542'}>
                <circle cx={m.x} cy={m.y} r="15" fill="#fbf3dc" />
                <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="16" fontWeight="700">{broj}</text>
                {Array.from({ length: tacke }, (_, t) => (
                  <circle key={t} cx={m.x + (t - (tacke - 1) / 2) * 3.6} cy={m.y + 9} r="1.3" />
                ))}
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
