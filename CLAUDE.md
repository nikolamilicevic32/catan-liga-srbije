# Catan Liga Srbije

Statičan sajt (React + Vite). Podaci su u `src/sezone.json`, a tabela se računa iz partija (`src/liga.mjs`).
Razgovaraj na srpskom, latinicom. Vercel objavljuje svaki push na `main`.

## Unos partije
Korisnik kaže ko je bio prvi, drugi i treći i kog datuma. Igrači su uvek `Cobe`, `Ćomi`, `Krivi` (diktat ume da pogreši: Comi, Cobi, Čobe...).

1. Uzmi najnoviji `main` (`git fetch origin main`).
2. Dodaj partiju na kraj niza `partije` poslednje sezone: `{ "datum": "2026-12-27", "plasman": [["Ćomi"], ["Krivi"], ["Cobe"]] }`.
   Podeljeno drugo mesto: `[["Cobe"], ["Ćomi", "Krivi"]]`. Partije idu redom po datumu. Ako datum nije rečen, uzmi današnji (Beograd).
3. Pokreni `npm run proveri` (ne traži `npm install`).
4. Commit i push pravo na `main` (`git push origin HEAD:main`). Vlasnik je to tražio, ne otvaraj PR. Ako okruženje odbije push na `main`, reci to korisniku i otvori PR.
5. Javi novo stanje tabele.

Autor commita mora biti vlasnik repoa, inače besplatni Vercel plan može da odbije objavu:
`git -c user.name=nikolamilicevic32 -c user.email=64548166+nikolamilicevic32@users.noreply.github.com commit ...`

## Brisanje i ispravke
- "Obriši poslednju" znači poslednju partiju u poslednjoj sezoni koja ima partije, nikad celu sezonu. Obriši samo nju, proveri, commit i push na `main`, pa javi koju si obrisao (datum i plasman) i novo stanje.
- Ako je ta sezona završena, pitaj da li ostaje završena. Ako ne ostaje, skloni `sampion`; ako ostaje, `sampion` mora biti prvi na tabeli.
- "Ispravi poslednju": izmeni je na mestu, na isti način.
- Celu sezonu briši samo ako korisnik to izričito kaže i potvrdi.
- "Vrati obrisano": vrati partiju iz git istorije novim commitom. Nikad force push.

## Sezone
- Poslednja sezona u nizu je trenutna. Završava se samo kad korisnik to kaže: dodaj `"sampion": "Ime"`.
- "Počni novu sezonu": ako prethodna nema šampiona, upiši prvog sa tabele i javi ko je; ako su prva dvojica potpuno izjednačena, pitaj. Sezona može biti prazna dok se ne odigra prva partija.
- Nova sezona: `{ "broj": 5, "ekstenzija": "Gradovi i vitezovi", "partije": [] }`. Ako je poslednja sezona završena, a stigne nova partija, otvori sledeću sezonu; pitaj za ekstenziju ako nije rečena.
- `korekcija` u sezonama 1 i 2 usklađuje bodove sa starim zapisnikom. Ne diraj je bez zahteva korisnika.
- Slika sezone: fajl `src/slike/sezona-<broj>.jpg` (png, webp), smanjen na oko 1600 px širine.
