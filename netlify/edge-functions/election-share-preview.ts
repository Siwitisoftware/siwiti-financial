const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwUjRav_AYc86oKjOhW1RNCfJ-6JKSKqxAIaEDrkX0_WZSJ-O1IJJdMBdDH6W0naNvMUg/exec";
const ELECTION_IMAGE = "https://financial.siwitisoftware.com/election-share-preview.jpg?v=403";

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isPreviewBot(userAgent: string): boolean {
  return /(WhatsApp|facebookexternalhit|Facebot|Twitterbot|LinkedInBot|TelegramBot|Slackbot|Discordbot|SkypeUriPreview|Google-InspectionTool)/i.test(userAgent);
}

function replaceMeta(html: string, key: string, attr: "name" | "property", value: string): string {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tagPattern = new RegExp(`<meta\\b(?=[^>]*\\b${attr}\\s*=\\s*(["'])${escapedKey}\\1)[^>]*>`, "gi");
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(value)}">`;
  if (tagPattern.test(html)) {
    tagPattern.lastIndex = 0;
    return html.replace(tagPattern, tag);
  }
  return html.replace(/<head([^>]*)>/i, `<head$1>\n    ${tag}`);
}

export default async (request: Request, context: any) => {
  const original = await context.next();
  const userAgent = request.headers.get("user-agent") || "";
  if (!isPreviewBot(userAgent)) return original;

  const url = new URL(request.url);
  const match = url.pathname.match(/^\/([a-f0-9]{16})\/(\d{1,8})\/(20\d{2})\/election\/?$/i);
  if (!match) return original;

  const token = match[1].toLowerCase();
  const electionNo = String(Number(match[2])).padStart(2, "0");
  const year = match[3];

  let accountName = "";
  let electionYear = year;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    let metadataResponse: Response;
    try {
      metadataResponse = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "content-type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "electionShareMetaGet", electionToken: token, electionNo, electionYear: year }),
        redirect: "follow",
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }
    if (metadataResponse.ok) {
      const data = await metadataResponse.json();
      if (data && data.status === "success") {
        accountName = String(data.accountName || "").trim();
        electionYear = String(data.electionYear || year);
      }
    }
  } catch (_metadataError) {
    // If Apps Script is temporarily unavailable, still identify this as an election link.
  }

  // Never fall back to the generic Financial System title for a recognized election URL.
  const title = accountName
    ? `UCHAGUZI WA VIONGOZI - ${accountName}, ${electionYear}`
    : `UCHAGUZI WA VIONGOZI, ${electionYear}`;
  const description = accountName
    ? `Kiungo rasmi cha kupiga kura na kuona matokeo ya uchaguzi wa viongozi wa ${accountName} kwa mwaka ${electionYear}.`
    : `Kiungo rasmi cha kupiga kura na kuona matokeo ya uchaguzi wa viongozi kwa mwaka ${electionYear}.`;

  try {
    const canonicalUrl = url.origin + url.pathname + url.search;
    const responseText = await original.clone().text();
    let html = responseText;
    if (/<head\b[^>]*>/i.test(html)) {
      html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
    } else if (/<html\b[^>]*>/i.test(html)) {
      html = html.replace(/<html([^>]*)>/i, `<html$1><head><title>${escapeHtml(title)}</title></head>`);
    } else {
      html = `<!doctype html><html><head><title>${escapeHtml(title)}</title></head><body>${html}</body></html>`;
    }
    // Remove stale/conflicting preview metadata before inserting one authoritative set.
    const managed = [
      ["name", "description"], ["property", "og:type"], ["property", "og:site_name"],
      ["property", "og:title"], ["property", "og:description"], ["property", "og:url"],
      ["property", "og:image"], ["property", "og:image:secure_url"], ["property", "og:image:type"],
      ["property", "og:image:width"], ["property", "og:image:height"], ["property", "og:image:alt"],
      ["name", "twitter:card"], ["name", "twitter:title"], ["name", "twitter:description"], ["name", "twitter:image"], ["name", "twitter:image:alt"]
    ] as const;
    for (const [attr, key] of managed) {
      const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const pattern = new RegExp(`<meta\\b(?=[^>]*\\b${attr}\\s*=\\s*(["'])${escapedKey}\\1)[^>]*>\\s*`, "gi");
      html = html.replace(pattern, "");
    }

    const tags = [
      `<meta name="description" content="${escapeHtml(description)}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="Siwiti Software">`,
      `<meta property="og:title" content="${escapeHtml(title)}">`,
      `<meta property="og:description" content="${escapeHtml(description)}">`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}">`,
      `<meta property="og:image" content="${ELECTION_IMAGE}">`,
      `<meta property="og:image:secure_url" content="${ELECTION_IMAGE}">`,
      `<meta property="og:image:type" content="image/jpeg">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="Nembo rasmi ya Uchaguzi wa Viongozi">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${escapeHtml(title)}">`,
      `<meta name="twitter:description" content="${escapeHtml(description)}">`,
      `<meta name="twitter:image" content="${ELECTION_IMAGE}">`,
      `<meta name="twitter:image:alt" content="Nembo rasmi ya Uchaguzi wa Viongozi">`
    ].join("\n    ");
    html = html.replace(/<head([^>]*)>/i, `<head$1>\n    ${tags}`);

    const headers = new Headers(original.headers);
    ["content-length", "content-encoding", "content-md5", "etag", "last-modified", "accept-ranges"].forEach(name => headers.delete(name));
    headers.set("content-type", "text/html; charset=utf-8");
    headers.set("cache-control", "private, no-store, max-age=0");
    headers.set("vary", "User-Agent");
    return new Response(html, { status: original.status, statusText: original.statusText, headers });
  } catch (_error) {
    return original;
  }
};
