/**
 * Localized AI-detector pages: /fr/detecteur-ia, /pt/detector-de-ia and
 * /es/detector-de-ia.
 * Rendered by app/(pages)/[lang]/[tool]/page.jsx.
 *
 * Each page embeds the same browser-only detector as /tools/ai-content-detector,
 * but scored with that language's own word lists (lib/aiScore.js) — a French
 * text checked against English clichés would always come out "human". The
 * copy is written per language, not translated: the tells named here match
 * the ones lib/aiScore.js looks for and the /fr, /pt and /es landing pages
 * describe. Keep the same honesty bar as the English page: a detector score
 * is a writing-style signal, never proof of authorship.
 *
 * Body text supports [label](href) links and **bold** (components/InlineText).
 * The page copy was written without a native-speaker review; have one done
 * before investing in links to these pages.
 *
 * Adding a language: give lib/aiScore.js a pack for it, add its interface
 * text to lib/detectorUi.js, then add an entry here.
 */

export const ENGLISH_DETECTOR_PATH = "/tools/ai-content-detector";

export const detectorPages = [
  // ─── French — keyword: "détecteur ia" ──────────────────────────────────────
  {
    lang: "fr",
    tool: "detecteur-ia",
    path: "/fr/detecteur-ia",
    hreflang: "fr",
    ogLocale: "fr_FR",
    nativeName: "Français",
    lastUpdated: "2026-12-04",
    keyword: "détecteur ia",
    metaTitle: "Détecteur IA Gratuit en Français — Sans Inscription",
    metaDescription:
      "Détecteur de texte IA gratuit, réglé pour le français : il repère les formules typiques de ChatGPT et explique son score. Sans inscription, rien n'est envoyé.",
    h1: "Détecteur IA gratuit pour les textes en français",
    hero:
      "Collez un texte en français et voyez tout de suite les signaux d'écriture IA qu'il contient : phrases de longueur uniforme, formules toutes faites, connecteurs en série, voix passive. L'analyse se fait entièrement dans votre navigateur : c'est gratuit, sans compte, et rien de ce que vous collez n'est envoyé ni stocké.",
    toolLabel: "Analysez votre texte — instantané, dans votre navigateur",
    breadcrumbHome: "Accueil",
    breadcrumbLabel: "Détecteur IA",
    sections: [
      {
        heading: "Un détecteur réglé pour le français, pas traduit de l'anglais",
        body: "La plupart des détecteurs gratuits cherchent des tics de l'anglais : « delve », « in today's world », « furthermore ». Sur un texte en français, ils ne trouvent rien et concluent trop vite à un texte humain. Ce détecteur utilise ses propres listes pour le français. Il repère les formules que ChatGPT, Claude ou Gemini placent partout quand ils écrivent en français : « il convient de souligner que », « dans un monde en constante évolution », « joue un rôle crucial », « ce qui permet de ». Il compte les connecteurs enchaînés en début de paragraphe (« De plus », « En outre », « Par ailleurs », « Cependant »), la structure « non seulement… mais aussi », et les tournures passives avec être. La variation de longueur des phrases, elle, se mesure de la même façon dans toutes les langues, et c'est le signal qui pèse le plus.",
      },
      {
        heading: "Ce que mesure chaque signal",
        intro:
          "Le score global est un mélange ; le détail est plus utile. Voici ce que chaque signal mesure et pourquoi il oriente vers l'IA :",
        items: [
          {
            term: "Variation de longueur des phrases",
            text: "Un humain alterne phrases courtes et phrases longues. Un modèle aligne des phrases de 25 à 35 mots, toutes du même gabarit. Une longueur uniforme est le signe le plus fiable, d'où son poids dans le score.",
          },
          {
            term: "Formules typiques de l'IA",
            text: "« Il est important de noter que », « à l'ère du numérique », « un véritable levier », « incontournable » : des formules que personne n'écrit spontanément, mais que les modèles répètent.",
          },
          {
            term: "Connecteurs formels",
            text: "Ouvrir chaque paragraphe par « De plus », « En outre » ou « Par conséquent » donne un texte en kit, monté pièce par pièce.",
          },
          {
            term: "Précautions de langage",
            text: "« Dans une certaine mesure », « potentiellement », « il semblerait que » : des réserves vagues qui ne disent rien de précis.",
          },
          {
            term: "Voix passive",
            text: "« Est utilisé », « sont considérées », « a été conçu » : à forte dose, le passif rend le texte impersonnel. Les verbes qui forment leur passé avec être (« est devenu », « sont arrivés ») ne sont pas comptés.",
          },
          {
            term: "Débuts de phrase répétés",
            text: "Commencer plusieurs phrases par le même mot est un réflexe rare chez un humain, fréquent chez un modèle.",
          },
        ],
      },
      {
        heading: "Quelle est la fiabilité d'un détecteur d'IA ?",
        body: "Honnêtement : aucun détecteur n'est assez fiable pour fonder une décision à lui seul, ni celui-ci, ni les outils payants. Les signaux de l'IA existent aussi dans l'écriture humaine soignée : une copie académique très formelle peut obtenir un score élevé, et un texte d'IA retouché un score bas. Les études publiées vont dans ce sens. Un test de 14 détecteurs les a jugés [« ni précis ni fiables »](https://doi.org/10.1007/s40979-023-00146-z) ; des chercheurs de Stanford ont montré que les détecteurs [classaient 61 % des textes d'auteurs non natifs comme écrits par une IA](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers) ; et OpenAI a [retiré son propre détecteur](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/) faute de précision. C'est pour cela que cet outil montre ses raisons au lieu de rendre un verdict : vous voyez exactement quelles tournures ont été repérées.",
      },
      {
        heading: "Que faire si votre texte obtient un score élevé",
        body: "Un score élevé signifie que l'écriture a des automatismes, pas que les idées sont mauvaises. La correction porte sur le rythme et la voix : variez la longueur des phrases, supprimez les formules toutes faites et les connecteurs de remplissage, remplacez les précautions vagues par des affirmations nettes, et ajoutez des détails que vous seul pouvez écrire. Si vous préférez ne pas faire ce travail à la main, notre [humanisateur de texte IA gratuit](/fr#tool) réécrit le texte en ciblant précisément ces signaux. Recollez ensuite le résultat ici pour voir le score baisser.",
      },
      {
        heading: "Étudiants et enseignants : comment l'utiliser sans se tromper",
        body: "Pour un étudiant, ce détecteur sert à relire sa propre copie avant de la rendre : repérer les passages qui sonnent « machine », surtout si vous vous êtes aidé d'une IA pour un premier jet. Il ne prouve rien à votre place ; si l'on vous soupçonne à tort, l'historique des versions de votre document (Google Docs, Word) et vos brouillons sont de bien meilleures preuves qu'un score. Pour un enseignant, un score élevé est au mieux une raison d'ouvrir la discussion avec l'élève, jamais une sanction en soi. Respectez dans tous les cas les règles de votre établissement sur l'usage de l'IA.",
      },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Ce détecteur d'IA est-il gratuit ?",
        a: "Oui, entièrement : pas de compte, pas d'inscription, pas de limite d'utilisation. L'analyse tourne dans votre navigateur, elle ne nous coûte rien et nous n'avons aucune raison de la restreindre.",
      },
      {
        q: "Mon texte est-il envoyé ou stocké quelque part ?",
        a: "Non. Toute l'analyse se fait localement, en JavaScript, dans votre navigateur. Votre texte n'est jamais envoyé à un serveur, ni enregistré. Vous pouvez même couper votre connexion une fois la page chargée : l'outil continue de fonctionner.",
      },
      {
        q: "Fonctionne-t-il comme Compilatio, Turnitin ou GPTZero ?",
        a: "Non, et il ne prétend pas le faire. Ces outils utilisent des modèles d'apprentissage automatique entraînés sur de grands corpus. Ce détecteur est une analyse transparente, fondée sur des règles, qui mesure des tournures précises du français écrit par IA. Son avantage : il vous dit pourquoi un texte sonne IA, ce que ces outils expliquent rarement.",
      },
      {
        q: "Un détecteur d'IA peut-il se tromper ?",
        a: "Oui, tous, y compris celui-ci. Une écriture humaine très formelle partage beaucoup de signaux avec l'IA, et un texte d'IA bien retouché peut passer inaperçu. Considérez le résultat comme une indication sur le style, jamais comme une preuve. N'accusez jamais quelqu'un sur la seule base d'un score.",
      },
      {
        q: "À partir de quel score faut-il s'inquiéter ?",
        a: "En gros : sous 40, le texte se lit comme humain ; de 40 à 69, les signaux sont mitigés (souvent une IA légèrement retouchée) ; à partir de 70, les automatismes de l'IA sont nets. Ce sont des repères, pas des seuils stricts : le détail par signal vous dit quoi corriger.",
      },
      {
        q: "Puis-je analyser un texte dans une autre langue ?",
        a: "Cette page est réglée pour le français. Pour un texte en anglais, utilisez notre [détecteur en anglais](/tools/ai-content-detector) ; pour le portugais, le [detector de IA en portugais](/pt/detector-de-ia) ; pour l'espagnol, le [detector de IA en espagnol](/es/detector-de-ia). Un texte analysé dans la mauvaise langue obtient un score trop bas, car les formules recherchées ne correspondent pas.",
      },
    ],
    landingPromo: {
      heading: "Vérifiez d'abord votre texte avec le détecteur IA",
      body: "Notre détecteur IA gratuit repère les formules typiques de l'IA en français et explique chaque signal. Sans inscription, sans limite, et rien n'est envoyé.",
      cta: "Ouvrir le détecteur IA →",
    },
    moreLanguages: "Le détecteur dans d'autres langues",
    ctaPrimary: "Humaniser un texte IA, c'est gratuit →",
    ctaPrimaryHref: "/fr#tool",
    ctaSecondary: "Retour à l'accueil en français",
    ctaSecondaryHref: "/fr",
    appName: "Détecteur IA",
    appDescription:
      "Détecteur IA gratuit pour le français : il mesure six signaux d'écriture IA dans votre navigateur et explique chacun. Rien n'est envoyé.",
    appFeatures: [
      "Listes de formules propres au français",
      "Détail par signal : longueur des phrases, formules, connecteurs, précautions, voix passive, débuts répétés",
      "Analyse entièrement dans le navigateur, rien n'est envoyé",
      "Sans inscription, sans limite",
    ],
  },

  // ─── Portuguese — keyword: "detector de ia" ────────────────────────────────
  {
    lang: "pt",
    tool: "detector-de-ia",
    path: "/pt/detector-de-ia",
    hreflang: "pt",
    ogLocale: "pt_BR",
    nativeName: "Português",
    lastUpdated: "2026-12-04",
    keyword: "detector de ia",
    metaTitle: "Detector de IA Grátis em Português — Sem Cadastro",
    metaDescription:
      "Detector de texto de IA grátis, ajustado para o português: encontra as fórmulas típicas do ChatGPT e explica a pontuação. Sem cadastro; nada é enviado.",
    h1: "Detector de IA grátis para textos em português",
    hero:
      "Cole um texto em português e veja na hora os sinais de escrita de IA que ele carrega: frases do mesmo tamanho, fórmulas prontas, conectivos em série, voz passiva. A análise roda inteira no seu navegador: é grátis, sem conta, e nada do que você cola é enviado ou armazenado.",
    toolLabel: "Verifique o seu texto — na hora, no navegador",
    breadcrumbHome: "Início",
    breadcrumbLabel: "Detector de IA",
    sections: [
      {
        heading: "Um detector feito para o português, não traduzido do inglês",
        body: "A maioria dos detectores gratuitos procura vícios do inglês, como «delve», «in today's world» e «furthermore». Num texto em português, eles não acham nada e concluem rápido demais que foi uma pessoa que escreveu. Este detector tem listas próprias para o português. Ele procura as fórmulas que o ChatGPT, o Claude e o Gemini repetem quando escrevem em português: «vale ressaltar que», «nos dias de hoje», «desempenha um papel fundamental», «no cenário atual». Conta os conectivos que abrem parágrafo atrás de parágrafo («Além disso», «No entanto», «Por outro lado», «Dessa forma»), a estrutura «não apenas… mas também», verbos da moda como «alavancar» e «potencializar», e a voz passiva com ser. A variação no tamanho das frases é medida do mesmo jeito em qualquer idioma, e é o sinal que mais pesa.",
      },
      {
        heading: "O que cada sinal mede",
        intro:
          "A pontuação geral é uma mistura; o detalhamento é o que ajuda de verdade. Veja o que cada sinal mede e por que ele aponta para IA:",
        items: [
          {
            term: "Variação no tamanho das frases",
            text: "Pessoas misturam frases curtas e longas. Um modelo enfileira frases de 25 a 35 palavras, todas no mesmo molde. Tamanho uniforme é o sinal mais confiável, por isso tem o maior peso.",
          },
          {
            term: "Fórmulas típicas de IA",
            text: "«É importante destacar que», «na era digital», «divisor de águas», «uma ampla gama de»: fórmulas que ninguém usa escrevendo com naturalidade, mas que os modelos repetem sem parar.",
          },
          {
            term: "Conectivos formais",
            text: "Abrir todo parágrafo com «Além disso», «Ademais» ou «Nesse sentido» deixa o texto com cara de montado por peças.",
          },
          {
            term: "Linguagem evasiva",
            text: "«De certa forma», «potencialmente», «parece indicar»: ressalvas vagas que não afirmam nada concreto.",
          },
          {
            term: "Voz passiva",
            text: "«É utilizado», «foram analisadas», «sejam adotadas»: em excesso, a passiva deixa o texto impessoal e burocrático.",
          },
          {
            term: "Inícios de frase repetidos",
            text: "Começar várias frases com a mesma palavra é um hábito raro em pessoas e comum em modelos.",
          },
        ],
      },
      {
        heading: "Detector de IA é confiável?",
        body: "Sendo honesto: nenhum detector é confiável o bastante para decidir nada sozinho, nem este, nem os pagos. Os sinais de IA também aparecem em textos humanos cuidadosos: um trabalho acadêmico muito formal pode tirar pontuação alta, e um texto de IA bem editado pode tirar pontuação baixa. Os estudos publicados confirmam isso. Um teste com 14 detectores concluiu que eles [não são precisos nem confiáveis](https://doi.org/10.1007/s40979-023-00146-z); pesquisadores de Stanford mostraram que os detectores [classificaram 61% das redações de autores não nativos como escritas por IA](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers); e a OpenAI [tirou do ar o próprio detector](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/) por falta de precisão. Por isso esta ferramenta mostra os motivos em vez de dar um veredito: você vê exatamente quais construções foram encontradas.",
      },
      {
        heading: "O que fazer se o seu texto tirar pontuação alta",
        body: "Pontuação alta quer dizer que a escrita tem padrões mecânicos, não que as ideias sejam ruins. A correção é de ritmo e de voz: varie o tamanho das frases, corte as fórmulas prontas e os conectivos de enchimento, troque as ressalvas vagas por afirmações diretas e acrescente detalhes que só você escreveria. Se preferir não fazer isso à mão, o nosso [humanizador de texto de IA grátis](/pt#tool) reescreve o texto mirando exatamente nesses sinais. Depois, cole o resultado aqui de novo e veja a pontuação cair.",
      },
      {
        heading: "TCC, trabalhos e redações: como usar sem cair em armadilhas",
        body: "Para estudantes, o detector serve para revisar o próprio texto antes de entregar o TCC, um artigo ou um trabalho: achar os trechos que soam «de máquina», principalmente se você usou IA para um primeiro rascunho. Ele não prova nada por você. Se alguém suspeitar sem motivo, o histórico de versões do documento (Google Docs, Word) e os seus rascunhos são provas muito melhores do que qualquer pontuação. Para professores e orientadores, pontuação alta é no máximo um motivo para conversar com o aluno, nunca uma punição por si só. Em todo caso, siga as regras da sua instituição sobre o uso de IA.",
      },
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      {
        q: "Este detector de IA é grátis?",
        a: "Sim, totalmente: sem conta, sem cadastro e sem limite de uso. A análise roda no seu navegador, não custa nada para nós, e não há motivo para limitar.",
      },
      {
        q: "O meu texto é enviado ou armazenado?",
        a: "Não. A análise inteira acontece localmente, em JavaScript, no seu navegador. O texto nunca vai para um servidor e nunca fica salvo. Você pode até desligar a internet depois que a página carregar: a ferramenta continua funcionando.",
      },
      {
        q: "Funciona como o Turnitin, o ZeroGPT ou o GPTZero?",
        a: "Não, e não pretende funcionar. Essas ferramentas usam modelos de aprendizado de máquina treinados com grandes bases de textos. Este detector é uma análise transparente, baseada em regras, que mede construções específicas do português escrito por IA. A vantagem: ele mostra por que um texto soa como IA, coisa que essas ferramentas raramente explicam.",
      },
      {
        q: "Detector de IA pode errar?",
        a: "Pode, todos podem, inclusive este. A escrita humana muito formal tem muitos sinais em comum com a IA, e um texto de IA bem editado pode passar batido. Trate o resultado como um indício sobre o estilo, nunca como prova. Nunca acuse ninguém com base apenas numa pontuação.",
      },
      {
        q: "Que pontuação deve me preocupar?",
        a: "Em linhas gerais: abaixo de 40, o texto soa humano; de 40 a 69, os sinais são mistos (muitas vezes IA levemente editada); de 70 para cima, os padrões de IA são fortes. São referências, não limites rígidos: o detalhamento por sinal mostra o que corrigir.",
      },
      {
        q: "Serve para revisar o meu TCC antes de entregar?",
        a: "Serve para revisar o estilo: mostra onde o texto ficou mecânico para você reescrever com a sua voz. Não substitui a orientação, as normas da sua instituição nem a revisão de conteúdo, e não garante nenhum resultado em detectores usados pela universidade.",
      },
      {
        q: "Posso analisar um texto em outro idioma?",
        a: "Esta página é ajustada para o português. Para textos em inglês, use o nosso [detector em inglês](/tools/ai-content-detector); para francês, o [détecteur IA em francês](/fr/detecteur-ia); para espanhol, o [detector de IA em espanhol](/es/detector-de-ia). Um texto analisado no idioma errado tira pontuação baixa demais, porque as fórmulas procuradas não batem.",
      },
    ],
    landingPromo: {
      heading: "Verifique antes o seu texto com o detector de IA",
      body: "O nosso detector de IA grátis encontra as fórmulas típicas de IA em português e explica cada sinal. Sem cadastro, sem limite, e nada é enviado.",
      cta: "Abrir o detector de IA →",
    },
    moreLanguages: "O detector em outros idiomas",
    ctaPrimary: "Humanizar texto de IA, é grátis →",
    ctaPrimaryHref: "/pt#tool",
    ctaSecondary: "Voltar ao início em português",
    ctaSecondaryHref: "/pt",
    appName: "Detector de IA",
    appDescription:
      "Detector de IA grátis para o português: mede seis sinais de escrita de IA no seu navegador e explica cada um. Nada é enviado.",
    appFeatures: [
      "Listas de fórmulas próprias do português",
      "Detalhamento por sinal: tamanho das frases, fórmulas, conectivos, linguagem evasiva, voz passiva, inícios repetidos",
      "Análise inteira no navegador, nada é enviado",
      "Sem cadastro e sem limite",
    ],
  },

  // ─── Spanish — keyword: "detector de ia" ───────────────────────────────────
  // The largest detector market the site reaches: "detector de ia" is searched
  // ~246K times a month in Mexico alone, plus Spain and the rest of Latin
  // America (keyword data, Dec 2026). Copy uses "tú" and avoids words that only
  // one side of the Atlantic uses.
  {
    lang: "es",
    tool: "detector-de-ia",
    path: "/es/detector-de-ia",
    hreflang: "es",
    ogLocale: "es_ES",
    nativeName: "Español",
    lastUpdated: "2026-12-12",
    keyword: "detector de ia",
    // Rendered with " | Simply Humanize" appended; keep at 50 characters or under.
    metaTitle: "Detector de IA Gratis en Español — Sin Registro",
    metaDescription:
      "Detector de texto de IA gratis, ajustado al español: encuentra las fórmulas típicas de ChatGPT y explica su puntuación. Sin registro; no se envía nada.",
    h1: "Detector de IA gratis para textos en español",
    hero:
      "Pega un texto en español y mira al instante las señales de escritura de IA que contiene: frases del mismo largo, fórmulas hechas, conectores en cadena, voz pasiva. El análisis se hace entero en tu navegador: es gratis, sin cuenta, y nada de lo que pegas se envía ni se guarda.",
    toolLabel: "Analiza tu texto — al instante, en tu navegador",
    breadcrumbHome: "Inicio",
    breadcrumbLabel: "Detector de IA",
    sections: [
      {
        heading: "Un detector hecho para el español, no traducido del inglés",
        body: "La mayoría de los detectores gratuitos buscan muletillas del inglés, como «delve», «in today's world» o «furthermore». En un texto en español no encuentran nada y concluyen demasiado rápido que lo escribió una persona: un texto de IA típico en español saca unos 35 puntos con las listas del inglés y 75 con las del español. Este detector tiene listas propias para el español. Busca las fórmulas que ChatGPT, Claude y Gemini repiten cuando escriben en español: «cabe destacar que», «hoy en día», «en el mundo actual», «desempeña un papel fundamental». Cuenta los conectores que abren un párrafo tras otro («Además», «Sin embargo», «Por otro lado», «Asimismo»), la estructura «no solo… sino también», los verbos de moda como «fomentar» y «potenciar», y la voz pasiva con ser. La variación en la longitud de las frases se mide igual en cualquier idioma, y es la señal que más pesa.",
      },
      {
        heading: "Qué mide cada señal",
        intro:
          "La puntuación total es una mezcla; el desglose es lo que de verdad sirve. Esto es lo que mide cada señal y por qué apunta a la IA:",
        items: [
          {
            term: "Variación en la longitud de las frases",
            text: "Las personas mezclan frases cortas y largas. Un modelo encadena frases de 25 a 35 palabras, todas con el mismo molde. Una longitud uniforme es la señal más fiable, por eso es la que más pesa.",
          },
          {
            term: "Fórmulas típicas de IA",
            text: "«Es importante destacar que», «en la era digital», «marca un antes y un después», «una amplia gama de»: fórmulas que nadie usa al escribir con naturalidad, pero que los modelos repiten sin parar.",
          },
          {
            term: "Conectores formales",
            text: "Abrir cada párrafo con «Además», «Asimismo» o «En este sentido» deja el texto con aspecto de piezas montadas una tras otra.",
          },
          {
            term: "Lenguaje evasivo",
            text: "«En cierta medida», «potencialmente», «parece indicar»: matices vagos que no afirman nada concreto.",
          },
          {
            term: "Voz pasiva",
            text: "«Es utilizado», «fueron analizadas», «sean adoptadas»: en exceso, la pasiva vuelve el texto impersonal y burocrático. Los adjetivos que siguen a ser sin ser pasiva («es adecuado», «es complicado») no se cuentan.",
          },
          {
            term: "Inicios de frase repetidos",
            text: "Empezar varias frases con la misma palabra es un hábito raro en personas y frecuente en modelos.",
          },
        ],
      },
      {
        heading: "¿Es fiable un detector de IA?",
        body: "Con honestidad: ningún detector es lo bastante fiable para decidir nada por sí solo, ni este ni los de pago. Las señales de la IA también aparecen en textos humanos cuidados: un trabajo académico muy formal puede sacar una puntuación alta, y un texto de IA bien editado, una baja. Los estudios publicados lo confirman. Una prueba con 14 detectores concluyó que [no son precisos ni fiables](https://doi.org/10.1007/s40979-023-00146-z); investigadores de Stanford mostraron que los detectores [clasificaron como IA el 61 % de las redacciones de autores no nativos](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers); y OpenAI [retiró su propio detector](https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/) por falta de precisión. Por eso esta herramienta muestra sus motivos en lugar de dar un veredicto: ves exactamente qué construcciones encontró.",
      },
      {
        heading: "Qué hacer si tu texto saca una puntuación alta",
        body: "Una puntuación alta significa que la escritura tiene patrones mecánicos, no que las ideas sean malas. La corrección es de ritmo y de voz: varía la longitud de las frases, quita las fórmulas hechas y los conectores de relleno, cambia los matices vagos por afirmaciones directas y añade detalles que solo tú podrías escribir. Si prefieres no hacerlo a mano, nuestro [humanizador de IA gratis](/es#tool) reescribe el texto apuntando justo a esas señales. Después, vuelve a pegar el resultado aquí y mira cómo baja la puntuación.",
      },
      {
        heading: "Trabajos, tesis y ensayos: cómo usarlo sin caer en errores",
        body: "Para estudiantes, el detector sirve para revisar tu propio texto antes de entregar un trabajo, un ensayo, una tesis o un TFG: encontrar los fragmentos que suenan «a máquina», sobre todo si usaste IA para un primer borrador. No demuestra nada por ti. Si alguien sospecha sin motivo, el historial de versiones del documento (Google Docs, Word) y tus borradores son pruebas mucho mejores que cualquier puntuación. Para docentes y tutores, una puntuación alta es como mucho un motivo para hablar con el alumno, nunca una sanción por sí misma. En todo caso, sigue las normas de tu centro o universidad sobre el uso de la IA.",
      },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Este detector de IA es gratis?",
        a: "Sí, del todo: sin cuenta, sin registro y sin límite de uso. El análisis se hace en tu navegador, no nos cuesta nada y no hay motivo para limitarlo.",
      },
      {
        q: "¿Mi texto se envía o se guarda en algún sitio?",
        a: "No. Todo el análisis ocurre en local, en JavaScript, dentro de tu navegador. El texto nunca va a un servidor ni queda guardado. Puedes incluso desconectarte de internet una vez cargada la página: la herramienta sigue funcionando.",
      },
      {
        q: "¿Funciona como Turnitin, ZeroGPT o GPTZero?",
        a: "No, y no pretende hacerlo. Esas herramientas usan modelos de aprendizaje automático entrenados con grandes colecciones de textos. Este detector es un análisis transparente, basado en reglas, que mide construcciones concretas del español escrito por IA. Su ventaja: te dice por qué un texto suena a IA, algo que esas herramientas rara vez explican.",
      },
      {
        q: "¿Un detector de IA puede equivocarse?",
        a: "Sí, todos pueden, también este. La escritura humana muy formal comparte muchas señales con la IA, y un texto de IA bien editado puede pasar desapercibido. Toma el resultado como una pista sobre el estilo, nunca como una prueba. No acuses nunca a nadie basándote solo en una puntuación.",
      },
      {
        q: "¿Qué puntuación debería preocuparme?",
        a: "En líneas generales: por debajo de 40, el texto suena humano; de 40 a 69, las señales son mixtas (a menudo IA ligeramente editada); de 70 en adelante, los patrones de IA son claros. Son referencias, no límites estrictos: el desglose por señal te dice qué corregir.",
      },
      {
        q: "¿Sirve para revisar mi tesis o mi TFG antes de entregarlo?",
        a: "Sirve para revisar el estilo: te muestra dónde el texto quedó mecánico para que lo reescribas con tu voz. No sustituye a tu tutor, a las normas de tu universidad ni a la revisión del contenido, y no garantiza ningún resultado en los detectores que use tu centro.",
      },
      {
        q: "¿Puedo analizar un texto en otro idioma?",
        a: "Esta página está ajustada al español. Para textos en inglés, usa nuestro [detector en inglés](/tools/ai-content-detector); para francés, el [détecteur IA en francés](/fr/detecteur-ia); para portugués, el [detector de IA en portugués](/pt/detector-de-ia). Un texto analizado en el idioma equivocado saca una puntuación demasiado baja, porque las fórmulas que se buscan no coinciden.",
      },
    ],
    landingPromo: {
      heading: "Revisa antes tu texto con el detector de IA",
      body: "Nuestro detector de IA gratis encuentra las fórmulas típicas de la IA en español y explica cada señal. Sin registro, sin límite, y no se envía nada.",
      cta: "Abrir el detector de IA →",
    },
    moreLanguages: "El detector en otros idiomas",
    ctaPrimary: "Humanizar texto de IA, es gratis →",
    ctaPrimaryHref: "/es#tool",
    ctaSecondary: "Volver al inicio en español",
    ctaSecondaryHref: "/es",
    appName: "Detector de IA",
    appDescription:
      "Detector de IA gratis para el español: mide seis señales de escritura de IA en tu navegador y explica cada una. No se envía nada.",
    appFeatures: [
      "Listas de fórmulas propias del español",
      "Desglose por señal: longitud de las frases, fórmulas, conectores, lenguaje evasivo, voz pasiva, inicios repetidos",
      "Análisis entero en el navegador, no se envía nada",
      "Sin registro y sin límite",
    ],
  },
];

/** The localized detector page for a landing-page language, if there is one. */
export function detectorPageFor(lang) {
  return detectorPages.find((d) => d.lang === lang) ?? null;
}

/**
 * hreflang cluster shared by the English detector and every localized one, so
 * the alternates can never drift. Every member lists all members including
 * itself; the English page is the x-default.
 *
 * @param {string} siteUrl origin (with or without trailing slash)
 * @returns {Record<string, string>}
 */
export function detectorAlternates(siteUrl) {
  const base = siteUrl.replace(/\/$/, "");
  return {
    "x-default": `${base}${ENGLISH_DETECTOR_PATH}`,
    en: `${base}${ENGLISH_DETECTOR_PATH}`,
    ...Object.fromEntries(detectorPages.map((d) => [d.hreflang, `${base}${d.path}`])),
  };
}
