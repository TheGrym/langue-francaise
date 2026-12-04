/*
 * Données de l'application Langue Française.
 * Programme complet : connaissance/notions.md
 * Ajout d'exercices : instruction/skills/skill-ajout-exercice.md
 *
 * Format d'un exercice :
 *   id       identifiant unique et stable (ne jamais le réutiliser : il sert au suivi de progression)
 *   notion   identifiant de la notion (A1, B2…)
 *   phrase   la phrase, avec ___ à la place du mot à trouver
 *   verbe    l'infinitif (ou le mot) à accorder / conjuguer
 *   choix    les propositions affichées
 *   reponses la ou les réponses acceptées (doivent figurer dans choix)
 *   regle    l'explication courte
 *   piege    (facultatif) le piège courant
 *   source   la référence
 */

const SOURCES = {
  BG: "Bescherelle, La grammaire pour tous (Hatier)",
  BC: "Bescherelle, La conjugaison pour tous (Hatier)",
  GR: "Grevisse & Goosse, Le Bon Usage (De Boeck)",
  AF: "Académie française, « Dire, ne pas dire »"
};

const MODULES = [
  { id: "A", titre: "Accord du participe passé" },
  { id: "B", titre: "Accord sujet-verbe" },
  { id: "C", titre: "Adjectifs et déterminants" },
  { id: "D", titre: "Conjugaison : formes et terminaisons" },
  { id: "E", titre: "Conjugaison : modes et temps" }
];

const NOTIONS = [
  { id: "A1", titre: "Participe passé avec être", priorite: 1 },
  { id: "A2", titre: "Participe passé avec avoir", priorite: 1 },
  { id: "A3", titre: "Avoir + complément placé avant (que…)", priorite: 1 },
  { id: "A4", titre: "Avoir + pronom complément (le, la, les…)", priorite: 1 },
  { id: "A5", titre: "Verbes pronominaux", priorite: 2 },
  { id: "A6", titre: "Participe passé suivi d'un infinitif", priorite: 3 },
  { id: "A7", titre: "Participe passé avec « en »", priorite: 3 },
  { id: "A8", titre: "Verbes impersonnels, coûté, duré…", priorite: 3 },

  { id: "B1", titre: "Sujet éloigné du verbe", priorite: 1 },
  { id: "B2", titre: "Sujet « qui » (c'est moi qui…)", priorite: 1 },
  { id: "B3", titre: "Sujet inversé", priorite: 2 },
  { id: "B4", titre: "La plupart, la majorité de…", priorite: 2 },
  { id: "B5", titre: "Plusieurs sujets, ainsi que, ni… ni", priorite: 3 },

  { id: "C1", titre: "Adjectif avec plusieurs noms", priorite: 2 },
  { id: "C2", titre: "Ci-joint, ci-inclus", priorite: 1 },
  { id: "C3", titre: "Tout, toute, tous, toutes", priorite: 2 },
  { id: "C4", titre: "Même, quelque, quel que", priorite: 2 },
  { id: "C5", titre: "Adjectifs de couleur et composés", priorite: 3 },
  { id: "C6", titre: "Demi, nu, possible", priorite: 3 },
  { id: "C7", titre: "Vingt, cent, mille", priorite: 3 },

  { id: "D1", titre: "-é, -er, -ez, -ait", priorite: 1 },
  { id: "D2", titre: "Futur (-rai) ou conditionnel (-rais)", priorite: 1 },
  { id: "D3", titre: "Passé simple (-ai) ou imparfait (-ais)", priorite: 3 },
  { id: "D4", titre: "Impératif", priorite: 2 },
  { id: "D5", titre: "Présent des verbes pièges", priorite: 2 },
  { id: "D6", titre: "Futur et conditionnel des irréguliers", priorite: 2 },
  { id: "D7", titre: "Auxiliaire être ou avoir", priorite: 3 },

  { id: "E1", titre: "Subjonctif (il faut que, bien que…)", priorite: 1 },
  { id: "E2", titre: "Après que + indicatif", priorite: 2 },
  { id: "E3", titre: "Si + imparfait → conditionnel", priorite: 1 },
  { id: "E4", titre: "Conditionnel de politesse", priorite: 2 },
  { id: "E5", titre: "Concordance des temps", priorite: 3 },
  { id: "E6", titre: "Espérer, penser, croire : indicatif ou subjonctif", priorite: 2 }
];

