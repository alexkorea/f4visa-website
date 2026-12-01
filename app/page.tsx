import Image from "next/image"
import { TeamSection } from "@/components/sections/team"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CtaSection } from "@/components/cta-section"
import { Faq, type FaqItem } from "@/components/faq"
import { WebSiteJsonLd } from "@/components/structured-data"
import { SITE } from "@/lib/site"
import { qrHref } from "@/lib/qr-links"
import { SitePhoto } from "@/components/hero-photo"
import { codeWrapPage } from "@/lib/visa-code"

export const metadata = {
  alternates: { canonical: SITE.url },
}

const services = [
  {
    title: "F-4 비자와 거소증",
    href: "/f4-visa-resident-card",
    photo: "card-resident",
    desc: "재외동포(F-4) 체류자격 신청과 국내거소신고증 발급을 서류 준비부터 접수까지 대행합니다.",
  },
  {
    title: "F-4 비자 연장",
    href: "/f4-visa-renewal",
    photo: "card-renewal",
    desc: "체류기간 연장 시점과 필요 서류를 점검하고 관할 출입국·외국인청 접수를 대행합니다.",
  },
  {
    title: "국적상실·국적이탈 신고",
    href: "/nationality-loss-report",
    photo: "card-nat-loss",
    desc: "외국 국적 취득에 따른 국적상실 신고, 복수국적자의 국적이탈 신고 절차를 안내합니다.",
  },
  {
    title: "국적회복",
    href: "/nationality-recovery",
    photo: "card-nat-recovery",
    desc: "과거 대한민국 국민이었던 분의 국적회복 허가 신청을 요건 검토부터 진행합니다.",
  },
  {
    title: "영주권(F-5) 전환",
    href: "/permanent-residency",
    photo: "card-permanent",
    desc: "F-4에서 F-5로 전환할 때의 체류·소득·기본소양 요건을 검토하고 신청을 대행합니다.",
  },
  {
    title: "세금 이야기",
    href: "/tax-stories",
    photo: "card-tax",
    desc: "재외동포의 부동산 취득세·종합소득세 등 세금 실무는 협력 세무사와 함께 안내합니다.",
  },
]

const steps = [
  { num: "01", title: "사전 상담·케이스 진단", desc: "상황을 확인하고 가능한 절차와 필요 서류, 예상 일정을 정리해 드립니다." },
  { num: "02", title: "국내 서류 발급 대행", desc: "기본증명서·가족관계증명서 등 한국에서 발급해야 하는 서류를 대신 준비합니다." },
  { num: "03", title: "신청서 작성·서류 검토", desc: "행정사가 신청서를 작성하고 제출 전 서류를 항목별로 검토합니다." },
  { num: "04", title: "접수·심사 대응", desc: "관할 기관에 접수하고 심사 중 보완 요청에 대응합니다." },
  { num: "05", title: "수령·해외 송달", desc: "발급된 서류와 카드를 수령해 국내외 주소로 안전하게 전달합니다." },
]

const reasons = [
  { title: "재외동포 업무만 다룹니다", desc: "F-4·거소증·국적·영주권 등 재외동포 행정에 범위를 좁혀 처리 절차를 축적해 왔습니다." },
  { title: "해외에서도 진행됩니다", desc: "한국 방문이 어려운 분도 서류 발급 대행과 원격 상담으로 절차를 진행할 수 있습니다." },
  { title: "행정사가 직접 검토합니다", desc: "행정사법에 따라 인가된 행정사사무소로, 서류 준비와 행정기관 제출을 대행합니다." },
]

const messengers = [
  { name: "카카오톡", qr: "/qr/kakao-20260927-224.webp" },
  { name: "WeChat", qr: "/qr/wechat-20260927-224.webp" },
  // LINEQR-SIZE(11-08 보스 5765 ②): 보스 원본은 흰 여백(무늬 77.5%)이 있어 무늬를 1.25배로 보여야 다른 QR 과 같다.
  // F4-CHECK-1201 B(보스 8592 "QR 높낮이 다름, 특히 LINE"): 칸을 140px 로 키우던 방식은 28px 위로 튀어나왔다 →
  // 칸은 4개 모두 112×112 고정, LINE 은 .qr-zoom(가운데 80%만 보이기)으로 무늬만 키운다. 이미지 파일 그대로(교체·재생성 금지).
  { name: "LINE", qr: "/qr/line-20261108-765.jpg", zoom: true },
  { name: "WhatsApp", qr: "/qr/whatsapp-20260927-224.webp" },
]

