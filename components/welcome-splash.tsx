"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

const WELCOME_IMG = "https://komiku7.my.id/wp-content/uploads/2026/06/Welcome-komiku.pro_.png"
const SHOW_CHANCE = 0.15 // 15%
const AUTO_HIDE_MS = 5000

export function WelcomeSplash() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Roll 15% chance
    if (Math.random() < SHOW_CHANCE) {
      setVisible(true)

      const timer = setTimeout(() => setVisible(false), AUTO_HIDE_MS)
      return () => clearTimeout(timer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={() => setVisible(false)}
    >
      <div
        className="relative w-full max-w-sm mx-4 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 z-10 flex items-center justify-center h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70 transition"
          aria-label="Tutup"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Welcome image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={WELCOME_IMG}
          alt="Selamat datang di Komiku.pro"
          className="w-full h-auto block"
        />

        {/* Progress bar auto-hide */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
          <div
            className="h-full bg-white/70"
            style={{
              animation: `shrink ${AUTO_HIDE_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  )
}
