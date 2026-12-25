/**
 * Interface text for the humanizer tool (components/HumanizerTool.jsx and the
 * form, output, loading and stats parts inside it), one entry per language
 * page: English, Spanish, French, Portuguese (Brazilian), German, Italian
 * and Polish.
 *
 * The language comes from the page, not the browser: /es renders Spanish and
 * the homepage English, on the server, so search engines and visitors see the
 * page in one language. The paywall is separate (lib/paywallText.js) and also
 * follows the browser's language on English pages.
 *
 * Tone matches lib/paywallText.js: "tú"/"du"/"você"/"tu"/"ty" in Spanish,
 * German, Portuguese, Italian and Polish; "vous" in French.
 *
 * Sample texts are deliberately AI-sounding (stock phrases, even rhythm,
 * formulaic transitions) so "Try a sample" shows a clear before and after.
 * The humanizer rewrites in the language it is given.
 *
 * Adding a string: add it to every language. A missing key falls back to
 * English (see getHumanizerUi).
 */

export const HUMANIZER_LANGS = ["en", "es", "fr", "pt", "de", "it", "pl"];

const en = {
  // Input card
  inputTitle: "AI Generated Content",
  trySample: "Try a sample",
  shortcut: "Ctrl+Enter to submit",
  placeholder: "Paste your AI-generated content here...",
  words: "words",
  chars: "chars",
  submit: "Humanize Content",
  submitting: "Humanizing...",
  tooShort: (min) => `Please enter at least ${min} characters.`,
  overChars: (max) =>
    `A single run can take up to ${max} characters. Split the document into parts and humanize each one.`,
  longDocument:
    "Long document: it is processed in sections and can take a few minutes. Keep this tab open until it finishes.",

  // Errors shown in place of the API's English message on other languages
  errorNetwork: "Network error. Please check your connection and try again.",
  errorBusy: "The AI service is busy right now. Please try again in a few seconds.",
  errorGeneric: "Something went wrong while processing your content. Please try again.",

  // Output card
  outputTitle: "Humanized Content",
  copy: "Copy",
  copied: "Copied!",
  copyTitle: "Copy to clipboard",
  clear: "Clear",
  clearTitle: "Clear output",
  emptyTitle: "Your humanized content will appear here",
  emptyBefore: "Paste AI-generated text on the left and click ",
  emptyAfter: " to begin.",

  // Loading
  humanizing: "Humanizing your content...",
  humanizingLong: "Humanizing a long document...",
  pipeline: "Running 3-stage rewrite pipeline",
  longSections: (words, sections) => `${words} words, processed in about ${sections} sections`,
  longNote:
    "This can take a few minutes. Keep this tab open — your result will appear here when every section is done.",
  slowNote: "Taking a little longer than usual. Still working — no need to resubmit.",
  elapsed: (time) => `Elapsed ${time}`,

  // Stats panel
  statsTitle: "Stage 1 Analysis",
  sentences: "Sentences",
  sentencesDesc: "Total sentence count",
  avgLength: "Avg. Length",
  avgLengthDesc: "Average words per sentence",
  burstiness: "Burstiness",
  burstinessDesc: "Sentence-length rhythm score",
  burstLabels: { excellent: "Excellent", good: "Good", moderate: "Moderate", uniform: "Uniform" },
  overused: "Overused words detected:",

  // Chips under the tool
  features: [
    "Sentence variety",
    "Natural flow",
    "Tone improvement",
    "Repetition removal",
    "Rhythm & pacing",
    "Editorial polish",
  ],

  samples: [
    `In today's fast-paced digital landscape, remote work has become increasingly prevalent across numerous industries. It is important to note that effective time management plays a crucial role in maximizing productivity. Furthermore, leveraging the right tools can significantly enhance collaboration among team members. By establishing clear boundaries and maintaining a structured routine, individuals can navigate the challenges of working from home. In conclusion, remote work offers a multitude of benefits, provided that one implements the appropriate strategies to stay focused and engaged.`,

    `Search engine optimization is a fundamental component of any successful digital marketing strategy. In order to improve your website's visibility, it is essential to focus on creating high-quality, relevant content that resonates with your target audience. Additionally, optimizing your meta tags, headings, and keywords can greatly impact your search rankings. Moreover, building a robust network of backlinks serves to establish authority and credibility. Ultimately, a comprehensive SEO approach will drive organic traffic and foster long-term growth for your online presence.`,

    `Maintaining a healthy lifestyle is of paramount importance in our modern society. It is widely acknowledged that regular physical activity, combined with a balanced diet, contributes significantly to overall well-being. Furthermore, adequate sleep and effective stress management are crucial factors that should not be overlooked. By making conscious choices and adopting sustainable habits, individuals can enhance their quality of life. In essence, prioritizing one's health is an investment that yields invaluable returns in the long run.`,
  ],
};

