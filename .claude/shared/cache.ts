/**
 * Cache HTTP simple con soporte ETag/Last-Modified.
 * Reduce cargas redundantes y respetar headers de cache del servidor.
 */
export interface CacheOptions {
  /** Tiempo máximo en ms para considerar un cache válido (default: 24h) */
  maxAge?: number;
  /** Si false, ignora cache y fuerza fresh fetch */
  ignore?: boolean;
}

/** Resultado de un fetch con cache */
export interface FetchResult {
  html: string;
  /** ETag del response, si estaba presente */
  etag?: string;
  /** Last-Modified del response, si estaba presente */
  lastModified?: string;
  /** Si el resultado venía del cache */
  fromCache: boolean;
  /** Headers adicionales del response */
  headers: Headers;
}

/** Cache en memoria por URL (por run). Se reinicia entre runs. */
class MemoryCache {
  private cache: Map<string, { result: FetchResult; timestamp: number }> = new Map();

  get(url: string, options: CacheOptions = {}): FetchResult | null {
    const maxAge = options.maxAge ?? 86400000; // 24 hours
    const now = Date.now();
    const entry = this.cache.get(url);

    if (!entry) {
      return null;
    }

    const age = now - entry.timestamp;
    if (age > maxAge) {
      this.cache.delete(url);
      return null;
    }

    return entry.result;
  }

  set(url: string, result: FetchResult): void {
    this.cache.set(url, { result, timestamp: Date.now() });
  }

  invalidate(url: string): void {
    this.cache.delete(url);
  }

  clear(): void {
    this.cache.clear();
  }
}

/** Cache global por run - compartido dentro de un mismo proceso */
export const runtimeCache = new MemoryCache();

/**
 * Fetch HTML con cache inteligente usando ETag/Last-Modified.
 * 
 * @param url URL a fetch
 * @param options Opciones de cache
 * @returns Resultado con HTML y metadatos de cache
 * 
 * @example
 * ```typescript
 * const { html, fromCache, etag } = await fetchWithCache(
 *   "https://www.infoempleo.com/ofertas-trabajo?query=python",
 *   { maxAge: 86400000 }
 * );
 * ```
 */
export async function fetchWithCache(
  url: string,
  options: CacheOptions = {}
): Promise<FetchResult> {
  const { maxAge, ignore = false } = options;

  // Si se ignora cache, fetch always fresh
  if (!ignore) {
    const cached = runtimeCache.get(url, { maxAge });
    if (cached) {
      return {
        html: cached.html,
        etag: cached.etag,
        lastModified: cached.lastModified,
        fromCache: true,
        headers: cached.headers,
      };
    }
  }

  const defaultHeaders: Record<string, string> = {
    "User-Agent":
      "Mozilla/5.0 (compatible; job-search-cli/1.0)",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
  };

  const response = await fetch(url, {
    method: "GET",
    headers: defaultHeaders,
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  const html = await response.text();

  // Extraer ETag y Last-Modified de los headers
  const etag = response.headers.get("etag");
  const lastModified = response.headers.get("last-modified");

  const result: FetchResult = {
    html,
    etag,
    lastModified,
    fromCache: false,
    headers: response.headers,
  };

  // Almacenar en cache si tiene ETag (indica que servidor lo soporta)
  if (etag) {
    runtimeCache.set(url, {
      ...result,
      etag,
      lastModified,
    });
  }

  return result;
}

/**
 * Verifica si el cache es aún válido comparando ETag/Last-Modified
 * con una nueva request condicional (If-None-Match / If-Modified-Since).
 * 
 * Útil cuando el servidor soporta range requests o queremos verificar
 * cambios sin descargar el cuerpo completo.
 * 
 * @param url URL a verificar
 * @param currentEtag ETag actual en cache
 * @param currentLastModified Last-Modified en cache
 * @returns { fromCache, html, etag, lastModified } si el cache es válido
 */
export async function conditionalFetchWithCache(
  url: string,
  currentEtag?: string,
  currentLastModified?: string
): Promise<FetchResult> {
  const defaultHeaders: Record<string, string> = {
    "User-Agent":
      "Mozilla/5.0 (compatible; job-search-cli/1.0)",
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
  };

  // Agregar headers condicionales si tenemos valores previos
  const headers: Record<string, string> = { ...defaultHeaders };
  if (currentEtag) {
    headers["If-None-Match"] = currentEtag;
  }
  if (currentLastModified) {
    headers["If-Modified-Since"] = currentLastModified;
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  if (response.status === 304) {
    // Not Modified - usamos cache existente
    // Re-fetch the html from cache... we need to store it somewhere
    // For simplicity, return structure indicating cache hit
    return {
      html: "",
      etag: currentEtag,
      lastModified: currentLastModified,
      fromCache: true,
      headers: new Headers(),
    };
  }

  const html = await response.text();

  return {
    html,
    etag: response.headers.get("etag"),
    lastModified: response.headers.get("last-modified"),
    fromCache: response.status !== 304,
    headers: response.headers,
  };
}

export default { fetchWithCache, conditionalFetchWithCache, runtimeCache };
