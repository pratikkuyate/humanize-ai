/**
 * Client-safe heuristic "AI-likeness" scorer.
 *
 * Pure JavaScript — no server/Node dependencies — so it runs entirely in the
 * browser. The English signal definitions (clichés, hedging, passive voice,
 * formal transitions, burstiness math) are reused from the Stage 1 humanizer
 * engine in lib/stage1Processor.js, extracted here as standalone pure
 * functions.
 *
 * Languages: English ("en", the default), French ("fr"), Portuguese ("pt")
 * and Spanish ("es").
 * Sentence-length variation and repeated openers are language-neutral; the
 * cliché, hedging, transition and passive-voice signals need a word list per
 * language, because a French text scored against English phrases would come
 * out "human" no matter how it was written. The French, Portuguese and
 * Spanish lists name the same tells as the /fr, /pt and /es landing pages
 * (lib/languages.js).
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
// French, Portuguese and Spanish patterns use Unicode letter classes instead. A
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
 * @param {"en" | "fr" | "pt" | "es"} [lang] which word lists and labels to use (default "en")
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
