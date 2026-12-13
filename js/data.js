/* Contenus de Parle : sujets, paquets de mots, conseils d'experts, boîte à phrases, badges. */

/* ---------- Défi 30 jours (ordre fixe, un jour EN / un jour FR) ---------- */
export const CHALLENGE = [
  { en: "Is working from home better than working in the office?", fr: "Le télétravail est-il meilleur que le travail au bureau ?" },
  { en: "Is it better to live in a city or in the countryside?", fr: "Vaut-il mieux vivre en ville ou à la campagne ?" },
  { en: "Should everyone learn to code at school?", fr: "Tout le monde devrait-il apprendre à coder à l'école ?" },
  { en: "Do social networks make us lonelier?", fr: "Les réseaux sociaux nous rendent-ils plus seuls ?" },
  { en: "Is it better to be a specialist or a generalist?", fr: "Vaut-il mieux être spécialiste ou généraliste ?" },
  { en: "Should you choose a job for passion or for security?", fr: "Faut-il choisir un métier par passion ou par sécurité ?" },
  { en: "Will AI replace data engineers?", fr: "L'IA va-t-elle remplacer les data engineers ?" },
  { en: "Is it better to own or to rent your home?", fr: "Vaut-il mieux être propriétaire ou locataire ?" },
  { en: "Are certifications more valuable than experience?", fr: "Les certifications valent-elles plus que l'expérience ?" },
  { en: "Has football become too much about money?", fr: "Le football est-il devenu trop une affaire d'argent ?" },
  { en: "Should companies let employees choose their own tools?", fr: "Les entreprises doivent-elles laisser les salariés choisir leurs outils ?" },
  { en: "Should you always tell a colleague the full truth about their work?", fr: "Faut-il dire toute la vérité à un collègue sur son travail ?" },
  { en: "Is a dashboard useless if nobody acts on it?", fr: "Un tableau de bord est-il inutile si personne n'agit dessus ?" },
  { en: "Is it better to save or to invest when you are young?", fr: "Vaut-il mieux épargner ou investir quand on est jeune ?" },
  { en: "Should meetings be limited to 15 minutes?", fr: "Les réunions devraient-elles durer 15 minutes maximum ?" },
  { en: "Should companies measure everything with data?", fr: "Les entreprises doivent-elles tout mesurer avec des données ?" },
  { en: "Is it better to change jobs often or to stay long in one company?", fr: "Vaut-il mieux changer souvent d'emploi ou rester longtemps dans une entreprise ?" },
  { en: "Is remote work good for young parents?", fr: "Le télétravail est-il bon pour les jeunes parents ?" },
  { en: "Should fuel prices be regulated by the government?", fr: "Les prix des carburants doivent-ils être régulés par l'État ?" },
  { en: "Should you learn a language with an app or with a human?", fr: "Faut-il apprendre une langue avec une appli ou avec un humain ?" },
  { en: "Is failure necessary to succeed?", fr: "L'échec est-il nécessaire pour réussir ?" },
  { en: "Is it better to build a career in France or in Morocco?", fr: "Vaut-il mieux faire carrière en France ou au Maroc ?" },
  { en: "Should people be able to sell their own personal data?", fr: "Chacun devrait-il pouvoir vendre ses propres données personnelles ?" },
  { en: "Will artificial intelligence make people less intelligent?", fr: "L'intelligence artificielle va-t-elle rendre les gens moins intelligents ?" },
  { en: "Are electric cars the future, or just a transition?", fr: "La voiture électrique est-elle l'avenir ou seulement une transition ?" },
  { en: "Should you plan everything or leave room for the unexpected?", fr: "Faut-il tout planifier ou laisser place à l'imprévu ?" },
  { en: "Is it more important to be liked or respected at work?", fr: "Est-il plus important d'être apprécié ou respecté au travail ?" },
  { en: "Do diplomas still have value?", fr: "Les diplômes ont-ils encore de la valeur ?" },
  { en: "Should you build a side business while having a full-time job?", fr: "Faut-il lancer un projet parallèle en plus d'un emploi à plein temps ?" },
  { en: "Review: what has changed in the way I speak after 30 days?", fr: "Bilan : qu'est-ce qui a changé dans ma façon de parler en 30 jours ?" }
];

