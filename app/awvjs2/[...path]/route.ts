/**
 * CrispStats first-party proxy: /awvjs2/* → https://in.crispstats.com/p/*
 *
 * Serves the tracker script (/awvjs2/d.js) and takes its events from our own
 * domain so ad blockers don't drop them. Only an allowlist of headers goes
 * either way: cookies and authorization are never forwarded upstream, and only
 * content-type, cache-control, etag and access-control-allow-origin come back.
 */

const UPSTREAM = "https://in.crispstats.com/p/";

const FORWARD_REQUEST_HEADERS = [
  "content-type",
  "user-agent",
  "accept-language",
  "referer",
  "origin",
  "if-none-match",
];

const RETURN_RESPONSE_HEADERS = [
  "content-type",
  "cache-control",
  "etag",
  "access-control-allow-origin",
];

function visitorAddress(req: Request): string | null {
  const h = req.headers;
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-real-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null
  );
}

function setLocation(req: Request, out: Headers) {
  const h = req.headers;
  const country = (h.get("x-vercel-ip-country") || h.get("cf-ipcountry") || "").toUpperCase();
  if (!/^[A-Z]{2}$/.test(country) || country === "XX") return;
  out.set("x-crispstats-country", country);

  const region = h.get("x-vercel-ip-country-region") || h.get("cf-region-code");
  if (region) out.set("x-crispstats-region", region);

  // Vercel percent-encodes the city; normalise it and drop it if malformed
  // rather than failing the hit.
  const city = h.get("x-vercel-ip-city") || h.get("cf-ipcity");
  if (city) {
    try {
      out.set("x-crispstats-city", encodeURIComponent(decodeURIComponent(city)));
    } catch {
      /* malformed city, skip it */
    }
  }
}

async function forward(
  req: Request,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await params;
  if (path.some((seg) => seg === "." || seg === ".." || seg.includes("/") || seg.includes("\\"))) {
    return new Response("Not found", { status: 404 });
  }

  const target = new URL(
    UPSTREAM + path.map(encodeURIComponent).join("/") + new URL(req.url).search,
  );

  const headers = new Headers();
  for (const name of FORWARD_REQUEST_HEADERS) {
    const value = req.headers.get(name);
    if (value) headers.set(name, value);
  }
  const ip = visitorAddress(req);
  if (ip) headers.set("x-forwarded-for", ip);
  setLocation(req, headers);
  if (process.env.CRISPSTATS_PROXY_SECRET) {
    headers.set("x-crispstats-proxy-secret", process.env.CRISPSTATS_PROXY_SECRET);
  }

  const upstream = await fetch(target, {
    method: req.method,
    headers,
    body: req.method === "POST" ? await req.arrayBuffer() : undefined,
    cache: "no-store",
    redirect: "manual",
  });

  const out = new Headers();
  for (const name of RETURN_RESPONSE_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) out.set(name, value);
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

export { forward as GET, forward as POST };
