# 점검표(/f4-check) 원본 — F4-CHECK-1201 (보스 msg 8600·8601)

- `f4-check.html` = 보스 첨부 원본(~/f4-check_boss_1201.html, sha256 c726c2d7…) 그대로. 내용·문구·기준 숫자 수정 금지.
- 2026-12-01 F4-CHECK2-1201(보스 msg 8615): 첫 질문·탭 순서 na→cn→cis, 이름 '재외동포 (북미, 일본, 유럽 등)', na 국적에 일본·유럽 국가·그 밖의 국가 추가. 현재 기준 sha256 350dc5b9…(~/f4-check_boss_1201_v2.html). 원본을 바꾸면 `scripts/f4-check-extract.mjs` 의 EXPECTED_SHA 도 갱신(다르면 빌드 실패).
- 2026-12-01 F4-CHECK3-1201(보스 msg 8617·8618·8622·8624·8626·8628): 그룹 이름 '재외교포 (북미, 일본, 유럽 등)', 재외교포 국적 17개(US CA GB IE JP AU NZ DE FR NL SE ES IT SG AR BR, 맨 끝 OT '그 외' + 나라 이름 입력칸 필수), 국적별 범죄경력 안내 CRIME_NA(공식 사이트 확인분만, 결과 화면·결과 복사), 상담 문의하기 링크에 구분·국적 전달(from=f4-check&info=). 현재 기준 sha256 d4353245…(~/f4-check_boss_1201_v3.html).
- 빌드(prebuild)에서 `scripts/f4-check-extract.mjs` 가 `<style>` 안쪽·`<div id="f4c">` 블록·`<script>` 안쪽을 글자 그대로 꺼내
  `lib/f4-check.generated.json`(생성물, git 제외)으로 만든다. 페이지 `app/f4-check/page.tsx` 는 그 JSON 만 쓴다.
- **이후 기준값 변경은 이 파일 `<script>` 상단 `CONFIG` 값만 고친다.** 생성물·페이지 코드에서 고치지 않는다(다음 빌드에 원복).
- 공개 상태: 주소·메뉴 위치는 보스 결정 전 → noindex·sitemap 제외·프로덕션 배포 금지(프리뷰 브랜치만).
