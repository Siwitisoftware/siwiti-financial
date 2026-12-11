const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw5fnPT0BmXbW_7b4S3eHea1xoslMJ9BcsKlLOaj4t28NhnF-BKPDMgkwcKrBl61IrGPA/exec";
function xml(value: unknown): string {
  return String(value ?? "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&apos;");
}
async function getMeta(token: string, electionNo: string, year: string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(SCRIPT_URL, {
      method: "POST", headers: { "content-type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "electionShareMetaGet", electionToken: token, electionNo, electionYear: year }),
      redirect: "follow", signal: controller.signal
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (data?.status !== "success" || !String(data.accountName || "").trim()) return null;
    return { accountName: String(data.accountName).trim(), electionYear: String(data.electionYear || year) };
  } catch (_error) { return null; }
  finally { clearTimeout(timeout); }
}
function wrapWords(value: string, maxChars: number, maxLines: number): string[] {
  const words = value.toUpperCase().replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[.,;:!?-]*$/, "") + "…";
    return kept;
  }
  return lines;
}
function makeSvg(accountName: string, year: string, electionNo: string): string {
  const lines = wrapWords(accountName || "KIKUNDI CHAKO", 25, 3);
  const fontSize = lines.length >= 3 ? 43 : lines.length === 2 ? 51 : 60;
  const lineGap = fontSize + 13;
  const startY = lines.length === 1 ? 365 : lines.length === 2 ? 342 : 320;
  const groupText = lines.map((line, i) => `<text x="650" y="${startY + i * lineGap}" text-anchor="middle" class="group" font-size="${fontSize}">${xml(line)}</text>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="Uchaguzi wa Viongozi ${xml(accountName)}, ${xml(year)}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#061735"/><stop offset=".52" stop-color="#073d86"/><stop offset="1" stop-color="#04132f"/></linearGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#e8b83f"/><stop offset="1" stop-color="#a96b12"/></linearGradient>
 <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#174e99"/><stop offset="1" stop-color="#082650"/></linearGradient>
 <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<path d="M0 0H1200L1200 42Q780 140 360 80Q150 50 0 140Z" fill="#0b58b8" opacity=".45"/>
<path d="M0 0H1200" stroke="url(#gold)" stroke-width="13"/><path d="M0 620Q430 520 760 590T1200 550V630H0Z" fill="#031027" opacity=".8"/>
<path d="M0 592Q350 490 700 570T1200 520" fill="none" stroke="url(#gold)" stroke-width="9"/>
<rect x="28" y="28" width="1144" height="574" rx="28" fill="none" stroke="url(#gold)" stroke-width="5"/>
<circle cx="250" cy="310" r="170" fill="#000" opacity=".28" filter="url(#shadow)"/>
<circle cx="250" cy="300" r="158" fill="url(#panel)" stroke="url(#gold)" stroke-width="9"/>
<circle cx="250" cy="300" r="137" fill="none" stroke="#f6d77a" stroke-width="2" stroke-dasharray="5 9" opacity=".8"/>
<path d="M250 170L350 220V322Q350 402 250 450Q150 402 150 322V220Z" fill="#f4f7fc" stroke="url(#gold)" stroke-width="10"/>
<path d="M180 270H320V350H180Z" rx="8" fill="#0b3974" stroke="#d5a735" stroke-width="7"/>
<path d="M205 250L270 210L305 236L240 277Z" fill="#fff" stroke="#d5a735" stroke-width="5"/>
<path d="M250 226L275 240L252 265L237 252Z" fill="#15945a"/><path d="M241 248L253 260L279 229" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="220" cy="315" r="15" fill="#fff"/><circle cx="280" cy="315" r="15" fill="#fff"/><path d="M193 347Q220 314 247 347V360H193Z" fill="#fff"/><path d="M253 347Q280 314 307 347V360H253Z" fill="#fff"/>
<text x="690" y="145" text-anchor="middle" class="title" font-size="50">UCHAGUZI WA</text>
<text x="690" y="205" text-anchor="middle" class="title goldText" font-size="60">VIONGOZI</text>
<path d="M445 232H935" stroke="url(#gold)" stroke-width="5"/>
${groupText}
<rect x="485" y="${startY + lines.length * lineGap + 10}" width="410" height="72" rx="14" fill="url(#gold)"/>
<text x="690" y="${startY + lines.length * lineGap + 58}" text-anchor="middle" class="year" font-size="43">${xml(year)}</text>
<text x="690" y="545" text-anchor="middle" class="footer" font-size="23">KIUNGO RASMI CHA UCHAGUZI  ·  NA. ${xml(electionNo)}</text>
<text x="690" y="578" text-anchor="middle" class="brand" font-size="17">SIWITI SOFTWARE</text>
<style>.title{font-family:Arial,Helvetica,sans-serif;font-weight:900;fill:#fff;letter-spacing:2px}.goldText{fill:#f5cb58}.group{font-family:Arial,Helvetica,sans-serif;font-weight:800;fill:#fff;letter-spacing:1px}.year{font-family:Arial,Helvetica,sans-serif;font-weight:900;fill:#08234a}.footer{font-family:Arial,Helvetica,sans-serif;font-weight:800;fill:#f9e3a0;letter-spacing:1px}.brand{font-family:Arial,Helvetica,sans-serif;font-weight:700;fill:#9eb9df;letter-spacing:3px}</style>
</svg>`;
}
export default async (request: Request) => {
  const url = new URL(request.url);
  const match = url.pathname.match(/^\/election-preview\/([a-f0-9]{16})\/(\d{1,8})\/(20\d{2})\.svg$/i);
  if (!match) return new Response("Not found", { status: 404 });
  const token = match[1].toLowerCase();
  const electionNo = String(Number(match[2])).padStart(2, "0");
  const year = match[3];
  const meta = await getMeta(token, electionNo, year);
  if (!meta) return new Response("Election preview unavailable", { status: 404, headers: { "cache-control": "no-store" } });
  const svg = makeSvg(meta.accountName, meta.electionYear, electionNo);
  return new Response(svg, { status: 200, headers: {
    "content-type": "image/svg+xml; charset=utf-8",
    "cache-control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    "x-content-type-options": "nosniff",
    "access-control-allow-origin": "*"
  }});
};