const es = {
  inputTitle: "Texto generado por IA",
  trySample: "Probar un ejemplo",
  shortcut: "Ctrl+Enter para enviar",
  placeholder: "Pega aquí tu texto generado por IA...",
  words: "palabras",
  chars: "caracteres",
  submit: "Humanizar texto",
  submitting: "Humanizando...",
  tooShort: (min) => `Escribe al menos ${min} caracteres.`,
  overChars: (max) =>
    `Cada uso admite hasta ${max} caracteres. Divide el documento en partes y humaniza cada una.`,
  longDocument:
    "Documento largo: se procesa por secciones y puede tardar unos minutos. Mantén esta pestaña abierta hasta que termine.",

  errorNetwork: "Error de conexión. Revisa tu conexión e inténtalo de nuevo.",
  errorBusy: "El servicio de IA está ocupado en este momento. Inténtalo de nuevo en unos segundos.",
  errorGeneric: "Algo salió mal al procesar tu texto. Inténtalo de nuevo.",

  outputTitle: "Texto humanizado",
  copy: "Copiar",
  copied: "¡Copiado!",
  copyTitle: "Copiar al portapapeles",
  clear: "Borrar",
  clearTitle: "Borrar el resultado",
  emptyTitle: "Tu texto humanizado aparecerá aquí",
  emptyBefore: "Pega el texto generado por IA a la izquierda y haz clic en ",
  emptyAfter: " para empezar.",

  humanizing: "Humanizando tu texto...",
  humanizingLong: "Humanizando un documento largo...",
  pipeline: "Reescritura en 3 etapas en curso",
  longSections: (words, sections) => `${words} palabras, procesadas en unas ${sections} secciones`,
  longNote:
    "Puede tardar unos minutos. Mantén esta pestaña abierta: el resultado aparecerá aquí cuando terminen todas las secciones.",
  slowNote: "Está tardando un poco más de lo normal. Sigue en marcha, no hace falta volver a enviarlo.",
  elapsed: (time) => `Tiempo transcurrido ${time}`,

  statsTitle: "Análisis de la etapa 1",
  sentences: "Frases",
  sentencesDesc: "Número total de frases",
  avgLength: "Long. media",
  avgLengthDesc: "Media de palabras por frase",
  burstiness: "Variación",
  burstinessDesc: "Ritmo en la longitud de las frases",
  burstLabels: { excellent: "Excelente", good: "Buena", moderate: "Moderada", uniform: "Uniforme" },
  overused: "Palabras repetidas en exceso:",

  features: [
    "Frases variadas",
    "Fluidez natural",
    "Mejor tono",
    "Sin repeticiones",
    "Ritmo y cadencia",
    "Pulido editorial",
  ],

  samples: [
    `En el dinámico panorama digital actual, el teletrabajo se ha vuelto cada vez más frecuente en numerosos sectores. Es importante destacar que una gestión eficaz del tiempo desempeña un papel fundamental para maximizar la productividad. Además, aprovechar las herramientas adecuadas puede mejorar significativamente la colaboración entre los miembros del equipo. Al establecer límites claros y mantener una rutina estructurada, las personas pueden afrontar los desafíos de trabajar desde casa. En conclusión, el teletrabajo ofrece una multitud de beneficios, siempre que se implementen las estrategias adecuadas para mantener la concentración y el compromiso.`,

    `El posicionamiento en buscadores es un componente fundamental de cualquier estrategia de marketing digital exitosa. Para mejorar la visibilidad de tu sitio web, es esencial centrarse en crear contenido relevante y de alta calidad que conecte con tu público objetivo. Asimismo, optimizar las metaetiquetas, los encabezados y las palabras clave puede influir enormemente en tu posicionamiento. Por otro lado, construir una sólida red de enlaces entrantes permite consolidar la autoridad y la credibilidad. En definitiva, un enfoque SEO integral impulsará el tráfico orgánico y favorecerá el crecimiento a largo plazo de tu presencia en línea.`,

    `Mantener un estilo de vida saludable es de vital importancia en nuestra sociedad moderna. Es ampliamente reconocido que la actividad física regular, combinada con una dieta equilibrada, contribuye de manera significativa al bienestar general. Además, un descanso adecuado y una gestión eficaz del estrés son factores cruciales que no deben pasarse por alto. Al tomar decisiones conscientes y adoptar hábitos sostenibles, las personas pueden mejorar su calidad de vida. En esencia, priorizar la salud es una inversión que genera beneficios incalculables a largo plazo.`,
  ],
};

