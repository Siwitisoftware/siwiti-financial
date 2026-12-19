# SIWITI SOFTWARE FINANCIAL SYSTEM
## Mfumo mkuu wa nyaraka — Toleo v59.50

Huu ndio mwongozo mkuu wa mfumo mzima. Nyaraka za matoleo madogo na ripoti nyingi za zamani zimeondolewa kwenye kifurushi ili kubaki na sehemu moja ya kusomea.

## 1. Muundo wa mfumo
- **Frontend/PWA:** `index.html`, `manifest.json`, icons, `service-worker.js`, `_redirects`.
- **Cloudflare Worker:** `cloudflare/src/index.js`.
- **Database:** Cloudflare D1 kupitia binding ya `DB`.
- **Storage:** Cloudflare R2 kupitia bindings zilizosanidiwa kwenye Worker.
- **Hosting na routing:** Netlify kupitia `netlify.toml`, `_redirects` na Edge Functions.
- **Election share previews:** `netlify/edge-functions/election-share-preview.ts` pamoja na picha mbili za Open Graph zilizo kwenye root.

## 2. Modules kuu
Mfumo una sehemu za akaunti na watumiaji, wanachama, mapato/matumizi, miamala, mikopo, akiba, taarifa na ripoti, Member Portal, SMS, usimamizi wa viongozi na uchaguzi. Ruhusa za vitendo nyeti zinapaswa kuthibitishwa upande wa Worker; frontend ni kiolesura tu.

## 3. Usanifu na usalama
- Usibadilishe `FIELD_ENCRYPTION_KEY` wakati wa deployment ya kawaida.
- Usihifadhi siri/API keys kwenye frontend.
- Usitumie `DriveApp`.
- Worker production endpoint ya mfumo huu ni root URL ya Worker; usiongeze `/api` kwenye URL bila mabadiliko ya makusudi na majaribio ya routes.
- Hifadhi backup ya Worker, D1 na static site kabla ya deployment.
- Usibadilishe schema ya D1 kwa mkono bila migration inayolingana na Worker.
- Usiondoe uthibitishaji wa session, account scope, roles au token checks.

## 4. Live data na offline
Taarifa za akaunti, wanachama na miamala hazipaswi kuonyeshwa kutoka cache ya zamani kama data ya sasa. Service Worker hutumika kwa lifecycle/PWA; API na data hutegemea network. Vitendo vya kuandika lazima vihifadhiwe na kuthibitishwa na Worker kabla UI haijatangaza mafanikio.

## 5. Mchakato wa uchaguzi
Mtiririko wa uchaguzi unajumuisha:
1. Tangazo la kugombea, masharti, nafasi, muda na taarifa za ada.
2. Mwanachama kuomba ruhusa ya kujaza fomu.
3. Mwenyekiti/Katibu kuidhinisha au kukataa kwa sababu.
4. Mwanachama kujaza na kuwasilisha fomu ya kugombea.
5. Mwenyekiti kutengeneza kiungo cha kura za maoni baada ya muda wa tangazo kuisha.
6. Wanachama kuthibitisha utambulisho kwa OTP na kupiga kura.
7. Mfumo kuchagua wagombea wawili kwa kila nafasi; sare kwenye nafasi ya pili au wagombea wasiotosha hupelekwa kwa uamuzi wa Mwenyekiti.
8. Baada ya nafasi zote kukamilika, wagombea huingizwa kwenye uchaguzi rasmi na kiungo cha uchaguzi mkuu hutengenezwa.
9. Kila hatua nyeti ina uthibitisho wa mtumiaji na ruhusa huthibitishwa upande wa Worker.

## 6. WhatsApp election link previews — v59.46
### Majina ya preview
- Kura za maoni: `KURA ZA MAONI KWA AJILI YA KUPATA WAGOMBEA - [JINA LA AKAUNTI]`
- Uchaguzi mkuu: `UCHAGUZI WA VIONGOZI - [JINA LA AKAUNTI]`

Jina halichukuliwi kutoka kwenye maandishi ya kushare pekee. Netlify Edge Function huomba metadata ya token husika kutoka Worker; Worker huthibitisha token na kupata jina la akaunti inayomiliki kiungo.

### Picha
- `preliminary-election-preview.jpg` — kura za maoni.
- `official-election-preview.jpg` — uchaguzi mkuu.
- Picha zote ni JPEG 1200×630 na zipo kwenye root ya static site.

### Usalama wa preview
Preview ya kura za maoni hutumia action ya kusoma metadata pekee (`electionShareMetaGet`). Haipaswi kuita `electionPreliminaryPublicGet`, kwa sababu hiyo ni action ya ukurasa wa kura na inaweza kuanzisha finalization ya kura zilizoisha muda. Crawler wa WhatsApp hapaswi kusababisha matokeo, SMS au mabadiliko yoyote ya uchaguzi.

### Faili zinazohusika
- `netlify/edge-functions/election-share-preview.ts`
- `netlify.toml`
- `_redirects`
- `cloudflare/src/index.js`
- `official-election-preview.jpg`
- `preliminary-election-preview.jpg`
- `index.html`

