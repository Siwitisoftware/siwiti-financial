# Financial System — GitHub Repository Root (WhatsApp Election Preview Fix)

Hiki ni kifurushi cha mafaili ya frontend na Netlify Edge Function ya kuweka moja kwa moja kwenye **repository root** ya GitHub. Hakihitaji Netlify CLI.

## Mafaili yaliyomo

- `index.html` — frontend ya sasa; Script URL mpya imehifadhiwa.
- `_redirects` — njia za election links na SPA fallback.
- `netlify.toml` — usajili wa Edge Function kwa election URLs pekee.
- `netlify/edge-functions/election-share-preview.ts` — Open Graph metadata inayotumia jina la kikundi na mwaka wa uchaguzi.

## Muhimu kabla ya kupakia

1. Pakia `index.html` na `_redirects` kwenye root na replace zilizopo.
2. Weka `netlify/edge-functions/election-share-preview.ts` kwenye njia hiyo hiyo ndani ya repository.
3. Ikiwa repository yako **haina** `netlify.toml`, ongeza iliyomo kwenye ZIP kwenye root.
4. Ikiwa tayari ina `netlify.toml`, **usiibadilishe yote**. Ongeza block hii tu, ukihifadhi mipangilio mingine iliyopo:

```toml
[[edge_functions]]
function = "election-share-preview"
path = "/:token/:number/:year/election"
```

5. Commit changes. GitHub push itaendesha deployment yako ya kawaida iliyounganishwa na Netlify.

## URL na data

Edge Function hutumia Apps Script URL hii:

`https://script.google.com/macros/s/AKfycbwUjRav_AYc86oKjOhW1RNCfJ-6JKSKqxAIaEDrkX0_WZSJ-O1IJJdMBdDH6W0naNvMUg/exec`

Hutuma action ya kusoma tu `electionShareMetaGet` pamoja na token, namba na mwaka wa uchaguzi. Muhimu: URL hii sasa inalingana na URL ya `electionPublicGet` iliyopo kwenye `index.html`; tofauti ya URL ndiyo iliyokuwa inazuia jina la kikundi kuonekana. Backend lazima iwe na action hii na itoe `accountName`.

## Ukaguzi uliofanyika

- ZIP integrity.
- URL ya Apps Script ndani ya HTML na Edge Function inalingana kikamilifu.
- Route pattern inalingana na election link inayozalishwa na backend: `/{16-char-public-token}/{election-number}/{year}/election`.
- Edge Function declaration inalingana na jina la faili.
- HTML inline JavaScript syntax.
- TypeScript syntax/type check ya Edge Function.
- Metadata inaweka jina na mwaka, inabadilisha title iliyopo badala ya kuacha title mbili, na inaondoa HTTP headers za urefu/encoding/validators ambazo zingekuwa stale baada ya kubadilisha HTML.
- Caching imezimwa kwa response inayobadilika kwa User-Agent ili crawler metadata isichanganywe na response ya browser ya kawaida.
- Fail-open: hitilafu ya metadata haitazuia ukurasa wa kawaida wa uchaguzi kufunguka.

## Jaribio baada ya deployment

Tumia link halisi ya uchaguzi na hakikisha HTML inayorudishwa kwa WhatsApp crawler ina `og:title` ya muundo:

`UCHAGUZI WA VIONGOZI - [JINA LA KIKUNDI], [MWAKA]`

WhatsApp inaweza kuhifadhi preview ya zamani. Jaribu kwa kutuma link mpya kwenye mazungumzo baada ya deployment.

**Mipaka ya uthibitisho:** ukaguzi huu ni wa mafaili na sintaksia. Deployment ya GitHub/Netlify, majibu ya Apps Script ya akaunti halisi, na WhatsApp cache havijajaribiwa kutoka hapa.
