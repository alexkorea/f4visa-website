"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SITE } from "@/lib/site"
import { PrivacyConsent } from "@/components/privacy-consent"

const services = [
  { value: "국적이탈", label: "국적이탈", sub: "Nationality Renunciation" },
  { value: "국적상실", label: "국적상실", sub: "Nationality Loss" },
  { value: "F-4 비자 ( 거소증 )", label: "F-4 비자 ( 거소증 )", sub: "F-4 Visa & Residence Card" },
  { value: "영주권", label: "영주권", sub: "Permanent Residency" },
  { value: "국적회복", label: "국적회복", sub: "Nationality Recovery" },
  { value: "F-3 동반비자", label: "F-3 동반비자", sub: "F-3 Dependent Visa" },
  { value: "기타", label: "기타", sub: "Other" },
]

const priorityCountries = [
  { value: "미국", label: "미국" },
  { value: "일본", label: "일본" },
  { value: "캐나다", label: "캐나다" },
  { value: "영국", label: "영국" },
  { value: "호주", label: "호주" },
  { value: "뉴질랜드", label: "뉴질랜드" },
]

const otherCountries = [
  { value: "대만", label: "대만" },
  { value: "독일", label: "독일" },
  { value: "러시아", label: "러시아" },
  { value: "말레이시아", label: "말레이시아" },
  { value: "몽골", label: "몽골" },
  { value: "베트남", label: "베트남" },
  { value: "싱가포르", label: "싱가포르" },
  { value: "아일랜드", label: "아일랜드" },
  { value: "인도네시아", label: "인도네시아" },
  { value: "우즈베키스탄", label: "우즈베키스탄" },
  { value: "중국", label: "중국" },
  { value: "태국", label: "태국" },
  { value: "프랑스", label: "프랑스" },
  { value: "필리핀", label: "필리핀" },
  { value: "홍콩", label: "홍콩" },
  { value: "기타", label: "기타" },
]