## 7. Deployment
### Cloudflare Worker
1. Fungua `cloudflare/`.
2. Hakiki `cloudflare/wrangler.toml` na bindings za production.
3. Endesha `npm install` ikiwa mazingira yanahitaji dependencies.
4. Endesha `npm test` na `npm run check`.
5. Deploy Worker kwa mazingira sahihi ya production. Hakikisha secrets/bindings zilizopo hazijabadilishwa.

### Netlify
1. Deploy static site kutoka root ya kifurushi.
2. Hakikisha `netlify.toml` na `_redirects` ziko kwenye root.
3. Hakikisha Edge Function iko `netlify/edge-functions/election-share-preview.ts`.
4. Hakikisha picha zote mbili zipo kwenye root na zinafunguka kwa HTTPS.
5. Usipakie `index.html` peke yake; deploy kifurushi kizima.

## 8. Orodha ya majaribio baada ya deployment
- Ingia kwenye akaunti ya majaribio na uhakikishe jina la kikundi ni sahihi.
- Tengeneza kura ya maoni ya majaribio na share link kwenye WhatsApp.
- Tengeneza uchaguzi mkuu wa majaribio na share link kwenye WhatsApp.
- Hakikisha aina ya uchaguzi, jina la kikundi na picha vinalingana.
- Hakikisha link inafunguka kwenye browser ya kawaida na ukurasa wa kupiga kura unafanya kazi.
- Hakikisha kufungua preview kwa crawler hakuanzishi finalization, hakutumi SMS na hakubadilishi matokeo.
- Kumbuka WhatsApp inaweza kuhifadhi preview ya URL iliyotumwa zamani. Thibitisha kwa URL mpya baada ya deployment.
- Jaribu OTP, kupiga kura, kuzuia kura rudufu, muda wa uchaguzi, tie/insufficient na finalization kwa akaunti ya majaribio.

## 9. Uthibitisho wa toleo v59.46
Vipimo vinavyopaswa kupita kwenye kifurushi hiki:
- Automated Worker tests.
- `npm run check`.
- TypeScript check ya Netlify Edge Function.
- Syntax check ya inline JavaScript ndani ya `index.html`.
- ZIP integrity check.

Majaribio ya ndani hayawezi kuthibitisha peke yake kuwa deployment ya Netlify, D1 ya production, WhatsApp crawler au SMS provider wa live wamefanya kazi. Hayo lazima yathibitishwe baada ya deployment kwa link za majaribio.

## 10. Matokeo ya ukaguzi v59.46\n- Automated tests: 232 passed, 0 failed.\n- `npm run check`: PASS.\n- Netlify Edge Function TypeScript: PASS.\n- Inline JavaScript: 15 scripts, syntax PASS.\n- Picha za preview: JPEG 1200×630 kila moja.\n- Nyaraka kuu: README.md pekee (reference/Code.gs.REFERENCE_ONLY.txt ni reference source, si nyaraka za mwongozo).\n\n## 11. Kanuni za maboresho yajayo
- Soma na fuata mwongozo huu kabla ya kubadilisha mfumo.
- Usirudishe browser-native `alert`, `confirm` au `prompt`; tumia dialogs rasmi za mfumo.
- Usibadilishe muundo wa ripoti, hesabu za fedha, data za wanachama au workflows zisizohusika na ombi.
- Usitumie endpoint ya umma yenye side effects kwa metadata, previews au crawlers.
- Ongeza regression tests kwa kila bug iliyorekebishwa.
- Ongeza toleo la Service Worker pale frontend assets zinapobadilika.
- Ondoa nyaraka za zamani zinazorudia maelezo badala ya kuacha nakala nyingi zinazoweza kupingana. Sasisha mwongozo huu mmoja mkuu.


## 12. WhatsApp preview branding — v59.47
- Nembo/maandishi ya `SIWITI SOFTWARE` yameondolewa kabisa kwenye picha zote mbili za preview.
- Picha za preview sasa ni za uchaguzi kwa ujumla, hazibebi chapa ya mtoa huduma wala jina la kikundi kingine.
- Jina halisi la akaunti linaendelea kuingizwa moja kwa moja kwenye `og:title`, `twitter:title`, description na maandishi ya kushare kupitia metadata inayothibitishwa kwa token ya link husika.
- Picha zenye jina la akaunti lililochorwa ndani yake hazitengenezwi kwa sasa: picha za JPEG ni static assets. Hii huepusha picha ya akaunti moja kuonekana kwa akaunti nyingine na huepusha kutegemea SVG/dynamic image endpoint ambayo WhatsApp crawler support yake si ya kuaminika kwa mazingira haya.
- Hakuna mabadiliko kwenye kura, OTP, D1 schema, ruhusa au mchakato wa uchaguzi; mabadiliko yanahusu assets za preview na metadata ya kushare pekee.


