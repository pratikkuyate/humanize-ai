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

  // German uses "du", like the humanizer tool and the paywall.
  de: {
    yourText: "Dein Text",
    trySample: "Beispiel testen",
    placeholder:
      "Füge einen Text ein, um ihn auf KI-Schreibmuster zu prüfen. Nichts wird gesendet: Die Analyse läuft komplett in deinem Browser.",
    words: "Wörter",
    analyze: "Text analysieren",
    emptyBefore: "Füge deinen Text ein und klicke auf ",
    emptyAfter: ", um die KI-Signale im Detail zu sehen.",
    tooShort:
      "Füge mindestens etwa 40 Wörter hinzu, damit das Ergebnis aussagekräftig ist. Ein kurzer Ausschnitt enthält zu wenige Signale.",
    scoreMeta: (words, sentences) =>
      `KI-Muster-Score · ${words} Wörter, ${sentences} Sätze`,
    cta: "Klingt nach KI? Kostenlos vermenschlichen →",
    humanizeHref: "/de#tool",
    disclaimer:
      "Das ist eine transparente Analyse des Schreibstils, kein Urteil darüber, wer den Text geschrieben hat. Sie zeigt Muster, die in KI-Texten häufig sind, und hat nichts mit Turnitin, GPTZero oder ZeroGPT zu tun, die andere Methoden nutzen. Nutze sie, um einen Text zu verbessern, nie als Beweis für die Urheberschaft.",
    numberLocale: "de-DE",
    samples: [
      `In der heutigen schnelllebigen Arbeitswelt hat sich das Homeoffice für viele Unternehmen zu einem festen Bestandteil des Arbeitsalltags entwickelt. Es ist wichtig zu beachten, dass ein effektives Zeitmanagement eine entscheidende Rolle für die Produktivität der Mitarbeitenden spielt. Darüber hinaus trägt die Nutzung geeigneter digitaler Tools maßgeblich zur Verbesserung der Zusammenarbeit innerhalb der Teams bei. Des Weiteren ist die Festlegung klarer Grenzen von zentraler Bedeutung, damit eine ausgewogene Work-Life-Balance gewährleistet werden kann. Zusammenfassend lässt sich sagen, dass das Homeoffice eine Vielzahl von Vorteilen bietet, sofern die richtigen Strategien zur Förderung von Fokus und Motivation umgesetzt werden.`,
      `Ich arbeite seit drei Jahren von zu Hause. Ehrlich? Der erste Monat war ein Chaos. Ich bin um 8:55 Uhr aufgestanden, für ein Meeting um neun, noch halb im Schlaf, den Kaffee in der Hand. Gerettet hat mich keine Produktivitäts-App. Sondern ein Spaziergang. Zwanzig Minuten um den Block, bevor ich den Laptop aufklappe, jeden Tag. Klingt albern. Hat alles verändert. Heute mache ich um sechs wirklich Feierabend, statt bis Mitternacht rumzutrödeln.`,
    ],
  },

  it: {
    yourText: "Il tuo testo",
    trySample: "Prova un esempio",
    placeholder:
      "Incolla un testo per cercare gli schemi tipici della scrittura AI. Non viene inviato nulla: l'analisi avviene interamente nel tuo browser.",
    words: "parole",
    analyze: "Analizza il testo",
    emptyBefore: "Incolla il tuo testo e clicca su ",
    emptyAfter: " per vedere il dettaglio dei segnali di AI.",
    tooShort:
      "Aggiungi almeno una quarantina di parole per un risultato affidabile. Un estratto breve non contiene abbastanza segnali.",
    scoreMeta: (words, sentences) =>
      `Punteggio degli schemi AI · ${words} parole, ${sentences} frasi`,
    cta: "Sembra scritto dall'AI? Umanizzalo gratis →",
    humanizeHref: "/it#tool",
    disclaimer:
      "Questa è un'analisi trasparente dello stile di scrittura, non un verdetto su chi ha scritto il testo. Segnala schemi frequenti nei testi dell'AI e non ha alcun legame con Turnitin, Compilatio o GPTZero, che usano altri metodi. Usala per migliorare un testo, mai per dimostrarne l'autore.",
    numberLocale: "it-IT",
    samples: [
      `Nel panorama lavorativo attuale, il lavoro da remoto è diventato una realtà sempre più diffusa in numerosi settori. È importante sottolineare che una buona gestione del tempo svolge un ruolo fondamentale nella produttività dei professionisti. Inoltre, l'utilizzo di strumenti adeguati consente di migliorare in modo significativo la collaborazione tra i team, garantendo così una comunicazione più efficace. Tuttavia, la definizione di confini chiari risulta essenziale per preservare l'equilibrio tra vita privata e vita professionale. In conclusione, il lavoro da remoto offre un'ampia gamma di vantaggi, a condizione che vengano adottate le strategie giuste per mantenere concentrazione e motivazione.`,
      `Lavoro da casa da tre anni. La verità? Il primo mese è stato un disastro. Mi alzavo alle 8:55 per una riunione alle nove, mezzo addormentato, con il caffè in mano. A salvarmi non è stata un'app per la produttività. È stata una passeggiata. Venti minuti intorno all'isolato prima di aprire il portatile, tutti i giorni. Sembra una sciocchezza. Ha cambiato tutto. Adesso alle sei stacco davvero, invece di trascinarmi fino a mezzanotte.`,
    ],
  },

  pl: {
    yourText: "Twój tekst",
    trySample: "Wypróbuj przykład",
    placeholder:
      "Wklej tekst, aby sprawdzić wzorce typowe dla pisania AI. Nic nie jest wysyłane: analiza odbywa się w całości w twojej przeglądarce.",
    // Plural forms, picked by countLabel() in lib/currency.js.
    words: { one: "słowo", few: "słowa", many: "słów", other: "słów" },
    analyze: "Analizuj tekst",
    emptyBefore: "Wklej tekst i kliknij ",
    emptyAfter: ", aby zobaczyć szczegóły sygnałów AI.",
    tooShort:
      "Dodaj co najmniej około 40 słów, aby wynik był wiarygodny. Krótki fragment ma za mało sygnałów do analizy.",
    scoreMeta: (words, sentences) =>
      `Wynik wzorców AI · słowa: ${words}, zdania: ${sentences}`,
    cta: "Brzmi jak AI? Zhumanizuj za darmo →",
    humanizeHref: "/pl#tool",
    disclaimer:
      "To przejrzysta analiza stylu pisania, a nie werdykt o tym, kto napisał tekst. Wskazuje wzorce częste w tekstach AI i nie ma związku z JSA, Turnitin ani GPTZero, które działają inaczej. Używaj jej do poprawiania tekstu, nigdy jako dowodu autorstwa.",
    numberLocale: "pl-PL",
    samples: [
      `W dzisiejszym dynamicznym świecie praca zdalna stała się powszechną rzeczywistością w wielu branżach. Warto zauważyć, że skuteczne zarządzanie czasem odgrywa kluczową rolę w zwiększaniu produktywności pracowników. Ponadto wykorzystanie odpowiednich narzędzi cyfrowych pozwala w znaczący sposób usprawnić współpracę w zespołach. Co więcej, wyznaczenie jasnych granic stanowi istotny element w celu zapewnienia równowagi między życiem zawodowym a prywatnym. Podsumowując, praca zdalna oferuje szeroki wachlarz korzyści, pod warunkiem że zostaną wdrożone odpowiednie strategie wspierające koncentrację i motywację.`,
      `Pracuję z domu od trzech lat. Szczerze? Pierwszy miesiąc to była katastrofa. Wstawałem o 8:55 na spotkanie o dziewiątej, na wpół śpiący, z kawą w ręce. Nie uratowała mnie żadna aplikacja do produktywności. Uratował mnie spacer. Dwadzieścia minut dookoła bloku, zanim otworzę laptopa, codziennie. Brzmi głupio. Zmieniło wszystko. Teraz o szóstej naprawdę kończę pracę, zamiast ciągnąć to do północy.`,
    ],
  },
};
