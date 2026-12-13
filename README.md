# संस्कृत सहायक

An offline-first PWA, in Nepali, for learning Pāṇinian grammar. It started as a companion to
**लघुसिद्धान्तकौमुदी** and still follows LSK's prakaraṇa order on its "कौमुदी क्रम" path. A second path,
"पाठक क्रम", is for someone who reads Devanagari fluently and wants to reach the literature: it puts kāraka,
word forms, kṛdanta and samāsa before sandhi. Every sandhi and verb form is shown as a step-by-step derivation
that names the sūtra applied at each step.

## What's in it

| Area | Content |
|---|---|
| पाठ (33) | A: संज्ञा प्रकरण + व्याकरणको नक्सा (7), B–D: सन्धि (10), E: सुबन्त परिचय (2), F: तिङन्त परिचय (2), G: सहजबोध दृष्टि (6), H: कारक र विभक्ति (2), I: कृदन्त (2), J: समास (2). Two orders (`PATHS` in `lessons.js`), chosen on the पाठ screen |
| अष्टाध्यायी नक्सा | `#/map` — the grammar read like a large program, at six zoom levels: pipeline (architecture), 8 × 4 pādas (modules), अधिकार (scopes), sūtras as rewrite rules, prakriyā (trace), lab (experiments). Plus five key ideas, a Pāṇini ↔ programming glossary and the अनुबन्ध (flags) table. Prints cleanly (print CSS) |
| प्रयोगशाला | `#/lab` — mutation testing for the grammar. Switch sūtras off; both engines rerun every sandhi example (lessons + verses) and all 2,628 verb forms, list what changed, and name the sūtra that took over. A specific rule switched off lets its general rule fire, so the lab shows utsarga/apavāda pairs directly (अतो गुणे off → भवान्ति, अकः सवर्णे दीर्घः takes over) |
| श्लोक | `#/verses` — 8 well-known verses (स्तुति, गीता, उपनिषद्, हितोपदेश). Each has engine-checked पदच्छेद, a full analysis of every pada (prakṛti, form, kṛt, samāsa, role, sūtras), a guess-first mode, an अन्वय coloured by kāraka role, and the meaning |
| सन्दर्भ | The tab-bar button opens quick-reference cards over any page: माहेश्वर सूत्र + प्रत्याहार; विभक्ति र कारक (each vibhakti, the role it mainly carries, its question, राम and Nepali, plus the Nepali postpositions that hide two Sanskrit roles); सूत्रका विभक्ति (the four sūtra readings and their endings) |
| कारक, समास, कृदन्त | Interactive widgets: pick the role of each word in a sentence (27 sentences, with the Nepali word for each); pick the samāsa type and see the vigraha; kṛdanta table by dhātu or by suffix (22 dhātus × 8 kṛt) |
| अनुबन्ध | Decoder: pick a suffix, see its इत् letters as flags and what each one does (`js/content/anubandha.js`) |
| शब्दावली | `#/glossary`: 192 technical terms (`js/content/glossary.js`), from प्रयत्न and स्थान to अधिकार, असिद्ध, अङ्ग, कारक and the ग्रन्थ names. Each has a Nepali definition, an English gloss, sūtras, related terms and the lessons that teach it. The first use of a term in lesson text, sūtra explanations, verse notes, map notes and quiz explanations is linked (dotted underline) and opens the entry in the sheet; ← पछाडि goes back. Lakāra, kāraka, samāsa-type, kṛt, pratyāhāra and vibhakti-name (प्रथमा … सप्तमी) entries are built from the files that define them |
| सूत्र (262) | Text, type, colour-coded पदच्छेद (षष्ठी = स्थानी, प्रथमा = आदेश, सप्तमी/पञ्चमी = निमित्त), a rewrite signature built from it (`इकः → यण् / __ अचि`), अनुवृत्ति, अर्थ, सरल व्याख्या. Each sheet also shows its अधिकार, its neighbours in Aṣṭādhyāyī order, and **सबै प्रयोग** (every junction/form where the engines apply it) |
| सन्धि इन्जिन | `js/sandhi.js` — अच्, common हल् (stop/म्/न् finals), विसर्ग. Every step cites its sūtra; optional (वा) rules return the alternative form |
| तिङन्त इन्जिन | `js/tinanta.js` + `js/content/dhatu.js` — first gaṇa group (भ्वादि, दिवादि, तुदादि, चुरादि), कर्तृवाच्य, लट् लोट् लङ् विधिलिङ्, both padas, 57 dhātus. Every step cites its sūtra |
| औजार | सन्धि गणक, धातुरूप गणक, माहेश्वर-सूत्र प्रत्याहार खोजी, वर्ण स्थान/प्रयत्न explorer, ८ शब्दरूप, भू (६ लकार), सूत्र सूची (पाठ वा अष्टाध्यायी क्रम) |
| अभ्यास | Generated MCQs (sandhi result, "which sūtra", sūtra↔artha, pada role, pratyāhāra, sthāna/savarṇa/guṇa-vṛddhi, rūpa, धातुरूप, अङ्ग, प्रत्यय वर्ग, join sūtra). For reading: recognise a form (form → vibhakti / lakāra), kāraka role, kṛdanta (form ↔ suffix), samāsa type, padas from the verses |
| प्रगति | Lessons done, accuracy per topic, Leitner review deck of sūtras from completed lessons, daily streak, JSON backup/restore |

