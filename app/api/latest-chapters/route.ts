import { type NextRequest, NextResponse } from "next/server"
import { getLatestChapters } from "@/lib/api"
import { cached, TTL } from "@/lib/redis"

export const runtime = "nodejs"

const SITE_BASE = "https://komik7.my.id"
const API_BASE  = "https://komik7.my.id/wp-json/wp/v2"

// Ambil thumbnail dari og:image halaman detail series
// Sudah di-cache Redis per slug, jadi cepat setelah hit pertama
async function getThumb(slug: string): Promise<string> {
  return cached(`komiku:thumb:${slug}`, TTL.seriesDetail, async () => {
    try {
      const res = await fetch(`${SITE_BASE}/manga/${slug}/`, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(4000),
      })
      if (!res.ok) return "/manga-placeholder.png"
      const html = await res.text()

      // og:image — 2 urutan atribut (WP kadang beda-beda)
      const m1 = html.match(/<meta[^>]+property="og:image"[^>]+content="([^"]+)"/)
      const m2 = html.match(/<meta[^>]+content="([^"]+)"[^>]+property="og:image"/)
      const raw = m1?.[1] || m2?.[1] || ""

      // Skip logo situs
      if (raw && !raw.includes("cropped-KOMIK7")) return raw

      // Fallback: gambar pertama di div cover/thumb
      const divMatch = html.match(/<div[^>]*class="[^"]*(?:thumb|cover)[^"]*"[^>]*>[\s\S]*?<img[^>]+src="([^"]+)"/)
      return divMatch?.[1] || "/manga-placeholder.png"
    } catch {
      return "/manga-placeholder.png"
    }
  })
}

// Ambil slug dari categoryId — sudah ada cache di category-slug route
// tapi kita buat sendiri di sini supaya tidak round-trip ke API route lain
async function getSlug(categoryId: number): Promise<string> {
  return cached(`komiku:cat-slug:${categoryId}`, TTL.series, async () => {
    try {
      const res = await fetch(`${API_BASE}/categories/${categoryId}?_fields=id,slug`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(3000),
      })
      if (!res.ok) return ""
      const data = await res.json() as { slug?: string }
      return data.slug ?? ""
    } catch {
      return ""
    }
  })
}

export async function GET(req: NextRequest) {
  const page    = Number(req.nextUrl.searchParams.get("page") ?? "1")
  const perPage = Number(req.nextUrl.searchParams.get("per_page") ?? "24")

  try {
    // Ambil chapters dari lib/api yang sudah ada (tidak duplikasi logic)
    const { chapters, totalPages } = await getLatestChapters(page, perPage)

    // Kumpulkan slug & categoryId yang perlu di-resolve
    const needSlug  = chapters.filter(c => !c.seriesSlug && c.categoryId)
    const hasSlug   = chapters.filter(c => !!c.seriesSlug)

    // Resolve slug yang belum ada — paralel
    const slugMap = new Map<number, string>()
    await Promise.all(needSlug.map(async c => {
      const slug = await getSlug(c.categoryId)
      if (slug) slugMap.set(c.categoryId, slug)
    }))

    // Kumpulkan semua slug unik untuk fetch thumbnail
    const allSlugs = [...new Set([
      ...hasSlug.map(c => c.seriesSlug),
      ...needSlug.map(c => slugMap.get(c.categoryId) ?? "").filter(Boolean),
    ])]

    // Fetch semua thumbnail paralel — Redis cache jadi sangat cepat setelah hit pertama
    const thumbMap = new Map<string, string>()
    await Promise.all(allSlugs.map(async slug => {
      const thumb = await getThumb(slug)
      thumbMap.set(slug, thumb)
    }))

    // Gabungkan data
    const enriched = chapters.map(c => {
      const slug  = c.seriesSlug || slugMap.get(c.categoryId) || ""
      const thumb = slug ? (thumbMap.get(slug) ?? "/manga-placeholder.png") : "/manga-placeholder.png"
      return { ...c, seriesSlug: slug, thumbnail: thumb }
    })

    return NextResponse.json({ chapters: enriched, totalPages })
  } catch (e) {
    console.error("[latest-chapters route]", e)
    return NextResponse.json({ error: "fetch failed" }, { status: 500 })
  }
}
