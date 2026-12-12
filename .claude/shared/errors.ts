/**
 * Errores personalizados para el framework de búsqueda de empleos.
 * Proporciona clasificación de reintentos y mensajes estandarizados.
 */

export type ErrorCode =
  | "NETWORK_ERROR"
  | "HTTP_ERROR"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "PARSE_ERROR"
  | "AUTH_ERROR"
  | "VALIDATION_ERROR"
  | "UNKNOWN";

export interface JobSearchError extends Error {
  readonly code: ErrorCode;
  readonly retryable: boolean;
  readonly statusCode?: number;
  readonly url?: string;
}

/** Crea un error de red genérico */
export function createNetworkError(url: string, cause?: unknown): JobSearchError {
  return {
    name: "JobSearchError",
    code: "NETWORK_ERROR",
    message: `Error de red al fetch ${url}`,
    retryable: true,
    cause,
    url,
  };
}

/** Crea un error HTTP con clasificación de reintento */
export function createHttpError(
  status: number,
  url: string,
  cause?: unknown
): JobSearchError {
  const retryable = status === 429 || status >= 500;

  return {
    name: "JobSearchError",
    code: retryable ? "RATE_LIMITED" : "HTTP_ERROR",
    message: `HTTP ${status} al fetch ${url}`,
    retryable,
    statusCode: status,
    url,
  };
}

/** Crea un error "no encontrado" (no reintenable) */
export function createNotFoundError(url: string): JobSearchError {
  return {
    name: "JobSearchError",
    code: "NOT_FOUND",
    message: `Recurso no encontrado: ${url}`,
    retryable: false,
    url,
  };
}

/** Crea un error de límite de tasa */
export function createRateLimitedError(
  url: string,
  retryAfter?: number
): JobSearchError {
  return {
    name: "JobSearchError",
    code: "RATE_LIMITED",
    message: `Límite de tasa exceeded: ${url}`,
    retryable: true,
    url,
  };
}

/** Crea un error de parsing (HTML structure changed) */
export function createParseError(
  url: string,
  missingFields: string[],
  cause?: unknown
): JobSearchError {
  return {
    name: "JobSearchError",
    code: "PARSE_ERROR",
    message: `Error parsing ${url}: missing fields [${missingFields.join(", ")}]`,
    retryable: true,
    url,
  };
}

/** Crea un error de validación (parámetros inválidos) */
export function createValidationError(
  message: string,
  recoverable = false
): JobSearchError {
  return {
    name: "JobSearchError",
    code: "VALIDATION_ERROR",
    message,
    retryable: recoverable,
  };
}

/** Helper para distinguir errores reintentables */
export function isRetryable(error: JobSearchError): boolean {
  return error.retryable === true;
}

/** Formatea error para output de usuario */
export function formatError(error: JobSearchError): string {
  const base = `[${error.code}] ${error.message}`;
  if (error.url) {
    return `${base} (URL: ${error.url})`;
  }
  return base;
}

/** Convierte cualquier error a JobSearchError si no lo es ya */
export function normalizeError(
  error: unknown,
  defaultUrl?: string
): JobSearchError {
  if (error instanceof JobSearchError) {
    return error;
  }
  if (error instanceof Error) {
    return {
      name: "JobSearchError",
      code: "NETWORK_ERROR",
      message: error.message,
      retryable: true,
      url: defaultUrl,
    };
  }
  return {
    name: "JobSearchError",
    code: "UNKNOWN",
    message: String(error),
    retryable: false,
    url: defaultUrl,
  };
}
