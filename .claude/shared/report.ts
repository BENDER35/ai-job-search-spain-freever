/**
 * Módulo de reportes mejorados para el framework de búsqueda de empleos.
 * Proporciona output consistente y estructurado al final de cada run.
 */

import { JobCard, Meta, SearchResults } from "./types";

/** Estadísticas de un run de search */
export interface SearchStats {
  /** Total de portales consultados */
  portalsConsulted: number;
  /** Total de ofertas encontradas */
  totalResults: number;
  /** Ofertas nuevas (no duplicadas) */
  newOffers: number;
  /** Ofertas duplicadas */
  duplicateOffers: number;
  /** Errores ocurridos */
  errors: number;
  /** Tiempo total en ms */
  durationMs: number;
  /** Portales con errores */
  erroredPortals: string[];
}

/** Reporte resumido para output de consola */
export interface ConsoleReport {
  /** Header del reporte */
  header: string;
  /** Línea de separación */
  separator: string;
  /** Estadísticas principales */
  stats: SearchStats;
  /** Lista de ofertas (resumida) */
  offers: string[];
  /** Errores ocurridos */
  errors: string[];
  /** Footer con acción sugerida */
  footer: string;
}

/** Construye un reporte de consola estructurado */
export function buildConsoleReport(stats: SearchStats, cards: JobCard[]): ConsoleReport {
  const { portalsConsulted, totalResults, newOffers, duplicateOffers, errors, durationMs, erroredPortals } = stats;

  // Tomar las primeras ofertas para el resumen (máx 5)
  const topOffers = cards.slice(0, 5).map(
    (card) => `- ${card.title?.slice(0, 30) || "Sin título"} en ${card.location || "—"} (${card.company || "—"})`
  );

  // Formatear errores
  const errorDetails = erroredPortals.map((p) => `- ${p}`).join("\n") || "Ninguno";

  const report: ConsoleReport = {
    header: "=== Resumen del run de búsqueda ===",
    separator: "─".repeat(40),
    stats: {
      portalsConsulted,
      totalResults,
      newOffers,
      duplicateOffers,
      errors,
      durationMs,
      erroredPortals,
    },
    offers: topOffers,
    errors: [
      `Total errores: ${errors}`,
      erroredPortals.length > 0 ? `Portales con error: ${erroredPortals.join(", ")}` : "Ningún portal falló",
      "Revisa la salida detallada para más información",
    ],
    footer: `Tiempo total: ${(durationMs / 1000).toFixed(1)}s | `/** Recomendación */" Usa --limit N para limitar resultados por portal",
  };

  return report;
}

/** Imprime el reporte formateado en consola */
export function printReport(report: ConsoleReport): void {
  console.log(report.header);
  console.log(report.separator);
  console.log(`Portales consultados: ${report.stats.portalsConsulted}`);
  console.log(`Ofertas totales: ${report.stats.totalResults}`);
  console.log(`Ofertas nuevas: ${report.stats.newOffers}`);
  console.log(`Ofertas duplicadas: ${report.stats.duplicateOffers}`);
  console.log(`Errores: ${report.stats.errors}`);
  console.log(`Tiempo: ${report.stats.durationMs}ms`);
  console.log("");
  console.log("Ofertas destacadas:");
  report.offers.forEach((offer) => console.log(offer));
  console.log("");
  console.log("Errores ocurridos:");
  report.errors.forEach((error) => console.log(error));
  console.log("");
  console.log(report.footer);
}

/** Actualiza stats con resultados de un portal */
export function updateStatsFromPortal(
  stats: SearchStats,
  hasErrors: boolean,
  portalName: string
): SearchStats {
  return {
    ...stats,
    portalsConsulted: stats.portalsConsulted + 1,
    errors: stats.errors + (hasErrors ? 1 : 0),
    erroredPortals: [...stats.erroredPortals, portalName].filter(
      (p, index, self) => self.indexOf(p) === index,
    ),
  };
}

/** Calcula ofertas nuevas vs duplicadas basándose en ID */
export function calculateNewDuplicated(
  existingIds: Set<string>,
  newCards: JobCard[]
): { newOffers: number; duplicateOffers: number } {
  let newOffers = 0;
  let duplicateOffers = 0;

  for (const card of newCards) {
    if (existingIds.has(card.id)) {
      duplicateOffers++;
    } else {
      existingIds.add(card.id);
      newOffers++;
    }
  }

  return { newOffers, duplicateOffers };
}

export default {
  buildConsoleReport,
  printReport,
  updateStatsFromPortal,
  calculateNewDuplicated,
};
