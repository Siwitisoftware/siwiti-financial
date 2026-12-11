FINANCIAL SYSTEM — UTAMBULISHO WA PICHA YA KILA UCHAGUZI
Toleo: v42.9

MABORESHO
1. Kila kiungo cha uchaguzi sasa kinapata Open Graph title na description zenye jina la kikundi na mwaka husika.
2. Picha ya preview inatengenezwa kwa kila uchaguzi kupitia Netlify Edge Function, ikitumia jina halisi linalorudishwa na Apps Script (electionShareMetaGet).
3. Picha ina nembo ya uchaguzi, jina la kikundi, mwaka na namba ya uchaguzi.
4. Kila uchaguzi una URL ya picha tofauti kwa tokeni/namba/mwaka, ili kutenganisha cache ya preview.
5. URL mpya ya Apps Script imewekwa kwenye Edge Functions na imehifadhiwa kwenye index.html.
6. Picha ya zamani ya election-share-preview.jpg imehifadhiwa kama fallback ya ziada kwa crawler inayoshindwa kutumia SVG.
7. Code.gs haijabadilishwa; endpoint ya electionShareMetaGet iliyopo kwenye Code.gs inatumika kusoma jina la kikundi kwa usalama.

MUHIMU KWA GITHUB/NETLIFY
- Upload/replace index.html, netlify.toml, _redirects, election-share-preview.jpg na folder netlify/edge-functions/ (faili zote mbili za .ts).
- Hakikisha Netlify Edge Functions zimewashwa kwa site husika.
- Hakuna mabadiliko ya Code.gs yanayohitajika kwa toleo hili.
- Hifadhi manifest.json, service-worker.js, icons/ na mafaili mengine ya mradi ambayo hayapo kwenye ZIP hii; usiyafute.

JINSI INAVYOFANYA KAZI
- WhatsApp/mitandao inapofungua kiungo cha uchaguzi kwa crawler, election-share-preview huomba metadata ya uchaguzi kutoka Apps Script.
- OG image inaelekezwa kwenye /election-preview/{token}/{namba}/{mwaka}.svg.
- election-preview-image hutengeneza SVG ya 1200x630 yenye jina na mwaka wa kikundi husika.
- URL ya picha inatofautiana kwa kila uchaguzi, hivyo picha za uchaguzi tofauti hazichanganywi.

TAHADHARI YA UTHIBITISHO
Ukaguzi wa syntax na muundo wa faili umefanyika. Hakuna live deployment kwenye Netlify wala jaribio la crawler ya WhatsApp lililofanyika kutoka hapa. SVG inatolewa kama picha ya Open Graph; WhatsApp na crawlers wengine wanaweza kuwa na tofauti za usaidizi wa fomati na cache. Baada ya deployment, jaribu kwa kutuma link mpya kwenye WhatsApp na uhakikishe preview inasoma jina/mwaka sahihi. Ikiwa WhatsApp haitumii SVG katika akaunti/device husika, tumia PNG/JPEG dynamic image renderer badala ya SVG endpoint.
