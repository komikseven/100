"use client"

import { useEffect, useState } from "react"

export function SplashScreen() {
  const [visible, setVisible] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // 25% kemungkinan tampil
    if (Math.random() > 0.25) return
    setVisible(true)

    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => setVisible(false), 400)
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  function close() {
    setFadeOut(true)
    setTimeout(() => setVisible(false), 400)
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background transition-opacity duration-400 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://komik7.my.id/wp-content/uploads/2026/06/Welcome-komiku.pro_.png"
        alt="Welcome to Komiku Pro"
        className="max-h-[70vh] max-w-[85vw] object-contain"
      />

      <button
        onClick={close}
        className="mt-6 rounded-full border border-border bg-card px-6 py-2 text-sm font-semibold text-foreground shadow transition hover:bg-primary hover:text-primary-foreground"
      >
        Masuk ke Komiku ✕
      </button>

      <div className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary" style={{ animation: "splash-progress 1.8s linear forwards" }} />
      </div>

      <style>{`
        @keyframes splash-progress { from { width: 0% } to { width: 100% } }
      `}</style>
    </div>
  )
}