export function searchCard(base: {
  hash: string
  path: string
  title: string
  company: string
  location: string
  date: string
  category?: string
}) {
  return {
    id: `man_${base.hash}`,
    title: base.title,
    company: base.company,
    location: base.location,
    date: base.date,
    url: `https://www.manpower.es/ofertas/${base.hash}`,
    ...(base.category && { category: base.category }),
  }
}

export function searchPage(cards: ReturnType<typeof searchCard>[], total: number = 100) {
  return {
    results: cards,
    meta: { count: cards.length, page: 1, total, perPage: 20 },
  }
}
