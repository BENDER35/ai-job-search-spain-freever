/**
 * Types compartidos para todos los skills de portal.
 * Mantiene consistencia y permite TypeScript stricter.
 */

/** Opciones de búsqueda estándar */
export interface SearchOpts {
  query?: string;
  location?: string;
  jobage?: number;
  page: number;
  limit?: number;
  format: "json" | "table" | "plain";
}

/** Opciones de detail estándar */
export interface DetailOpts {
  id: string;
  format: "json" | "plain";
}

/** Resultado de una card de job (estándar Step 2 contract) */
export interface JobCard {
  id: string;
  title: string | null;
  company: string | null;
  location: string | null;
  date: string | null;
  url: string;
}

/** Resultado de detail de un job */
export interface JobDetail extends JobCard {
  description: string | null;
  employmentType: string | null;
  jobFunction: string | null;
  seniority: string | null;
}

/** Metadatos de la meta response */
export interface Meta {
  count: number;
  page: number;
  total: number;
  perPage: number;
}

/** Resultado completo de search */
export interface SearchResults {
  meta: Meta;
  results: JobCard[];
}

/** Opciones de fetch con headers estándares */
export interface FetchOptions {
  /** User-Agent personalizado (por defecto: job-search-cli/1.0) */
  userAgent?: string;
  /** Accept header personalizado */
  accept?: string;
  /** Accept-Language header personalizado */
  acceptLanguage?: string;
  /** Custom headers adicionales */
  headers?: Record<string, string>;
}

/** Resultado de fetch estandarizado */
export interface FetchResult {
  html: string;
  etag?: string;
  lastModified?: string;
  fromCache: boolean;
}

/** Configuración de retry */
export interface RetryOptions {
  /** Máximo de reintentos (default: 6) */
  maxRetries?: number;
  /** Delay inicial en ms (default: 500) */
  initialDelay?: number;
  /** Factor de multiplicación de delay (default: 2) */
  multiplier?: number;
  /** Delay máximo en ms (default: 8000) */
  maxDelay?: number;
}

/** Opciones completas de búsqueda */
export interface SearchOptions extends SearchOpts {
  /** Format output (default: json) */
  format?: "json" | "table" | "plain";
  /** Cap client-side de resultados (default: no limit) */
  limit?: number;
}

/** Opciones de detail */
export interface DetailOptions extends DetailOpts {
  /** Format output (default: plain) */
  format?: "json" | "plain";
}

/** Filtro por fecha - cuándo agregar fromage param */
export enum JobAgeFilter {
  /** Sin filtro de fecha (todas las ofertas) */
  NONE = "none",
  /** Solo últimas 24h */
  LAST_24H = "24h",
  /** Últimos N días */
  DAYS = "days",
}

/** Estado del parser */
export enum ParserState {
  OK = "ok",
  NO_RESULTS = "no_results",
  PARSE_ERROR = "parse_error",
  NETWORK_ERROR = "network_error",
}

/** Configuración por defecto para todos los portales */
export const DEFAULT_OPTS: SearchOptions = {
  jobage: 0,
  page: 1,
  format: "json",
  limit: undefined,
};

export const DEFAULT_RETRY_OPTS: RetryOptions = {
  maxRetries: 6,
  initialDelay: 500,
  multiplier: 2,
  maxDelay: 8000,
};
