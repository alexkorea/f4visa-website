# 점검표(/f4-check) 원본 — F4-CHECK-1201 (보스 msg 8600·8601)

- `f4-check.html` = 보스 첨부 원본(~/f4-check_boss_1201.html, sha256 c726c2d7…) 그대로. 내용·문구·기준 숫자 수정 금지.
- 2026-12-01 F4-CHECK2-1201(보스 msg 8615): 첫 질문·탭 순서 na→cn→cis, 이름 '재외동포 (북미, 일본, 유럽 등)', na 국적에 일본·유럽 국가·그 밖의 국가 추가. 현재 기준 sha256 350dc5b9…(~/f4-check_boss_1201_v2.html). 원본을 바꾸면 `scripts/f4-check-extract.mjs` 의 EXPECTED_SHA 도 갱신(다르면 빌드 실패).
- 2026-12-01 F4-CHECK3-1201(보스 msg 8617·8618·8622·8624·8626·8628): 그룹 이름 '재외교포 (북미, 일본, 유럽 등)', 재외교포 국적 17개(US CA GB IE JP AU NZ DE FR NL SE ES IT SG AR BR, 맨 끝 OT '그 외' + 나라 이름 입력칸 필수), 국적별 범죄경력 안내 CRIME_NA(공식 사이트 확인분만, 결과 화면·결과 복사), 상담 문의하기 링크에 구분·국적 전달(from=f4-check&info=). 현재 기준 sha256 d4353245…(~/f4-check_boss_1201_v3.html).
- 2026-12-01 F4-AGE-1201(보스 msg 8671): 성별 다음 나이를 구간(라디오)으로 고른다. 구간 경계는 CONFIG.ages(eduExemptYoung·schoolMax·mil38·mil41·crimeExempt·eduExemptOld)에서 만든다(ageBands). 생년월일은 ① 선천적 취득이고 구간만으로 1998-06-14 전후가 안 갈릴 때(해→1998년이면 월→6월이면 일) ② 남성 병역 미필·2018-05-01 이후 이탈·상실이고 구간이 만 41세 미만일 때(태어난 해)만 묻는다. 구간만으로 못 정하는 항목은 '나이 확인' 표시와 '생년월일 입력하기' 버튼. '정확한 생년월일로 입력' 링크로 옛 입력 그대로 가능. 현재 기준 sha256 4dd76dad….
- 빌드(prebuild)에서 `scripts/f4-check-extract.mjs` 가 `<style>` 안쪽·`<div id="f4c">` 블록·`<script>` 안쪽을 글자 그대로 꺼내
  `lib/f4-check.generated.json`(생성물, git 제외)으로 만든다. 페이지 `app/f4-check/page.tsx` 는 그 JSON 만 쓴다.
- **이후 기준값 변경은 이 파일 `<script>` 상단 `CONFIG` 값만 고친다.** 생성물·페이지 코드에서 고치지 않는다(다음 빌드에 원복).
- 공개 상태: 주소·메뉴 위치는 보스 결정 전 → noindex·sitemap 제외·프로덕션 배포 금지(프리뷰 브랜치만).
- 2026-12-06 QA-1205-FIX(맥7, 맥6 12-05 실측 후속): 첫 화면 주제 사진 1장(.f4c-hero, /photos/f4-check-intro-<400|800|1200|1600>.webp, Pexels 11412596 Towfiqu barbhuiya, 사이트 dHash 최소 13), 1단계 지역 선택을 지도 그림 카드로(cardRadio, /photos/f4-check-region-<na|cn|cis>.svg — Natural Earth 110m 공개 데이터로 만든 그림, 파란색=해당 지역·주황 점=한국), 결과 화면 '(대상표 표기 F-4-11)' 내부 근거 표기 삭제(CONFIG.showCode 'manual'), H1·본문 글꼴을 사이트 본문 글꼴 var(--font-body)(Pretendard)로. 현재 기준 sha256 e42c6fe4….
