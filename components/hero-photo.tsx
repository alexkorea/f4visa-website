import { PHOTOS, photoSrcSet } from "@/lib/photos"

/**
 * BEYE-1007-FIX 주제 사진 — 사전 WebP(16:10) + width/height(CLS 0).
 * 히어로만 eager·fetchpriority=high, 카드는 lazy. next/image 는 이 사이트에서 unoptimized 라 직접 srcset 을 쓴다.
 */
export function SitePhoto({
  slot,
  sizes,
  hero = false,
  mobileFull = false,
  className = "",
}: {
  slot: keyof typeof PHOTOS | string
  sizes: string
  hero?: boolean
  /** F4-QA1102-FIX 6(보스눈): 좁은 화면에서도 썸네일이 아니라 화면 폭 사진 — 폭(w) 기술자 + sizes 로 받는다. */
  mobileFull?: boolean
  className?: string
}) {
  const p = PHOTOS[slot]
  if (!p) throw new Error(`사진 없음: ${slot}`)
  const w = p.widths[p.widths.length - 1]
  if (hero) {
    // 좁은 화면은 144px 썸네일 — 밀도(x) 기술자로 화면 배율에 맞는 파일 하나만 받는다: 1배 -320 · 2배 -640 · 3배 -1280
    // (BOSSEYE-FIX-1014 #4: 예전엔 -320 한 장뿐이라 DPR3 에서 흐렸다. 파일은 원본에서 줄인 기존 폭만 쓴다 — 업스케일 0).
    // 넓은 화면은 srcset. ReactDOM.preload 는 쓰지 않는다 —
    // 홈 RSC 를 링크 프리페치할 때 미리받기 힌트까지 실려 모든 페이지가 홈 사진을 High 로 받았다(BEYE-1007 실측).
    return (
      <picture>
        {/* F4-HERO-1201: avif 가 있으면 같은 폭·같은 media 의 AVIF 를 먼저 둔다(지원 안 하는 브라우저는 아래 WebP) */}
        {p.avif && mobileFull ? (
          <source media="(max-width: 1023px)" type="image/avif" srcSet={`${p.base}-640.avif 640w, ${p.base}-720.avif 720w, ${p.base}-1080.avif 1080w`} sizes="calc(100vw - 32px)" />
        ) : null}
        {mobileFull ? (
          // F4-QA1102-FIX-2 C3: 모바일 홈 LCP(사진)가 960w(38KB)일 때 랩 3.6s — 임계 폰트 preload(92KB)와 대역을 나눈다.
          // 좁은 화면은 화면 배율과 무관하게 -640(18KB) 한 장만 받는다(358px 표시 → 1.8배 밀도).
          // QA01-FIX-1114 2: -640 한 장은 358px×DPR2(필요 ≥644)·DPR3(≥967)에서 흐렸다 → 1920 원본에서 줄인 -720(DPR2)·-1080(DPR3) 을
          // 폭(w) 기술자로 더한다. 1배 화면은 여전히 -640(18KB). -720 은 q75 약 22KB, -1080 은 q62 약 37KB(옛 -960 38KB 보다 작다).
          <source media="(max-width: 1023px)" srcSet={`${p.base}-640.webp 640w, ${p.base}-720.webp 720w, ${p.base}-1080.webp 1080w`} sizes="calc(100vw - 32px)" />
        ) : (
          <source media="(max-width: 1023px)" srcSet={`${p.base}-320.webp 1x, ${p.base}-640.webp 2x, ${p.base}-1280.webp 3x`} />
        )}
        {p.avif ? <source media="(min-width: 1024px)" type="image/avif" srcSet={photoSrcSet(p, "avif")} sizes={sizes} /> : null}
        <source media="(min-width: 1024px)" srcSet={photoSrcSet(p)} sizes={sizes} />
        <img
          src={`${p.base}-${mobileFull ? 640 : 320}.webp`}
          width={w}
          height={Math.round(w / 1.6)}
          alt={p.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className={`block h-auto w-full object-cover ${className}`}
        />
      </picture>
    )
  }
  return (
    <img
      src={`${p.base}-${p.widths[Math.min(1, p.widths.length - 1)]}.webp`}
      srcSet={photoSrcSet(p)}
      sizes={sizes}
      width={w}
      height={Math.round(w / 1.6)}
      alt={p.alt}
      loading="lazy"
      decoding="async"
      fetchPriority="low"
      className={`block h-auto w-full object-cover ${className}`}
    />
  )
}