## 12. WhatsApp account-name resolution fix — v59.48
Ukaguzi wa screenshot ya WhatsApp ulionyesha preview ikiangukia jina la akiba `KIKUNDI CHA WANACHAMA`. Chanzo kilikuwa Edge Function kutumia Worker root URL ilhali router ya Worker inakubali POST kwenye `/api`; hivyo metadata request ilipata 404 na fallback ikatumika.

Marekebisho:
- Edge Function sasa inaita `https://siwiti-financial-api.daxsystems-tz.workers.dev/api`, inayolingana na route halisi ya Worker.
- Worker inasoma `Settings > Organization Name` kwanza, kisha `accounts.organization_name` kama fallback.
- Thibitisha token ya uchaguzi/poll kabla ya kutoa jina la akaunti; jina linatoka kwenye account ID iliyofungamanishwa na token.
- Picha za preview zina query version `v=59.48` ili WhatsApp/CDN isitumia URL ileile ya picha ya zamani.
- `og:site_name` sasa inatumia jina la akaunti badala ya Siwiti Software.
- Hakuna mabadiliko ya D1 schema, kura, OTP, fedha au ruhusa za uchaguzi.


## 13. Ulinzi wa OTP na taarifa za mabadiliko ya wanachama — v59.49
### OTP ya uchaguzi
- Worker huunda `election_otp_identity_locks` kwa kila akaunti na kila namba ya uchaguzi/round.
- Utambulisho unaolindwa ni Member ID, email na namba ya simu; thamani huhifadhiwa kama SHA-256 hash, si maandishi wazi.
- Kabla ya kutuma OTP, Worker hukagua lock za utambulisho wote wa mwanachama. Kubadilisha namba ya simu hakufuti lock ya Member ID au email iliyotumika.
- Lock huwekwa katika hali `PENDING` kabla ya kutuma na kuwa `SENT` baada ya provider kukubali SMS. Matokeo yasiyo na uhakika huhifadhi lock ili kuzuia OTP rudufu; kushindwa kwa provider kulikothibitishwa huachia lock ya jaribio hilo.
- Lock ni ya election round husika ili mwanachama aweze kuthibitisha tena kwenye uchaguzi mwingine tofauti.

### Taarifa za usalama za wanachama
- Usajili wa mwanachama mmoja, usajili wa kundi na ufutaji wa mwanachama husababisha jaribio la SMS kwa wanachama hai wenye namba za simu.
- SMS hizi hutumia provider na Sender ID zilizoidhinishwa (jina la akaunti linalolingana au MATOKEO).
- Ujumbe huu wa usalama hupita ukaguzi wa salio la SMS la akaunti na haupunguzi wallet balance. Hii haibadilishi utaratibu wa kawaida wa SMS nyingine.
- Ujumbe hutumwa kwa makundi ya concurrency ya wapokeaji 10 ili kuepuka kufurika kwa provider wakati wa bulk import.\n- Kushindwa kwa SMS hakurudishi nyuma usajili au ufutaji; matokeo ya jaribio yanarudishwa kama `securityAlert` kwenye majibu ya API.

### Kura za maoni
- Ukurasa wa kura za maoni una countdown ya sekunde inayotumia muda wa server.
- Hali na matokeo hukaguliwa kiotomatiki kila sekunde 2.5 bila kuhitaji refresh; mabadiliko ya data yanahifadhi sehemu ambazo mwanachama alikuwa anaandika.
- Kura iliyopokelewa huonyesha ujumbe wa mafanikio na uthibitisho wa SweetAlert; OTP iliyothibitishwa inaweza kutumika kwa nafasi nyingine ndani ya round hiyo.
- Ukurasa hutumia upana wote wa simu na kompyuta bila max-width inayobana fomu.

### Link ya kura za maoni
- Kutengeneza link hakufungui ukurasa wa mpiga kura moja kwa moja.
- Link huonekana kwenye orodha ya uchaguzi ikiwa na vitufe vya Nakili, Shiriki na Fungua kama uchaguzi mkuu.


## 14. Ukaguzi wa election security window na full-screen preliminary UI — v59.50
- SMS za taarifa za usalama za kuongeza/kufuta mwanachama sasa zinahitaji kipindi halali cha uchaguzi.
- Kipindi huanza kwenye `opens_at` ya tangazo la mwisho lililochapishwa (au `created_at` ikiwa tangazo halikuweka muda wa kuanza).
- Kipindi huendelea wakati wa maombi, kura za maoni, hatua ya kuandaa uchaguzi mkuu na uchaguzi mkuu wenyewe.
- Baada ya poll kuhusishwa na uchaguzi rasmi, mwisho wa kipindi huchukuliwa kutoka `ends_at` ya metadata ya uchaguzi rasmi inayolingana na `announcementId`.
- Baada ya `ends_at` kupita, broadcast inazimwa. Bila tangazo lililochapishwa au bila uthibitisho wa kipindi, mfumo haufanyi broadcast (fail-closed).
- Ukurasa wa kura za maoni sasa hutumia viewport nzima (`100vw`), unaondoa `max-width` ya main content na una padding inayojirekebisha kwa simu/desktop; hakuna horizontal overflow inayokusudiwa.