/* ---------- Banque de sujets par thème (écriture et sujets libres) ---------- */
export const TOPIC_BANK = {
  "Travail": [
    { en: "Should salaries be public inside a company?", fr: "Les salaires devraient-ils être publics dans une entreprise ?" },
    { en: "Is a four-day work week a good idea?", fr: "La semaine de quatre jours est-elle une bonne idée ?" },
    { en: "Should managers be chosen by their team?", fr: "Les managers devraient-ils être choisis par leur équipe ?" },
    { en: "Is it better to work alone or in a team?", fr: "Vaut-il mieux travailler seul ou en équipe ?" },
    { en: "Should you say no to your manager sometimes?", fr: "Faut-il parfois dire non à son manager ?" },
    { en: "Are open-space offices good for productivity?", fr: "Les open spaces sont-ils bons pour la productivité ?" },
    { en: "Is it professional to use humour at work?", fr: "Est-il professionnel d'utiliser l'humour au travail ?" },
    { en: "Should companies pay for employees' training?", fr: "Les entreprises doivent-elles payer la formation de leurs salariés ?" },
    { en: "Is networking more important than skills?", fr: "Le réseau est-il plus important que les compétences ?" },
    { en: "Should every meeting have a written summary?", fr: "Chaque réunion devrait-elle avoir un compte rendu écrit ?" },
    { en: "Is it a good idea to become a manager early in your career?", fr: "Est-ce une bonne idée de devenir manager tôt dans sa carrière ?" },
    { en: "Should you answer work emails in the evening?", fr: "Faut-il répondre aux mails professionnels le soir ?" }
  ],
  "Tech & data": [
    { en: "Should every company have a data team?", fr: "Chaque entreprise devrait-elle avoir une équipe data ?" },
    { en: "Is the cloud always cheaper than on-premise?", fr: "Le cloud est-il toujours moins cher que les serveurs internes ?" },
    { en: "Should code be written mainly by AI in ten years?", fr: "Le code sera-t-il surtout écrit par l'IA dans dix ans ?" },
    { en: "Is a simple model better than a complex one?", fr: "Un modèle simple vaut-il mieux qu'un modèle complexe ?" },
    { en: "Should data be accessible to everyone in a company?", fr: "Les données doivent-elles être accessibles à tous dans une entreprise ?" },
    { en: "Are dashboards replacing human judgment?", fr: "Les tableaux de bord remplacent-ils le jugement humain ?" },
    { en: "Should developers be on call at night?", fr: "Les développeurs doivent-ils être d'astreinte la nuit ?" },
    { en: "Is documentation a waste of time?", fr: "La documentation est-elle une perte de temps ?" },
    { en: "Can forecasts ever be trusted?", fr: "Peut-on vraiment faire confiance aux prévisions ?" },
    { en: "Should children have smartphones before 15?", fr: "Les enfants devraient-ils avoir un smartphone avant 15 ans ?" },
    { en: "Is open source software more secure?", fr: "Les logiciels open source sont-ils plus sûrs ?" },
    { en: "Will self-driving cars become normal?", fr: "Les voitures autonomes vont-elles devenir normales ?" }
  ],
  "Société": [
    { en: "Should public transport be free?", fr: "Les transports publics devraient-ils être gratuits ?" },
    { en: "Is it better to live abroad or in your home country?", fr: "Vaut-il mieux vivre à l'étranger ou dans son pays d'origine ?" },
    { en: "Should voting be compulsory?", fr: "Le vote devrait-il être obligatoire ?" },
    { en: "Do big cities make people unhappy?", fr: "Les grandes villes rendent-elles les gens malheureux ?" },
    { en: "Should tourism be limited in popular places?", fr: "Faut-il limiter le tourisme dans les lieux populaires ?" },
    { en: "Is it important to speak several languages today?", fr: "Est-il important de parler plusieurs langues aujourd'hui ?" },
    { en: "Should cars be banned from city centres?", fr: "Faut-il interdire les voitures dans les centres-villes ?" },
    { en: "Is fast fashion a problem?", fr: "La mode rapide est-elle un problème ?" },
    { en: "Should university be free for everyone?", fr: "L'université devrait-elle être gratuite pour tous ?" },
    { en: "Do we work too much?", fr: "Travaillons-nous trop ?" },
    { en: "Is it better to have many friends or a few close ones?", fr: "Vaut-il mieux avoir beaucoup d'amis ou quelques proches ?" },
    { en: "Should older people be listened to more?", fr: "Faut-il davantage écouter les personnes âgées ?" }
  ],
  "Argent": [
    { en: "Is borrowing money always a bad idea?", fr: "Le crédit est-il toujours une mauvaise idée ?" },
    { en: "Should children receive pocket money?", fr: "Les enfants devraient-ils recevoir de l'argent de poche ?" },
    { en: "Is it better to spend on experiences or on things?", fr: "Vaut-il mieux dépenser pour des expériences ou pour des objets ?" },
    { en: "Should you invest in the stock market?", fr: "Faut-il investir en Bourse ?" },
    { en: "Is money the best motivation at work?", fr: "L'argent est-il la meilleure motivation au travail ?" },
    { en: "Should you lend money to friends?", fr: "Faut-il prêter de l'argent à ses amis ?" },
    { en: "Is cash going to disappear?", fr: "L'argent liquide va-t-il disparaître ?" },
    { en: "Is it better to buy a house or to invest the money?", fr: "Vaut-il mieux acheter une maison ou investir l'argent ?" },
    { en: "Should you talk about money with your colleagues?", fr: "Faut-il parler d'argent avec ses collègues ?" },
    { en: "Does a side business make you richer or just more tired?", fr: "Un projet parallèle rend-il plus riche ou juste plus fatigué ?" }
  ],
  "Vie perso": [
    { en: "Is it better to wake up early or to stay up late?", fr: "Vaut-il mieux se lever tôt ou se coucher tard ?" },
    { en: "Should you have a five-year plan?", fr: "Faut-il avoir un plan à cinq ans ?" },
    { en: "Is motivation or discipline more important?", fr: "La motivation est-elle plus importante que la discipline ?" },
    { en: "Should parents share household tasks equally?", fr: "Les parents doivent-ils partager les tâches à égalité ?" },
    { en: "Is reading books still useful in the age of video?", fr: "Lire des livres est-il encore utile à l'époque de la vidéo ?" },
    { en: "Should you follow your parents' advice?", fr: "Faut-il suivre les conseils de ses parents ?" },
    { en: "Is a big wedding worth the money?", fr: "Un grand mariage vaut-il l'argent dépensé ?" },
    { en: "Is it good to compare yourself with others?", fr: "Est-ce bien de se comparer aux autres ?" },
    { en: "Should you take a break from social media?", fr: "Faut-il faire une pause des réseaux sociaux ?" },
    { en: "Is it better to travel alone or with others?", fr: "Vaut-il mieux voyager seul ou accompagné ?" },
    { en: "What makes a good teacher?", fr: "Qu'est-ce qu'un bon professeur ?" },
    { en: "Should you learn from your mistakes or forget them?", fr: "Faut-il apprendre de ses erreurs ou les oublier ?" }
  ],
  "Sport": [
    { en: "Should footballers earn less?", fr: "Les footballeurs devraient-ils gagner moins ?" },
    { en: "Is video refereeing (VAR) good for football?", fr: "L'arbitrage vidéo (VAR) est-il bon pour le football ?" },
    { en: "Should sport be more important at school?", fr: "Le sport devrait-il être plus important à l'école ?" },
    { en: "Are e-sports real sports?", fr: "L'e-sport est-il un vrai sport ?" },
    { en: "Should big events like the World Cup be held in small countries?", fr: "Les grands événements comme la Coupe du monde doivent-ils aller dans de petits pays ?" },
    { en: "Is it better to watch sport or to play it?", fr: "Vaut-il mieux regarder le sport ou le pratiquer ?" },
    { en: "Do national teams unite a country?", fr: "Les équipes nationales unissent-elles un pays ?" },
    { en: "Should clubs be owned by their fans?", fr: "Les clubs devraient-ils appartenir à leurs supporters ?" }
  ]
};