const faqs: FaqItem[] = [
  {
    question: "F-4 비자 신청 자격은 어떻게 되나요?",
    answer:
      "대한민국 국적을 보유했던 사람 또는 그 직계비속으로서 외국 국적을 취득한 재외동포가 대상입니다. 출생 시기와 국적 변동 사유에 따라 요건이 달라지므로 서류로 확인이 필요합니다.",
  },
  {
    question: "거소증 발급까지 얼마나 걸리나요?",
    answer:
      "발급 기간은 관할 출입국·외국인관서 사정에 따라 다릅니다. 서류 준비 상태와 관서의 심사 상황에 따라서도 달라지므로, 접수 관서에 확인하는 것이 정확합니다.",
  },
  {
    question: "해외에 있어도 상담과 의뢰가 가능한가요?",
    answer:
      "가능합니다. 카카오톡·위챗·LINE·WhatsApp으로 원격 상담을 진행하며, 국내 서류 발급 대행과 해외 송달을 함께 지원합니다.",
  },
  {
    question: "국적상실 신고와 F-4 비자를 함께 진행할 수 있나요?",
    answer:
      "국적상실 신고가 처리된 뒤 F-4 비자를 신청하는 순서로 진행합니다. 두 절차를 연계해 일정이 끊기지 않도록 안내합니다.",
  },
  {
    question: "F-4 비자에서 영주권(F-5)으로 전환할 수 있나요?",
    answer:
      "요건을 충족하면 가능합니다. 국내 체류 기간, 생계 유지 능력, 기본소양 요건을 먼저 검토한 뒤 신청 시점을 정합니다.",
  },
  {
    question: "상담 비용은 얼마인가요?",
    answer:
      "케이스 검토 후 절차와 비용을 안내드리며, 업무 유형과 난이도에 따라 달라집니다.",
  },
]

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <WebSiteJsonLd />
      <Header />

      <main id="main" className="flex-1">
        {/* 히어로 */}
        {/* 장식용 블러 원 2개는 섹션 배경으로 합쳤다. 그전에는 절대배치 div 라
            overflow-hidden 으로 잘려 보이기만 할 뿐, 390px 폭 검사에서는
            right=486px / left=-64px 로 폭초과 2건으로 잡혔다(2026-09-26).
            반지름·중심·정지점은 원래 값을 그대로 옮긴 것이라 그림은 동일하다:
            h-96(384px) 상자의 farthest-corner 는 271.5px, h-80(320px)은 226.3px. */}
        <section className="relative isolate overflow-hidden" style={{ background: [
            "radial-gradient(271.5px circle at calc(100% - 96px) 96px, rgba(45,212,191,0.22), transparent 70%)",
            "radial-gradient(226.3px circle at 96px calc(100% - 64px), rgba(96,165,250,0.20), transparent 70%)",
            "linear-gradient(120deg, #fff7ed 0%, #eef6ff 46%, #ecfeff 100%)",
          ].join(", "), color: "var(--c-ink)" }}>
          {/* BEYE-1007-FIX #2: 히어로 주제 사진 — 넓은 화면은 글 오른쪽, 좁은 화면은 제목 위 썸네일 */}
          <div className="container-x relative flex flex-col py-16 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12 lg:py-24">
            <div className="measure">
              <h1 className="text-3xl lg:text-5xl" style={{ color: "var(--c-brand)" }}>재외동포 F-4 비자와 거소증, 행정사가 대행합니다</h1>
              <p className="mt-4 text-lg" style={{ color: "var(--c-ink)" }}>
                국적상실·국적회복·영주권까지, 해외에 있어도 서류 준비부터 발급까지 진행할 수 있습니다.
              </p>
              <div className="mt-8">
                <Link href="/contact" className="btn btn-primary">
                  상담 신청
                </Link>
              </div>
              <p className="mt-8 text-base" style={{ color: "#475569" }}>
                {SITE.trustLine}
              </p>
            </div>
            {/* F4-QA1102-FIX 6(맥6 보스눈 11-02, 4회 지적): 좁은 화면도 제목 위 전체 폭 사진. 예전 144px 썸네일은 LCP 때문이었다(BEYE-1007) —
                사진은 eager·fetchpriority=high 그대로, 폭에 맞는 파일 하나(390 화면 DPR3 → 1280)만 받는다. 하위 페이지(page-hero)는 썸네일 유지. */}
            <div className="order-first mb-6 w-full overflow-hidden rounded-xl shadow-sm lg:order-last lg:mb-0 lg:w-auto lg:rounded-2xl">
              <SitePhoto slot="home-hero" hero mobileFull sizes="(min-width: 1024px) 520px, calc(100vw - 32px)" />
            </div>
          </div>
        </section>
        <section id="messenger" className="section section-alt">
          <div className="container-x">
            <div className="section-head measure">
              <span className="eyebrow">상담 채널</span>
              <h2>사용하시는 메신저로 상담하세요</h2>
              <p>해외 거주 중에도 익숙한 메신저로 서류와 일정을 주고받을 수 있습니다.</p>
            </div>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {messengers.map((m) => (
                <li key={m.name} className="card-x flex flex-col justify-end text-center">
                  {/* F4-CHECK-1201 B: 상자 112×112 고정·overflow 숨김 — 카카오 원본(224×217)도 112 높이(contain), LINE 확대(Safari scale 폴백)도 상자 밖으로 안 나간다 */}
                  <a href={qrHref(m.qr)} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} 상담 열기`} className="mx-auto block h-[112px] w-[112px] overflow-hidden rounded-[8px]">
                    <Image
                      src={m.qr}
                      alt={`${m.name} 상담 QR 코드`}
                      width={112}
                      height={112}
                      className={`block h-[112px] w-[112px] object-contain${m.zoom ? " qr-zoom" : ""}`}
                    />
                  </a>
                  <h3 className="mt-4 text-lg">{m.name}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <TeamSection />

        {/* 핵심 서비스 */}
        <section className="section">
          <div className="container-x">
            <div className="section-head measure">
              <span className="eyebrow">서비스</span>
              <h2>F-4 비자 대행 행정사가 하는 일과 하지 않는 일</h2>
              <p>
                {SITE.name}은 행정사법에 따라 인가된 행정사사무소로, F-4 비자·거소증 신청, 체류기간 연장, 국적상실·국적이탈 신고, 국적회복, F-5 전환 서류의 작성과 관할 기관 접수를 대행합니다. 국내 서류 발급 대행, 제출 전 서류 항목별 검토, 심사 중 보완 요청 대응, 발급 서류 수령·해외 송달까지 진행하며, 소송·재판 대리는 하지 않습니다. 세금 실무는 협력 세무사와 함께 안내합니다.
              </p>
            </div>
            {/* content-visibility:auto — 화면 근처에 오기 전에는 카드 사진(lazy)을 받지 않는다. 없으면 첫 로드에 6장이 히어로 글자와 대역을 다퉈 랩 LCP 가 늦어졌다(BEYE-1007 실측) */}
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" style={{ contentVisibility: "auto", containIntrinsicSize: "auto 1400px" }}>
              {services.map((s) => (
                <li key={s.href} className="card-x flex flex-col overflow-hidden">
                  {/* BEYE-1007-FIX #2: 카드 주제 사진(lazy) — 카드 패딩 밖으로 꽉 채운다 */}
                  <div className="-mx-6 -mt-6 mb-5">
                    <SitePhoto slot={s.photo} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, calc(100vw - 2rem)" />
                  </div>
                  <h3>{s.title}</h3>
                  <p className="flex-1">{s.desc}</p>
                  <Link href={s.href} className="btn-text mt-4">
                    자세히 보기
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 진행 절차 */}
        <section className="section section-alt">
          <div className="container-x">
            <div className="section-head measure">
              <span className="eyebrow">진행 절차</span>
              <h2>상담부터 서류 전달까지 5단계</h2>
              <p>각 단계에서 무엇을 확인하고 무엇을 대행하는지 미리 안내합니다.</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((s) => (
                <li key={s.num} className="card-x">
                  <span className="step-num" aria-hidden>{s.num}</span>
                  <h3 className="mt-4 text-lg">{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 신뢰 요소 */}
        <section className="section">
          <div className="container-x">
            <div className="section-head measure">
              <span className="eyebrow">사무소 안내</span>
              <h2>{SITE.name}을 선택하는 이유</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="card-x">
                  <h3>{r.title}</h3>
                  <p>{r.desc}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/about" className="btn btn-secondary">
                사무소 소개 보기
              </Link>
            </div>
          </div>
        </section>

        {/* 상담 채널 */}

        {/* FAQ */}
        <Faq items={faqs} />

        {/* CTA */}
      <CtaSection />
      </main>

      <Footer />
    </div>
  )
}

// F4WRAP-1124: 체류자격 코드 줄바꿈 금지 스팬(lib/visa-code.tsx)
export default codeWrapPage(HomePage)
