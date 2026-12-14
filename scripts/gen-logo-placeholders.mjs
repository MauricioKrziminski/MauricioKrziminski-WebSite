/**
 * Gera os logos PROVISÓRIOS dos cards de experiência da página Sobre que ainda
 * não têm arte oficial.
 * Rode da raiz do projeto: `node scripts/gen-logo-placeholders.mjs`
 * Saída: public/images/about/logos/{dbserver,softcode}.webp (920x560, mesmo
 * quadro dos outros logos de experiência)
 *
 * É só o nome em Geist sobre um fundo neutro escuro. Quando houver o logo
 * oficial de um deles, substitua o arquivo de saída, tire a entrada da lista
 * abaixo e, se a lista ficar vazia, apague este script.
 */
import sharp from "sharp"

import { GEIST, colors, fontFace } from "./brand.mjs"

const W = 920
const H = 560

const LOGOS = [
  { file: "dbserver", label: "DB Server" },
  { file: "softcode", label: "SoftCode" },
]

for (const { file, label } of LOGOS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <style>${fontFace("G", 600, GEIST)}</style>
  <rect width="${W}" height="${H}" fill="${colors.dark}"/>
  <text x="${W / 2}" y="${H / 2 + 44}" text-anchor="middle"
        font-family="G" font-weight="600" font-size="128" fill="${colors.white}">${label}</text>
</svg>`

  const out = `public/images/about/logos/${file}.webp`
  await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(out)
  console.log("ok:", out)
}