/* ---------- Paquets de mots intégrés (pour les jeux) ----------
   w = mot, m = sens court, s = phrase qui contient le mot exactement, n = note (facultative) */
export const DECKS = {
  pro_en: {
    name: "Anglais pro · data & réunions", lang: "en", items: [
      { w: "deadline", m: "date limite", s: "We cannot miss the deadline on Friday." },
      { w: "stakeholder", m: "partie prenante", s: "Every stakeholder must approve the new dashboard." },
      { w: "forecast", m: "prévision", s: "The forecast shows a drop in diesel volumes." },
      { w: "insight", m: "enseignement, idée utile", s: "This chart gives a clear insight into our sales." },
      { w: "bottleneck", m: "goulot d'étranglement", s: "The slow query is the main bottleneck of the pipeline." },
      { w: "workload", m: "charge de travail", s: "My workload is very high this month." },
      { w: "trade-off", m: "compromis", s: "There is a trade-off between speed and accuracy." },
      { w: "outcome", m: "résultat, issue", s: "The outcome of the meeting was positive." },
      { w: "feedback", m: "retour, avis", s: "Thanks for your feedback on my presentation." },
      { w: "accuracy", m: "précision, exactitude", s: "The accuracy of the model improved by five points." },
      { w: "streamline", m: "simplifier, rationaliser", s: "We want to streamline the reporting process." },
      { w: "backlog", m: "liste de tâches en attente", s: "This ticket is still in the backlog." },
      { w: "rollout", m: "déploiement progressif", s: "The rollout will start next Monday." },
      { w: "root cause", m: "cause profonde", s: "We found the root cause of the bug." },
      { w: "troubleshoot", m: "diagnostiquer, dépanner", s: "I need an hour to troubleshoot this error." },
      { w: "requirement", m: "exigence, besoin", s: "The first requirement is a daily update." },
      { w: "prioritize", m: "prioriser", s: "We have to prioritize the most urgent tasks." },
      { w: "assess", m: "évaluer", s: "Let's assess the impact before we decide." },
      { w: "overview", m: "vue d'ensemble", s: "Can you give us a quick overview of the project?" },
      { w: "highlight", m: "souligner, mettre en avant", s: "I would like to highlight two key figures." },
      { w: "follow up", m: "faire le suivi, relancer", s: "I will follow up with the sales team tomorrow." },
      { w: "agenda", m: "ordre du jour", s: "The first point on the agenda is the budget." },
      { w: "wrap up", m: "conclure, terminer", s: "Let's wrap up the meeting in five minutes." },
      { w: "takeaway", m: "point clé à retenir", s: "The main takeaway is that costs are rising." },
      { w: "clarify", m: "clarifier", s: "Could you clarify what you mean by margin?" },
      { w: "postpone", m: "reporter", s: "We decided to postpone the launch." },
      { w: "on track", m: "dans les temps, sur la bonne voie", s: "The project is on track for June." },
      { w: "behind schedule", m: "en retard sur le planning", s: "We are two weeks behind schedule." },
      { w: "figure out", m: "comprendre, trouver", s: "I need to figure out why the numbers differ." },
      { w: "come up with", m: "trouver, proposer (une idée)", s: "I need to come up with a better idea." },
      { w: "sort out", m: "régler, résoudre", s: "Don't worry, I will sort out the access problem." },
      { w: "scale", m: "passer à l'échelle", s: "This solution does not scale to all stations." },
      { w: "reliable", m: "fiable", s: "We need reliable data before we publish." },
      { w: "upcoming", m: "à venir, prochain", s: "Let's discuss the upcoming release." },
      { w: "drawback", m: "inconvénient", s: "The main drawback is the cost." },
      { w: "benchmark", m: "point de comparaison, référence", s: "We use last year as a benchmark." },
      { w: "ownership", m: "responsabilité, appropriation", s: "Who takes ownership of this table?" },
      { w: "headcount", m: "effectif", s: "The headcount of the team will grow next year." },
      { w: "skill", m: "compétence", s: "Public speaking is a skill you can learn." },
      { w: "challenge", m: "défi, difficulté", s: "The biggest challenge is data quality." }
    ]
  },
  connect_en: {
    name: "Connecteurs logiques · anglais", lang: "en", items: [
      { w: "however", m: "cependant", s: "The model is fast; however, it is not very accurate." },
      { w: "therefore", m: "donc, par conséquent", s: "Prices went up; therefore, sales went down." },
      { w: "moreover", m: "de plus", s: "Moreover, the new tool is free." },
      { w: "whereas", m: "alors que (opposition)", s: "Diesel sales fell, whereas petrol sales rose." },
      { w: "although", m: "bien que", s: "Although it was late, we finished the report." },
      { w: "as a result", m: "en conséquence", s: "As a result, we changed our plan." },
      { w: "on the other hand", m: "d'un autre côté, en revanche", s: "On the other hand, the cloud is flexible." },
      { w: "in addition", m: "en plus, de surcroît", s: "In addition, we need more training." },
      { w: "for instance", m: "par exemple", s: "For instance, the dashboard shows daily stock." },
      { w: "despite", m: "malgré", s: "Despite the rain, the station was busy." , n: "despite + nom (jamais « despite of »)." },
      { w: "nevertheless", m: "néanmoins", s: "It was difficult; nevertheless, we succeeded." },
      { w: "meanwhile", m: "pendant ce temps", s: "Meanwhile, the other team tested the app." },
      { w: "furthermore", m: "en outre", s: "Furthermore, this method saves time." },
      { w: "unless", m: "à moins que", s: "We will launch on Monday unless there is a bug." },
      { w: "provided that", m: "à condition que", s: "I agree, provided that we test it first." },
      { w: "even though", m: "même si", s: "Even though I was tired, I spoke for two minutes." },
      { w: "to sum up", m: "pour résumer", s: "To sum up, the project is on track." },
      { w: "in short", m: "en bref", s: "In short, we need more data." },
      { w: "otherwise", m: "sinon, autrement", s: "Save your work, otherwise you will lose it." },
      { w: "thus", m: "ainsi, donc", s: "The query is shorter and thus faster." },
      { w: "overall", m: "globalement", s: "Overall, the results are good." },
      { w: "indeed", m: "en effet", s: "The test was indeed successful." },
      { w: "in fact", m: "en fait", s: "In fact, the error came from the source file." },
      { w: "besides", m: "d'ailleurs, en plus", s: "Besides, it is cheaper." },
      { w: "since", m: "puisque / depuis", s: "Since you are here, let's start." , n: "« since » = depuis un point de départ : since 2020 ; durée → for." }
    ]
  },
  connect_fr: {
    name: "Connecteurs logiques · français", lang: "fr", items: [
      { w: "néanmoins", m: "pourtant, malgré cela", s: "Le projet est difficile ; néanmoins, nous avançons." },
      { w: "toutefois", m: "cependant (soutenu)", s: "La méthode est rapide ; toutefois, elle coûte cher." },
      { w: "en effet", m: "car (confirme ou explique)", s: "Le chiffre baisse. En effet, la demande a chuté." },
      { w: "par ailleurs", m: "d'autre part, en plus", s: "Par ailleurs, l'outil est gratuit." },
      { w: "ainsi", m: "de cette façon, donc", s: "Ainsi, nous gagnons deux heures par semaine." },
      { w: "en outre", m: "de plus (soutenu)", s: "En outre, cette solution est plus fiable." },
      { w: "dès lors", m: "à partir de là, par conséquent", s: "Dès lors, il faut revoir le budget." },
      { w: "or", m: "mais (introduit un fait qui change tout)", s: "Il voulait partir tôt, or la réunion a duré." },
      { w: "afin de", m: "pour (but)", s: "Nous testons le modèle afin de vérifier sa précision." },
      { w: "bien que", m: "même si (+ subjonctif)", s: "Bien que ce soit difficile, je continue." , n: "Toujours suivi du subjonctif : bien que je sois." },
      { w: "en revanche", m: "par contre (registre soigné)", s: "Le gazole baisse ; en revanche, l'essence monte." },
      { w: "d'une part", m: "premier élément d'une paire d'arguments", s: "D'une part, c'est rapide ; d'autre part, c'est simple." },
      { w: "par conséquent", m: "donc, en conséquence", s: "Les prix ont augmenté ; par conséquent, les ventes ont baissé." },
      { w: "certes", m: "il est vrai que (concession)", s: "Certes, c'est cher, mais c'est efficace." },
      { w: "en somme", m: "en résumé", s: "En somme, le projet avance bien." },
      { w: "quant à", m: "en ce qui concerne", s: "Quant à moi, je préfère le télétravail." },
      { w: "pourvu que", m: "à condition que (+ subjonctif)", s: "J'accepte, pourvu que l'on teste d'abord." },
      { w: "étant donné", m: "vu, compte tenu de", s: "Étant donné les délais, il faut simplifier." },
      { w: "en définitive", m: "finalement, tout bien considéré", s: "En définitive, la solution cloud est la meilleure." },
      { w: "autrement dit", m: "en d'autres termes", s: "Autrement dit, nous devons tout refaire." }
    ]
  },
  false_friends: {
    name: "Faux amis anglais ↔ français", lang: "en", items: [
      { w: "actually", m: "en fait", s: "Actually, I prefer the second option.", n: "Piège : « actuellement » se dit currently." },
      { w: "eventually", m: "finalement, à la longue", s: "Eventually, the bug was fixed.", n: "Piège : « éventuellement » se dit possibly." },
      { w: "library", m: "bibliothèque", s: "I borrowed this book from the library.", n: "Piège : une librairie se dit a bookshop." },
      { w: "sensible", m: "raisonnable, sensé", s: "That is a sensible decision.", n: "Piège : « sensible » se dit sensitive." },
      { w: "attend", m: "assister à, participer à", s: "I will attend the meeting tomorrow.", n: "Piège : « attendre » se dit to wait." },
      { w: "assist", m: "aider", s: "Can you assist me with this report?", n: "Piège : « assister à » se dit to attend." },
      { w: "deception", m: "tromperie", s: "The ad was a deception.", n: "Piège : « déception » se dit disappointment." },
      { w: "lecture", m: "cours magistral, conférence", s: "The lecture lasted two hours.", n: "Piège : « lecture » se dit reading." },
      { w: "pretend", m: "faire semblant", s: "Don't pretend you understand.", n: "Piège : « prétendre » se dit to claim." },
      { w: "journey", m: "voyage, trajet", s: "The journey to work takes forty minutes.", n: "Piège : « journée » se dit day." },
      { w: "sympathetic", m: "compatissant", s: "My manager was very sympathetic.", n: "Piège : « sympathique » se dit nice ou friendly." },
      { w: "coin", m: "pièce de monnaie", s: "I found a coin on the floor.", n: "Piège : « coin » se dit corner." },
      { w: "delay", m: "retard", s: "There is a delay on the train line.", n: "Piège : « délai » se dit deadline ou time limit." },
      { w: "issue", m: "problème, sujet", s: "We have an issue with the server.", n: "Piège : « issue » (sortie) se dit way out ou outcome." },
      { w: "achieve", m: "atteindre, réussir", s: "We want to achieve our goal this quarter.", n: "Piège : « achever » se dit to finish." },
      { w: "support", m: "soutenir, aider", s: "My team will support the project.", n: "Piège : « supporter » (tolérer) se dit to stand ou to bear." },
      { w: "realize", m: "se rendre compte", s: "I didn't realize it was so late.", n: "Piège : « réaliser » (un projet) se dit to carry out." },
      { w: "fabric", m: "tissu", s: "This fabric is very soft.", n: "Piège : « fabrique » se dit factory." },
      { w: "location", m: "emplacement, lieu", s: "The new station has a great location.", n: "Piège : « location » se dit rental." },
      { w: "large", m: "grand", s: "We need a large table for the team.", n: "Piège : « large » (en largeur) se dit wide." },
      { w: "college", m: "établissement d'études supérieures", s: "He studied economics at college.", n: "Piège : « collège » se dit middle school." },
      { w: "demand", m: "exiger, demande (économie)", s: "Customers demand faster delivery.", n: "Piège : « demander » se dit to ask." }
    ]
  },
  pro_fr: {
    name: "Expressions pro · français", lang: "fr", items: [
      { w: "faire le point", m: "résumer où on en est", s: "On va faire le point sur le projet lundi." },
      { w: "prendre du recul", m: "regarder la situation de plus loin, calmement", s: "Il faut prendre du recul avant de décider." },
      { w: "être force de proposition", m: "proposer des idées soi-même", s: "Mon manager attend de moi que je sache être force de proposition." },
      { w: "tirer parti", m: "profiter, utiliser à son avantage", s: "Nous devons tirer parti de ces données." },
      { w: "mettre en avant", m: "souligner, valoriser", s: "Je veux mettre en avant les résultats de l'équipe." },
      { w: "en amont", m: "avant, au début d'un processus", s: "Il faut valider les données en amont." },
      { w: "en aval", m: "après, plus loin dans le processus", s: "Les erreurs se voient en aval, dans le rapport." },
      { w: "un levier", m: "un moyen d'action", s: "Le prix est un levier pour augmenter les ventes." },
      { w: "un enjeu", m: "ce qu'on peut gagner ou perdre", s: "La qualité des données est un enjeu majeur." },
      { w: "une piste", m: "une idée à explorer", s: "J'ai une piste pour corriger le problème." },
      { w: "arbitrer", m: "trancher entre plusieurs options", s: "Le directeur doit arbitrer entre les deux projets." },
      { w: "prioriser", m: "classer par ordre d'importance", s: "Il faut prioriser les demandes urgentes." },
      { w: "valoriser", m: "mettre en valeur, donner de la valeur", s: "Ce tableau de bord permet de valoriser le travail de l'équipe." },
      { w: "s'appuyer sur", m: "utiliser comme base", s: "Il faut s'appuyer sur les chiffres de l'an dernier." },
      { w: "au regard de", m: "en considérant, compte tenu de", s: "Au regard de ces chiffres, la tendance est claire." },
      { w: "faire remonter", m: "transmettre une information à la hiérarchie", s: "Je vais faire remonter le problème à mon responsable." },
      { w: "rebondir sur", m: "réagir à ce qu'un autre a dit", s: "Je voudrais rebondir sur ce que tu viens de dire." },
      { w: "un livrable", m: "un résultat concret à rendre", s: "Nous devons rendre un livrable en mars." },
      { w: "une échéance", m: "une date limite", s: "Nous avons une échéance vendredi." },
      { w: "piloter", m: "diriger, suivre de près", s: "Je vais piloter le projet de rationalisation des données." }
    ]
  }
};

