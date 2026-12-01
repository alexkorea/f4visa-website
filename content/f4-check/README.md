# 점검표(/f4-check) 원본 — F4-CHECK-1201 (보스 msg 8600·8601)

- `f4-check.html` = 보스 첨부 원본(~/f4-check_boss_1201.html, sha256 c726c2d7…) 그대로. 내용·문구·기준 숫자 수정 금지.
- 빌드(prebuild)에서 `scripts/f4-check-extract.mjs` 가 `<style>` 안쪽·`<div id="f4c">` 블록·`<script>` 안쪽을 글자 그대로 꺼내
  `lib/f4-check.generated.json`(생성물, git 제외)으로 만든다. 페이지 `app/f4-check/page.tsx` 는 그 JSON 만 쓴다.
- **이후 기준값 변경은 이 파일 `<script>` 상단 `CONFIG` 값만 고친다.** 생성물·페이지 코드에서 고치지 않는다(다음 빌드에 원복).
- 공개 상태: 주소·메뉴 위치는 보스 결정 전 → noindex·sitemap 제외·프로덕션 배포 금지(프리뷰 브랜치만).
