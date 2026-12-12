// Data source: Adecco job search results HTML. No authentication required.
// Adecco uses a Next.js application with server-side rendering.
// Search returns an HTML list of job cards; detail returns a single job's HTML.

export interface AdeccoJobCard {
  id: string
  title: string | null
  company: string | null
  location: string | null
  date: string | null
  url: string
}

export interface AdeccoJobDetail extends AdeccoJobCard {
  description: string | null
  employmentType: string | null
  jobFunction: string | null
  seniority: string | null
}

export const SEARCH_URL = "https://www.adecco.com/es-es/ofertas-trabajo"
export const DETAIL_URL = "https://www.adecco.com/es-es/oferta"
export const CARD_CLASS = "job-card"

export const UA = "Mozilla/5.0 (compatible; adecco-cli/1.0)"

/** Fetch HTML with exponential backoff on 429/5xx. Returns "" on a 404. */
export async function htmlFetch(url: string): Promise<string> {
  const maxRetries = 6
  let delay = 500
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    })
    if (response.status === 429 || response.status >= 500) {
      if (attempt === maxRetries) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`)
      }
      const jitter = Math.floor(Math.random() * 500)
      await new Promise((r) => setTimeout(r, delay + jitter))
      delay = Math.min(delay * 2, 8000)
      continue
    }
    if (response.status === 404) return ""
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`)
    }
    return response.text()
  }
  throw new Error("Request failed after max retries")
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
}

function clean(html: string): string {
  return html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

/** Parse the search results page into AdeccoJobCard[] */
export function parseJobCards(html: string): AdeccoJobCard[] {
  const results: AdeccoJobCard[] = []
  // Adecco cards have data-job-id attribute and contain title/company/location
  // Pattern based on observation of __NEXT_DATA__ and rendered HTML
  const cardRegex = /data-job-id="([^"]*)"[^>]*>(?:.*?<[^>]*class="[^"]*title[^>]*>[^<<]*<\/[^>]*)?(?:.*?<[^>]*class="[^"]*company[^>]*>[^<<]*<\/[^>]*)?(?:.*?<[^>]*class="[^"]*location[^>]*>[^<<]*<\/[^>]*)?/gi
  let match: RegExpExecArray | null

  while ((match = cardRegex.exec(html)) !== null) {
    const cardHtml = html.slice(match.index, match.index + 2000)
    const id = match[1]

    let title: string | null = null
    const titleMatch = cardHtml.match(/class="[^"]*title[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    if (titleMatch) title = clean(titleMatch[1]).trim() || null

    if (!title) continue

    let company: string | null = null
    const companyMatch = cardHtml.match(/class="[^"]*company[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    if (companyMatch) company = clean(companyMatch[1]).trim() || null

    let location: string | null = null
    const locMatch = cardHtml.match(/class="[^"]*location[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
    if (locMatch) location = clean(locMatch[1]).trim() || null

    let date: string | null = null
    // Adecco may show a posting date

    const url = `https://www.adecco.com/es-es/oferta/${id}`

    results.push({
      id: id || "(no-id)",
      title: title || "(untitled)",
      company: company || null,
      location: location || null,
      date: date || null,
      url: url,
    })
  }

  return results
}

export function parseJobDetail(html: string, offerId: string): AdeccoJobDetail {
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
  const title = titleMatch ? clean(titleMatch[1]).trim() : "(untitled)"

  let company: string | null = null
  const companyMatch = html.match(/class="[^"]*company[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (companyMatch) company = clean(companyMatch[1]).trim() || null

  let location: string | null = null
  const locMatch = html.match(/class="[^"]*location[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (locMatch) location = clean(locMatch[1]).trim() || null

  let description: string | null = null
  const descMatch = html.match(/class="[^"]*description[^"]*"[^>]*>([\s\S]*?)<\/div>/i)
  if (descMatch) {
    const withBreaks = descMatch[1]
      .replace(/<\s*br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|span|li)>/gi, "\n")
    description = clean(withBreaks).replace(/\n{3,}/g, "\n\n").trim() || null
  }

  let employmentType: string | null = null
  const etMatch = html.match(/class="[^"]*employment-type[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (etMatch) employmentType = clean(etMatch[1]).trim() || null

  let jobFunction: string | null = null
  const jfMatch = html.match(/class="[^"]*job-function[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (jfMatch) jobFunction = clean(jfMatch[1]).trim() || null

  let seniority: string | null = null
  const srMatch = html.match(/class="[^"]*seniority[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
  if (srMatch) seniority = clean(srMatch[1]).trim() || null

  return {
    id: offerId,
    title: title,
    company: company || null,
    location: location || null,
    date: null,
    url: `https://www.adecco.com/es-es/oferta/${offerId}`,
    description: description || null,
    employmentType: employmentType || null,
    jobFunction: jobFunction || null,
    seniority: seniority || null,
  }
}