const fr = {
  inputTitle: "Texte généré par l'IA",
  trySample: "Essayer un exemple",
  shortcut: "Ctrl+Entrée pour envoyer",
  placeholder: "Collez ici votre texte généré par l'IA...",
  words: "mots",
  chars: "caractères",
  submit: "Humaniser le texte",
  submitting: "Humanisation...",
  tooShort: (min) => `Saisissez au moins ${min} caractères.`,
  overChars: (max) =>
    `Un passage accepte jusqu'à ${max} caractères. Découpez le document en parties et humanisez-les une par une.`,
  longDocument:
    "Document long : il est traité par sections et peut prendre quelques minutes. Gardez cet onglet ouvert jusqu'à la fin.",

  errorNetwork: "Erreur réseau. Vérifiez votre connexion et réessayez.",
  errorBusy: "Le service d'IA est très sollicité en ce moment. Réessayez dans quelques secondes.",
  errorGeneric: "Une erreur est survenue pendant le traitement de votre texte. Veuillez réessayer.",

  outputTitle: "Texte humanisé",
  copy: "Copier",
  copied: "Copié !",
  copyTitle: "Copier dans le presse-papiers",
  clear: "Effacer",
  clearTitle: "Effacer le résultat",
  emptyTitle: "Votre texte humanisé apparaîtra ici",
  emptyBefore: "Collez un texte généré par l'IA à gauche et cliquez sur ",
  emptyAfter: " pour commencer.",

  humanizing: "Humanisation de votre texte...",
  humanizingLong: "Humanisation d'un long document...",
  pipeline: "Réécriture en 3 étapes en cours",
  longSections: (words, sections) => `${words} mots, traités en environ ${sections} sections`,
  longNote:
    "Cela peut prendre quelques minutes. Gardez cet onglet ouvert : le résultat apparaîtra ici une fois toutes les sections terminées.",
  slowNote: "Un peu plus long que d'habitude. Le traitement continue, inutile de renvoyer le texte.",
  elapsed: (time) => `Temps écoulé ${time}`,

  statsTitle: "Analyse de l'étape 1",
  sentences: "Phrases",
  sentencesDesc: "Nombre total de phrases",
  avgLength: "Long. moyenne",
  avgLengthDesc: "Nombre moyen de mots par phrase",
  burstiness: "Variation",
  burstinessDesc: "Rythme de la longueur des phrases",
  burstLabels: { excellent: "Excellente", good: "Bonne", moderate: "Moyenne", uniform: "Uniforme" },
  overused: "Mots trop répétés :",

  features: [
    "Phrases variées",
    "Fluidité naturelle",
    "Ton amélioré",
    "Répétitions supprimées",
    "Rythme et cadence",
    "Finition éditoriale",
  ],

  samples: [
    `Dans le paysage numérique en constante évolution d'aujourd'hui, le télétravail est devenu de plus en plus répandu dans de nombreux secteurs. Il est important de souligner qu'une gestion efficace du temps joue un rôle crucial dans l'optimisation de la productivité. De plus, l'utilisation des bons outils peut considérablement renforcer la collaboration entre les membres d'une équipe. En établissant des limites claires et en maintenant une routine structurée, chacun peut relever les défis du travail à domicile. En conclusion, le télétravail offre une multitude d'avantages, à condition de mettre en œuvre les stratégies appropriées pour rester concentré et impliqué.`,

    `Le référencement naturel constitue un élément fondamental de toute stratégie de marketing digital réussie. Afin d'améliorer la visibilité de votre site web, il est essentiel de vous concentrer sur la création de contenus pertinents et de haute qualité qui trouvent un écho auprès de votre public cible. Par ailleurs, l'optimisation des balises meta, des titres et des mots-clés peut avoir un impact considérable sur votre positionnement. En outre, la construction d'un solide réseau de liens entrants permet d'asseoir votre autorité et votre crédibilité. En définitive, une approche SEO globale générera du trafic organique et favorisera une croissance durable de votre présence en ligne.`,

    `Adopter un mode de vie sain revêt une importance capitale dans notre société moderne. Il est largement reconnu que la pratique régulière d'une activité physique, associée à une alimentation équilibrée, contribue de manière significative au bien-être général. De plus, un sommeil suffisant et une gestion efficace du stress sont des facteurs essentiels qu'il convient de ne pas négliger. En faisant des choix conscients et en adoptant des habitudes durables, chacun peut améliorer sa qualité de vie. En somme, prendre soin de sa santé est un investissement qui offre des bénéfices inestimables sur le long terme.`,
  ],
};