The core teaching idea is lesson A6, «सूत्र कसरी पढ्ने». Most LSK vidhi-sūtras decode with one sentence
pattern: "सप्तमी पछि आउँदा षष्ठी को ठाउँमा प्रथमा हुन्छ". The app colours every pada by that role.

A6 comes before the units that teach word forms (E, H) in both orders, so it first teaches the seven vibhaktis.
It explains that the names are only ordinals (षष्ठी = "the sixth" row of the सुप् list, ४।१।२). It maps each one to
its Nepali postposition (षष्ठी = को/का/की) and its English case. It then shows each sūtra meaning as a narrowing of
the everyday one: को → को ठाउँमा (१।१।४९), मा → ठीक पछि आउँदा (१।१।६६), बाट → को ठीक पछि (१।१।६७). The सूत्र खोल्ने
widget (`js/vibhakti.js`, data in `js/content/decode.js`) lets you guess each pada's vibhakti and then builds the
sentence in Nepali and English. Each pada's role and vibhakti come from the sūtra's padaccheda (`ROLES[r].vib`).

**Vibhakti ↔ kāraka.** Paradigm tables (शब्दरूप, सुप्, A6) write the main role in brackets: प्रथमा (कर्ता),
तृतीया (करण), षष्ठी (सम्बन्ध). The pairing comes from `ROLE[k].vib` (`vibRole` in `karaka.js`). The brackets are
left out on purpose in two places. In sūtra reading, प्रथमा means आदेश, not कर्ता. On words in real sentences, the role
can differ from the default (कर्मवाच्यमा कर्ता तृतीया; सह + तृतीया is उपपद, not करण). There the word shows its
own role. The «कारक छुट्याउने» drill (अभ्यास, and the H lessons' quizzes) asks only the later kārakas and the trap
cases. Its wrong options start with the role that the same Nepali postposition also covers (ले = कर्ता/करण,
लाई = कर्म/सम्प्रदान, बाट = अपादान/करण, मा = अधिकरण/कर्म). Half the questions start from the Nepali sentence.

**English asides.** A lesson block `en(...)` shows a short English explanation for an idea that reads more
clearly in English. Now in A6 (vibhakti names, the four readings, anuvṛtti/adhikāra), B1 (असिद्ध) and H1 (अभिहित).

### Unit G — सहजबोध दृष्टि

Unit G follows the order and classification of Dr. Pushpa Dikshit's *Aṣṭādhyāyī Sahajabodha*, Vol. I
(सार्वधातुक खण्ड, lessons 3–5). The explanations and examples are new. They are not copied from the book.

1. Before attaching a pratyaya, ask: सार्वधातुक/आर्धधातुक? पित्/अपित्? हलादि/अजादि? Then ask what the aṅga is:
   अदन्त, आकारान्त, इगन्त, एजन्त, लघु इगुपध, or बाँकी हलन्त. The aṅga × pratyaya grid then gives the aṅgakārya.
2. Learn special (अपवाद) dhātus first, then the general rule.
3. In the first gaṇa group, धातु + विकरण always gives an अदन्त aṅga. The 74 ready-made endings then join it in
   one of six ways, decided only by the ending's first sound.
4. See a sūtra in all its contexts at once (the sheet's सबै प्रयोग), and in Aṣṭādhyāyī order (सूत्र सूची → अष्टाध्यायी क्रम).

## Run

```sh
npm test                          # engine oracle + content integrity (node, no deps)
python -m http.server 8765        # then open http://127.0.0.1:8765
```

There is no build step and there are no dependencies. Plain ES modules.

## Deploy (so it installs on a phone)

The app needs HTTPS for the service worker and the install prompt. Any static host works. For example:

- **GitHub Pages**: push this folder to a repo → Settings → Pages → deploy from branch.
- **Cloudflare Pages / Netlify**: drag-and-drop the folder.

On Android Chrome, open the URL and tap "फोनमा एप राख्नुहोस्" (or ⋮ → Install app). After the first load
it works offline.

**On every deploy, bump `VERSION` in `sw.js`.** Otherwise installed copies keep serving the old cache.

How an installed copy gets the new version:

1. When the app opens or comes back to the foreground, it asks for `sw.js`. A changed `sw.js` installs in
   the background and waits. The install bypasses the HTTP cache, so it never stores a stale file.
2. A toast offers "रिफ्रेस". If the user misses it, the waiting version takes over at the next launch.
3. प्रगति → एपको संस्करण shows the running version. It has "अपडेट जाँच्नुहोस्" and, as the last resort,
   "पूरा ताजा गर्नुहोस्". That button deletes the cached files and the worker and reloads. Progress is in
   localStorage and stays.

Installs that run v7 or older have the old update code. They get the new version through the toast or
when every window of the app is closed. After that, the steps above apply.

## Tests

`tests/engine-cases.js` holds ~64 hand-checked sandhi results and pratyāhāra sets. `tests/tinanta-cases.js`
holds the लट् form of every dhātu, लङ् forms that need अट्/आट्, and the full नी paradigm (4 lakāras × 2 padas).
`tests/run.js` also checks that:

- every lesson example gives its stated result;
- every sūtra cited by either engine, the lessons or a prakriyā exists in `sutras.js`;
- the static भू table in `rupa.js` agrees with the tiṅanta engine for लट् लोट् लङ् विधिलिङ्.

Add a case there before changing a rule.

## Known limits / deliberate deferrals

- **Content review.** A teacher or the student should review it against their LSK edition. The sūtra
  texts, Aṣṭādhyāyī numbers and derivations were written from standard sources but not proofread by one.
  The Nepali was written by an AI and not proofread by a native speaker.
- **Reader content needs review.** The 15 kāraka sentences added for the drill and the Nepali trap table (`js/content/karaka.js`), the verse analyses (`js/content/verses.js`), the kṛdanta table
  (`krit.js`) and the 136 sūtras added for units H–J were written by an AI from standard sources. Tests check
  that they agree with the engines and that every cited sūtra exists, not that the grammar is right. Sūtras
  flagged as uncertain when they were written: 3.2.124 (artha covers only the sūtra's own condition), 6.4.110
  (no anuvṛtti given), 8.1.22 / 8.1.23 (anuvṛtti from memory), 1.1.53, 1.1.56, 6.4.51 (examples).
- **Glossary.** The definitions are AI-written and need the same review as the rest. Linking is automatic: a term
  links at a word start when it ends the word or is followed by a Nepali postposition (को, मा, ले …). Words that are
  too common in plain Nepali (सूत्र, नियम, शेष, bare पुरुष) are not auto-linked. A few compounds still link their
  first part (अङ्गकार्य → अङ्ग), which is harmless. Tests check every reference and the word-boundary cases.
- **Kṛdanta is a table, not an engine.** Ārdhadhātuka suffixes need इट् (सेट्/अनिट्/वेट्) and many root-specific
  rules. The next engine step is ārdhadhātuka (इट् first), which would also unlock लिट्/लुट्/लृट्.
- **Rule lab scope.** Only the sūtras in `SANDHI_SWITCHABLE` / `TIN_SWITCHABLE` can be switched off. Switching
  off guards the rule's trigger; the cascade then falls through, and vowel junctions left over fall back to the
  sandhi engine. The lab says "no rule took over" where the system would need a rule the engines don't model.
- **Not yet covered:** तद्धित and स्त्री प्रत्यय units (they appear only in the map, the anubandha decoder and
  the verses); सन्महत्परमोत्तमोत्कृष्टाः पूज्यमानैः (२।१।६१), cited in a note for महेश्वरः but not in `sutras.js`.
- **LSK serial numbers** are not shown. Editions number them differently, so cards use Aṣṭādhyāyī numbers (६।१।७७).
- **Engine scope.** The engine does not compute upasarga + dhātu rules (एङि पररूपम्, उपसर्गादृति धातौ), plus
  न् before श/ष/स, द्वित्व (अनचि च) and pada-internal hal sandhi. These are taught as static examples in the
  lessons. The tool says so when it cannot compute a pair.
- **Visarga from र्.** This is decided by a word list (पुनः, प्रातः, अन्तः, …) in `sandhi.js`.
- **Coverage.** Subanta stops at the introduction (राम). Tiṅanta computes only the first gaṇa group, कर्तृवाच्य,
  and the four sārvadhātuka lakāras. Not computed yet:
  - the second gaṇa group (अदादि, जुहोत्यादि, स्वादि, रुधादि, तनादि, क्र्यादि). The aṅga × pratyaya grid already uses
    its examples, but the engine cannot derive those forms;
  - ārdhadhātuka lakāras (लिट्, लुट्, लृट्, लुङ्, आशीर्लिङ्, लृङ्);
  - लेट्, and कर्म/भाव वाच्य.
  
  The next step in Sahajabodha order is the second gaṇa group (Vol. I, lessons 5 and 7) plus hal sandhi with
  pratyayas (lesson 6).
- **Tiṅanta details.** The dhātu list (57) was chosen to cover every aṅga class. Pada is stored per dhātu. Upasarga-
  conditioned pada changes (e.g. सम् + गम् → आत्मनेपद) are not modelled. The ready-made endings are given as a table.
  The note in lesson G5 only names the sūtras that produce them; the engine does not derive them from तिप् etc.
  Sahajabodha says 26 endings start with इ/ई; this table has 25. Each row matches the book's printed table, so the book
  probably groups or counts them differently.
- **सबै प्रयोग sweep.** The grid comes from template junctions (क + ending). Optional rules whose primary form does not
  apply them (e.g. वा पदान्तस्य) do not show up, because only the primary derivation is indexed.
- **Progress storage.** Progress lives in the browser's localStorage on that one device. Backup/restore is
  manual (प्रगति → ब्याकअप). Sync across devices would need a backend and was left out on purpose.
- **More English asides and interactive explanations (backlog).** Candidates, hardest first: स्थानिवद्भाव
  (G, anubandha), इट् and सेट्/अनिट् (I2), utsarga/apavāda and विप्रतिषेध (B3, map), the प्रत्याहार ण् ambiguity (A3),
  उपपद vs कारक विभक्ति (H2). Interactive candidates: an anuvṛtti stepper (show which words carry into each next
  sūtra in Aṣṭādhyāyī order), and a "decode" mode in the sūtra sheet for every sūtra that has a padaccheda (now only
  the six sūtras in `decode.js`, because each needs a stem + ending split).
- **Language.** The UI is Nepali only. English appears as asides (`en` blocks) and in glossary glosses. A Hindi version means adding a sibling object to `js/i18n.js` and
  translating `js/content/*`.