const EXERCICES = [
  /* ===== A1 — Participe passé avec être ===== */
  {
    id: "A1-01", notion: "A1",
    phrase: "Les factures sont ___ ce matin.", verbe: "arriver",
    choix: ["arrivé", "arrivés", "arrivée", "arrivées"], reponses: ["arrivées"],
    regle: "Avec l'auxiliaire être, le participe passé s'accorde en genre et en nombre avec le sujet : « les factures » est féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "A1-02", notion: "A1",
    phrase: "Madame Martin, vous êtes ___ à la réunion de lundi.", verbe: "convier",
    choix: ["convié", "conviée", "conviés", "conviez"], reponses: ["conviée"],
    regle: "Avec être, accord avec le sujet. Ici « vous » désigne une seule personne, une femme : féminin singulier.",
    piege: "Le « vous » de politesse est singulier : on n'écrit pas « conviés » quand on s'adresse à une seule personne.",
    source: SOURCES.BG
  },
  {
    id: "A1-03", notion: "A1",
    phrase: "Nos deux directrices sont ___ hier soir.", verbe: "partir",
    choix: ["parti", "partis", "partie", "parties"], reponses: ["parties"],
    regle: "Avec être, accord avec le sujet « nos deux directrices » : féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "A1-04", notion: "A1",
    phrase: "Le contrat et l'avenant ont été ___ par le client.", verbe: "signer",
    choix: ["signé", "signés", "signée", "signer"], reponses: ["signés"],
    regle: "À la forme passive (« ont été » + participe), le participe s'accorde avec le sujet. Deux noms masculins : masculin pluriel.",
    piege: "« Ont » fait penser à l'auxiliaire avoir, mais c'est « été » (être) qui commande l'accord de « signés ».",
    source: SOURCES.BG
  },
  {
    id: "A1-05", notion: "A1",
    phrase: "La réunion est ___ à jeudi.", verbe: "reporter",
    choix: ["reporté", "reportée", "reportés", "reporter"], reponses: ["reportée"],
    regle: "Avec être, accord avec le sujet « la réunion » : féminin singulier.",
    source: SOURCES.BG
  },
  {
    id: "A1-06", notion: "A1",
    phrase: "Mon collègue et moi, nous sommes ___ en retard.", verbe: "arriver",
    choix: ["arrivé", "arrivés", "arrivée", "arrivées"], reponses: ["arrivés"],
    regle: "Avec être, accord avec le sujet « nous » (mon collègue et moi). Dès qu'il y a un masculin dans le groupe, l'accord se fait au masculin pluriel.",
    source: SOURCES.BG
  },

  /* ===== A2 — Participe passé avec avoir ===== */
  {
    id: "A2-01", notion: "A2",
    phrase: "Les stagiaires ont ___ le rapport.", verbe: "terminer",
    choix: ["terminé", "terminés", "terminées", "terminer"], reponses: ["terminé"],
    regle: "Avec l'auxiliaire avoir, le participe passé ne s'accorde jamais avec le sujet. Ici le complément (« le rapport ») est placé après : pas d'accord.",
    source: SOURCES.BG
  },
  {
    id: "A2-02", notion: "A2",
    phrase: "Elles ont ___ toute la matinée.", verbe: "travailler",
    choix: ["travaillé", "travaillées", "travaillés", "travailler"], reponses: ["travaillé"],
    regle: "Avec avoir, pas d'accord avec le sujet « elles ». Il n'y a pas de complément d'objet direct placé avant : le participe reste invariable.",
    piege: "« Toute la matinée » indique une durée, ce n'est pas un complément d'objet direct.",
    source: SOURCES.BG
  },
  {
    id: "A2-03", notion: "A2",
    phrase: "Ma responsable a ___ le budget.", verbe: "valider",
    choix: ["validé", "validée", "valider", "validait"], reponses: ["validé"],
    regle: "Avec avoir, pas d'accord avec le sujet « ma responsable ». Le complément « le budget » est placé après : invariable.",
    source: SOURCES.BG
  },
  {
    id: "A2-04", notion: "A2",
    phrase: "Nous avons ___ plusieurs devis.", verbe: "comparer",
    choix: ["comparé", "comparés", "comparer", "comparez"], reponses: ["comparé"],
    regle: "Avec avoir, le complément « plusieurs devis » est placé après le verbe : pas d'accord.",
    source: SOURCES.BG
  },
  {
    id: "A2-05", notion: "A2",
    phrase: "Les équipes ont ___ en place de nouvelles procédures.", verbe: "mettre",
    choix: ["mis", "mise", "mises", "mit"], reponses: ["mis"],
    regle: "Avec avoir, le complément « de nouvelles procédures » est placé après le verbe : pas d'accord.",
    piege: "Le participe passé de mettre est « mis » ; « mit » est le passé simple (il mit).",
    source: SOURCES.BG
  },
  {
    id: "A2-06", notion: "A2",
    phrase: "Vous avez ___ les clients ?", verbe: "appeler",
    choix: ["appelé", "appelés", "appeler", "appelez"], reponses: ["appelé"],
    regle: "Après l'auxiliaire avoir, on met le participe passé (-é). Le complément « les clients » est après : pas d'accord.",
    piege: "Astuce : remplace par « vendre » → « vous avez vendu » : c'est donc le participe passé « appelé », pas l'infinitif.",
    source: SOURCES.BG
  },

  /* ===== A3 — Avoir + complément placé avant ===== */
  {
    id: "A3-01", notion: "A3",
    phrase: "Les documents que j'ai ___ sont incomplets.", verbe: "recevoir",
    choix: ["reçu", "reçus", "reçue", "reçues"], reponses: ["reçus"],
    regle: "Avec avoir, le participe s'accorde avec le complément d'objet direct s'il est placé avant. J'ai reçu quoi ? « que », qui reprend « les documents » (masculin pluriel).",
    source: SOURCES.BG
  },
  {
    id: "A3-02", notion: "A3",
    phrase: "La proposition que vous avez ___ a été acceptée.", verbe: "faire",
    choix: ["fait", "faite", "faits", "faites"], reponses: ["faite"],
    regle: "Vous avez fait quoi ? « que », mis pour « la proposition », placé avant : accord au féminin singulier.",
    source: SOURCES.BG
  },
  {
    id: "A3-03", notion: "A3",
    phrase: "Voici les remarques que nous avons ___.", verbe: "formuler",
    choix: ["formulé", "formulés", "formulées", "formuler"], reponses: ["formulées"],
    regle: "Nous avons formulé quoi ? « que », mis pour « les remarques » (féminin pluriel), placé avant : accord.",
    source: SOURCES.BG
  },
  {
    id: "A3-04", notion: "A3",
    phrase: "Quelles solutions avez-vous ___ ?", verbe: "retenir",
    choix: ["retenu", "retenus", "retenue", "retenues"], reponses: ["retenues"],
    regle: "Dans une question, le complément « quelles solutions » est placé avant le verbe : accord au féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "A3-05", notion: "A3",
    phrase: "Les heures qu'il a ___ à ce projet sont nombreuses.", verbe: "consacrer",
    choix: ["consacré", "consacrés", "consacrée", "consacrées"], reponses: ["consacrées"],
    regle: "Il a consacré quoi ? « que » (qu'), mis pour « les heures », placé avant : accord au féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "A3-06", notion: "A3",
    phrase: "Combien de dossiers avez-vous ___ ?", verbe: "traiter",
    choix: ["traité", "traités", "traitée", "traitées"], reponses: ["traités"],
    regle: "Le complément « combien de dossiers » est placé avant le verbe : le participe s'accorde avec « dossiers » (masculin pluriel).",
    source: SOURCES.GR
  },

  /* ===== A4 — Avoir + pronom complément ===== */
  {
    id: "A4-01", notion: "A4",
    phrase: "Ces offres, je les ai ___ hier.", verbe: "valider",
    choix: ["validé", "validés", "validée", "validées"], reponses: ["validées"],
    regle: "J'ai validé quoi ? « les », mis pour « ces offres » (féminin pluriel). Le pronom est placé avant le verbe : accord.",
    source: SOURCES.BG
  },
  {
    id: "A4-02", notion: "A4",
    phrase: "La note de service ? Je l'ai ___ à toute l'équipe.", verbe: "transmettre",
    choix: ["transmis", "transmise", "transmises", "transmit"], reponses: ["transmise"],
    regle: "J'ai transmis quoi ? « l' », mis pour « la note de service » (féminin singulier), placé avant : accord.",
    source: SOURCES.BG
  },
  {
    id: "A4-03", notion: "A4",
    phrase: "Madame, nous vous avons ___ par courrier.", verbe: "informer",
    choix: ["informé", "informée", "informés", "informer"], reponses: ["informée"],
    regle: "Nous avons informé qui ? « vous », placé avant, qui désigne une femme : féminin singulier.",
    piege: "Le pronom « vous » est complément ici, pas sujet : c'est lui qui commande l'accord.",
    source: SOURCES.BG
  },
  {
    id: "A4-04", notion: "A4",
    phrase: "Le rapport, nous l'avons ___ ce matin.", verbe: "relire",
    choix: ["relu", "relue", "relus", "relit"], reponses: ["relu"],
    regle: "Nous avons relu quoi ? « l' », mis pour « le rapport » (masculin singulier), placé avant : accord au masculin singulier, donc pas de marque visible.",
    piege: "« l' » peut remplacer « le » ou « la » : retrouve le nom qu'il remplace avant d'accorder.",
    source: SOURCES.BG
  },
  {
    id: "A4-05", notion: "A4",
    phrase: "Les candidates ? Le jury les a toutes ___.", verbe: "recevoir",
    choix: ["reçu", "reçus", "reçue", "reçues"], reponses: ["reçues"],
    regle: "Le jury a reçu qui ? « les », mis pour « les candidates » (féminin pluriel), placé avant : accord.",
    source: SOURCES.BG
  },
  {
    id: "A4-06", notion: "A4",
    phrase: "Cette erreur, il ne l'a pas ___.", verbe: "voir",
    choix: ["vu", "vue", "vus", "vues"], reponses: ["vue"],
    regle: "Il n'a pas vu quoi ? « l' », mis pour « cette erreur » (féminin singulier), placé avant : accord.",
    source: SOURCES.BG
  },

  /* ===== B1 — Sujet éloigné du verbe ===== */
  {
    id: "B1-01", notion: "B1",
    phrase: "La liste des participants inscrits ___ jointe à ce message.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["est"],
    regle: "Le verbe s'accorde avec le noyau du sujet : « la liste » (singulier). « Des participants inscrits » n'est qu'un complément.",
    piege: "Le pluriel « participants inscrits », juste avant le verbe, attire l'accord. Demande-toi : qu'est-ce qui est joint ? La liste.",
    source: SOURCES.BG
  },
  {
    id: "B1-02", notion: "B1",
    phrase: "Le nombre de demandes ___ fortement augmenté.", verbe: "avoir (présent)",
    choix: ["a", "ont"], reponses: ["a"],
    regle: "Le sujet est « le nombre » (singulier) : c'est le nombre qui a augmenté, pas les demandes.",
    source: SOURCES.GR
  },
  {
    id: "B1-03", notion: "B1",
    phrase: "Les conclusions du rapport de l'auditeur ___ claires.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Le noyau du sujet est « les conclusions » (pluriel). « Du rapport de l'auditeur » est un complément.",
    piege: "Ici, c'est le singulier « l'auditeur », juste avant le verbe, qui trompe.",
    source: SOURCES.BG
  },
  {
    id: "B1-04", notion: "B1",
    phrase: "Chacun des responsables ___ son planning lundi.", verbe: "recevoir (présent)",
    choix: ["reçoit", "reçoivent"], reponses: ["reçoit"],
    regle: "« Chacun » est toujours singulier : le verbe s'accorde au singulier, même suivi de « des responsables ».",
    source: SOURCES.BG
  },
  {
    id: "B1-05", notion: "B1",
    phrase: "Les dossiers que le service juridique nous a transmis ___ incomplets.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Le sujet de « sont » est « les dossiers » (pluriel), séparé du verbe par toute une proposition relative.",
    piege: "« Le service juridique » est le sujet de « a transmis », pas de « sont ».",
    source: SOURCES.BG
  },
  {
    id: "B1-06", notion: "B1",
    phrase: "Le responsable des ventes et des achats ___ absent cette semaine.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["est"],
    regle: "Une seule personne : « le responsable ». « Des ventes et des achats » complète ce nom, ce n'est pas un second sujet.",
    source: SOURCES.BG
  },

  /* ===== B2 — Sujet « qui » ===== */
  {
    id: "B2-01", notion: "B2",
    phrase: "C'est moi qui ___ validé ce devis.", verbe: "avoir (présent)",
    choix: ["ai", "a", "avons"], reponses: ["ai"],
    regle: "Le pronom « qui » prend la personne de son antécédent : « moi » = 1ʳᵉ personne du singulier, donc « j'ai » → « moi qui ai ».",
    piege: "« C'est moi qui a » est une faute très fréquente : « qui » n'est pas toujours à la 3ᵉ personne.",
    source: SOURCES.BG
  },
  {
    id: "B2-02", notion: "B2",
    phrase: "C'est vous qui ___ raison.", verbe: "avoir (présent)",
    choix: ["avez", "a", "ont"], reponses: ["avez"],
    regle: "L'antécédent de « qui » est « vous » : le verbe se met à la 2ᵉ personne du pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B2-03", notion: "B2",
    phrase: "C'est nous qui ___ le compte rendu.", verbe: "rédiger (présent)",
    choix: ["rédigeons", "rédigent", "rédige"], reponses: ["rédigeons"],
    regle: "L'antécédent de « qui » est « nous » : 1ʳᵉ personne du pluriel. Le « e » de « rédigeons » garde le son [ʒ] devant le « o ».",
    source: SOURCES.BG
  },
  {
    id: "B2-04", notion: "B2",
    phrase: "Ce sont mes collègues qui ___ la présentation.", verbe: "préparer (présent)",
    choix: ["prépare", "préparent", "préparez"], reponses: ["préparent"],
    regle: "L'antécédent de « qui » est « mes collègues » : 3ᵉ personne du pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B2-05", notion: "B2",
    phrase: "Toi qui ___ bien le dossier, peux-tu me répondre ?", verbe: "connaître (présent)",
    choix: ["connais", "connaît", "connaissent"], reponses: ["connais"],
    regle: "L'antécédent de « qui » est « toi » : 2ᵉ personne du singulier, « tu connais ».",
    source: SOURCES.BG
  },
  {
    id: "B2-06", notion: "B2",
    phrase: "C'est le directeur et moi qui ___ signé l'accord.", verbe: "avoir (présent)",
    choix: ["avons", "ont", "ai"], reponses: ["avons"],
    regle: "« Le directeur et moi » équivaut à « nous » : la 1ʳᵉ personne l'emporte, donc « qui avons ».",
    source: SOURCES.GR
  },

  /* ===== C2 — Ci-joint, ci-inclus ===== */
  {
    id: "C2-01", notion: "C2",
    phrase: "Veuillez trouver les factures ___.", verbe: "ci-joint",
    choix: ["ci-joint", "ci-jointe", "ci-joints", "ci-jointes"], reponses: ["ci-jointes"],
    regle: "Placé après le nom, « ci-joint » se comporte comme un adjectif et s'accorde : « les factures » → ci-jointes.",
    source: SOURCES.AF
  },
  {
    id: "C2-02", notion: "C2",
    phrase: "___ les documents demandés.", verbe: "ci-joint",
    choix: ["Ci-joint", "Ci-joints", "Ci-jointes"], reponses: ["Ci-joint"],
    regle: "En tête de phrase, « ci-joint » est invariable.",
    source: SOURCES.AF
  },
  {
    id: "C2-03", notion: "C2",
    phrase: "Vous trouverez ___ copie du contrat.", verbe: "ci-joint",
    choix: ["ci-joint", "ci-jointe"], reponses: ["ci-joint"],
    regle: "Devant un nom employé sans déterminant (« copie », sans « la » ni « une »), « ci-joint » est invariable.",
    source: SOURCES.AF
  },
  {
    id: "C2-04", notion: "C2",
    phrase: "Les pièces justificatives sont ___.", verbe: "ci-joint",
    choix: ["ci-joint", "ci-jointe", "ci-jointes"], reponses: ["ci-jointes"],
    regle: "Employé comme attribut (après « être »), « ci-joint » s'accorde avec le sujet : « les pièces » → ci-jointes.",
    source: SOURCES.AF
  },
  {
    id: "C2-05", notion: "C2",
    phrase: "Je vous renvoie la lettre ___ signée.", verbe: "ci-joint",
    choix: ["ci-joint", "ci-jointe", "ci-jointes"], reponses: ["ci-jointe"],
    regle: "Placé après le nom « la lettre », « ci-joint » s'accorde : féminin singulier.",
    source: SOURCES.AF
  },
  {
    id: "C2-06", notion: "C2",
    phrase: "Les tarifs ___ sont à jour.", verbe: "ci-inclus",
    choix: ["ci-inclus", "ci-incluse", "ci-incluses"], reponses: ["ci-inclus"],
    regle: "« Ci-inclus » suit les mêmes règles que « ci-joint » : après le nom, il s'accorde. « Les tarifs » est masculin pluriel → ci-inclus (le « s » est déjà là).",
    source: SOURCES.GR
  },

  /* ===== D1 — -é, -er, -ez, -ait ===== */
  {
    id: "D1-01", notion: "D1",
    phrase: "Je vais vous ___ le dossier demain.", verbe: "envoyer",
    choix: ["envoyer", "envoyé", "envoyez", "envoyait"], reponses: ["envoyer"],
    regle: "Après un verbe conjugué comme « aller », on met l'infinitif (-er).",
    piege: "Astuce : remplace par « prendre ». « Je vais vous prendre » → infinitif, donc « envoyer ».",
    source: SOURCES.BC
  },
  {
    id: "D1-02", notion: "D1",
    phrase: "Nous avons ___ votre demande.", verbe: "étudier",
    choix: ["étudier", "étudié", "étudiez", "étudiait"], reponses: ["étudié"],
    regle: "Après l'auxiliaire avoir, on met le participe passé (-é).",
    piege: "Astuce : « Nous avons pris » → participe passé, donc « étudié ».",
    source: SOURCES.BC
  },
  {
    id: "D1-03", notion: "D1",
    phrase: "Merci de me ___ dès que possible.", verbe: "rappeler",
    choix: ["rappeler", "rappelé", "rappelez"], reponses: ["rappeler"],
    regle: "Après une préposition (« de », « à », « pour »…), on met l'infinitif.",
    piege: "Astuce : « Merci de me prendre… » → infinitif, donc « rappeler ».",
    source: SOURCES.BC
  },
  {
    id: "D1-04", notion: "D1",
    phrase: "Vous nous ___ le rapport demain ?", verbe: "envoyer",
    choix: ["envoyer", "envoyé", "envoyez", "envoyait"], reponses: ["envoyez"],
    regle: "Le sujet « vous » commande le verbe conjugué au présent : « vous envoyez ».",
    piege: "Astuce : « Vous nous prenez… » → forme conjuguée avec « vous », donc « envoyez ».",
    source: SOURCES.BC
  },
  {
    id: "D1-05", notion: "D1",
    phrase: "Le dossier sera ___ lundi.", verbe: "traiter",
    choix: ["traiter", "traité", "traitez", "traitait"], reponses: ["traité"],
    regle: "Après l'auxiliaire être (ici au futur, « sera »), on met le participe passé, accordé avec le sujet « le dossier ».",
    piege: "Astuce : « Le dossier sera pris » → participe passé, donc « traité ».",
    source: SOURCES.BC
  },
  {
    id: "D1-06", notion: "D1",
    phrase: "L'an dernier, il ___ toujours ses notes la veille.", verbe: "préparer",
    choix: ["préparer", "préparé", "préparez", "préparait"], reponses: ["préparait"],
    regle: "Une habitude dans le passé s'exprime à l'imparfait : « il préparait ».",
    source: SOURCES.BC
  },

  /* ===== D2 — Futur (-rai) ou conditionnel (-rais) ===== */
  {
    id: "D2-01", notion: "D2",
    phrase: "Je vous ___ le compte rendu demain matin.", verbe: "envoyer",
    choix: ["enverrai", "enverrais"], reponses: ["enverrai"],
    regle: "Une action certaine et à venir s'exprime au futur : « j'enverrai » (-rai).",
    piege: "Astuce : remplace « je » par « nous ». « Nous enverrons » (futur) sonne juste, pas « nous enverrions » : donc -rai.",
    source: SOURCES.BC
  },
  {
    id: "D2-02", notion: "D2",
    phrase: "Je ___ savoir si le poste est toujours disponible.", verbe: "vouloir",
    choix: ["voudrai", "voudrais"], reponses: ["voudrais"],
    regle: "Pour formuler poliment un souhait, on emploie le conditionnel : « je voudrais » (-rais).",
    piege: "Astuce : « Nous voudrions savoir » (conditionnel) sonne juste, pas « nous voudrons savoir » : donc -rais.",
    source: SOURCES.BC
  },
  {
    id: "D2-03", notion: "D2",
    phrase: "Si j'avais le temps, je ___ la formation.", verbe: "suivre",
    choix: ["suivrai", "suivrais"], reponses: ["suivrais"],
    regle: "Après « si » + imparfait, la conséquence se met au conditionnel : « je suivrais ».",
    source: SOURCES.BC
  },
  {
    id: "D2-04", notion: "D2",
    phrase: "Dès que j'aurai les chiffres, je vous ___.", verbe: "appeler",
    choix: ["appellerai", "appellerais", "appelerai"], reponses: ["appellerai"],
    regle: "Action future et certaine (« dès que j'aurai ») : futur, « j'appellerai ». Appeler double le « l » devant un « e » muet.",
    piege: "« Appelerai » avec un seul « l » est une faute d'orthographe.",
    source: SOURCES.BC
  },
  {
    id: "D2-05", notion: "D2",
    phrase: "Demain, je ___ au bureau dès 8 heures.", verbe: "être",
    choix: ["serai", "serais"], reponses: ["serai"],
    regle: "Une information certaine pour demain : futur, « je serai ».",
    piege: "Astuce : « Demain, nous serons au bureau » (futur), pas « nous serions » : donc -rai.",
    source: SOURCES.BC
  },
  {
    id: "D2-06", notion: "D2",
    phrase: "À votre place, je ___ ce devis.", verbe: "accepter",
    choix: ["accepterai", "accepterais"], reponses: ["accepterais"],
    regle: "« À votre place » introduit une situation imaginaire : conditionnel, « j'accepterais ».",
    source: SOURCES.BC
  },

  /* ===== E1 — Subjonctif ===== */
  {
    id: "E1-01", notion: "E1",
    phrase: "Il faut que vous ___ présent à la réunion.", verbe: "être",
    choix: ["êtes", "soyez", "soyiez", "serez"], reponses: ["soyez"],
    regle: "« Il faut que » est toujours suivi du subjonctif : « que vous soyez ».",
    piege: "« Soyiez » n'existe pas : le subjonctif d'être s'écrit « soyons, soyez », sans « i ».",
    source: SOURCES.BC
  },
  {
    id: "E1-02", notion: "E1",
    phrase: "Bien qu'il ___ en retard, la réunion commencera à l'heure.", verbe: "être",
    choix: ["est", "soit", "soie"], reponses: ["soit"],
    regle: "« Bien que » est toujours suivi du subjonctif : « bien qu'il soit ».",
    piege: "« Soie » est un nom (le tissu), pas une forme du verbe être.",
    source: SOURCES.BC
  },
  {
    id: "E1-03", notion: "E1",
    phrase: "Je souhaite que vous ___ ce dossier avant lundi.", verbe: "finir",
    choix: ["finissez", "finissiez", "finirez"], reponses: ["finissiez"],
    regle: "Après un verbe de souhait (« je souhaite que »), on emploie le subjonctif : « que vous finissiez ».",
    source: SOURCES.BC
  },
  {
    id: "E1-04", notion: "E1",
    phrase: "Nous attendons que le client ___ sa réponse.", verbe: "faire",
    choix: ["fait", "fasse", "fera"], reponses: ["fasse"],
    regle: "« Attendre que » est suivi du subjonctif : « que le client fasse ».",
    source: SOURCES.BC
  },
  {
    id: "E1-05", notion: "E1",
    phrase: "Pour que nous ___ avancer, merci de valider le budget.", verbe: "pouvoir",
    choix: ["pouvons", "puissions", "pourrons"], reponses: ["puissions"],
    regle: "« Pour que » (but) est toujours suivi du subjonctif : « pour que nous puissions ».",
    source: SOURCES.BC
  },
  {
    id: "E1-06", notion: "E1",
    phrase: "Il faut que je ___ ce point avec la direction.", verbe: "voir",
    choix: ["vois", "voie", "voit"], reponses: ["voie"],
    regle: "Après « il faut que », subjonctif : « que je voie ». À l'oral, on ne l'entend pas, d'où la confusion avec « je vois ».",
    piege: "Astuce : remplace par « faire ». « Il faut que je fasse » (et non « je fais ») confirme le subjonctif.",
    source: SOURCES.BC
  },

  /* ===== E3 — Si + imparfait → conditionnel ===== */
  {
    id: "E3-01", notion: "E3",
    phrase: "Si vous ___ disponible, nous pourrions en parler jeudi.", verbe: "être",
    choix: ["étiez", "seriez", "soyez"], reponses: ["étiez"],
    regle: "Après « si » exprimant une condition, jamais de conditionnel : « si » + imparfait, puis conditionnel dans l'autre partie (« nous pourrions »).",
    piege: "Moyen mnémotechnique : « les si n'aiment pas les -rais ».",
    source: SOURCES.AF
  },
  {
    id: "E3-02", notion: "E3",
    phrase: "Si j'___ su, je vous aurais prévenu.", verbe: "avoir",
    choix: ["avais", "aurais"], reponses: ["avais"],
    regle: "Pour un regret dans le passé : « si » + plus-que-parfait (« si j'avais su »), puis conditionnel passé (« j'aurais prévenu »).",
    piege: "« Si j'aurais su » est une faute classique : jamais de conditionnel juste après « si ».",
    source: SOURCES.AF
  },
  {
    id: "E3-03", notion: "E3",
    phrase: "Si le client acceptait, nous ___ dès lundi.", verbe: "commencer",
    choix: ["commencerions", "commencerons", "commencions"], reponses: ["commencerions"],
    regle: "« Si » + imparfait (« acceptait ») entraîne le conditionnel présent dans la principale : « nous commencerions ».",
    source: SOURCES.BC
  },
  {
    id: "E3-04", notion: "E3",
    phrase: "Si vous pouviez me répondre rapidement, je vous en ___ reconnaissant.", verbe: "être",
    choix: ["serais", "serai", "étais"], reponses: ["serais"],
    regle: "« Si » + imparfait (« pouviez ») appelle le conditionnel : « je serais ».",
    source: SOURCES.BC
  },
  {
    id: "E3-05", notion: "E3",
    phrase: "Si nous ___ plus de moyens, nous embaucherions.", verbe: "avoir",
    choix: ["avions", "aurions", "ayons"], reponses: ["avions"],
    regle: "Le conditionnel (« embaucherions ») va dans la principale ; après « si », on met l'imparfait : « si nous avions ».",
    source: SOURCES.AF
  },
  {
    id: "E3-06", notion: "E3",
    phrase: "S'il ___ beau demain, la réunion se tiendra en terrasse.", verbe: "faire",
    choix: ["fait", "ferait", "faisait"], reponses: ["fait"],
    regle: "Condition possible dans le futur : « si » + présent, puis futur (« se tiendra »). L'imparfait n'est employé qu'avec un conditionnel.",
    source: SOURCES.BC
  }
];