const pt = {
  inputTitle: "Texto gerado por IA",
  trySample: "Testar um exemplo",
  shortcut: "Ctrl+Enter para enviar",
  placeholder: "Cole aqui o seu texto gerado por IA...",
  words: "palavras",
  chars: "caracteres",
  submit: "Humanizar texto",
  submitting: "Humanizando...",
  tooShort: (min) => `Digite pelo menos ${min} caracteres.`,
  overChars: (max) =>
    `Cada uso aceita até ${max} caracteres. Divida o documento em partes e humanize cada uma.`,
  longDocument:
    "Documento longo: ele é processado em seções e pode levar alguns minutos. Mantenha esta aba aberta até terminar.",

  errorNetwork: "Erro de rede. Verifique sua conexão e tente novamente.",
  errorBusy: "O serviço de IA está ocupado agora. Tente novamente em alguns segundos.",
  errorGeneric: "Algo deu errado ao processar o seu texto. Tente novamente.",

  outputTitle: "Texto humanizado",
  copy: "Copiar",
  copied: "Copiado!",
  copyTitle: "Copiar para a área de transferência",
  clear: "Limpar",
  clearTitle: "Limpar o resultado",
  emptyTitle: "O seu texto humanizado vai aparecer aqui",
  emptyBefore: "Cole o texto gerado por IA à esquerda e clique em ",
  emptyAfter: " para começar.",

  humanizing: "Humanizando o seu texto...",
  humanizingLong: "Humanizando um documento longo...",
  pipeline: "Reescrita em 3 etapas em andamento",
  longSections: (words, sections) => `${words} palavras, processadas em cerca de ${sections} seções`,
  longNote:
    "Isso pode levar alguns minutos. Mantenha esta aba aberta: o resultado vai aparecer aqui quando todas as seções terminarem.",
  slowNote: "Está demorando um pouco mais que o normal. Continua processando, não precisa enviar de novo.",
  elapsed: (time) => `Tempo decorrido ${time}`,

  statsTitle: "Análise da etapa 1",
  sentences: "Frases",
  sentencesDesc: "Número total de frases",
  avgLength: "Tam. médio",
  avgLengthDesc: "Média de palavras por frase",
  burstiness: "Variação",
  burstinessDesc: "Ritmo no tamanho das frases",
  burstLabels: { excellent: "Excelente", good: "Boa", moderate: "Moderada", uniform: "Uniforme" },
  overused: "Palavras repetidas em excesso:",

  features: [
    "Frases variadas",
    "Fluidez natural",
    "Tom aprimorado",
    "Sem repetições",
    "Ritmo e cadência",
    "Acabamento editorial",
  ],

  samples: [
    `No dinâmico cenário digital atual, o trabalho remoto tornou-se cada vez mais comum em diversos setores. É importante ressaltar que uma gestão eficaz do tempo desempenha um papel crucial para maximizar a produtividade. Além disso, utilizar as ferramentas certas pode melhorar significativamente a colaboração entre os membros da equipe. Ao estabelecer limites claros e manter uma rotina estruturada, as pessoas conseguem enfrentar os desafios de trabalhar em casa. Em suma, o trabalho remoto oferece uma infinidade de benefícios, desde que sejam aplicadas as estratégias adequadas para manter o foco e o engajamento.`,

    `A otimização para mecanismos de busca é um componente fundamental de qualquer estratégia de marketing digital bem-sucedida. Para melhorar a visibilidade do seu site, é essencial focar na criação de conteúdo relevante e de alta qualidade que se conecte com o seu público-alvo. Além disso, otimizar as meta tags, os títulos e as palavras-chave pode impactar enormemente o seu posicionamento. Ademais, construir uma rede sólida de backlinks contribui para estabelecer autoridade e credibilidade. Em última análise, uma abordagem de SEO abrangente vai gerar tráfego orgânico e promover o crescimento a longo prazo da sua presença online.`,

    `Manter um estilo de vida saudável é de suma importância na sociedade moderna. É amplamente reconhecido que a prática regular de atividade física, aliada a uma alimentação equilibrada, contribui de forma significativa para o bem-estar geral. Além disso, um sono adequado e uma gestão eficaz do estresse são fatores cruciais que não devem ser negligenciados. Ao fazer escolhas conscientes e adotar hábitos sustentáveis, as pessoas podem melhorar sua qualidade de vida. Em essência, priorizar a saúde é um investimento que traz retornos inestimáveis a longo prazo.`,
  ],
};