export function ContactForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [inquiryId, setInquiryId] = useState("")
  const messageRef = useRef<HTMLTextAreaElement>(null)

  // F4-CHECK3-1201(보스 8628): 점검표(/f4-check) 결과의 '상담 문의하기'로 들어오면 구분·국적을 상황 칸에 미리 적는다.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const info = (q.get("info") || "").replace(/\s+/g, " ").trim().slice(0, 200)
    const el = messageRef.current
    if (q.get("from") !== "f4-check" || !info || !el || el.value) return
    el.value = `[F-4 점검표에서 연결] ${info}\n`
  }, [])

  function toggleService(value: string) {
    setSelectedServices((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    )
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (selectedServices.length === 0) return
    setStatus("sending")
    const form = e.currentTarget
    const snsType = (form.elements.namedItem("snsType") as HTMLSelectElement).value
    const snsId = (form.elements.namedItem("snsId") as HTMLInputElement).value
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      contact: (form.elements.namedItem("contact") as HTMLInputElement).value,
      snsType: snsType || undefined,
      snsId: snsId || undefined,
      nationality: (form.elements.namedItem("nationality") as HTMLSelectElement).value,
      services: selectedServices,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim() || undefined,
      website: (form.elements.namedItem("website") as HTMLInputElement)?.value || "",
    }
    try {
      const res = await fetch("/api/contact-step1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        const result = await res.json()
        setInquiryId(result.inquiryId || "")
        setStatus("sent")
      } else setStatus("error")
    } catch { setStatus("error") }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-border bg-card p-10 shadow-sm text-center">
        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-4">상담신청이 접수되었습니다.</h2>
        <p className="text-muted-foreground mb-4">
          {selectedServices.join(', ')} 신청을 해주셨습니다.
          <br />좀 더 자세한 정보를 입력해 주시면 정확한 상담이 가능합니다.
        </p>

        <Link
          href={`/contact/step2?service=${encodeURIComponent(selectedServices.join(','))}&inquiryId=${inquiryId}`}
          className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 rounded-lg font-semibold transition-colors text-lg mb-2"
        >
          상세정보 입력하기
        </Link>
        <p className="text-sm text-muted-foreground mb-6">약 1분 소요</p>

        <div className="bg-secondary border border-border rounded-xl p-6 mb-6 text-left">
          <h3 className="font-bold text-foreground text-lg mb-4">행정사사무소 이룸 F-4 서비스 소개</h3>
          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden /> 가장 신속히 허가되는 출입국사무소를 찾아서 진행</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden /> 한국내 최소체류기간으로 처리</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden /> 거소증 신청대행, 수령대행, 본국발급</li>
            <li className="flex items-start gap-2"><CheckCircle2 className="mt-2 h-4 w-4 shrink-0 text-primary" aria-hidden /> 서류 발급대행, 숙박 연락</li>
          </ul>
        </div>

        <div className="bg-muted rounded-lg p-6 space-y-2">
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">전화:</span>
            <span className="font-medium text-foreground">{SITE.phoneOffice}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">카카오톡:</span>
            <span className="font-medium text-foreground">{SITE.kakaoId}</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm text-muted-foreground">이메일:</span>
            <span className="font-medium text-foreground">{SITE.email}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
      <h2 className="text-xl font-bold text-foreground mb-2">30초 빠른 상담 신청</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{position:'absolute',left:'-9999px',height:0,width:0,opacity:0}} aria-hidden="true" />
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">이름 <span className="text-destructive">*</span></label>
          <input id="name" name="name" type="text" required autoComplete="name" className="min-h-[48px] w-full rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="홍길동" />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">이메일 <span className="text-destructive">*</span></label>
          <input id="email" name="email" type="email" required autoComplete="email" inputMode="email" className="min-h-[48px] w-full rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="example@email.com" />
          <p className="text-xs text-muted-foreground mt-2">맞춤 상담 양식 링크를 발송해드립니다</p>
        </div>

        <div>
          <label htmlFor="contact" className="mb-2 block text-sm font-medium text-foreground">연락처 (전화번호)</label>
          <input id="contact" name="contact" type="tel" autoComplete="tel" inputMode="tel" className="min-h-[48px] w-full rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="010-1234-5678" />
        </div>

        <div>
          <label htmlFor="snsId" className="mb-2 block text-sm font-medium text-foreground">SNS ID</label>
          <div className="flex gap-2">
            <select id="snsType" name="snsType" className="min-h-[48px] rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
              <option value="">선택</option>
              <option value="kakaotalk">카카오톡</option>
              <option value="wechat">WeChat</option>
              <option value="line">LINE</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
            <input id="snsId" name="snsId" type="text" className="min-h-[48px] min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="SNS ID 입력" />
          </div>
        </div>

        <div>
          <label htmlFor="nationality" className="mb-2 block text-sm font-medium text-foreground">국적</label>
          <select id="nationality" name="nationality" className="min-h-[48px] w-full rounded-lg border border-border bg-background px-4 py-2 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
            <option value="">선택해주세요</option>
            {priorityCountries.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
            <option disabled>──────────</option>
            {otherCountries.map((c) => (<option key={c.value} value={c.value}>{c.label}</option>))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">희망 업무 <span className="text-destructive">*</span> <span className="text-muted-foreground font-normal text-xs">(복수 선택 가능)</span></label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((svc) => (
              <button
                key={svc.value}
                type="button"
                aria-pressed={selectedServices.includes(svc.value)}
                onClick={() => toggleService(svc.value)}
                className={`relative flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-colors ${
                  selectedServices.includes(svc.value)
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border hover:border-muted-foreground/30 hover:bg-muted/50"
                }`}
              >
                <div>
                  <div className="font-semibold text-foreground text-sm">{svc.label}</div>
                  <div className="text-xs text-muted-foreground">{svc.sub}</div>
                </div>
                {selectedServices.includes(svc.value) && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* BOSSEYE-FIX-1014 #17: 고객이 자기 상황을 적을 칸(선택). 접수 확인메일·담당자 알림 본문에 그대로 실린다. */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">상황을 간단히 적어주세요 <span className="text-muted-foreground font-normal text-xs">(선택)</span></label>
          <textarea ref={messageRef} id="message" name="message" rows={4} maxLength={2000} className="w-full rounded-lg border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" placeholder="예: 미국 시민권자이고 한국에 2주 머물 예정입니다. 거소증을 빨리 받고 싶습니다." />
        </div>

        <PrivacyConsent items="이름, 이메일, 연락처, SNS ID, 국적, 희망 업무, 상황 설명(적은 경우)" />
        <Button type="submit" className="btn btn-primary btn-block" size="lg" disabled={status === "sending" || selectedServices.length === 0}>
          {status === "sending" ? "처리 중..." : "신청하기"}
        </Button>

        {status === "error" && (
          <p className="text-destructive text-sm text-center">전송에 실패했습니다. 잠시 후 다시 시도해주세요.</p>
        )}
      </form>
    </div>
  )
}
