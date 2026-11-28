#!/usr/bin/env node
// IMG-VFIX-1129: 블로그 원고 본문 사진 주소 게이트(prebuild).
//
// 맥7 휴대폰 확인(11-29): 본문 사진 자리가 빈 칸 — 원인 두 가지.
//   ① 주소 뒤에 옛 alt 글자가 붙은 src(…pexels-photo-6814521.jpeg여권과 서류) — WQA-1007 일괄 교체 정규식 버그
//   ② Pexels 가 원본을 내린 사진(160994 → 404)
// 이 게이트는 ①(형식)과 로컬 파일 존재를 매 빌드 검사한다. ②는 네트워크가 필요해 --live 때만 본다.
//
// 허용 src:
//   - https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.(jpg|jpeg|png)[?쿼리]   (쿼리는 공백·비ASCII 없이)
//   - /로 시작하는 사이트 내부 경로(.webp|.jpg|.jpeg|.png|.svg|.gif) — public/ 에 실제 파일이 있어야 한다
// 기준선: scripts/img-src-gate.baseline.json 의 (slug, src) 는 '승인 대기 중인 기존 결함'으로 경고만 하고 통과시킨다.
//         새 결함은 rc=3. 기준선 항목이 고쳐져 사라지면 '기준선에서 지울 것' 안내만 낸다.
// 사용: node scripts/img-src-gate.mjs [--live] [--json <출력>]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = process.cwd()
const PUBLIC = path.join(ROOT, 'public')
export const VALID_SRC =
  /^(?:https:\/\/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\1\.(?:jpe?g|png)(?:\?[\x21-\x7e]*)?|\/[A-Za-z0-9._\/-]+\.(?:webp|jpe?g|png|svg|gif))$/

export function localFileOf(src) {
  return src.startsWith('/') ? path.join(PUBLIC, decodeURIComponent(src.split('?')[0])) : null
}

/** 원고 하나의 사진 src 전부: <img src="…"> 와 마크다운 ![](…) */
export function imageSrcs(md) {
  const out = []
  for (const m of md.matchAll(/<img\b[^>]*?\ssrc\s*=\s*"([^"]*)"/g)) out.push(m[1].replace(/&amp;/g, '&'))
  for (const m of md.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) out.push(m[1].replace(/&amp;/g, '&'))
  return out
}

function scan() {
  const dir = path.join(ROOT, 'content', 'blog')
  const rows = []
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const slug = f.slice(0, -3)
    for (const src of imageSrcs(fs.readFileSync(path.join(dir, f), 'utf8'))) {
      let err = ''
      if (!VALID_SRC.test(src)) err = '주소 형식 불량(주소 뒤 글자 붙음·공백·비ASCII 등)'
      else {
        const lf = localFileOf(src)
        if (lf && !fs.existsSync(lf)) err = `파일 없음 public${src}`
      }
      rows.push({ slug, src, err })
    }
  }
  return rows
}

async function live(rows) {
  const px = rows.filter((r) => !r.err && r.src.startsWith('https://images.pexels.com/'))
  let i = 0
  const worker = async () => {
    while (i < px.length) {
      const r = px[i++]
      const u = r.src.split('?')[0] + '?auto=compress&cs=tinysrgb&w=640'
      try {
        const res = await fetch(u, { method: 'GET', headers: { 'User-Agent': 'Mozilla/5.0' } })
        if (res.status !== 200) r.err = `Pexels HTTP ${res.status}(원본 삭제)`
        await res.body?.cancel()
      } catch (e) { r.err = `Pexels 요청 실패 ${e.message}` }
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
}

async function main() {
  const args = process.argv.slice(2)
  const rows = scan()
  if (args.includes('--live')) await live(rows)
  const basePath = path.join(ROOT, 'scripts', 'img-src-gate.baseline.json')
  const base = fs.existsSync(basePath) ? JSON.parse(fs.readFileSync(basePath, 'utf8')).items : []
  const key = (r) => `${r.slug}\u0000${r.src}`
  const baseKeys = new Set(base.map(key))
  const bad = rows.filter((r) => r.err)
  const known = bad.filter((r) => baseKeys.has(key(r)))
  const fresh = bad.filter((r) => !baseKeys.has(key(r)))
  const gone = base.filter((b) => !rows.some((r) => key(r) === key(b)))
  const ji = args.indexOf('--json')
  if (ji >= 0) fs.writeFileSync(args[ji + 1], JSON.stringify({ rows: rows.length, bad }, null, 1))
  if (known.length) console.log(`⚠ img-src-gate: 기준선(승인 대기) 결함 ${known.length}건 — ${[...new Set(known.map((r) => r.slug))].join(', ')}`)
  if (gone.length) console.log(`ℹ img-src-gate: 기준선 ${gone.length}건이 원고에서 사라짐 — img-src-gate.baseline.json 에서 지울 것`)
  if (fresh.length) {
    for (const r of fresh) console.error(`✗ [${r.slug}] ${r.err}: ${r.src.slice(0, 160)}`)
    console.error(`✗ img-src-gate: 본문 사진 주소 결함 ${fresh.length}건 — 빌드 중단`)
    process.exit(3)
  }
  console.log(`✓ img-src-gate: 본문 사진 ${rows.length}장 검사, 새 결함 0${args.includes('--live') ? ' (Pexels 실측 포함)' : ''}`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()