const de = {
  inputTitle: "KI-generierter Text",
  trySample: "Beispiel ausprobieren",
  shortcut: "Strg+Enter zum Senden",
  placeholder: "Füge hier deinen KI-generierten Text ein...",
  words: "Wörter",
  chars: "Zeichen",
  submit: "Text vermenschlichen",
  submitting: "Wird umgeschrieben...",
  tooShort: (min) => `Bitte gib mindestens ${min} Zeichen ein.`,
  overChars: (max) =>
    `Ein Durchlauf verarbeitet bis zu ${max} Zeichen. Teile das Dokument auf und bearbeite jeden Teil einzeln.`,
  longDocument:
    "Langes Dokument: Es wird in Abschnitten verarbeitet und kann einige Minuten dauern. Lass diesen Tab bis zum Ende geöffnet.",

  errorNetwork: "Netzwerkfehler. Prüfe deine Verbindung und versuche es erneut.",
  errorBusy: "Der KI-Dienst ist gerade ausgelastet. Versuche es in ein paar Sekunden erneut.",
  errorGeneric: "Beim Verarbeiten deines Textes ist etwas schiefgelaufen. Bitte versuche es erneut.",

  outputTitle: "Vermenschlichter Text",
  copy: "Kopieren",
  copied: "Kopiert!",
  copyTitle: "In die Zwischenablage kopieren",
  clear: "Löschen",
  clearTitle: "Ergebnis löschen",
  emptyTitle: "Dein umgeschriebener Text erscheint hier",
  emptyBefore: "Füge links einen KI-Text ein und klicke auf ",
  emptyAfter: ", um zu starten.",

  humanizing: "Dein Text wird umgeschrieben...",
  humanizingLong: "Ein langes Dokument wird umgeschrieben...",
  pipeline: "Umschreiben in 3 Schritten läuft",
  longSections: (words, sections) => `${words} Wörter, verarbeitet in etwa ${sections} Abschnitten`,
  longNote:
    "Das kann einige Minuten dauern. Lass diesen Tab geöffnet – dein Ergebnis erscheint hier, sobald alle Abschnitte fertig sind.",
  slowNote: "Dauert etwas länger als üblich. Läuft noch – du musst nichts erneut senden.",
  elapsed: (time) => `Vergangen ${time}`,

  statsTitle: "Analyse Schritt 1",
  sentences: "Sätze",
  sentencesDesc: "Gesamtzahl der Sätze",
  avgLength: "Ø Länge",
  avgLengthDesc: "Durchschnittliche Wörter pro Satz",
  burstiness: "Variation",
  burstinessDesc: "Rhythmus der Satzlängen",
  burstLabels: { excellent: "Sehr gut", good: "Gut", moderate: "Mittel", uniform: "Gleichförmig" },
  overused: "Zu oft verwendete Wörter:",

  features: [
    "Abwechslungsreiche Sätze",
    "Natürlicher Lesefluss",
    "Besserer Ton",
    "Keine Wiederholungen",
    "Rhythmus & Tempo",
    "Redaktioneller Feinschliff",
  ],

  samples: [
    `In der heutigen schnelllebigen digitalen Landschaft hat sich Remote-Arbeit in zahlreichen Branchen zunehmend etabliert. Es ist wichtig zu beachten, dass ein effektives Zeitmanagement eine entscheidende Rolle bei der Maximierung der Produktivität spielt. Darüber hinaus kann der Einsatz der richtigen Tools die Zusammenarbeit zwischen Teammitgliedern erheblich verbessern. Durch klare Grenzen und eine strukturierte Routine können Einzelpersonen die Herausforderungen des Homeoffice meistern. Zusammenfassend lässt sich sagen, dass Remote-Arbeit eine Vielzahl von Vorteilen bietet, sofern man die geeigneten Strategien umsetzt, um konzentriert und engagiert zu bleiben.`,

    `Suchmaschinenoptimierung ist ein grundlegender Bestandteil jeder erfolgreichen digitalen Marketingstrategie. Um die Sichtbarkeit deiner Website zu verbessern, ist es unerlässlich, sich auf die Erstellung hochwertiger, relevanter Inhalte zu konzentrieren, die bei deiner Zielgruppe Anklang finden. Zudem kann die Optimierung von Meta-Tags, Überschriften und Keywords deine Platzierungen maßgeblich beeinflussen. Darüber hinaus trägt der Aufbau eines soliden Backlink-Netzwerks dazu bei, Autorität und Glaubwürdigkeit zu etablieren. Letztendlich wird ein ganzheitlicher SEO-Ansatz organischen Traffic generieren und das langfristige Wachstum deiner Online-Präsenz fördern.`,

    `Ein gesunder Lebensstil ist in unserer modernen Gesellschaft von größter Bedeutung. Es ist allgemein anerkannt, dass regelmäßige körperliche Aktivität in Kombination mit einer ausgewogenen Ernährung wesentlich zum allgemeinen Wohlbefinden beiträgt. Darüber hinaus sind ausreichender Schlaf und ein effektives Stressmanagement entscheidende Faktoren, die nicht vernachlässigt werden sollten. Durch bewusste Entscheidungen und nachhaltige Gewohnheiten können Menschen ihre Lebensqualität verbessern. Im Wesentlichen ist die Priorisierung der eigenen Gesundheit eine Investition, die sich langfristig in unschätzbarem Maße auszahlt.`,
  ],
};

