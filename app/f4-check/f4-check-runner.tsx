"use client"
import { useEffect } from "react"

// 원본 <script> 를 글자 그대로 실행한다. 서버 HTML 에 <script> 로 넣으면 메뉴(클라이언트 이동)로 들어왔을 때 실행되지 않아
// 마운트마다 새 script 요소로 붙인다(#f4c 블록이 그려진 뒤).
export function F4CheckRunner({ code }: { code: string }) {
  useEffect(() => {
    const el = document.createElement("script")
    el.text = code
    document.body.appendChild(el)
    return () => { el.remove() }
  }, [code])
  return null
}
