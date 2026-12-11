# Financial System v40.5 — Kifurushi kamili cha GitHub root

Kifurushi hiki kimeandaliwa kwa repository `Siwitisoftware/siwiti-financial`. Kina `index.html` na `Code.gs` za mfumo, pamoja na marekebisho ya Election WhatsApp Preview. Edge Function sasa inatumia Apps Script deployment ileile inayotumiwa na ukurasa wa umma wa uchaguzi; hapo awali URL hizo mbili hazikulingana, hivyo jina la kikundi halikupatikana kwenye WhatsApp.

## Muundo wa kuweka kwenye repository root
```
siwiti-financial/
├── index.html
├── _redirects
├── netlify.toml
├── election-share-preview.jpg
├── netlify/edge-functions/election-share-preview.ts
├── manifest.json       # hifadhi iliyopo kwenye repo
├── service-worker.js   # hifadhi iliyopo kwenye repo
└── icons/              # hifadhi zilizopo kwenye repo
```

## Hatua
1. Pakia/replace `index.html` kutoka ZIP kwenye root.
2. Pakia `election-share-preview.jpg` kwenye root.
3. Pakia `netlify/edge-functions/election-share-preview.ts` kwenye njia hiyo hiyo.
4. Replace `netlify.toml` na `_redirects` kwa zilizomo kwenye ZIP.
5. **Usifute wala kubadilisha** `manifest.json`, `service-worker.js`, au `icons/`; hazihitaji mabadiliko kwa kazi hii na zibaki kama zilivyo kwenye repository.
6. Commit changes na subiri Netlify deployment ikamilike.

## Apps Script
Edge Function sasa inatumia URL ileile iliyopo kwenye `index.html` kwa `electionPublicGet`, ili metadata na ukurasa wa kupiga kura zisome backend moja: `https://script.google.com/macros/s/AKfycbwUjRav_AYc86oKjOhW1RNCfJ-6JKSKqxAIaEDrkX0_WZSJ-O1IJJdMBdDH6W0naNvMUg/exec`. Inahitaji backend kuwa na action `electionShareMetaGet`. Hakikisha Apps Script deployment hiyo ina `electionShareMetaGet` (imejumuishwa kwenye `Code.gs` ya ZIP). Ikiwa `Code.gs` hii ni mpya kuliko deployment iliyopo, deploy Apps Script kama Web App na ruhusu access inayotumika na mfumo kabla ya kujaribu WhatsApp.

## Kichwa cha link
`UCHAGUZI WA VIONGOZI - [JINA LA KIKUNDI], [MWAKA]`

## Ukaguzi na mipaka
ZIP imehakikiwa kwa integrity. `index.html`, Edge Function, picha ya uchaguzi, redirects na Netlify route vimejumuishwa. Deployment halisi ya GitHub/Netlify, data ya akaunti halisi na WhatsApp preview cache haviwezi kuthibitishwa kabla ya kupakia.