const it = {
  inputTitle: "Testo generato dall'AI",
  trySample: "Prova un esempio",
  shortcut: "Ctrl+Invio per inviare",
  placeholder: "Incolla qui il tuo testo generato dall'AI...",
  words: "parole",
  chars: "caratteri",
  submit: "Umanizza il testo",
  submitting: "Umanizzazione...",
  tooShort: (min) => `Scrivi almeno ${min} caratteri.`,
  overChars: (max) =>
    `Ogni invio accetta fino a ${max} caratteri. Dividi il documento in parti e umanizzale una alla volta.`,
  longDocument:
    "Documento lungo: viene elaborato per sezioni e può richiedere qualche minuto. Tieni aperta questa scheda finché non ha finito.",

  errorNetwork: "Errore di connessione. Controlla la connessione e riprova.",
  errorBusy: "Il servizio AI è occupato in questo momento. Riprova tra qualche secondo.",
  errorGeneric: "Qualcosa è andato storto durante l'elaborazione del testo. Riprova.",

  outputTitle: "Testo umanizzato",
  copy: "Copia",
  copied: "Copiato!",
  copyTitle: "Copia negli appunti",
  clear: "Cancella",
  clearTitle: "Cancella il risultato",
  emptyTitle: "Il tuo testo umanizzato apparirà qui",
  emptyBefore: "Incolla a sinistra il testo generato dall'AI e clicca su ",
  emptyAfter: " per iniziare.",

  humanizing: "Sto umanizzando il tuo testo...",
  humanizingLong: "Sto umanizzando un documento lungo...",
  pipeline: "Riscrittura in 3 fasi in corso",
  longSections: (words, sections) => `${words} parole, elaborate in circa ${sections} sezioni`,
  longNote:
    "Può richiedere qualche minuto. Tieni aperta questa scheda: il risultato apparirà qui quando tutte le sezioni saranno pronte.",
  slowNote: "Ci vuole un po' più del solito. È ancora in corso, non serve inviarlo di nuovo.",
  elapsed: (time) => `Tempo trascorso ${time}`,

  statsTitle: "Analisi della fase 1",
  sentences: "Frasi",
  sentencesDesc: "Numero totale di frasi",
  avgLength: "Lungh. media",
  avgLengthDesc: "Parole medie per frase",
  burstiness: "Variazione",
  burstinessDesc: "Ritmo nella lunghezza delle frasi",
  burstLabels: { excellent: "Ottima", good: "Buona", moderate: "Moderata", uniform: "Uniforme" },
  overused: "Parole usate troppo spesso:",

  features: [
    "Frasi variate",
    "Scorrevolezza naturale",
    "Tono migliore",
    "Niente ripetizioni",
    "Ritmo e cadenza",
    "Rifinitura editoriale",
  ],

  samples: [
    `Nel panorama digitale odierno, in continua evoluzione, il lavoro da remoto è diventato sempre più diffuso in numerosi settori. È importante sottolineare che una gestione efficace del tempo svolge un ruolo fondamentale nel massimizzare la produttività. Inoltre, l'utilizzo degli strumenti giusti può migliorare in modo significativo la collaborazione tra i membri del team. Stabilendo confini chiari e mantenendo una routine strutturata, le persone possono affrontare le sfide del lavoro da casa. In conclusione, il lavoro da remoto offre un'ampia gamma di vantaggi, a condizione che vengano adottate le strategie adeguate per mantenere concentrazione e motivazione.`,

    `L'ottimizzazione per i motori di ricerca rappresenta una componente fondamentale di qualsiasi strategia di marketing digitale di successo. Per migliorare la visibilità del proprio sito web, è essenziale concentrarsi sulla creazione di contenuti pertinenti e di alta qualità, in grado di coinvolgere il pubblico di riferimento. Inoltre, l'ottimizzazione di meta tag, titoli e parole chiave può incidere notevolmente sul posizionamento. Tuttavia, la costruzione di un solido profilo di backlink consente di consolidare autorevolezza e credibilità. In definitiva, un approccio SEO completo favorirà il traffico organico, garantendo una crescita sostenibile della presenza online.`,

    `Mantenere uno stile di vita sano è di vitale importanza nella società moderna. È ampiamente riconosciuto che l'attività fisica regolare, unita a un'alimentazione equilibrata, contribuisce in modo significativo al benessere generale. Inoltre, un riposo adeguato e una gestione efficace dello stress sono fattori cruciali che non devono essere trascurati. Compiendo scelte consapevoli e adottando abitudini sostenibili, le persone possono migliorare la propria qualità di vita. In sostanza, dare priorità alla salute è un investimento che offre benefici inestimabili nel lungo periodo.`,
  ],
};

