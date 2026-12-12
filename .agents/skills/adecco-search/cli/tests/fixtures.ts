export function adeccoCard(base: {
  hash: string
  title: string
  company: string
  location: string
  date: string
}) {
  return {
    id: `ade_${base.hash}`,
    title: base.title,
    company: base.company,
    location: base.location,
    date: base.date,
    url: `https://www.adecco.com/es-es/oferta/${base.hash}`,
  }
}

export function adeccoPage(cards: ReturnType<typeof adeccoCard>[], total: number = 100) {
  return {
    results: cards,
    meta: { count: cards.length, page: 1, total, perPage: 20 },
  }
}
