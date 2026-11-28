#!/usr/bin/env node
// IMG-VFIX-1129: 블로그 본문 사진 교체 도구(안전판).
//
// 옛 버그(WQA-1007-FIX 사진 고유화 일괄 교체): src 의 '?쿼리"  alt="' 구간까지 한 번에 바꾸는 정규식을 써서
// 옛 alt 글자가 새 주소 뒤에 그대로 붙었다 → src="…pexels-photo-6814521.jpeg여권과 서류" (주소 404, 빈 칸 23편 30장).
// 이 도구는 <img> 태그를 통째로 찾아 속성을 하나씩 파싱한 뒤 다시 쓰므로 속성끼리 섞이지 않는다.
// 결과 src 는 img-src-gate.mjs 의 VALID_SRC 로 다시 검사하고, 실패하면 파일을 쓰지 않는다(rc=3).
//
// 사용: node scripts/swap-body-photo.mjs <slug> <옛 Pexels ID> <새 src(/photos/blog/<이름>-960.webp)> <새 alt>
//   - 옛 사진은 <img …pexels-photo-<ID>…> 태그 또는 마크다운 ![…](…pexels-photo-<ID>…) 한 개여야 한다(0·2개 이상이면 rc=2).
//   - style 속성은 유지, src·alt 만 바꾼다. 마크다운 이미지는 <img> 한 줄로 바꾼다.
import fs from 'node:fs'
import path from 'node:path'
import { VALID_SRC, localFileOf } from './img-src-gate.mjs'

const [slug, oldId, newSrc, newAlt] = process.argv.slice(2)
if (!slug || !/^\d+$/.test(oldId || '') || !newSrc || !newAlt) {
  console.error('사용: node scripts/swap-body-photo.mjs <slug> <옛 Pexels ID> <새 src> <새 alt>')
  process.exit(2)
}
const file = path.join(process.cwd(), 'content', 'blog', `${slug}.md`)
const src = fs.readFileSync(file, 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

if (!VALID_SRC.test(newSrc)) { console.error(`✗ 새 src 형식 불량: ${newSrc}`); process.exit(3) }
const lf = localFileOf(newSrc)
if (lf && !fs.existsSync(lf)) { console.error(`✗ 새 src 파일 없음: ${path.relative(process.cwd(), lf)}`); process.exit(3) }

const idRe = new RegExp(`pexels-photo-${oldId}\\.`)
const hits = []
for (const m of src.matchAll(/<img\b[^>]*>/g)) if (idRe.test(m[0])) hits.push({ kind: 'html', i: m.index, s: m[0] })
for (const m of src.matchAll(/!\[[^\]]*\]\([^)\s]+\)/g)) if (idRe.test(m[0])) hits.push({ kind: 'md', i: m.index, s: m[0] })
if (hits.length !== 1) { console.error(`✗ ${slug}: Pexels ${oldId} 사진이 ${hits.length}개 — 정확히 1개여야 한다`); process.exit(2) }
const h = hits[0]

let tag
if (h.kind === 'html') {
  // 속성 하나씩: name="value" (값 안에 > 가 없다는 전제 — 원고 img 는 모두 그렇다)
  const attrs = [...h.s.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=\s*"([^"]*)"/g)].map((m) => [m[1], m[2]])
  const keep = attrs.filter(([k]) => !['src', 'alt', 'srcset', 'sizes'].includes(k.toLowerCase()))
  tag = `<img src="${newSrc}" alt="${esc(newAlt)}"${keep.map(([k, v]) => ` ${k}="${v}"`).join('')} />`
} else {
  tag = `<img src="${newSrc}" alt="${esc(newAlt)}" style="width:100%;height:auto;border-radius:8px" />`
}
// 다시 확인: 새 태그의 src 를 같은 방식으로 뽑아 검사
const outSrc = /\ssrc="([^"]*)"/.exec(tag)?.[1]
if (outSrc !== newSrc || !VALID_SRC.test(outSrc)) { console.error(`✗ 결과 src 불량: ${outSrc}`); process.exit(3) }

fs.writeFileSync(file, src.slice(0, h.i) + tag + src.slice(h.i + h.s.length))
console.log(`✓ ${slug}: ${oldId} → ${newSrc}`)
