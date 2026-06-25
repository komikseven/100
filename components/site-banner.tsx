"use client"

import { useEffect, useState } from "react"

export function SiteBanner() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <section className="rounded-xl border border-border bg-card px-5 py-4 shadow-sm transition-opacity duration-500 opacity-100">
      <div className="flex items-start gap-3">
        <div className="mt-1 hidden h-full w-1 flex-shrink-0 rounded-full bg-primary sm:block" aria-hidden />
        <div>
          <h1 className="mb-1.5 text-base font-bold tracking-tight text-foreground sm:text-lg">
            KOMIKU –{" "}
            <span className="font-normal text-muted-foreground">
              Baca Komik Manga, Manhwa &amp; Manhua Bahasa Indonesia
            </span>
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">Komiku Pro</strong>{" "}
            merupakan penerus situs baca komik online Komiku yang pertama kali dikenal
            melalui domain{" "}
            <span className="font-medium text-primary">komiku.com</span>{" "}
            sejak sekitar tahun 2018, menyediakan koleksi manga, manhwa, dan manhua
            lengkap yang dapat dibaca{" "}
            <span className="font-medium text-foreground">gratis</span>{" "}
            dengan pembaruan chapter setiap hari.
          </p>
        </div>
      </div>
    </section>
  )
}
