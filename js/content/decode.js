// सूत्र खोल्ने अभ्यास (lesson A6, widget `sutraDecode`). Each pada's role, and so its vibhakti, comes from the
// sūtra's padaccheda in sutras.js; the Nepali sentence is the sūtra's own artha. This file adds only what those
// cannot give:
//   stem + end = how the pada splits (shown as इक् + अः) · ne = Nepali word to read with, when the stem itself
//   reads badly (तद् → त्यस) · x = the word in English · en = the finished rule in English.
// tests/run.js checks that every pada here matches the padaccheda and has one of the four vibhakti roles.

/** How the four sūtra vibhaktis look: [vibhakti index, on अ-stems, on consonant stems (इक्, अच् …)]. */
export const SUTRA_ENDINGS = [
  [0, '-ः — गुणः, दीर्घः', 'केही थपिँदैन — यण्, अच्'],
  [5, '-स्य — तस्य', '-अः — इकः, अकः (बहुवचन -आम् — झलाम्)'],
  [4, '-आत् — आत्, पदान्तात्', '-अः — एङः'],
  [6, '-ए — सवर्णे', '-इ — अचि, हलि'],
];

export const DECODE = [
  { id: '6.1.77', en: 'In place of ik (i u ṛ ḷ), yaṇ (y v r l) comes, when ac (a vowel) comes right after.', padas: [
    { w: 'इकः', stem: 'इक्', end: 'अः', x: 'ik' },
    { w: 'यण्', stem: 'यण्', end: '०', x: 'yaṇ' },
    { w: 'अचि', stem: 'अच्', end: 'इ', x: 'ac' },
  ] },
  { id: '6.1.101', en: 'In place of ak (a i u ṛ ḷ) and a similar vowel right after it, one long vowel comes.', padas: [
    { w: 'अकः', stem: 'अक्', end: 'अः', x: 'ak' },
    { w: 'सवर्णे', stem: 'सवर्ण', end: 'ए', x: 'a similar vowel' },
    { w: 'दीर्घः', stem: 'दीर्घ', end: 'ः', x: 'a long vowel' },
  ] },
  { id: '1.3.9', en: 'In place of that (the it-marker), lopa (nothing) comes — the marker disappears.', padas: [
    { w: 'तस्य', stem: 'तद्', end: 'स्य', ne: 'त्यस', x: 'that' },
    { w: 'लोपः', stem: 'लोप', end: 'ः', x: 'lopa' },
  ] },
  { id: '8.3.23', en: 'In place of m (at the end of a word, before a consonant), anusvāra comes.', padas: [
    { w: 'मः', stem: 'म्', end: 'अः', x: 'm' },
    { w: 'अनुस्वारः', stem: 'अनुस्वार', end: 'ः', x: 'anusvāra' },
  ] },
  { id: '6.1.87', en: 'Right after a/ā, guṇa comes (in place of both sounds, when a vowel follows).', padas: [
    { w: 'आत्', stem: 'अ', end: 'आत्', x: 'a' },
    { w: 'गुणः', stem: 'गुण', end: 'ः', x: 'guṇa' },
  ] },
  { id: '6.1.109', en: 'Right after a word-final eṅ (e o), when short a comes right after, the earlier sound takes the place of both.', padas: [
    { w: 'एङः', stem: 'एङ्', end: 'अः', x: 'eṅ' },
    { w: 'पदान्तात्', stem: 'पदान्त', end: 'आत्', x: 'a word end' },
    { w: 'अति', stem: 'अत्', end: 'इ', x: 'short a' },
  ] },
];
