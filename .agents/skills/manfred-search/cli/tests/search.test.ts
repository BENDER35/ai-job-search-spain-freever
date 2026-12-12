import { afterEach, describe, expect, test } from "bun:test";
import { buildUrl, runSearch } from "../src/commands/search";
import { parseJobCards } from "../src/helpers";
import { manfredCard, manfredPage } from "./fixtures";

const originalFetch = globalThis.fetch;
const originalStdoutWrite = process.stdout.write;

afterEach(() => {
  globalThis.fetch = originalFetch;
  process.stdout.write = originalStdoutWrite;
});

function captureStdout(): { get: () => string } {
  let buf = "";
  process.stdout.write = ((chunk: string | Uint8Array) => {
    buf += chunk.toString();
    return true;
  }) as typeof process.stdout.write;
  return { get: () => buf };
}

/** Stub fetch and expose the URL it was called with. */
function mockFetch(html: string): { url: () => string } {
  let requested = "";
  globalThis.fetch = (async (input: string | URL | Request) => {
    requested = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    return new Response(html, { status: 200, headers: { "content-type": "text/html" } });
  }) as unknown as typeof fetch;
  return { url: () => requested };
}

const baseOpts = {
  jobage: 0,
  page: 1,
  format: "json",
};

describe("buildUrl", () => {
  test("carries the keyword, location and page params", () => {
    const url = new URL(
      buildUrl({ ...baseOpts, query: "python", location: "Madrid" }),
    );
    expect(url.searchParams.get("query")).toBe("python");
    expect(url.searchParams.get("location")).toBe("Madrid");
    expect(url.searchParams.get("page")).toBe("1");
  });

  test("omits location when not set", () => {
    expect(buildUrl(baseOpts)).toBe("https://www.getmanfred.com/offers?page=1");
  });
});

describe("parseJobCards", () => {
  test("parses cards from HTML with data-offer-id", () => {
    const html = `
      <div data-offer-id="123456">
        <span class="title">Desarrollador Python</span>
        <span class="company">Startup S.L.</span>
        <span class="location">Madrid</span>
      </div>
      <div data-offer-id="654321">
        <span class="title">Analista Data</span>
        <span class="company">Data Tech</span>
        <span class="location">Barcelona</span>
      </div>
    `;
    const cards = parseJobCards(html);
    expect(cards.length).toBe(2);
    expect(cards[0].title).toBe("Desarrollador Python");
    expect(cards[0].company).toBe("Startup S.L.");
    expect(cards[0].location).toBe("Madrid");
    expect(cards[1].title).toBe("Analista Data");
    expect(cards[1].company).toBe("Data Tech");
    expect(cards[1].location).toBe("Barcelona");
  });

  test("returns empty array when no cards found", () => {
    const html = "<html><body>No jobs here</body></html>";
    const cards = parseJobCards(html);
    expect(cards.length).toBe(0);
  });
});

describe("runSearch (integration with mocked fetch)", () => {
  test("returns results in json format", async () => {
    const html = `
      <html><body>
        <div data-offer-id="111111">
          <span class="title">Desarrollador Python</span>
          <span class="company">Tech Corp</span>
          <span class="location">Madrid</span>
        </div>
      </body></html>
    `;
    globalThis.fetch = (async (input: string | URL | Request) => {
      return new Response(html, { status: 200, headers: { "content-type": "text/html" } });
    }) as unknown as typeof fetch;

    const opts = { query: "python", location: "Madrid", jobage: 0, page: 1, format: "json" as const };
    const result = await runSearch(opts);
    expect(result).toBe(0);
  });
});