/* ---------- Conseils d'experts (reformulés, avec source) ---------- */
export const EXPERT_TIPS = [
  {
    title: "Une habitude prend du temps, et un jour raté ne casse rien",
    body: "Dans l'étude de Phillippa Lally (UCL), il a fallu en moyenne 66 jours pour qu'un nouveau comportement devienne automatique, avec de grandes différences d'une personne à l'autre (de 18 à 254 jours). Bonne nouvelle : rater une occasion isolée n'a pas freiné la formation de l'habitude ; ce sont les oublis répétés qui l'ont empêchée.",
    app: "Parle te rappelle la règle « jamais deux jours de suite » et propose une version de 2 minutes pour les jours difficiles.",
    src: "UCL News — How long does it take to form a habit?", url: "https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit"
  },
  {
    title: "Se tester vaut mieux que relire",
    body: "Karpicke et Roediger ont montré, avec des paires de mots de vocabulaire, que relire une fois qu'on sait déjà n'améliore pas le souvenir une semaine plus tard, alors que se tester encore l'améliore fortement. Et les étudiants n'arrivaient pas à prédire ce qui marchait pour eux.",
    app: "Les cartes cachent la réponse, et les jeux t'obligent à retrouver le mot de mémoire.",
    src: "Karpicke & Roediger (2008), Science", url: "https://pubmed.ncbi.nlm.nih.gov/18276894/"
  },
  {
    title: "Espacer les révisions",
    body: "Une grande étude de Cepeda et ses collègues (plus de 1 350 personnes) montre que l'écart entre deux révisions change fortement ce qu'on retient. Plus on veut retenir longtemps, plus l'écart idéal entre les révisions s'allonge.",
    app: "Les mots reviennent le lendemain, puis à 3 jours, puis de plus en plus loin. Un mot oublié revient tout de suite.",
    src: "Cepeda et al. (2008), Psychological Science", url: "https://pubmed.ncbi.nlm.nih.gov/19076480/"
  },
  {
    title: "Équilibrer quatre types d'activités",
    body: "Le linguiste Paul Nation recommande de partager le temps à peu près à égalité entre quatre « fils » : comprendre (lire, écouter), produire (parler, écrire), étudier la langue (vocabulaire, grammaire, prononciation) et gagner en fluidité (refaire vite ce qu'on connaît déjà).",
    app: "Les quêtes du jour couvrent les quatre fils : Écouter/Lire, Parler et Écrire, Jouer, et la séance rapide pour la fluidité.",
    src: "Paul Nation — The Four Strands", url: "https://core.ac.uk/download/357330216.pdf"
  },
  {
    title: "Le shadowing aide la fluidité et l'intonation",
    body: "Une revue systématique de l'université d'Oxford conclut que répéter un enregistrement en même temps que l'orateur (shadowing) aide à être plus compréhensible, plus fluide et à avoir une meilleure mélodie de phrase. Les apprenants trouvent aussi l'exercice agréable.",
    app: "Dans « Apprendre », les boutons 🔊 te permettent d'écouter puis de répéter chaque phrase à voix haute.",
    src: "Shadowing for pronunciation: a systematic review (Oxford)", url: "https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2"
  },
  {
    title: "Lire des textes presque faciles",
    body: "Les chercheurs sur la lecture en langue étrangère (Hu et Nation, puis Schmitt et ses collègues) situent une bonne compréhension autour de 98 % de mots connus, soit environ un mot inconnu tous les 50 mots. Une étude récente nuance ce seuil, mais l'idée reste : choisis des textes où tu comprends presque tout.",
    app: "Règle simple : si tu dois chercher plus d'un mot par phrase, le texte est trop difficile.",
    src: "Schmitt, Jiang & Grabe (2011), Modern Language Journal", url: "https://www.lextutor.ca/cover/papers/schmitt_etal_2011.pdf"
  },
  {
    title: "Décider à l'avance : « Si…, alors je… »",
    body: "Peter Gollwitzer appelle ça des « intentions de mise en œuvre » : un plan qui relie un moment précis à une action précise. Une méta-analyse de 94 études et plus de 8 000 participants montre un effet moyen à fort sur l'atteinte des objectifs.",
    app: "Écris ton plan « Si…, alors… » sur l'écran d'accueil : il s'affiche chaque jour.",
    src: "Gollwitzer & Oettingen — Planning promotes goal striving", url: "https://www.socmot.uni-konstanz.de/sites/default/files/Gollwitzer_Oettingen_11_Planning_Goal_Striving.pdf"
  },
  {
    title: "Une image mentale + un test",
    body: "Miyatsu et McDaniel ont trouvé que la méthode du « mot-clé » (associer le mot étranger à une image ou un mot qui sonne pareil dans ta langue) combinée à des tests de mémoire donne de meilleurs résultats que la méthode du mot-clé seule.",
    app: "Dans le champ « explication » d'un mot, note ton image mentale (ex. deadline → « la ligne de mort » du projet).",
    src: "Miyatsu & McDaniel (2019), Memory & Cognition", url: "https://link.springer.com/content/pdf/10.3758/s13421-019-00936-2.pdf"
  }
];

