/**
 * Interface text for the AI detector tool (components/AiDetectorTool.jsx),
 * one entry per language the scorer supports (lib/aiScore.js SCORER_LANGS).
 *
 * Kept apart from lib/detectorPages.js on purpose: this file ships in the
 * client bundle, the page copy there does not.
 *
 * Sample texts come in pairs: the first is written with that language's AI
 * tells, the second deliberately human, so "Try a sample" shows the contrast.
 */

export const detectorUi = {
  en: {
    yourText: "Your text",
    trySample: "Try a sample",
    placeholder:
      "Paste text to check for AI writing patterns. Nothing is uploaded — analysis runs entirely in your browser.",
    words: "words",
    analyze: "Analyze text",
    emptyBefore: "Paste your text and click ",
    emptyAfter: " to see an AI-pattern breakdown.",
    tooShort:
      "Add at least ~40 words for a meaningful result. Short snippets don't carry enough signal to analyze reliably.",
    scoreMeta: (words, sentences) =>
      `AI-pattern score · ${words} words, ${sentences} sentences`,
    cta: "Reads as AI? Humanize it free →",
    humanizeHref: "/#tool",
    disclaimer:
      "This is a transparent writing-style heuristic, not a verdict on authorship. It flags patterns common in AI text — it is not affiliated with GPTZero, Turnitin, or other detectors, which use different methods. Use it to improve your writing, not to prove who wrote something.",
    numberLocale: "en-US",
    samples: [
      `In today's fast-paced digital landscape, remote work has become increasingly prevalent across numerous industries. It is important to note that effective time management plays a crucial role in maximizing productivity. Furthermore, leveraging the right tools can significantly enhance collaboration among team members. By establishing clear boundaries and maintaining a structured routine, individuals can navigate the challenges of working from home. In conclusion, remote work offers a multitude of benefits, provided that one implements the appropriate strategies to stay focused and engaged.`,
      `I switched to working from home three years ago. Honestly? The first month was rough. I'd roll out of bed at 8:55 for a 9:00 call, still half-asleep, coffee in hand. What fixed it wasn't some productivity app. It was a walk. Twenty minutes around the block before I open my laptop, every single day. Sounds small. It changed everything. Now I actually log off at six instead of drifting until midnight.`,
    ],
  },

  fr: {
    yourText: "Votre texte",
    trySample: "Essayer un exemple",
    placeholder:
      "Collez un texte pour y repérer les signaux d'écriture IA. Rien n'est envoyé : l'analyse se fait entièrement dans votre navigateur.",
    words: "mots",
    analyze: "Analyser le texte",
    emptyBefore: "Collez votre texte et cliquez sur ",
    emptyAfter: " pour voir le détail des signaux IA.",
    tooShort:
      "Ajoutez au moins une quarantaine de mots pour un résultat fiable. Un extrait trop court ne contient pas assez de signaux.",
    scoreMeta: (words, sentences) =>
      `Score de signaux IA · ${words} mots, ${sentences} phrases`,
    cta: "Ça sonne IA ? Humanisez-le gratuitement →",
    humanizeHref: "/fr#tool",
    disclaimer:
      "Ceci est une analyse transparente du style d'écriture, pas un verdict sur l'auteur. Elle repère des tournures fréquentes dans les textes d'IA et n'a aucun lien avec Compilatio, Turnitin ou GPTZero, qui utilisent d'autres méthodes. Servez-vous-en pour améliorer un texte, jamais pour prouver qui l'a écrit.",
    numberLocale: "fr-FR",
    samples: [
      `Dans un monde en constante évolution, le télétravail est devenu une réalité incontournable pour de nombreuses entreprises. Il est important de noter qu'une bonne gestion du temps joue un rôle crucial dans la productivité des collaborateurs. De plus, l'utilisation d'outils adaptés permet de renforcer la collaboration au sein des équipes. Par ailleurs, la mise en place de limites claires est essentielle pour préserver l'équilibre entre vie professionnelle et vie personnelle. En conclusion, le télétravail offre de nombreux avantages, à condition d'adopter les bonnes stratégies pour rester concentré et motivé.`,
      `Je bosse de chez moi depuis trois ans. Franchement ? Le premier mois a été dur. Je me levais à 8 h 55 pour une réunion à 9 h, encore à moitié endormi, le café à la main. Ce qui m'a sauvé, ce n'est pas une appli de productivité. C'est une marche. Vingt minutes autour du pâté de maisons avant d'ouvrir l'ordi, tous les jours. Ça paraît bête. Ça a tout changé. Maintenant je décroche vraiment à 18 h au lieu de traîner jusqu'à minuit.`,
    ],
  },

  pt: {
    yourText: "Seu texto",
    trySample: "Testar um exemplo",
    placeholder:
      "Cole um texto para verificar os padrões de escrita de IA. Nada é enviado: a análise acontece inteiramente no seu navegador.",
    words: "palavras",
    analyze: "Analisar texto",
    emptyBefore: "Cole o seu texto e clique em ",
    emptyAfter: " para ver o detalhamento dos sinais de IA.",
    tooShort:
      "Adicione pelo menos umas 40 palavras para um resultado confiável. Trechos curtos não têm sinais suficientes para analisar.",
    scoreMeta: (words, sentences) =>
      `Pontuação de padrões de IA · ${words} palavras, ${sentences} frases`,
    cta: "Parece IA? Humanize grátis →",
    humanizeHref: "/pt#tool",
    disclaimer:
      "Esta é uma análise transparente do estilo de escrita, não um veredito sobre quem escreveu. Ela aponta padrões comuns em textos de IA e não tem ligação com Turnitin, ZeroGPT ou GPTZero, que usam outros métodos. Use para melhorar o texto, nunca para provar a autoria.",
    numberLocale: "pt-BR",
    samples: [
      `Nos dias de hoje, o trabalho remoto tornou-se uma realidade cada vez mais presente em diversos setores. Vale ressaltar que uma boa gestão do tempo desempenha um papel fundamental na produtividade dos profissionais. Além disso, a utilização de ferramentas adequadas pode potencializar a colaboração entre as equipes. Por outro lado, o estabelecimento de limites claros é essencial para preservar o equilíbrio entre vida pessoal e profissional. Em suma, o trabalho remoto oferece inúmeros benefícios, desde que sejam adotadas as estratégias certas para manter o foco e a motivação.`,
      `Trabalho de casa há três anos. Sinceramente? O primeiro mês foi difícil. Eu acordava às 8h55 pra uma reunião às 9h, ainda meio dormindo, com o café na mão. O que resolveu não foi nenhum app de produtividade. Foi uma caminhada. Vinte minutos em volta do quarteirão antes de abrir o notebook, todo santo dia. Parece bobagem. Mudou tudo. Hoje eu desligo às seis de verdade, em vez de ficar enrolando até meia-noite.`,
    ],
  },

  es: {
    yourText: "Tu texto",
    trySample: "Probar un ejemplo",
    placeholder:
      "Pega un texto para revisar los patrones de escritura de IA. No se envía nada: el análisis se hace por completo en tu navegador.",
    words: "palabras",
    analyze: "Analizar texto",
    emptyBefore: "Pega tu texto y haz clic en ",
    emptyAfter: " para ver el desglose de las señales de IA.",
    tooShort:
      "Añade al menos unas 40 palabras para obtener un resultado fiable. Un fragmento corto no tiene suficientes señales para analizar.",
    scoreMeta: (words, sentences) =>
      `Puntuación de patrones de IA · ${words} palabras, ${sentences} frases`,
    cta: "¿Suena a IA? Humanízalo gratis →",
    humanizeHref: "/es#tool",
    disclaimer:
      "Este es un análisis transparente del estilo de escritura, no un veredicto sobre quién lo escribió. Señala patrones frecuentes en textos de IA y no tiene relación con Turnitin, ZeroGPT ni GPTZero, que usan otros métodos. Úsalo para mejorar un texto, nunca para demostrar la autoría.",
    numberLocale: "es-ES",
    samples: [
      `Hoy en día, el teletrabajo se ha convertido en una realidad cada vez más presente en numerosos sectores. Cabe destacar que una buena gestión del tiempo desempeña un papel fundamental en la productividad de los profesionales. Además, el uso de herramientas adecuadas permite potenciar la colaboración entre los equipos. Por otro lado, el establecimiento de límites claros resulta esencial para preservar el equilibrio entre la vida personal y la profesional. En conclusión, el teletrabajo ofrece numerosos beneficios, siempre que sean adoptadas las estrategias adecuadas para mantener la concentración y la motivación.`,
      `Llevo tres años trabajando desde casa. ¿La verdad? El primer mes fue un desastre. Me levantaba a las 8:55 para una reunión a las 9, medio dormido y con el café en la mano. Lo que me salvó no fue ninguna app de productividad. Fue caminar. Veinte minutos dando una vuelta a la manzana antes de abrir el portátil, todos los días. Parece una tontería. Lo cambió todo. Ahora apago el ordenador a las seis de verdad, en vez de alargarlo hasta medianoche.`,
    ],
  },
};
