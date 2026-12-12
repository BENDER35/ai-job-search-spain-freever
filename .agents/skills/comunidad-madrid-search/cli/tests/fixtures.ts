export function comunidadMadridCard(base: {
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
    url: `https://oficinavirtualempleo.comunidad.madrid/AreaPublica/Oferta/Oferta.aspx?id=${base.id}`,
  }
}

export function comunidadMadridPage(cards: ReturnType<typeof comunidadMadridCard>[], total: number = 100) {
  return {
    results: cards,
    meta: { count: cards.length, page: 1, total, perPage: 20 },
  }
}