/* ---------- Boîte à phrases (FR / EN) ---------- */
export const PHRASEBOOK = [
  { cat: "Donner son avis", items: [
    ["À mon avis, …", "In my opinion, …"],
    ["Je suis convaincu que …", "I'm convinced that …"],
    ["Ce qui me frappe, c'est que …", "What strikes me is that …"],
    ["Je suis plutôt d'accord avec …", "I tend to agree with …"]
  ]},
  { cat: "Argumenter", items: [
    ["Premièrement, … Ensuite, … Enfin, …", "First, … Then, … Finally, …"],
    ["La raison principale est que …", "The main reason is that …"],
    ["Prenons un exemple concret : …", "Let me give you a concrete example: …"],
    ["Les chiffres montrent que …", "The figures show that …"]
  ]},
  { cat: "Nuancer", items: [
    ["Certes, … mais …", "Admittedly, … but …"],
    ["Ça dépend de …", "It depends on …"],
    ["D'un côté, … de l'autre, …", "On the one hand, … on the other hand, …"],
    ["Je ne dirais pas que …, plutôt que …", "I wouldn't say that …, rather that …"]
  ]},
  { cat: "Être en désaccord poliment", items: [
    ["Je comprends ton point de vue, mais …", "I see your point, but …"],
    ["Je ne suis pas tout à fait d'accord.", "I'm not entirely sure I agree."],
    ["Est-ce qu'on pourrait voir les choses autrement ?", "Could we look at it another way?"],
    ["Je vois les choses un peu différemment.", "I see things slightly differently."]
  ]},
  { cat: "En réunion", items: [
    ["Pour rebondir sur ce que tu dis, …", "Just to build on what you said, …"],
    ["Je peux ajouter un point ?", "Can I add something?"],
    ["Pour résumer ce qu'on a décidé : …", "To sum up what we've agreed: …"],
    ["Qui s'en occupe, et pour quand ?", "Who's taking care of it, and by when?"]
  ]},
  { cat: "Demander une clarification", items: [
    ["Tu veux dire que … ?", "Do you mean that … ?"],
    ["Pourrais-tu préciser ce point ?", "Could you elaborate on that point?"],
    ["Si j'ai bien compris, …", "If I understand correctly, …"],
    ["Désolé, je n'ai pas saisi la fin.", "Sorry, I didn't catch the last part."]
  ]},
  { cat: "Conclure", items: [
    ["En conclusion, …", "In conclusion, …"],
    ["Au final, je pense que …", "All in all, I think that …"],
    ["Ce que je retiens, c'est que …", "My key takeaway is that …"],
    ["La prochaine étape, c'est …", "The next step is …"]
  ]}
];

