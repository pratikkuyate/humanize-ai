/**
 * Client-safe heuristic "AI-likeness" scorer.
 *
 * Pure JavaScript — no server/Node dependencies — so it runs entirely in the
 * browser. The English signal definitions (clichés, hedging, passive voice,
 * formal transitions, burstiness math) are reused from the Stage 1 humanizer
 * engine in lib/stage1Processor.js, extracted here as standalone pure
 * functions.
 *
 * Languages: English ("en", the default), French ("fr"), Portuguese ("pt"),
 * Spanish ("es"), German ("de"), Italian ("it") and Polish ("pl").
 * Sentence-length variation and repeated openers are language-neutral; the
 * cliché, hedging, transition and passive-voice signals need a word list per
 * language, because a French text scored against English phrases would come
 * out "human" no matter how it was written. Each non-English list names the
 * same tells as that language's landing page (lib/languages.js).
 *
 * IMPORTANT: this is a transparent heuristic, NOT a verdict. It measures
 * stylistic patterns common in AI text (uniform sentence length, cliché
 * density, hedging, etc.). It is not affiliated with and does not replicate
 * detectors like GPTZero or Turnitin, which use different methods. Treat the
 * output as a writing-style signal, never as proof of authorship.
 */

// ─── Word boundaries for non-English patterns ───────────────────────────────
//
// JavaScript's \b only knows ASCII letters, so /\bété\b/ never matches. The
// non-English patterns use Unicode letter classes instead. A
// lookbehind would be neater, but it throws a SyntaxError on Safari < 16.4 —
// and this module also powers the English page — so the left edge consumes
// one non-letter character. That only matters if two phrases touch with no
// gap, which does not change a density count in practice.

const NOT_LETTER_BEFORE = "(?:^|[^\\p{L}\\p{N}_])";
const NOT_LETTER_AFTER = "(?![\\p{L}\\p{N}_])";

/** Phrase sources → global, case-insensitive, Unicode-aware regexes. */
function phrases(sources) {
  return sources.map(
    (src) => new RegExp(`${NOT_LETTER_BEFORE}(?:${src})${NOT_LETTER_AFTER}`, "giu")
  );
}

/** Same, but non-global so .test() is stateless (used for "types found"). */
function phraseTests(sources) {
  return sources.map(
    (src) => new RegExp(`${NOT_LETTER_BEFORE}(?:${src})${NOT_LETTER_AFTER}`, "iu")
  );
}

// Straight or curly apostrophe.
const AP = "['’]";

// ─── English (mirrored from stage1Processor.js — keep in step) ──────────────