const pl = {
  inputTitle: "Tekst wygenerowany przez AI",
  trySample: "Wypróbuj przykład",
  shortcut: "Ctrl+Enter, aby wysłać",
  placeholder: "Wklej tutaj tekst wygenerowany przez AI...",
  // Plural forms, picked by countLabel() in lib/currency.js.
  words: { one: "słowo", few: "słowa", many: "słów", other: "słów" },
  chars: { one: "znak", few: "znaki", many: "znaków", other: "znaków" },
  submit: "Humanizuj tekst",
  submitting: "Humanizowanie...",
  tooShort: (min) => `Wpisz co najmniej ${min} znaków.`,
  overChars: (max) =>
    `Jedno użycie przyjmuje do ${max} znaków. Podziel dokument na części i zhumanizuj każdą osobno.`,
  longDocument:
    "Długi dokument: jest przetwarzany w częściach i może to potrwać kilka minut. Nie zamykaj tej karty, dopóki się nie skończy.",

  errorNetwork: "Błąd połączenia. Sprawdź połączenie i spróbuj ponownie.",
  errorBusy: "Usługa AI jest teraz zajęta. Spróbuj ponownie za kilka sekund.",
  errorGeneric: "Coś poszło nie tak podczas przetwarzania tekstu. Spróbuj ponownie.",

  outputTitle: "Zhumanizowany tekst",
  copy: "Kopiuj",
  copied: "Skopiowano!",
  copyTitle: "Kopiuj do schowka",
  clear: "Wyczyść",
  clearTitle: "Wyczyść wynik",
  emptyTitle: "Tutaj pojawi się zhumanizowany tekst",
  emptyBefore: "Wklej po lewej tekst wygenerowany przez AI i kliknij ",
  emptyAfter: ", aby zacząć.",

  humanizing: "Humanizuję twój tekst...",
  humanizingLong: "Humanizuję długi dokument...",
  pipeline: "Trwa trzyetapowe przepisywanie",
  longSections: (words, sections) => `Liczba słów: ${words}, przetwarzanie w około ${sections} częściach`,
  longNote:
    "To może potrwać kilka minut. Nie zamykaj tej karty: wynik pojawi się tutaj, gdy wszystkie części będą gotowe.",
  slowNote: "Trwa to trochę dłużej niż zwykle. Wciąż działa, nie musisz wysyłać ponownie.",
  elapsed: (time) => `Upłynęło ${time}`,

  statsTitle: "Analiza etapu 1",
  sentences: "Zdania",
  sentencesDesc: "Łączna liczba zdań",
  avgLength: "Śr. długość",
  avgLengthDesc: "Średnia liczba słów w zdaniu",
  burstiness: "Zmienność",
  burstinessDesc: "Rytm długości zdań",
  burstLabels: { excellent: "Świetna", good: "Dobra", moderate: "Umiarkowana", uniform: "Jednolita" },
  overused: "Nadużywane słowa:",

  features: [
    "Zróżnicowane zdania",
    "Naturalny tok",
    "Lepszy ton",
    "Bez powtórzeń",
    "Rytm i melodia",
    "Szlif redakcyjny",
  ],

  samples: [
    `W dzisiejszym dynamicznym świecie cyfrowym praca zdalna staje się coraz bardziej powszechna w wielu branżach. Warto zauważyć, że skuteczne zarządzanie czasem odgrywa kluczową rolę w maksymalizacji produktywności. Ponadto wykorzystanie odpowiednich narzędzi może w znaczący sposób usprawnić współpracę między członkami zespołu. Poprzez ustalenie jasnych granic oraz utrzymywanie uporządkowanej rutyny możliwe jest skuteczne sprostanie wyzwaniom pracy z domu. Podsumowując, praca zdalna oferuje szeroki wachlarz korzyści, pod warunkiem że zostaną wdrożone odpowiednie strategie w celu zapewnienia koncentracji i motywacji.`,

    `Optymalizacja pod kątem wyszukiwarek stanowi kluczowy element każdej skutecznej strategii marketingu cyfrowego. W celu zwiększenia widoczności strony internetowej niezwykle istotne jest skupienie się na tworzeniu wartościowych treści, które odpowiadają na potrzeby grupy docelowej. Co więcej, optymalizacja metatagów, nagłówków oraz słów kluczowych może w znaczącym stopniu wpłynąć na pozycję w wynikach wyszukiwania. Jednakże budowanie solidnego profilu linków przychodzących pozwala na wzmocnienie autorytetu i wiarygodności. Reasumując, kompleksowe podejście do SEO przyczyni się do wzrostu ruchu organicznego i zapewni długofalowy rozwój obecności w sieci.`,

    `Utrzymanie zdrowego stylu życia ma niezwykle istotne znaczenie we współczesnym społeczeństwie. Powszechnie wiadomo, że regularna aktywność fizyczna w połączeniu ze zbilansowaną dietą w znaczący sposób przyczynia się do ogólnego dobrego samopoczucia. Ponadto odpowiednia ilość snu oraz skuteczne radzenie sobie ze stresem stanowią kluczowe czynniki, których nie należy pomijać. Poprzez dokonywanie świadomych wyborów i wdrażanie trwałych nawyków możliwa jest znacząca poprawa jakości życia. W gruncie rzeczy dbanie o zdrowie jest inwestycją, która przynosi nieocenione korzyści w perspektywie długoterminowej.`,
  ],
};

const UI = { en, es, fr, pt, de, it, pl };

/**
 * Strings for one language; a key missing there falls back to English.
 *
 * @param {string} [lang]
 */
export function getHumanizerUi(lang = "en") {
  const strings = UI[lang];
  return strings && lang !== "en" ? { ...en, ...strings } : en;
}