/* ---------- Méthodes pour structurer un message ---------- */
export const METHODS = [
  { name: "PREP", desc: "Point → Raison → Exemple → Point. Idéal pour répondre à une question en réunion en 30 secondes.",
    ex: "Je pense qu'on doit automatiser ce rapport (Point). Il nous prend 3 heures par semaine (Raison). La semaine dernière, une erreur de copier-coller a faussé les chiffres (Exemple). Donc, automatisons-le (Point)." },
  { name: "Conclusion d'abord", desc: "Commence par ce que tu veux qu'on retienne, puis justifie. Les gens pressés écoutent les 10 premières secondes.",
    ex: "Le stock de gazole tiendra 3 jours de moins que prévu ; je propose d'avancer la commande. Voici pourquoi…" },
  { name: "SCQA", desc: "Situation → Complication → Question → Réponse. Pour une présentation ou un mail important.",
    ex: "Nous suivons les prix concurrents chaque jour (S). Mais le rapport arrive après la réunion de décision (C). Comment l'avoir à temps (Q) ? En lançant le calcul à 6 h au lieu de 9 h (R)." },
  { name: "Règle de 3", desc: "Trois arguments maximum. Au-delà, personne ne retient. Annonce-les : « J'ai trois raisons. »",
    ex: "J'ai trois raisons : c'est plus rapide, c'est moins cher, et c'est plus fiable." }
];

