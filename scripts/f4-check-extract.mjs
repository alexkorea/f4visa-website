// F4-CHECK-1201 (보스 msg 8600·8601): 점검표 원본 HTML(content/f4-check/f4-check.html)에서
// <style> 안쪽 전체, <div id="f4c">…</div> 블록 전체, <script> 안쪽 전체를 한 글자도 바꾸지 않고 꺼내
// lib/f4-check.generated.json 으로 쓴다(app/f4-check 가 import — 워커에서 fs 를 읽지 않게).
// 기준값 변경은 원본 HTML 의 <script> 상단 CONFIG 만 고친다(content/f4-check/README.md). 생성물 직접 수정 금지.
import { readFileSync, writeFileSync } from "node:fs"
import { createHash } from "node:crypto"

const SRC = "content/f4-check/f4-check.html"
const OUT = "lib/f4-check.generated.json"
const html = readFileSync(SRC, "utf8")
const fail = (m) => { console.error(`f4-check-extract FAIL: ${m}`); process.exit(1) }
const one = (re, name) => { const all = [...html.matchAll(re)]; if (all.length !== 1) fail(`${name} ${all.length}개(1개여야 함)`); return all[0] }

const style = one(/<style>([\s\S]*?)<\/style>/g, "<style>")[1]
const script = one(/<script>([\s\S]*?)<\/script>/g, "<script>")[1]
const divStart = html.indexOf('<div id="f4c">')
if (divStart < 0 || html.indexOf('<div id="f4c">', divStart + 1) >= 0) fail('<div id="f4c"> 가 정확히 1개가 아님')
const scriptStart = html.indexOf("<script>")
const divEnd = html.lastIndexOf("</div>", scriptStart) + "</div>".length
const block = html.slice(divStart, divEnd)
// 블록 안 div 열고 닫기 짝 검사 — #f4c 를 정확히 닫는지
const opens = (block.match(/<div\b/g) || []).length, closes = (block.match(/<\/div>/g) || []).length
if (opens !== closes) fail(`#f4c 블록 div 짝 불일치 열기 ${opens} 닫기 ${closes}`)
if (html.slice(divEnd, scriptStart).trim() !== "") fail("#f4c 블록과 <script> 사이에 다른 내용이 있다")
for (const [n, part] of [["style", style], ["div", block], ["script", script]]) if (!html.includes(part)) fail(`${n} 부분이 원본과 다름`)
if (!/var CONFIG = \{/.test(script)) fail("script 상단 CONFIG 없음")

const sha = createHash("sha256").update(html).digest("hex")
// 원본 일치 기준(QA-1205-FIX 맥7 12-06 — 첫 화면 사진·1단계 지도 카드·H1 Pretendard·showCode manual. 이전 F4-AGE-1201 4dd76dad, 보스 msg 8671 — 나이 구간 선택·생년월일은 필요할 때만. 이전 F4-CHECK3-1201 d4353245). 원본을 고치면 이 값도 함께 갱신.
const EXPECTED_SHA = "e42c6fe4d8dad0a90fa3b10dfea187fe1e6e125853ac9bd4a9c4a5ddfd8a0c3e"
if (sha !== EXPECTED_SHA) fail(`원본 sha ${sha.slice(0, 8)} ≠ 기준 ${EXPECTED_SHA.slice(0, 8)} — 승인된 원본 변경이면 EXPECTED_SHA 갱신`)
writeFileSync(OUT, JSON.stringify({ source: SRC, sha256: sha, style, block, script }) + "\n")
console.log(`f4-check-extract OK — style ${style.length}자·div ${block.length}자·script ${script.length}자, 원본 sha ${sha.slice(0, 8)}`)