const EN_CLICHES = [
  /\bit(?:'s| is) (?:important|crucial|essential|vital|key|critical) to note that\b/gi,
  /\bit(?:'s| is) worth (?:noting|mentioning|highlighting|pointing out) that\b/gi,
  /\bplease note that\b/gi,
  /\bnotably,?\s*/gi,
  /\bit(?:'s| is) (?:clear|evident|apparent|obvious) that\b/gi,
  /\bwithout (?:further |any )?(?:ado|delay)\b/gi,
  /\bsuffice it to say[,.]?\s*/gi,
  /\bneedless to say[,.]?\s*/gi,
  /\bit goes without saying(?: that)?\b/gi,
  /\brest assured[,.]?\s*/gi,
  /\ballow me to\b/gi,
  /\blet(?:'s| us) (?:delve|dive) into\b/gi,
  /\bdelve into\b/gi,
  /\bembark on(?: a)?\b/gi,
  /\bexplore the (?:intricacies|nuances|complexities) of\b/gi,
  /\bin (?:conclusion|summary|closing|closing remarks?)[,:]?\s*/gi,
  /\bto (?:summarize|conclude|wrap up)[,:]?\s*/gi,
  /\ball in all[,.]?\s*/gi,
  /\bto sum (?:up|things up)[,:]?\s*/gi,
  /\bfirst and foremost[,.]?\s*/gi,
  /\blast but (?:certainly )?not least[,.]?\s*/gi,
  /\bat the end of the day[,.]?\s*/gi,
  /\bin today's (?:fast-paced |digital |modern |ever-?changing )?world\b/gi,
  /\bin the (?:modern|current|digital|contemporary) (?:era|age|landscape|world)\b/gi,
  /\bin the realm of\b/gi,
  /\bin the (?:field|domain|area|space) of\b/gi,
  /\bwhen it comes to\b/gi,
  /\bthe (?:fact|reality|truth) (?:of the matter )?is that\b/gi,
  /\bgroundbreaking\b/gi,
  /\brevolutionary\b/gi,
  /\bcutting-?edge\b/gi,
  /\bstate-?of-?the-?art\b/gi,
  /\binnovative (?:solution|approach|method)\b/gi,
  /\bgame-?changer\b/gi,
  /\bparadigm(?: shift)?\b/gi,
  /\bsynergy\b/gi,
  /\bholistic\b/gi,
  /\bseamlessly\b/gi,
  /\bpivotal (?:role|moment|point)\b/gi,
  /\bactionable insights?\b/gi,
  /\bkey (?:takeaway|takeaways)\b/gi,
];

const EN_HEDGING = [
  /\bin many ways\b/gi,
  /\bto some extent\b/gi,
  /\bit could be argued(?: that)?\b/gi,
  /\bit is possible that\b/gi,
  /\bthis may suggest\b/gi,
  /\bin a sense\b/gi,
  /\bsomewhat\b/gi,
  /\bseems? to\b/gi,
  /\bappears? to\b/gi,
  /\bmight suggest\b/gi,
  /\bcould potentially\b/gi,
  /\bmay potentially\b/gi,
  /\bpotentially\b/gi,
  /\bin certain (?:cases|situations|circumstances)\b/gi,
  /\bunder certain (?:circumstances|conditions)\b/gi,
  /\bgenerally speaking\b/gi,
  /\bbroadly speaking\b/gi,
];

// Substring matches, exactly as the original lower.includes(t) check did.
const EN_TRANSITIONS = [
  "furthermore", "moreover", "additionally", "consequently",
  "nevertheless", "nonetheless", "therefore", "thus", "hence",
  "subsequently", "accordingly", "in addition", "as a result",
  "in contrast", "on the other hand", "it is worth noting",
  "it should be noted", "it is important to", "it is essential to",
].map((t) => new RegExp(t, "i"));

// Non-global so per-sentence .test() is stateless.
const EN_PASSIVE = /\b(?:is|was|were|are|been|be|being)\s+\w+ed\b/i;

// ─── French ─────────────────────────────────────────────────────────────────

const FR_CLICHES = phrases([
  `il (?:est|semble) (?:important|essentiel|crucial|primordial|nécessaire|intéressant) de (?:noter|souligner|rappeler|mentionner|préciser|garder à l${AP}esprit)`,
  `il convient de (?:noter|souligner|rappeler|mentionner|préciser)`,
  `il est à noter`,
  `force est de constater`,
  `il va sans dire`,
  `dans un monde en (?:constante|perpétuelle|pleine) (?:évolution|mutation)`,
  `en (?:constante|perpétuelle) évolution`,
  `à l${AP}(?:ère|heure) (?:du numérique|numérique|actuelle|de l${AP}intelligence artificielle|de l${AP}ia)`,
  `de nos jours`,
  `dans le (?:paysage|contexte|monde) (?:actuel|numérique|moderne|contemporain|d${AP}aujourd${AP}hui)`,
  `jou\\p{L}* un rôle (?:crucial|clé|essentiel|central|déterminant|majeur|primordial|fondamental|prépondérant)`,
  `non seulement`,
  `en (?:conclusion|résumé|somme|définitive)`,
  `pour (?:conclure|résumer|faire court)`,
  `en fin de compte`,
  `en d${AP}autres termes`,
  `incontournables?`,
  `révolutionnaires?`,
  `de pointe`,
  `(?:un|une|de) (?:véritable|réel) (?:atout|levier|enjeu|tournant)`,
  `leviers? (?:de|d${AP})`,
  `écosystèmes?`,
  `(?:plongeons|plonger|plongez) (?:dans|au cœur)`,
  `(?:une|la) (?:myriade|pléthore|multitude|panoplie) de`,
  `ce qui permet de`,
  `permettant (?:ainsi )?de`,
  `(?:de manière|de façon) (?:fluide|optimale|harmonieuse|significative)`,
  `au cœur des? (?:enjeux|préoccupations)`,
]);

const FR_HEDGING = phrases([
  `dans une certaine mesure`,
  `d${AP}une certaine (?:manière|façon)`,
  `en quelque sorte`,
  `il sembl(?:e|erait) que`,
  `sembl(?:e|ent|erait|eraient) (?:indiquer|suggérer|montrer)`,
  `pourrai(?:t|ent) potentiellement`,
  `potentiellement`,
  `dans certains (?:cas|contextes)`,
  `dans certaines (?:situations|circonstances)`,
  `(?:de manière|d${AP}une manière|de façon) générale`,
  `globalement`,
  `relativement`,
  `on pourrait (?:dire|penser|arguer|considérer) que`,
  `il est possible que`,
  `il n${AP}est pas exclu que`,
]);

const FR_TRANSITIONS = phraseTests([
  `de plus`, `en outre`, `par ailleurs`, `cependant`, `néanmoins`,
  `toutefois`, `par conséquent`, `en effet`, `d${AP}autre part`,
  `de ce fait`, `en revanche`, `ainsi`, `dès lors`, `en somme`,
  `il convient de`, `il est important de`, `il est essentiel de`,
]);

// être + (optional -ment adverb) + past participle. Only participle endings
// that rarely belong to anything else: -é(e)(s), -u(e)(s), -it(e)(s).
// Excluded up front: common words with those endings, and the verbs whose
// active past tense is built with être ("est devenu", "sont arrivés").
const FR_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}(?:est|sont|était|étaient|été|être|sera|seront|serait|seraient|fut|furent|soit|soient)\\s+` +
    `(?:\\p{L}+ment\\s+)?` +
    `(?!(?:peu|plus|tous|sous|nous|vous|jus|petite?s?|gratuite?s?|clé|été|` +
    `(?:de|re|par|sur|inter)?venue?s?|née?s?|arrivée?s?|restée?s?|tombée?s?|entrée?s?|rentrée?s?|` +
    `montée?s?|descendue?s?|allée?s?|retournée?s?|passée?s?|décédée?s?)${NOT_LETTER_AFTER})` +
    `(?:\\p{L}{2,}(?:ée?s?|ue?s?|ite?s?)|` +
    `(?:pris|compris|repris|surpris|appris|mis|remis|soumis|admis|permis|promis|transmis|acquis)e?s?)` +
    `${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── Portuguese (Brazilian and European) ────────────────────────────────────

const PT_CLICHES = phrases([
  `(?:é|é muito|torna-se) (?:importante|fundamental|essencial|crucial|necessário|interessante) (?:destacar|ressaltar|notar|mencionar|lembrar|salientar|enfatizar)`,
  `vale (?:a pena )?(?:ressaltar|destacar|lembrar|mencionar|salientar|notar)`,
  `cabe (?:ressaltar|destacar|mencionar|salientar|lembrar)`,
  `nos dias (?:de hoje|atuais)`,
  `(?:no|num|em um) mundo (?:atual|moderno|contemporâneo|digital|globalizado|cada vez mais|em constante)`,
  `em constante (?:evolução|transformação|mudança)`,
  `na era (?:digital|da informação|da inteligência artificial|da ia|moderna)`,
  `no (?:cenário|contexto|panorama) (?:atual|digital|contemporâneo|moderno)`,
  `desempenh\\p{L}* um papel (?:crucial|fundamental|essencial|central|importante|chave|determinante|primordial)`,
  `não (?:apenas|só|somente)`,
  `em (?:conclusão|suma|resumo|síntese)`,
  `(?:para|por fim,? para) (?:concluir|resumir)`,
  `em última análise`,
  `sem sombra de dúvidas?`,
  `(?:é|fica) (?:evidente|claro|inegável) que`,
  `revolucionári[oa]s?`,
  `de ponta`,
  `divisor de águas`,
  `alavanc\\p{L}+`,
  `potencializ\\p{L}+`,
  `(?:uma|a) (?:miríade|infinidade|ampla gama|vasta gama|gama) de`,
  `mergulh(?:ar|e|emos|ando) (?:em|no|na|nos|nas|fundo)`,
  `jornadas?`,
  `de forma (?:eficaz|eficiente|significativa|integrada|fluida|estratégica)`,
  `ecossistemas?`,
]);

const PT_HEDGING = phrases([
  `de certa (?:forma|maneira)`,
  `de certo modo`,
  `em certa medida`,
  `até certo ponto`,
  `parece(?:m)? (?:indicar|sugerir|mostrar)`,
  `pode(?:m|ria|riam)? potencialmente`,
  `potencialmente`,
  `em (?:alguns|certos|determinados) (?:casos|contextos)`,
  `em (?:algumas|certas|determinadas) (?:situações|circunstâncias)`,
  `de (?:modo|maneira|forma) geral`,
  `relativamente`,
  `é possível que`,
  `pode-se (?:dizer|argumentar|afirmar) que`,
  `poderia-se (?:dizer|argumentar|afirmar)`,
]);

const PT_TRANSITIONS = phraseTests([
  `além disso`, `no entanto`, `por outro lado`, `contudo`, `todavia`,
  `entretanto`, `portanto`, `dessa forma`, `desse modo`, `sendo assim`,
  `consequentemente`, `ademais`, `outrossim`, `nesse sentido`,
  `por conseguinte`, `vale ressaltar`, `é importante destacar`,
]);

// ser + (optional -mente adverb) + past participle (-ado/-ido and inflections).
const PT_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}(?:é|são|foi|foram|era|eram|será|serão|seria|seriam|sendo|sido|ser|seja|sejam|fosse|fossem)\\s+` +
    `(?:\\p{L}+mente\\s+)?` +
    `(?:\\p{L}{2,}(?:ad|id)[oa]s?|` +
    `(?:escrit|descrit|feit|desfeit|dit|vist|revist|post|propost|impost|expost|abert|cobert|descobert|aceit|eleit|impress|suspens|pres|gast|ganh|pag)[oa]s?|entregues?)` +
    `${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── Spanish (Spain and Latin America) ──────────────────────────────────────
//
// The tells named on the /es landing page (lib/languages.js): «cabe destacar
// que», «en el mundo actual», «no solo… sino también», inflated «crucial /
// fundamental», «fomentar / potenciar», and paragraphs that open with «Sin
// embargo», «Además», «Por otro lado».

const ES_CLICHES = phrases([
  `(?:es|resulta) (?:muy )?(?:importante|fundamental|esencial|crucial|necesario|interesante|relevante) (?:destacar|señalar|mencionar|subrayar|resaltar|recordar|tener en cuenta|considerar)`,
  `cabe (?:destacar|señalar|mencionar|resaltar|subrayar|recordar)`,
  `vale la pena (?:destacar|mencionar|señalar|resaltar|recordar)`,
  `hoy en día`,
  `en la actualidad`,
  `en el (?:mundo|panorama|contexto|entorno|escenario) (?:actual|digital|moderno|contemporáneo|globalizado|de hoy)`,
  `en la era (?:digital|moderna|actual|de la información|de la inteligencia artificial|de la ia)`,
  `(?:el|un) (?:dinámico|cambiante|vertiginoso) (?:panorama|mundo|entorno)`,
  `en (?:constante|continua|permanente) (?:evolución|transformación|cambio)`,
  `desempeñ\\p{L}* un (?:papel|rol) (?:crucial|fundamental|esencial|clave|central|importante|determinante|primordial|vital)`,
  `j(?:ue|u)g\\p{L}* un (?:papel|rol) (?:crucial|fundamental|esencial|clave|central|importante|determinante|primordial|vital)`,
  `no (?:solo|sólo|solamente|únicamente)`,
  `en (?:conclusión|resumen|síntesis|definitiva|suma)`,
  `para (?:concluir|resumir|finalizar)`,
  `en última instancia`,
  `sin lugar a dudas?`,
  `(?:es|resulta) (?:evidente|innegable|indudable|indiscutible) que`,
  `revolucionari[oa]s?`,
  `de vanguardia`,
  `un antes y un después`,
  `foment(?:a|an|ar|ando|ará|arán)`,
  `potenci(?:ar|an|ando|ará|arán)`,
  `(?:una|la) (?:amplia|vasta) (?:gama|variedad) de`,
  `(?:una|la) (?:infinidad|multitud|miríada|plétora) de`,
  `un sinfín de`,
  `sumerg\\p{L}* en`,
  `adentr(?:arnos|émonos|arse) en`,
  `(?:de manera|de forma) (?:eficaz|eficiente|significativa|integral|fluida|estratégica|óptima)`,
  `ecosistemas?`,
]);

const ES_HEDGING = phrases([
  `en cierta (?:medida|forma|manera)`,
  `de cierta (?:forma|manera)`,
  `de alguna (?:manera|forma)`,
  `hasta cierto punto`,
  `parece(?:n|ría|rían)? (?:indicar|sugerir|mostrar)`,
  `podría(?:n)? potencialmente`,
  `potencialmente`,
  `en (?:algunos|ciertos|determinados) (?:casos|contextos)`,
  `en (?:algunas|ciertas|determinadas) (?:situaciones|circunstancias)`,
  `(?:de manera|de forma|de modo) general`,
  `por lo general`,
  `relativamente`,
  `es posible que`,
  `se podría (?:decir|argumentar|afirmar|considerar) que`,
  `cabe la posibilidad de`,
]);

const ES_TRANSITIONS = phraseTests([
  `además`, `sin embargo`, `por otro lado`, `no obstante`, `asimismo`,
  `por lo tanto`, `por consiguiente`, `en consecuencia`, `de esta manera`,
  `de este modo`, `en este sentido`, `por ende`, `del mismo modo`,
  `por su parte`, `cabe destacar`, `es importante`,
]);

// ser + (optional -mente adverb) + past participle (-ado/-ido and inflections).
// Common adjectives with those endings that follow ser without being passive
// ("es adecuado", "es complicado") are excluded up front.
const ES_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}(?:es|son|fue|fueron|era|eran|será|serán|sería|serían|sea|sean|fuera|fueran|siendo|sido|ser)\\s+` +
    `(?:\\p{L}+mente\\s+)?` +
    `(?!(?:adecuad|complicad|delicad|apropiad|privad|sagrad|pesad|avanzad|moderad|educad|atrevid|divertid|aburrid|querid|reducid)[oa]s?${NOT_LETTER_AFTER})` +
    `(?:\\p{L}{2,}(?:ad|id)[oa]s?|` +
    `(?:escrit|descrit|hech|dich|vist|revist|puest|propuest|impuest|expuest|abiert|cubiert|descubiert|resuelt|devuelt|impres|suspens)[oa]s?)` +
    `${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── German ─────────────────────────────────────────────────────────────────
//
// The tells named on the /de landing page (lib/languages.js): «Darüber
// hinaus / Des Weiteren / Zudem» openers, «Es ist wichtig zu beachten»,
// «Zusammenfassend lässt sich sagen», «nicht nur … sondern auch», «eine
// Vielzahl von», inflated adjectives, and Nominalstil.

const DE_CLICHES = phrases([
  `es ist (?:besonders |äußerst |sehr )?(?:wichtig|entscheidend|wesentlich|unerlässlich|essenziell|essentiell) (?:zu )?(?:beachten|betonen|erwähnen|berücksichtigen|verstehen|hervorzuheben)`,
  `es (?:sei|ist) (?:darauf hingewiesen|hervorzuheben|erwähnenswert|bemerkenswert)`,
  `zusammenfassend (?:lässt sich|kann man)(?: \\p{L}+)? sagen`,
  `abschließend lässt sich`,
  `es lässt sich (?:festhalten|feststellen|sagen)`,
  `in der heutigen (?:\\p{L}+ ){0,2}(?:welt|zeit|gesellschaft|arbeitswelt|landschaft)`,
  `im (?:heutigen |digitalen |modernen )+zeitalter`,
  `in einer (?:sich )?(?:ständig|stetig|rasant|schnell) (?:wandelnden|verändernden|entwickelnden) welt`,
  `spiel\\p{L}* eine (?:entscheidende|zentrale|wichtige|wesentliche|maßgebliche|bedeutende|tragende|essenzielle|grundlegende) rolle`,
  `nicht nur`,
  `eine (?:vielzahl|fülle|vielfalt|breite palette|breite auswahl) (?:von|an)`,
  `von (?:entscheidender|zentraler|großer|essenzieller|grundlegender|elementarer) bedeutung`,
  `(?:einen|ein) (?:wertvollen|wichtigen|entscheidenden|wesentlichen) beitrag`,
  `im hinblick auf`,
  `nicht zuletzt`,
  `letztendlich`,
  `nahtlos\\p{L}*`,
  `ganzheitlich\\p{L}*`,
  `maßgeschneidert\\p{L}*`,
  `bahnbrechend\\p{L}*`,
  `game[- ]?changer`,
  `tauchen wir (?:tiefer )?(?:ein|in)`,
  // Nominalstil: the process noun plus a genitive where a person would use the verb.
  `(?:durchführung|implementierung|umsetzung|optimierung|gewährleistung|sicherstellung|bereitstellung|verbesserung|steigerung|förderung|etablierung|nutzung) (?:der|des|von|eines|einer)`,
]);

const DE_HEDGING = phrases([
  `in gewisser (?:weise|hinsicht)`,
  `gewissermaßen`,
  `bis zu einem gewissen (?:grad|punkt)`,
  `potenziell\\p{L}*`,
  `möglicherweise`,
  `unter umständen`,
  `in (?:einigen|bestimmten|manchen) (?:fällen|situationen|kontexten)`,
  `(?:scheint|scheinen) darauf hinzudeuten`,
  `tendenziell`,
  `in der regel`,
  `relativ`,
  `es ist (?:durchaus )?möglich,? dass`,
  `man könnte argumentieren`,
]);

const DE_TRANSITIONS = phraseTests([
  `darüber hinaus`, `des weiteren`, `zudem`, `außerdem`, `ferner`, `jedoch`,
  `allerdings`, `dennoch`, `nichtsdestotrotz`, `folglich`, `somit`,
  `infolgedessen`, `insbesondere`, `zusammenfassend`, `abschließend`,
  `in diesem zusammenhang`,
]);

// werden + Partizip II. German puts the participle at the end of the clause
// ("wird von den Teams genutzt"), or before werden in a subordinate clause
// ("… dass die Daten analysiert werden"), so both orders are matched within a
// sentence. Participles: ge-…-t, inseparable prefixes (be-, ver-, er-, ent-…)
// ending in -t, separable verbs (um-ge-setzt), -iert, and common strong ones
// ending in -en.
const DE_PARTICIPLE =
  `(?:(?:ab|an|auf|aus|bei|ein|fest|her|hin|los|mit|nach|um|vor|weg|zu|zurück|zusammen|dar|bereit|frei)?ge\\p{L}{2,}t|(?:be|ver|er|ent|zer|emp|miss|über|unter|hinter)\\p{L}{2,}t|\\p{L}{3,}iert|` +
  `ge(?:schrieb|geb|nomm|seh|troff|fund|zog|halt|lass|wonn|sproch|schlag|trag|wies|bot|schaff|les|schnitt)en|` +
  `(?:be|ver|er|ent|unter|über|vor|an|auf|aus|ein|ab)(?:ge)?(?:schrieb|stand|geb|nomm|trieb|hob|schied|zog|wies|schlag|les|halt)en)`;
const DE_WERDEN = `(?:wird|werden|wurde|wurden|worden|würde|würden|werde)`;
const DE_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}${DE_WERDEN}${NOT_LETTER_AFTER}[^.!?;:]{0,100}?${NOT_LETTER_BEFORE}${DE_PARTICIPLE}${NOT_LETTER_AFTER}` +
    `|${NOT_LETTER_BEFORE}${DE_PARTICIPLE}\\s+${DE_WERDEN}${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── Italian ────────────────────────────────────────────────────────────────
//
// The tells named on the /it landing page: «Inoltre / Tuttavia / In
// conclusione» openers, «è importante sottolineare che», «nel panorama
// attuale», «svolge un ruolo fondamentale», «non solo… ma anche», «un'ampia
// gamma di», and gerund chains («garantendo così»).

const IT_CLICHES = phrases([
  `(?:è|risulta) (?:molto |particolarmente |estremamente )?(?:importante|fondamentale|essenziale|cruciale|necessario|utile|interessante) (?:sottolineare|notare|evidenziare|ricordare|considerare|tenere (?:a mente|presente|conto))`,
  `va (?:sottolineato|notato|evidenziato|ricordato|detto)`,
  `vale la pena (?:di )?(?:sottolineare|notare|ricordare|menzionare|evidenziare)`,
  `nel (?:dinamico |mutevole )?(?:panorama|contesto|mondo|scenario)(?: \\p{L}+)? (?:attuale|odierno|digitale|moderno|contemporaneo)`,
  `(?:al|nel) giorno d${AP}oggi`,
  `oggigiorno`,
  `nell${AP}era (?:digitale|moderna|dell${AP}intelligenza artificiale|dell${AP}ia|dell${AP}ai)`,
  `in (?:continua|costante|rapida|perenne) (?:evoluzione|trasformazione|crescita)`,
  `(?:svolg|gioc)\\p{L}* un ruolo (?:fondamentale|cruciale|chiave|essenziale|centrale|importante|determinante|di primo piano)`,
  `non solo`,
  `in (?:conclusione|sintesi|definitiva|sostanza|ultima analisi)`,
  `per concludere`,
  `senza (?:ombra di )?dubbio`,
  `(?:un${AP}|una )(?:vasta|ampia) (?:gamma|varietà|serie) di`,
  `una (?:miriade|moltitudine|pletora) di`,
  `all${AP}avanguardia`,
  `rivoluzionari[oaie]`,
  `imprescindibil[ei]`,
  `(?:in modo|in maniera) (?:significativ[oa]|efficace|efficiente|ottimale|strategic[oa]|olistic[oa]|fluid[oa]|sinergic[oa])`,
  `ecosistem[ai]`,
  `sinergi\\p{L}*`,
  `(?:un|una) (?:vero|vera) (?:e propri[oa] )?(?:svolta|punto di svolta|game changer)`,
  `immergiamoci`,
  `(?:garantendo|permettendo|consentendo|favorendo|contribuendo) (?:così|in questo modo)`,
]);

const IT_HEDGING = phrases([
  `in (?:una )?certa (?:misura|maniera)`,
  `in un certo (?:senso|modo)`,
  `fino a un certo punto`,
  `potenzialmente`,
  `sembr\\p{L}* (?:suggerire|indicare)`,
  `in (?:alcuni|determinati|certi) (?:casi|contesti)`,
  `in (?:alcune|determinate|certe) (?:situazioni|circostanze)`,
  `generalmente`,
  `tendenzialmente`,
  `relativamente`,
  `è possibile che`,
  `si potrebbe (?:dire|sostenere|affermare|considerare)`,
]);

const IT_TRANSITIONS = phraseTests([
  `inoltre`, `tuttavia`, `pertanto`, `di conseguenza`, `in aggiunta`,
  `d${AP}altra parte`, `d${AP}altronde`, `allo stesso modo`, `in questo contesto`,
  `in tal senso`, `ciononostante`, `nonostante ciò`, `per questo motivo`,
  `in conclusione`, `è importante`,
]);

// essere / venire (+ optional "stato") + participle (-ato/-ito/-uto and
// inflections). Verbs that form their active perfect with essere ("è andato",
// "sono arrivati") and adjectives with participle endings ("è complicato")
// are excluded, as the French rule does with être.
const IT_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}(?:è|sono|era|erano|fu|furono|sarà|saranno|sarebbe|sarebbero|sia|siano|fosse|fossero|essere|viene|vengono|veniva|venivano|verrà|verranno|verrebbe|verrebbero|venga|vengano|venne|vennero)\\s+` +
    `(?:stat[oaie]\\s+)?` +
    `(?:\\p{L}+mente\\s+)?` +
    `(?!(?:stat|andat|arrivat|diventat|divenut|uscit|partit|tornat|ritornat|entrat|restat|rimast|nat|mort|cresciut|cadut|venut|riuscit|success|piaciut|sembrat|capitat|salit|sces|passat|finit|` +
    `complicat|delicat|adeguat|appropriat|privat|moderat|fortunat|esagerat|preoccupat|innamorat|abituat|sbagliat|gratuit|infinit|bagnat|stufat)[oaie]${NOT_LETTER_AFTER})` +
    `(?:\\p{L}{2,}(?:at|it|ut)[oaie]|` +
    `(?:fatt|scritt|dett|pres|mess|vist|chiest|prodott|ridott|condott|svolt|apert|offert|scelt|diffus|espost|propost|impost|compost|risolt|coinvolt|discuss|concess|promoss|sospes|compres|letto|lett)[oaie]?)` +
    `${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── Polish ─────────────────────────────────────────────────────────────────
//
// The tells named on the /pl landing page: «Ponadto / Co więcej / Jednakże /
// Podsumowując» openers, «Warto zauważyć, że», «w dzisiejszym dynamicznym
// świecie», «odgrywa kluczową rolę», «nie tylko…, ale również», «szeroki
// wachlarz», noun-heavy phrasing («dokonanie analizy», «w celu
// zapewnienia») and the zostać passive.

const PL_CLICHES = phrases([
  `warto (?:zauważyć|podkreślić|zaznaczyć|wspomnieć|pamiętać|dodać|zwrócić uwagę)`,
  `należy (?:podkreślić|zauważyć|zaznaczyć|pamiętać|zwrócić uwagę)`,
  `(?:jest|to) (?:niezwykle |niezmiernie |bardzo |szczególnie )?(?:ważne|istotne|kluczowe),? (?:aby|by|żeby)`,
  `w dzisiejszym (?:\\p{L}+ ){0,3}(?:świecie|społeczeństwie|krajobrazie)`,
  `w dzisiejszych czasach`,
  `w (?:erze|dobie) (?:cyfrowej|cyfryzacji|sztucznej inteligencji|ai|internetu|technologii)`,
  `w (?:stale|ciągle|dynamicznie|nieustannie|szybko) (?:zmieniającym|rozwijającym) się`,
  `odgryw\\p{L}* (?:kluczową|istotną|ważną|znaczącą|fundamentalną|centralną|decydującą|niebagatelną) rolę`,
  `nie tylko`,
  `podsumowując`,
  `reasumując`,
  `na zakończenie`,
  `bez wątpienia`,
  `niewątpliwie`,
  `szerok\\p{L}* (?:wachlarz|gam\\p{L}*|spektrum)`,
  `(?:niezwykle|niezmiernie) (?:ważn|istotn)\\p{L}*`,
  `w znacząc\\p{L}* (?:sposób|stopniu)`,
  `kluczow\\p{L}*`,
  `w celu (?:zapewnienia|osiągnięcia|zwiększenia|poprawy|uzyskania|maksymalizacji|optymalizacji|wzmocnienia)`,
  `dokon(?:anie|ania|aniu|ywanie|ywania|ać|uje|ują)`,
  `przeprowadzeni(?:e|a|u)`,
  `stanowi\\p{L}* (?:kluczowy|istotny|ważny|integralny|nieodłączny|fundamentalny) (?:element|aspekt|czynnik)`,
  `holistyczn\\p{L}*`,
  `kompleksow\\p{L}*`,
  `przełomow\\p{L}*`,
  `zanurz\\p{L}* się`,
]);

const PL_HEDGING = phrases([
  `w pewnym (?:stopniu|sensie)`,
  `do pewnego stopnia`,
  `potencjalnie`,
  `wydaje się,? (?:że|wskazywać)`,
  `w niektórych (?:przypadkach|sytuacjach|kontekstach)`,
  `w pewnych (?:okolicznościach|przypadkach|sytuacjach)`,
  `zazwyczaj`,
  `stosunkowo`,
  `względnie`,
  `możliwe jest,? że`,
  `można (?:by )?(?:argumentować|stwierdzić|powiedzieć|uznać),? że`,
]);

const PL_TRANSITIONS = phraseTests([
  `ponadto`, `co więcej`, `jednakże`, `niemniej jednak`, `w związku z tym`,
  `tym samym`, `dodatkowo`, `z kolei`, `w rezultacie`, `w konsekwencji`,
  `co za tym idzie`, `w tym kontekście`, `podsumowując`, `reasumując`,
  `warto`, `należy`,
]);

// zostać / być + passive participle (-any, -ony, -ęty, -ity, -yty and
// inflections, -eni for masculine-personal plurals). A few colour and mood
// adjectives with the same endings are excluded.
const PL_PASSIVE = new RegExp(
  `${NOT_LETTER_BEFORE}(?:został|została|zostało|zostali|zostały|zostanie|zostaną|zostać|zostałby|zostałaby|zostałoby|zostaliby|zostałyby|` +
    `jest|są|był|była|było|byli|były|będzie|będą|byłby|byłaby|byłoby)\\s+` +
    `(?:\\p{L}+(?:nie|ie)\\s+)?` +
    `(?!(?:zielon|czerwon|szalon|wściekł|zmęczon|zadowolon|zakochan|pijan|zdolon)\\p{L}*${NOT_LETTER_AFTER})` +
    `(?:\\p{L}{2,}(?:an|on|ęt|it|yt)(?:y|a|e|i|ych)|\\p{L}{2,}eni)` +
    `${NOT_LETTER_AFTER}`,
  "iu"
);

// ─── Per-language packs: patterns + the words shown to the reader ───────────

const PACKS = {
  en: {
    cliches: EN_CLICHES,
    hedging: EN_HEDGING,
    transitions: EN_TRANSITIONS,
    passive: EN_PASSIVE,
    tooShortLabel: "Add more text",
    verdicts: [
      "Reads as likely AI-generated",
      "Mixed signals — possibly AI-assisted",
      "Reads as likely human-written",
    ],
    signals: {
      burstiness: {
        label: "Sentence-length variation",
        hint: "Human writing mixes short and long sentences. Uniform length is the strongest AI tell.",
      },
      cliche: {
        label: "AI cliché density",
        value: (n) => `${n} found`,
        hint: '"Delve," "in today\'s world," "it\'s worth noting" and similar filler appear far more in AI text.',
      },
      transitions: {
        label: "Formal transitions",
        value: (n) => `${n} types`,
        hint: "Over-use of “furthermore,” “moreover,” “consequently” signals templated writing.",
      },
      hedging: {
        label: "Hedging language",
        value: (n) => `${n} found`,
        hint: "Vague qualifiers like “somewhat,” “potentially,” “seems to” are common in AI output.",
      },
      passive: {
        label: "Passive voice",
        value: (p) => `${p}% of sentences`,
        hint: "Heavy passive voice reads as impersonal and machine-like.",
      },
      repeats: {
        label: "Repeated sentence openers",
        hint: "Starting many sentences with the same word is a pattern humans rarely fall into.",
      },
    },
  },

  fr: {
    cliches: FR_CLICHES,
    hedging: FR_HEDGING,
    transitions: FR_TRANSITIONS,
    passive: FR_PASSIVE,
    tooShortLabel: "Ajoutez du texte",
    verdicts: [
      "Ressemble probablement à un texte généré par IA",
      "Signaux mitigés — peut-être assisté par IA",
      "Ressemble probablement à un texte écrit par un humain",
    ],
    signals: {
      burstiness: {
        label: "Variation de longueur des phrases",
        hint: "L'écriture humaine alterne phrases courtes et longues. Une longueur uniforme est le signe d'IA le plus fort.",
      },
      cliche: {
        label: "Formules typiques de l'IA",
        value: (n) => `${n} trouvée${n > 1 ? "s" : ""}`,
        hint: "« Il convient de souligner », « dans un monde en constante évolution », « joue un rôle crucial » : ces formules reviennent bien plus souvent dans les textes d'IA.",
      },
      transitions: {
        label: "Connecteurs formels",
        value: (n) => `${n} type${n > 1 ? "s" : ""}`,
        hint: "Enchaîner « De plus », « En outre », « Par ailleurs », « Cependant » trahit une écriture de modèle.",
      },
      hedging: {
        label: "Précautions de langage",
        value: (n) => `${n} trouvée${n > 1 ? "s" : ""}`,
        hint: "Les formules vagues comme « dans une certaine mesure », « potentiellement », « il semblerait que » sont fréquentes chez l'IA.",
      },
      passive: {
        label: "Voix passive",
        value: (p) => `${p} % des phrases`,
        hint: "Beaucoup de tournures passives (« est utilisé », « sont considérées ») donnent un ton impersonnel et mécanique.",
      },
      repeats: {
        label: "Débuts de phrase répétés",
        hint: "Commencer de nombreuses phrases par le même mot est un réflexe rare chez un humain, fréquent chez un modèle.",
      },
    },
  },

  pt: {
    cliches: PT_CLICHES,
    hedging: PT_HEDGING,
    transitions: PT_TRANSITIONS,
    passive: PT_PASSIVE,
    tooShortLabel: "Adicione mais texto",
    verdicts: [
      "Parece provavelmente gerado por IA",
      "Sinais mistos — possivelmente assistido por IA",
      "Parece provavelmente escrito por uma pessoa",
    ],
    signals: {
      burstiness: {
        label: "Variação no tamanho das frases",
        hint: "A escrita humana mistura frases curtas e longas. Tamanho uniforme é o sinal de IA mais forte.",
      },
      cliche: {
        label: "Fórmulas típicas de IA",
        value: (n) => `${n} encontrada${n === 1 ? "" : "s"}`,
        hint: "«Vale ressaltar que», «nos dias de hoje», «desempenha um papel fundamental»: essas fórmulas aparecem muito mais em textos de IA.",
      },
      transitions: {
        label: "Conectivos formais",
        value: (n) => `${n} tipo${n === 1 ? "" : "s"}`,
        hint: "Encadear «Além disso», «No entanto», «Por outro lado», «Dessa forma» denuncia escrita de modelo.",
      },
      hedging: {
        label: "Linguagem evasiva",
        value: (n) => `${n} encontrada${n === 1 ? "" : "s"}`,
        hint: "Qualificadores vagos como «de certa forma», «potencialmente», «parece indicar» são comuns na saída de IA.",
      },
      passive: {
        label: "Voz passiva",
        value: (p) => `${p}% das frases`,
        hint: "Muita voz passiva («é utilizado», «foram analisadas») deixa o texto impessoal e mecânico.",
      },
      repeats: {
        label: "Inícios de frase repetidos",
        hint: "Começar muitas frases com a mesma palavra é um hábito raro em pessoas e comum em modelos.",
      },
    },
  },

  es: {
    cliches: ES_CLICHES,
    hedging: ES_HEDGING,
    transitions: ES_TRANSITIONS,
    passive: ES_PASSIVE,
    tooShortLabel: "Añade más texto",
    verdicts: [
      "Parece probablemente generado por IA",
      "Señales mixtas — posiblemente asistido por IA",
      "Parece probablemente escrito por una persona",
    ],
    signals: {
      burstiness: {
        label: "Variación en la longitud de las frases",
        hint: "La escritura humana mezcla frases cortas y largas. Una longitud uniforme es la señal de IA más fuerte.",
      },
      cliche: {
        label: "Fórmulas típicas de IA",
        value: (n) => `${n} encontrada${n === 1 ? "" : "s"}`,
        hint: "«Cabe destacar que», «en el mundo actual», «desempeña un papel fundamental»: estas fórmulas aparecen mucho más en textos de IA.",
      },
      transitions: {
        label: "Conectores formales",
        value: (n) => `${n} tipo${n === 1 ? "" : "s"}`,
        hint: "Encadenar «Además», «Sin embargo», «Por otro lado», «Asimismo» delata una escritura de plantilla.",
      },
      hedging: {
        label: "Lenguaje evasivo",
        value: (n) => `${n} encontrada${n === 1 ? "" : "s"}`,
        hint: "Matices vagos como «en cierta medida», «potencialmente», «parece indicar» son comunes en los textos de IA.",
      },
      passive: {
        label: "Voz pasiva",
        value: (p) => `${p} % de las frases`,
        hint: "Mucha voz pasiva («es utilizado», «fueron analizadas») vuelve el texto impersonal y mecánico.",
      },
      repeats: {
        label: "Inicios de frase repetidos",
        hint: "Empezar muchas frases con la misma palabra es un hábito raro en personas y frecuente en modelos.",
      },
    },
  },

  de: {
    cliches: DE_CLICHES,
    hedging: DE_HEDGING,
    transitions: DE_TRANSITIONS,
    passive: DE_PASSIVE,
    tooShortLabel: "Mehr Text hinzufügen",
    verdicts: [
      "Wirkt wahrscheinlich KI-generiert",
      "Gemischte Signale — möglicherweise KI-unterstützt",
      "Wirkt wahrscheinlich von einem Menschen geschrieben",
    ],
    signals: {
      burstiness: {
        label: "Variation der Satzlänge",
        hint: "Menschen mischen kurze und lange Sätze. Gleichmäßige Satzlängen sind das stärkste KI-Signal.",
      },
      cliche: {
        label: "Typische KI-Floskeln",
        value: (n) => `${n} gefunden`,
        hint: "„Es ist wichtig zu beachten“, „in der heutigen Zeit“, „spielt eine entscheidende Rolle“: Diese Floskeln kommen in KI-Texten weit häufiger vor.",
      },
      transitions: {
        label: "Formelle Übergänge",
        value: (n) => `${n} ${n === 1 ? "Art" : "Arten"}`,
        hint: "„Darüber hinaus“, „Des Weiteren“, „Zudem“, „Folglich“ in Serie wirken wie ein Text aus dem Baukasten.",
      },
      hedging: {
        label: "Ausweichende Formulierungen",
        value: (n) => `${n} gefunden`,
        hint: "Vage Einschränkungen wie „in gewisser Weise“, „potenziell“, „unter Umständen“ sind in KI-Texten häufig.",
      },
      passive: {
        label: "Passiv",
        value: (p) => `${p} % der Sätze`,
        hint: "Viel Passiv („wird genutzt“, „wurden analysiert“) macht einen Text unpersönlich und hölzern.",
      },
      repeats: {
        label: "Wiederholte Satzanfänge",
        hint: "Viele Sätze mit demselben Wort zu beginnen, ist bei Menschen selten und bei Modellen häufig.",
      },
    },
  },

  it: {
    cliches: IT_CLICHES,
    hedging: IT_HEDGING,
    transitions: IT_TRANSITIONS,
    passive: IT_PASSIVE,
    tooShortLabel: "Aggiungi altro testo",
    verdicts: [
      "Sembra probabilmente generato dall'AI",
      "Segnali misti — forse scritto con l'aiuto dell'AI",
      "Sembra probabilmente scritto da una persona",
    ],
    signals: {
      burstiness: {
        label: "Variazione nella lunghezza delle frasi",
        hint: "Le persone alternano frasi brevi e lunghe. Una lunghezza uniforme è il segnale di AI più forte.",
      },
      cliche: {
        label: "Formule tipiche dell'AI",
        value: (n) => `${n} trovat${n === 1 ? "a" : "e"}`,
        hint: "«È importante sottolineare che», «nel panorama attuale», «svolge un ruolo fondamentale»: formule molto più frequenti nei testi dell'AI.",
      },
      transitions: {
        label: "Connettivi formali",
        value: (n) => `${n} tip${n === 1 ? "o" : "i"}`,
        hint: "«Inoltre», «Tuttavia», «Pertanto», «D'altra parte» in serie danno al testo un'aria da modulo prestampato.",
      },
      hedging: {
        label: "Linguaggio evasivo",
        value: (n) => `${n} trovat${n === 1 ? "o" : "i"}`,
        hint: "Riserve vaghe come «in una certa misura», «potenzialmente», «sembra suggerire» sono frequenti nei testi dell'AI.",
      },
      passive: {
        label: "Forma passiva",
        value: (p) => `${p}% delle frasi`,
        hint: "Molto passivo («viene utilizzato», «sono state adottate») rende il testo impersonale e burocratico.",
      },
      repeats: {
        label: "Inizi di frase ripetuti",
        hint: "Iniziare molte frasi con la stessa parola è un'abitudine rara nelle persone e frequente nei modelli.",
      },
    },
  },

  pl: {
    cliches: PL_CLICHES,
    hedging: PL_HEDGING,
    transitions: PL_TRANSITIONS,
    passive: PL_PASSIVE,
    tooShortLabel: "Dodaj więcej tekstu",
    verdicts: [
      "Prawdopodobnie wygenerowany przez AI",
      "Mieszane sygnały — możliwe wsparcie AI",
      "Prawdopodobnie napisany przez człowieka",
    ],
    signals: {
      burstiness: {
        label: "Zróżnicowanie długości zdań",
        hint: "Ludzie przeplatają zdania krótkie i długie. Jednakowa długość zdań to najsilniejszy sygnał AI.",
      },
      cliche: {
        label: "Typowe formułki AI",
        value: (n) => `znaleziono: ${n}`,
        hint: "„Warto zauważyć, że”, „w dzisiejszym dynamicznym świecie”, „odgrywa kluczową rolę”: te formułki są znacznie częstsze w tekstach AI.",
      },
      transitions: {
        label: "Formalne spójniki",
        value: (n) => `rodzaje: ${n}`,
        hint: "„Ponadto”, „Co więcej”, „Jednakże”, „W związku z tym” jeden po drugim sprawiają, że tekst wygląda na złożony z szablonu.",
      },
      hedging: {
        label: "Asekuracyjne sformułowania",
        value: (n) => `znaleziono: ${n}`,
        hint: "Mgliste zastrzeżenia, takie jak „w pewnym stopniu”, „potencjalnie”, „wydaje się, że”, są częste w tekstach AI.",
      },
      passive: {
        label: "Strona bierna",
        value: (p) => `${p}% zdań`,
        hint: "Dużo strony biernej („został opracowany”, „zostały wdrożone”) sprawia, że tekst brzmi bezosobowo i urzędowo.",
      },
      repeats: {
        label: "Powtarzające się początki zdań",
        hint: "Zaczynanie wielu zdań od tego samego słowa jest rzadkie u ludzi i częste u modeli.",
      },
    },
  },
};

/** Languages the scorer has word lists for. */
export const SCORER_LANGS = Object.keys(PACKS);

const MIN_WORDS = 40; // below this the score is statistically meaningless

// ─── Helpers ────────────────────────────────────────────────────────────────

function splitSentences(text) {
  const raw = text.match(/[^.!?]+[.!?]+["']?/g) ?? [];
  return raw.map((s) => s.trim()).filter((s) => s.length > 0);
}

function countMatches(text, patterns) {
  let total = 0;
  for (const pattern of patterns) {
    const m = text.match(pattern); // String.match with /g is stateless across calls
    total += m ? m.length : 0;
  }
  return total;
}

/** Burstiness = (std − mean) / (std + mean). Low/negative = uniform = AI-like. */
function calculateBurstiness(wordCounts) {
  if (wordCounts.length < 2) return 0;
  const mean = wordCounts.reduce((a, b) => a + b, 0) / wordCounts.length;
  const variance =
    wordCounts.reduce((sum, c) => sum + (c - mean) ** 2, 0) / wordCounts.length;
  const std = Math.sqrt(variance);
  if (std + mean === 0) return 0;
  return parseFloat(((std - mean) / (std + mean)).toFixed(2));
}

function clamp01(n) {
  return Math.max(0, Math.min(1, n));
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * @param {string} text
 * @param {"en" | "fr" | "pt" | "es" | "de" | "it" | "pl"} [lang] which word lists and labels to use (default "en")
 * @returns {{
 *   score: number|null,
 *   label: string,
 *   tooShort: boolean,
 *   wordCount: number,
 *   sentenceCount: number,
 *   signals: Array<{ key: string, label: string, value: string, strength: number, weight: number, hint: string }>
 * }}
 */
export function scoreText(text, lang = "en") {
  const pack = PACKS[lang] ?? PACKS.en;
  const clean = (text || "").trim();
  const words = clean.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = words.length;
  const sentences = splitSentences(clean);
  const sentenceCount = sentences.length;

  if (wordCount < MIN_WORDS) {
    return {
      score: null,
      label: pack.tooShortLabel,
      tooShort: true,
      wordCount,
      sentenceCount,
      signals: [],
    };
  }

  const wordCounts = sentences.map(
    (s) => s.split(/\s+/).filter((w) => w.length > 0).length
  );
  const burstiness = calculateBurstiness(wordCounts);

  // Per-100-word densities so the score is length-independent.
  const per100 = wordCount / 100;
  const clicheCount = countMatches(clean, pack.cliches);
  const hedgingCount = countMatches(clean, pack.hedging);
  const clicheDensity = clicheCount / per100;
  const hedgingDensity = hedgingCount / per100;

  const passiveCount = sentences.filter((s) => pack.passive.test(s)).length;
  const passiveRatio = sentenceCount > 0 ? passiveCount / sentenceCount : 0;

  const transitionsFound = pack.transitions.filter((re) => re.test(clean)).length;
  const transitionDensity = transitionsFound / per100;

  // Repeated sentence openers (AI tends to reuse the same first word).
  // \p{L} rather than a-z so "Évidemment" and "Além" count as words.
  const startCounts = new Map();
  for (const s of sentences) {
    const w = s.split(/\s+/)[0]?.toLowerCase().replace(/[^\p{L}]/gu, "");
    if (w && w.length > 1) startCounts.set(w, (startCounts.get(w) ?? 0) + 1);
  }
  const repeatedStarts = [...startCounts.values()].reduce(
    (sum, n) => sum + (n > 1 ? n - 1 : 0),
    0
  );
  const repeatedStartRatio = sentenceCount > 0 ? repeatedStarts / sentenceCount : 0;

  const t = pack.signals;

  // Each signal → strength in [0,1] toward "AI-like", times its weight.
  const signals = [
    {
      key: "burstiness",
      label: t.burstiness.label,
      value: burstiness.toFixed(2),
      strength: clamp01((0.2 - burstiness) / 0.6),
      weight: 35,
      hint: t.burstiness.hint,
    },
    {
      key: "cliche",
      label: t.cliche.label,
      value: t.cliche.value(clicheCount),
      strength: clamp01(clicheDensity / 2),
      weight: 20,
      hint: t.cliche.hint,
    },
    {
      key: "transitions",
      label: t.transitions.label,
      value: t.transitions.value(transitionsFound),
      strength: clamp01(transitionDensity / 1.5),
      weight: 15,
      hint: t.transitions.hint,
    },
    {
      key: "hedging",
      label: t.hedging.label,
      value: t.hedging.value(hedgingCount),
      strength: clamp01(hedgingDensity / 1.5),
      weight: 12,
      hint: t.hedging.hint,
    },
    {
      key: "passive",
      label: t.passive.label,
      value: t.passive.value(Math.round(passiveRatio * 100)),
      strength: clamp01(passiveRatio / 0.4),
      weight: 10,
      hint: t.passive.hint,
    },
    {
      key: "repeats",
      label: t.repeats.label,
      value: `${repeatedStarts}`,
      strength: clamp01(repeatedStartRatio / 0.3),
      weight: 8,
      hint: t.repeats.hint,
    },
  ];

  const score = Math.round(
    signals.reduce((sum, s) => sum + s.strength * s.weight, 0)
  );

  const [likelyAi, mixed, likelyHuman] = pack.verdicts;
  let label;
  if (score >= 70) label = likelyAi;
  else if (score >= 40) label = mixed;
  else label = likelyHuman;

  return {
    score,
    label,
    tooShort: false,
    wordCount,
    sentenceCount,
    signals,
  };
}