/* ---------- Pièges de prononciation (anglais pour francophones) ---------- */
export const PRONUNCIATION = [
  { title: "Le « th »", tip: "Langue entre les dents. Ce n'est ni « z » ni « s ».", pairs: [["think", "sink"], ["three", "free"], ["this", "dis"]] },
  { title: "Le « h » se prononce", tip: "Souffle léger, comme de la buée sur une vitre.", pairs: [["hand", "and"], ["heat", "eat"], ["hair", "air"]] },
  { title: "« i » court / « ee » long", tip: "« ship » est court et relâché ; « sheep » est long et souriant.", pairs: [["ship", "sheep"], ["live", "leave"], ["fill", "feel"]] },
  { title: "Les finales en -ed", tip: "Trois sons : /t/ après p, k, s, ch… (worked), /d/ en général (played), /ɪd/ après t ou d (wanted).", pairs: [["worked", "played"], ["wanted", "needed"], ["stopped", "changed"]] },
  { title: "L'accent tonique", tip: "Une syllabe est plus forte que les autres. Le français est plat, l'anglais monte et descend.", pairs: [["PREsent", "preSENT"], ["REcord", "reCORD"], ["DEvelop", "deVElop"]] }
];

/* ---------- Erreurs fréquentes des francophones ---------- */
export const COMMON_MISTAKES = {
  en: [
    ["I am agree.", "I agree.", "« agree » est un verbe : pas de « am »."],
    ["I have 25 years.", "I am 25 (years old).", "L'âge se dit avec « to be »."],
    ["I work here since 3 years.", "I have been working here for 3 years.", "Durée = for + present perfect."],
    ["Can you explain me?", "Can you explain it to me?", "explain something to someone."],
    ["It depends of the data.", "It depends on the data.", "depend on."],
    ["We discussed about the budget.", "We discussed the budget.", "discuss n'a pas de préposition."],
    ["I need some informations.", "I need some information.", "information est indénombrable (pareil : advice, feedback)."],
    ["The people is happy.", "The people are happy.", "people est pluriel."],
    ["I am working here for two years.", "I have been working here for two years.", "Action commencée dans le passé et qui continue."],
    ["Actually, I live in Évry.", "Currently, I live in Évry.", "actually = en fait ; actuellement = currently."]
  ],
  fr: [
    ["Malgré qu'il pleuve…", "Bien qu'il pleuve…", "« malgré que » est à éviter à l'écrit soigné."],
    ["Pallier à un problème", "Pallier un problème", "pallier est transitif direct."],
    ["Je me rappelle de ce jour.", "Je me rappelle ce jour. / Je me souviens de ce jour.", "se rappeler quelque chose, se souvenir de quelque chose."],
    ["Comme même", "Quand même", "Expression figée : quand même."],
    ["Il est sensé venir.", "Il est censé venir.", "censé = supposé ; sensé = raisonnable."],
    ["Je vais lui demander, si il est là.", "…, s'il est là.", "si + il → s'il."],
    ["Si j'aurais su…", "Si j'avais su…", "Après « si » d'hypothèse : jamais de conditionnel."],
    ["J'ai manger.", "J'ai mangé.", "Astuce : remplace par « vendu » ; si ça marche → -é."],
    ["Ils croivent que…", "Ils croient que…", "Verbe croire : ils croient."],
    ["Au jour d'aujourd'hui", "Aujourd'hui", "Pléonasme à éviter."]
  ]
};

