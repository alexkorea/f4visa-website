// F4-CHECK-1201 (보스 msg 8600·8601) — 점검표. F4-CHECK-PUB-1201(보스 msg 8653) 공개: 색인 허용·sitemap·canonical, 메뉴 영주권(F-5)과 블로그 사이.
// 본문은 content/f4-check/f4-check.html 의 style·#f4c 블록·script 를 글자 그대로(scripts/f4-check-extract.mjs → JSON).
// 기준값 변경은 원본 HTML 의 CONFIG 만 고친다(content/f4-check/README.md).
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import F4C from "@/lib/f4-check.generated.json"
import { F4CheckRunner } from "./f4-check-runner"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "F-4 비자·거소증 신청 가능 여부와 필요서류 확인",
  description: "재외교포 (북미, 일본, 유럽 등), 중국동포(조선족), 고려인별로 F-4 비자·거소증 신청 가능 여부와 준비할 서류, 교육 이수 대상 여부를 직접 확인하세요.",
  alternates: { canonical: "https://www.f4visa.net/f4-check" },
}

export default function F4CheckPage() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1 py-8">
        <style dangerouslySetInnerHTML={{ __html: F4C.style }} />
        <div className="container-x" dangerouslySetInnerHTML={{ __html: F4C.block }} />
        <F4CheckRunner code={F4C.script} />
      </main>
      <Footer />
    </>
  )
}
