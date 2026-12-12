export function manfredCard(base: {
  id: string
  title: string
  company: string
  location: string
  date: string
}) {
  return {
    id: base.id,
    title: base.title,
    company: base.company,
    location: base.location,
    date: base.date,
    url: `https://www.getmanfred.com/offer/${base.id}`,
  }
}

export function manfredPage(cards: ReturnType<typeof manfredCard>[], total: number = 100) {
  return {
    results: cards,
    meta: { count: cards.length, page: 1, total, perPage: 20 },
  }
}