/* ---------- Badges ---------- */
export const BADGES = [
  { id: "first_talk", icon: "🎤", name: "Premier mot", desc: "Faire sa première séance" },
  { id: "streak3", icon: "🔥", name: "Allumé", desc: "3 jours de suite" },
  { id: "streak7", icon: "🔥", name: "Une semaine", desc: "7 jours de suite" },
  { id: "streak30", icon: "🏆", name: "Défi 30 jours", desc: "30 jours de suite" },
  { id: "words20", icon: "📚", name: "Collectionneur", desc: "20 mots enregistrés" },
  { id: "words100", icon: "🧠", name: "Dictionnaire vivant", desc: "100 mots enregistrés" },
  { id: "writer", icon: "✍️", name: "Plume", desc: "Écrire 5 idées" },
  { id: "corrector", icon: "🩹", name: "Perfectionniste", desc: "Appliquer 20 corrections" },
  { id: "gamer", icon: "🎮", name: "Joueur", desc: "Jouer 10 parties" },
  { id: "combo10", icon: "⚡", name: "Combo x10", desc: "10 bonnes réponses d'affilée" },
  { id: "perfect_day", icon: "🌟", name: "Journée parfaite", desc: "Les 4 quêtes du jour" },
  { id: "bilingual", icon: "🌍", name: "Bilingue", desc: "10 séances en FR et 10 en EN" }
];

export const LEVEL_TITLES = ["Débutant", "Apprenti", "Bavard", "Orateur", "Débatteur", "Tribun", "Conférencier", "Maître de la parole"];

/* ---------- Débloquer le mental ---------- */
export const MINDSET = {
  intro: "Se bloquer face à une langue est courant : les chercheurs parlent d'« anxiété en langue étrangère ». Elle vient surtout de la peur d'être jugé et de croyances du type « je ne suis pas doué ». Bonne nouvelle : ces croyances s'apprennent, donc elles se désapprennent.",
  src: { name: "Horwitz, Horwitz & Cope (1986), Foreign Language Classroom Anxiety", url: "https://www.ling.ohio-state.edu/research/groups/lacqueys/readings/horowitz.pdf" },
  exercises: [
    { t: "Croyance → preuve", d: "Écris la phrase qui te bloque, puis une preuve concrète qui la contredit. Refais-le chaque fois que la pensée revient." },
    { t: "Objectif : 3 fautes", d: "Pendant ta séance, ton but est de faire au moins 3 fautes. Une faute prouve que tu essaies ; le silence ne t'apprend rien." },
    { t: "Changer les mots", d: "Remplace « je ne parle pas anglais » par « je suis en train d'apprendre l'anglais ». Ton cerveau croit ce que tu répètes." },
    { t: "Petites marches", d: "Seul (enregistré) → avec un tuteur → en club → en réunion. On monte une marche quand la précédente devient facile." },
    { t: "Se souvenir d'où on vient", d: "Tu parles déjà plusieurs langues. Note la liste de tout ce que tu sais déjà faire dans chacune : c'est ta preuve que tu sais apprendre." }
  ],
  when: "Si le blocage dépasse les langues (anxiété dans beaucoup de situations, sommeil ou travail touchés, évitement fréquent), parles-en à ton médecin traitant ou à un psychologue. Les thérapies cognitives et comportementales (TCC) travaillent sur ces croyances."
};

/* ---------- Phrase du jour en darija (affichée sous ta devise) ---------- */
export const DARIJA = [
  { ar: "ما تحشمش، تكلم!", lat: "Ma t7chemch, tkellem !", fr: "N'aie pas honte, parle !" },
  { ar: "نقطة بنقطة كيحمل الواد", lat: "Nqta b nqta kay7mel lwad", fr: "Goutte après goutte, la rivière déborde : chaque petit effort compte." },
  { ar: "اللي بغا العسل يصبر لقريص النحل", lat: "Lli bgha l3sel ysber l9ris n-n7el", fr: "Qui veut le miel supporte les piqûres des abeilles." },
  { ar: "شوية بشوية", lat: "Chwiya b chwiya", fr: "Petit à petit." },
  { ar: "اللي بغا يربح، العام طويل", lat: "Lli bgha yrbe7, l3am twil", fr: "Qui veut réussir a toute l'année devant lui : patience." }
];
