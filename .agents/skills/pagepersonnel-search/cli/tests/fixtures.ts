export function pagepersonnelCard(base: {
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
    url: `https://www.pagepersonnel.es/job/${base.id}`,
  }
}

export function pagepersonnelPage(cards: ReturnType<typeof pagepersonnelCard>[], total: number = 100) {
  return {
    results: cards,
    meta: { count: cards.length, page: 1, total, perPage: 20 },
  }
}
