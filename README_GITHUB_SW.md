# Financial System v40.5 — Kifurushi kamili cha GitHub root

Kifurushi hiki kimeandaliwa kwa repository `Siwitisoftware/siwiti-financial`. Kina `index.html` ya sasa ya kifurushi cha v40.3 pamoja na maboresho ya Election WhatsApp Preview, logo ya uchaguzi na Edge Function.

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
Edge Function inatumia URL iliyothibitishwa kuwa ndiyo ya sasa kwenye maelekezo ya mradi: `https://script.google.com/macros/s/AKfycbxrPUBxZUqUmGJ5lrvHPqbg33zzkss0M0DoYtNV6N4v6rHABsROXeCK4l8F5VB37PTNUw/exec`. Inahitaji backend kuwa na action `electionShareMetaGet`. Hakuna mabadiliko ya Code.gs yanayohitajika ikiwa deployment hiyo tayari ina action hiyo.

## Kichwa cha link
`UCHAGUZI WA VIONGOZI - [JINA LA KIKUNDI], [MWAKA]`

## Ukaguzi na mipaka
ZIP imehakikiwa kwa integrity. `index.html`, Edge Function, picha ya uchaguzi, redirects na Netlify route vimejumuishwa. Deployment halisi ya GitHub/Netlify, data ya akaunti halisi na WhatsApp preview cache haviwezi kuthibitishwa kabla ya kupakia.
