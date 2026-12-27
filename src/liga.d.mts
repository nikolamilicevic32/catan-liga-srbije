export type Partija = { datum: string; plasman: string[][] }
export type Sezona = {
  broj: number
  ekstenzija: string
  sampion?: string
  partije: Partija[]
  korekcija?: { bodovi: Record<string, number>; napomena: string }
}
export type Red = { ime: string; mesta: number[]; bodovi: number; odigrano: number }
export const IGRACI: string[]
export function bodoviZaMesto(mesto: number, podeljeno: boolean): number
export function tabela(sezona: Sezona): Red[]
