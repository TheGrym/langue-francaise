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
  { id: "C6", titre: "Demi, possible", priorite: 3 },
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
  { id: "E6", titre: "Espérer ou souhaiter : indicatif ou subjonctif", priorite: 2 }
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
  },

  /* ===== A5 — Verbes pronominaux ===== */
  {
    id: "A5-01", notion: "A5",
    phrase: "Elles se sont ___ à 9 heures.", verbe: "réunir",
    choix: ["réuni", "réunis", "réunie", "réunies"], reponses: ["réunies"],
    regle: "Elles ont réuni qui ? « se », c'est-à-dire elles-mêmes. Le pronom est complément d'objet direct et placé avant : accord au féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "A5-02", notion: "A5",
    phrase: "Elles se sont ___ au téléphone.", verbe: "parler",
    choix: ["parlé", "parlés", "parlée", "parlées"], reponses: ["parlé"],
    regle: "On parle À quelqu'un : « se » est complément d'objet indirect. Pas de complément direct placé avant, donc pas d'accord.",
    piege: "Même chose pour se téléphoner, se succéder, se plaire, se nuire, se sourire : participe invariable.",
    source: SOURCES.BG
  },
  {
    id: "A5-03", notion: "A5",
    phrase: "Les deux directrices se sont ___ de la séance.", verbe: "absenter",
    choix: ["absenté", "absentés", "absentée", "absentées"], reponses: ["absentées"],
    regle: "« S'absenter » n'existe qu'à la forme pronominale : le participe s'accorde avec le sujet (féminin pluriel).",
    piege: "Même règle pour s'évanouir, se souvenir, s'enfuir, s'en aller…",
    source: SOURCES.BG
  },
  {
    id: "A5-04", notion: "A5",
    phrase: "Elle s'est ___ compte de son erreur.", verbe: "rendre",
    choix: ["rendu", "rendue"], reponses: ["rendu"],
    regle: "« Se rendre compte » : le participe reste invariable. Le complément direct est « compte », placé après ; « se » est complément indirect.",
    piege: "« Elle s'est rendue compte » est une faute très répandue.",
    source: SOURCES.GR
  },
  {
    id: "A5-05", notion: "A5",
    phrase: "Ils se sont ___ la parole tour à tour.", verbe: "donner",
    choix: ["donné", "donnés"], reponses: ["donné"],
    regle: "Ils ont donné quoi ? « la parole », placée après. « Se » signifie « à eux-mêmes » (complément indirect) : pas d'accord.",
    source: SOURCES.BG
  },
  {
    id: "A5-06", notion: "A5",
    phrase: "Les réunions se sont ___ toute la journée.", verbe: "succéder",
    choix: ["succédé", "succédées"], reponses: ["succédé"],
    regle: "On succède À quelque chose : « se » est complément indirect. « Se succéder » a donc un participe invariable.",
    source: SOURCES.GR
  },

  /* ===== A6 — Participe passé suivi d'un infinitif ===== */
  {
    id: "A6-01", notion: "A6",
    phrase: "Les intervenants que j'ai ___ parler étaient passionnants.", verbe: "entendre",
    choix: ["entendu", "entendus"], reponses: ["entendus"],
    regle: "Ce sont les intervenants qui parlent : le complément placé avant fait l'action de l'infinitif, donc le participe s'accorde.",
    piege: "Test : « j'ai entendu les intervenants parlant » a un sens → accord.",
    source: SOURCES.GR
  },
  {
    id: "A6-02", notion: "A6",
    phrase: "Les factures que j'ai ___ envoyer par la comptabilité sont parties.", verbe: "faire",
    choix: ["fait", "faites"], reponses: ["fait"],
    regle: "« Fait » suivi d'un infinitif est toujours invariable.",
    source: SOURCES.GR
  },
  {
    id: "A6-03", notion: "A6",
    phrase: "La candidate que nous avons ___ venir est arrivée.", verbe: "voir",
    choix: ["vu", "vue"], reponses: ["vue"],
    regle: "C'est la candidate qui vient : le complément placé avant fait l'action de l'infinitif, le participe s'accorde (féminin singulier).",
    source: SOURCES.GR
  },
  {
    id: "A6-04", notion: "A6",
    phrase: "La salle que nous avons ___ rénover est prête.", verbe: "faire",
    choix: ["fait", "faite"], reponses: ["fait"],
    regle: "« Fait » suivi d'un infinitif reste invariable, quel que soit le complément placé avant.",
    source: SOURCES.GR
  },
  {
    id: "A6-05", notion: "A6",
    phrase: "Les clients que j'ai ___ partir semblaient satisfaits.", verbe: "voir",
    choix: ["vu", "vus"], reponses: ["vus"],
    regle: "Ce sont les clients qui partent : le complément placé avant fait l'action de l'infinitif, donc accord au masculin pluriel.",
    source: SOURCES.GR
  },
  {
    id: "A6-06", notion: "A6",
    phrase: "Les rapports qu'il a ___ lire étaient trop longs.", verbe: "vouloir",
    choix: ["voulu", "voulus"], reponses: ["voulu"],
    regle: "Les rapports ne « veulent » pas : ils sont lus. « Que » est complément de « lire », pas de « voulu », donc le participe reste invariable.",
    source: SOURCES.GR
  },

  /* ===== A7 — Participe passé avec « en » ===== */
  {
    id: "A7-01", notion: "A7",
    phrase: "Des offres, nous en avons ___ trois.", verbe: "recevoir",
    choix: ["reçu", "reçues"], reponses: ["reçu"],
    regle: "Quand le complément placé avant est le pronom « en », la règle de référence est l'invariabilité du participe.",
    source: SOURCES.BG
  },
  {
    id: "A7-02", notion: "A7",
    phrase: "Des réunions, j'en ai ___ plusieurs cette semaine.", verbe: "organiser",
    choix: ["organisé", "organisées"], reponses: ["organisé"],
    regle: "Avec « en » placé avant, le participe passé reste invariable.",
    source: SOURCES.BG
  },
  {
    id: "A7-03", notion: "A7",
    phrase: "Des clientes satisfaites, nous en avons ___ beaucoup.", verbe: "rencontrer",
    choix: ["rencontré", "rencontrées"], reponses: ["rencontré"],
    regle: "« En » est neutre (il signifie « de cela ») : le participe reste invariable.",
    source: SOURCES.BG
  },
  {
    id: "A7-04", notion: "A7",
    phrase: "Des propositions ? Il en a ___.", verbe: "faire",
    choix: ["fait", "faites"], reponses: ["fait"],
    regle: "Avec « en » comme complément placé avant, le participe passé reste invariable.",
    source: SOURCES.BG
  },
  {
    id: "A7-05", notion: "A7",
    phrase: "Les propositions qu'il a ___ sont pertinentes.", verbe: "faire",
    choix: ["fait", "faites"], reponses: ["faites"],
    regle: "Pas de « en » ici : le complément placé avant est « que », mis pour « les propositions ». Accord au féminin pluriel.",
    piege: "Compare avec « Il en a fait » : c'est la présence de « en » qui rend le participe invariable.",
    source: SOURCES.BG
  },
  {
    id: "A7-06", notion: "A7",
    phrase: "Des fautes, tu en as ___ moins que la dernière fois.", verbe: "faire",
    choix: ["fait", "faites"], reponses: ["fait"],
    regle: "Avec « en » placé avant, le participe passé reste invariable.",
    source: SOURCES.BG
  },

  /* ===== A8 — Verbes impersonnels, coûté, duré… ===== */
  {
    id: "A8-01", notion: "A8",
    phrase: "Les efforts qu'il a ___ ont été récompensés.", verbe: "falloir",
    choix: ["fallu", "fallus"], reponses: ["fallu"],
    regle: "Le participe passé d'un verbe impersonnel (il faut, il y a, il fait…) est toujours invariable.",
    source: SOURCES.BG
  },
  {
    id: "A8-02", notion: "A8",
    phrase: "Les fortes chaleurs qu'il a ___ ont ralenti le chantier.", verbe: "faire",
    choix: ["fait", "faites"], reponses: ["fait"],
    regle: "« Il a fait chaud » : « faire » est ici impersonnel, son participe reste invariable.",
    source: SOURCES.BG
  },
  {
    id: "A8-03", notion: "A8",
    phrase: "Les trois heures que la réunion a ___ m'ont paru longues.", verbe: "durer",
    choix: ["duré", "durées"], reponses: ["duré"],
    regle: "« Trois heures » indique une durée, pas un complément d'objet direct : le participe reste invariable.",
    piege: "Test : on peut dire « pendant combien de temps ? » → complément de mesure, pas d'accord.",
    source: SOURCES.BG
  },
  {
    id: "A8-04", notion: "A8",
    phrase: "Les 500 euros que ce logiciel a ___ sont déjà amortis.", verbe: "coûter",
    choix: ["coûté", "coûtés"], reponses: ["coûté"],
    regle: "Au sens propre (un prix), « coûter » est suivi d'un complément de mesure, pas d'un complément d'objet : participe invariable.",
    source: SOURCES.BG
  },
  {
    id: "A8-05", notion: "A8",
    phrase: "Les efforts que ce projet m'a ___ sont considérables.", verbe: "coûter",
    choix: ["coûté", "coûtés"], reponses: ["coûtés"],
    regle: "Au sens figuré (« causer, demander »), « coûter » a un vrai complément d'objet direct : « que » (les efforts), placé avant. Accord.",
    piege: "Même verbe, deux règles : « les 500 euros qu'il a coûté » mais « les efforts qu'il m'a coûtés ».",
    source: SOURCES.GR
  },
  {
    id: "A8-06", notion: "A8",
    phrase: "Les risques qu'il a ___ ont été mesurés.", verbe: "courir",
    choix: ["couru", "courus"], reponses: ["courus"],
    regle: "« Courir un risque » : le risque est un complément d'objet direct, placé avant (« que ») : accord au masculin pluriel.",
    source: SOURCES.GR
  },

  /* ===== B3 — Sujet inversé ===== */
  {
    id: "B3-01", notion: "B3",
    phrase: "Vous trouverez ci-joint les pièces que ___ nos services.", verbe: "demander (présent)",
    choix: ["demande", "demandent"], reponses: ["demandent"],
    regle: "Le sujet est placé après le verbe : qui demande ? « nos services » (pluriel).",
    piege: "Remets la phrase dans l'ordre : « nos services demandent les pièces ».",
    source: SOURCES.BG
  },
  {
    id: "B3-02", notion: "B3",
    phrase: "Dans ce dossier ___ toutes les informations utiles.", verbe: "figurer (présent)",
    choix: ["figure", "figurent"], reponses: ["figurent"],
    regle: "Qu'est-ce qui figure ? « toutes les informations utiles », sujet inversé au pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B3-03", notion: "B3",
    phrase: "À cette réunion ___ les membres du comité.", verbe: "assister (présent)",
    choix: ["assiste", "assistent"], reponses: ["assistent"],
    regle: "Qui assiste ? « les membres du comité » : sujet inversé au pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B3-04", notion: "B3",
    phrase: "Où ___ les documents que je vous ai envoyés ?", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Dans cette question, le sujet « les documents » est placé après le verbe : pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B3-05", notion: "B3",
    phrase: "Que ___ les clients de cette nouvelle offre ?", verbe: "penser (présent)",
    choix: ["pense", "pensent"], reponses: ["pensent"],
    regle: "Qui pense ? « les clients », sujet inversé au pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B3-06", notion: "B3",
    phrase: "Tel est l'avis que ___ les experts.", verbe: "donner (présent)",
    choix: ["donne", "donnent"], reponses: ["donnent"],
    regle: "Qui donne l'avis ? « les experts », sujet inversé au pluriel.",
    piege: "« L'avis » est singulier mais c'est le complément, pas le sujet.",
    source: SOURCES.BG
  },

  /* ===== B4 — La plupart, la majorité de… ===== */
  {
    id: "B4-01", notion: "B4",
    phrase: "La plupart des clients ___ répondu.", verbe: "avoir (présent)",
    choix: ["a", "ont"], reponses: ["ont"],
    regle: "Après « la plupart », le verbe se met au pluriel.",
    source: SOURCES.AF
  },
  {
    id: "B4-02", notion: "B4",
    phrase: "Beaucoup de collaborateurs ___ en télétravail le vendredi.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Après un adverbe de quantité (beaucoup de, peu de, trop de…), le verbe s'accorde avec le nom qui suit : « collaborateurs » (pluriel).",
    source: SOURCES.GR
  },
  {
    id: "B4-03", notion: "B4",
    phrase: "La majorité des salariés ___ voté pour le projet.", verbe: "avoir (présent)",
    choix: ["a", "ont"], reponses: ["a", "ont"],
    regle: "Les deux sont corrects. Avec un nom collectif (la majorité, une partie, un groupe…), l'accord se fait soit avec le collectif (« a »), soit avec le complément (« ont »), selon ce qu'on veut souligner.",
    source: SOURCES.GR
  },
  {
    id: "B4-04", notion: "B4",
    phrase: "Plus d'un collaborateur ___ signalé ce problème.", verbe: "avoir (présent)",
    choix: ["a", "ont"], reponses: ["a"],
    regle: "Après « plus d'un », le verbe reste au singulier, malgré le sens pluriel.",
    piege: "À l'inverse, « moins de deux » est suivi du pluriel : « moins de deux candidats ont répondu ».",
    source: SOURCES.GR
  },
  {
    id: "B4-05", notion: "B4",
    phrase: "Peu de candidats ___ retenus à ce stade.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Après « peu de », le verbe s'accorde avec le nom qui suit : « candidats » (pluriel).",
    source: SOURCES.GR
  },
  {
    id: "B4-06", notion: "B4",
    phrase: "Nous avons écrit aux participants : la plupart ___ déjà inscrits.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Employé seul, « la plupart » entraîne aussi le pluriel.",
    source: SOURCES.AF
  },

  /* ===== B5 — Plusieurs sujets, ainsi que, ni… ni ===== */
  {
    id: "B5-01", notion: "B5",
    phrase: "Le contrat et l'annexe ___ signés.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "Deux sujets coordonnés par « et » : le verbe se met au pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B5-02", notion: "B5",
    phrase: "Le directeur, ainsi que son adjoint, ___ présent demain.", verbe: "être (futur)",
    choix: ["sera", "seront"], reponses: ["sera"],
    regle: "Entre virgules, « ainsi que » introduit une comparaison : le verbe s'accorde avec le premier sujet seulement (« le directeur »).",
    source: SOURCES.GR
  },
  {
    id: "B5-03", notion: "B5",
    phrase: "Ni Paul ni moi ne ___ disponibles.", verbe: "être (présent)",
    choix: ["suis", "sommes", "sont"], reponses: ["sommes"],
    regle: "« Paul et moi » équivaut à « nous » : la 1ʳᵉ personne l'emporte, et « disponibles » impose le pluriel.",
    source: SOURCES.GR
  },
  {
    id: "B5-04", notion: "B5",
    phrase: "Mon collègue et moi ___ d'accord.", verbe: "être (présent)",
    choix: ["sont", "sommes", "suis"], reponses: ["sommes"],
    regle: "« Mon collègue et moi » = « nous » : 1ʳᵉ personne du pluriel.",
    source: SOURCES.BG
  },
  {
    id: "B5-05", notion: "B5",
    phrase: "Vous et votre équipe ___ invités au séminaire.", verbe: "être (présent)",
    choix: ["êtes", "sont"], reponses: ["êtes"],
    regle: "« Vous et votre équipe » = « vous » : la 2ᵉ personne l'emporte sur la 3ᵉ.",
    source: SOURCES.BG
  },
  {
    id: "B5-06", notion: "B5",
    phrase: "L'un et l'autre ___ compétents.", verbe: "être (présent)",
    choix: ["est", "sont"], reponses: ["sont"],
    regle: "« L'un et l'autre » désigne deux personnes ; avec l'attribut pluriel « compétents », le verbe est au pluriel.",
    source: SOURCES.GR
  },

  /* ===== C1 — Adjectif avec plusieurs noms ===== */
  {
    id: "C1-01", notion: "C1",
    phrase: "Nous disposons d'un budget et d'une équipe ___.", verbe: "réduit",
    choix: ["réduit", "réduite", "réduits", "réduites"], reponses: ["réduits"],
    regle: "Un adjectif qui qualifie plusieurs noms se met au pluriel. Masculin + féminin → masculin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "C1-02", notion: "C1",
    phrase: "La directrice et son assistante sont ___.", verbe: "satisfait",
    choix: ["satisfait", "satisfaite", "satisfaits", "satisfaites"], reponses: ["satisfaites"],
    regle: "Deux noms féminins : l'adjectif se met au féminin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "C1-03", notion: "C1",
    phrase: "Ce trimestre, nous avons des résultats et des chiffres ___.", verbe: "encourageant",
    choix: ["encourageant", "encourageants", "encourageantes"], reponses: ["encourageants"],
    regle: "Deux noms masculins pluriels : l'adjectif se met au masculin pluriel.",
    source: SOURCES.BG
  },
  {
    id: "C1-04", notion: "C1",
    phrase: "Elle a fait preuve d'une rigueur et d'une patience ___.", verbe: "exemplaire",
    choix: ["exemplaire", "exemplaires"], reponses: ["exemplaires"],
    regle: "L'adjectif qualifie les deux noms : pluriel.",
    source: SOURCES.BG
  },
  {
    id: "C1-05", notion: "C1",
    phrase: "Nos clients apprécient un accueil et une écoute ___.", verbe: "attentif",
    choix: ["attentif", "attentive", "attentifs", "attentives"], reponses: ["attentifs"],
    regle: "Un nom masculin et un nom féminin : l'adjectif prend le masculin pluriel.",
    piege: "Pour que ça sonne mieux, on place de préférence le nom masculin le plus près de l'adjectif : « une écoute et un accueil attentifs ».",
    source: SOURCES.BG
  },
  {
    id: "C1-06", notion: "C1",
    phrase: "Elle maîtrise les langues anglaise et ___.", verbe: "allemand",
    choix: ["allemande", "allemandes"], reponses: ["allemande"],
    regle: "Chaque adjectif ne qualifie qu'une seule langue : il reste au singulier, même si le nom « langues » est au pluriel.",
    source: SOURCES.GR
  },

  /* ===== C3 — Tout ===== */
  {
    id: "C3-01", notion: "C3",
    phrase: "___ les équipes sont mobilisées.", verbe: "tout",
    choix: ["Tout", "Toute", "Tous", "Toutes"], reponses: ["Toutes"],
    regle: "Devant un nom, « tout » est un déterminant : il s'accorde avec le nom (« les équipes », féminin pluriel).",
    source: SOURCES.BG
  },
  {
    id: "C3-02", notion: "C3",
    phrase: "Elle est ___ contente du résultat.", verbe: "tout",
    choix: ["tout", "toute"], reponses: ["toute"],
    regle: "« Tout » signifie ici « très, entièrement » : il est adverbe, donc invariable… sauf devant un adjectif féminin commençant par une consonne (ou un h aspiré), où il s'accorde par euphonie : « toute contente ».",
    source: SOURCES.GR
  },
  {
    id: "C3-03", notion: "C3",
    phrase: "Elle est ___ étonnée de la décision.", verbe: "tout",
    choix: ["tout", "toute"], reponses: ["tout"],
    regle: "« Tout » adverbe (= très) reste invariable devant un adjectif féminin commençant par une voyelle : « tout étonnée ».",
    piege: "Compare : « toute contente » (consonne) mais « tout étonnée » (voyelle).",
    source: SOURCES.GR
  },
  {
    id: "C3-04", notion: "C3",
    phrase: "Je vous envoie le planning ___ les lundis.", verbe: "tout",
    choix: ["tout", "tous", "toutes"], reponses: ["tous"],
    regle: "Devant « les lundis » (masculin pluriel), « tout » est déterminant et s'accorde : « tous ».",
    source: SOURCES.BG
  },
  {
    id: "C3-05", notion: "C3",
    phrase: "Les candidats ? Nous les avons ___ reçus.", verbe: "tout",
    choix: ["tout", "tous"], reponses: ["tous"],
    regle: "Ici « tous » est un pronom qui reprend « les candidats » : il s'accorde (masculin pluriel). Le « s » se prononce.",
    source: SOURCES.BG
  },
  {
    id: "C3-06", notion: "C3",
    phrase: "La salle est ___ entière à votre disposition.", verbe: "tout",
    choix: ["tout", "toute"], reponses: ["tout"],
    regle: "« Tout » adverbe (= entièrement) devant un adjectif féminin commençant par une voyelle reste invariable : « tout entière ».",
    piege: "« Toute entière » est une faute fréquente.",
    source: SOURCES.AF
  },

  /* ===== C4 — Même, quelque, quel que ===== */
  {
    id: "C4-01", notion: "C4",
    phrase: "___ soient vos remarques, nous en tiendrons compte.", verbe: "quel que / quelque",
    choix: ["Quelles que", "Quels que", "Quelque", "Quelques"], reponses: ["Quelles que"],
    regle: "Devant le verbe « être » au subjonctif, on écrit « quel que » en deux mots, accordé avec le sujet (« vos remarques », féminin pluriel).",
    source: SOURCES.BG
  },
  {
    id: "C4-02", notion: "C4",
    phrase: "___ soit le résultat, nous poursuivrons.", verbe: "quel que / quelque",
    choix: ["Quel que", "Quelle que", "Quelque"], reponses: ["Quel que"],
    regle: "« Quel que » + subjonctif d'être, accordé avec le sujet « le résultat » (masculin singulier).",
    source: SOURCES.BG
  },
  {
    id: "C4-03", notion: "C4",
    phrase: "Nous avons reçu ___ réclamations cette semaine.", verbe: "quelque",
    choix: ["quelque", "quelques", "quel que"], reponses: ["quelques"],
    regle: "Devant un nom, « quelque » (= un certain nombre de) est un déterminant en un mot qui s'accorde : « quelques réclamations ».",
    source: SOURCES.BG
  },
  {
    id: "C4-04", notion: "C4",
    phrase: "Ce sont les ___ chiffres que l'an dernier.", verbe: "même",
    choix: ["même", "mêmes"], reponses: ["mêmes"],
    regle: "Placé entre le déterminant et le nom, « même » (= identique) est adjectif : il s'accorde.",
    source: SOURCES.BG
  },
  {
    id: "C4-05", notion: "C4",
    phrase: "Ils ont ___ accepté de reporter la réunion.", verbe: "même",
    choix: ["même", "mêmes"], reponses: ["même"],
    regle: "« Même » signifie ici « aussi, jusqu'à » : il est adverbe, donc invariable.",
    source: SOURCES.BG
  },
  {
    id: "C4-06", notion: "C4",
    phrase: "Elles ont vérifié les chiffres ___.", verbe: "elles + même",
    choix: ["elle-même", "elles-même", "elles-mêmes"], reponses: ["elles-mêmes"],
    regle: "Joint à un pronom par un trait d'union, « même » s'accorde avec lui : « elles-mêmes ».",
    source: SOURCES.BG
  },

  /* ===== C5 — Adjectifs de couleur et composés ===== */
  {
    id: "C5-01", notion: "C5",
    phrase: "Les chemises ___ sont pour les contrats.", verbe: "bleu",
    choix: ["bleu", "bleus", "bleues"], reponses: ["bleues"],
    regle: "Un adjectif de couleur simple s'accorde normalement : « les chemises bleues ».",
    source: SOURCES.BG
  },
  {
    id: "C5-02", notion: "C5",
    phrase: "Rangez les dossiers ___ à gauche.", verbe: "orange",
    choix: ["orange", "oranges"], reponses: ["orange"],
    regle: "Quand la couleur vient d'un nom (une orange, un marron, une olive…), elle reste invariable : « des dossiers orange ».",
    source: SOURCES.BG
  },
  {
    id: "C5-03", notion: "C5",
    phrase: "Les classeurs ___ contiennent les archives.", verbe: "marron",
    choix: ["marron", "marrons"], reponses: ["marron"],
    regle: "« Marron » est un nom employé comme couleur : invariable.",
    source: SOURCES.BG
  },
  {
    id: "C5-04", notion: "C5",
    phrase: "Notez les urgences sur les fiches ___.", verbe: "rose",
    choix: ["rose", "roses"], reponses: ["roses"],
    regle: "Exception : rose, mauve, fauve, pourpre, écarlate et incarnat, bien que venant de noms, s'accordent : « des fiches roses ».",
    source: SOURCES.BG
  },
  {
    id: "C5-05", notion: "C5",
    phrase: "Prenez les pochettes ___.", verbe: "bleu foncé",
    choix: ["bleu foncé", "bleues foncées", "bleus foncés"], reponses: ["bleu foncé"],
    regle: "Une couleur composée de deux mots (bleu foncé, vert clair, gris perle…) reste invariable.",
    source: SOURCES.BG
  },
  {
    id: "C5-06", notion: "C5",
    phrase: "Les cases ___ sont à remplir.", verbe: "vert clair",
    choix: ["vert clair", "vertes claires", "verts clairs"], reponses: ["vert clair"],
    regle: "Couleur composée : invariable, « des cases vert clair ».",
    source: SOURCES.BG
  },

  /* ===== C6 — Demi, nu, possible ===== */
  {
    id: "C6-01", notion: "C6",
    phrase: "La réunion durera une ___-heure.", verbe: "demi",
    choix: ["demi", "demie"], reponses: ["demi"],
    regle: "Placé devant le nom et relié par un trait d'union, « demi » est invariable : « une demi-heure ».",
    source: SOURCES.AF
  },
  {
    id: "C6-02", notion: "C6",
    phrase: "La formation a duré deux heures et ___.", verbe: "demi",
    choix: ["demi", "demie", "demies"], reponses: ["demie"],
    regle: "Placé après le nom, « demi » s'accorde en genre seulement (jamais au pluriel) : « heure » est féminin → « et demie ».",
    source: SOURCES.AF
  },
  {
    id: "C6-03", notion: "C6",
    phrase: "Rendez-vous à midi et ___.", verbe: "demi",
    choix: ["demi", "demie"], reponses: ["demi"],
    regle: "« Midi » est masculin : « midi et demi ». (Mais « minuit et demi » aussi, et « une heure et demie ».)",
    source: SOURCES.AF
  },
  {
    id: "C6-04", notion: "C6",
    phrase: "Prévoyez trois ___ de formation.", verbe: "demi-journée",
    choix: ["demi-journées", "demies-journées", "demi-journée"], reponses: ["demi-journées"],
    regle: "« Demi » reste invariable devant le nom ; seul le nom prend la marque du pluriel : « trois demi-journées ».",
    source: SOURCES.AF
  },
  {
    id: "C6-05", notion: "C6",
    phrase: "Faites le moins d'erreurs ___.", verbe: "possible",
    choix: ["possible", "possibles"], reponses: ["possible"],
    regle: "Après « le plus de », « le moins de », « le meilleur »…, « possible » est invariable : il signifie « qu'il est possible ».",
    source: SOURCES.GR
  },
  {
    id: "C6-06", notion: "C6",
    phrase: "Nous étudierons toutes les solutions ___.", verbe: "possible",
    choix: ["possible", "possibles"], reponses: ["possibles"],
    regle: "Sans « le plus » ou « le moins », « possible » est un adjectif ordinaire et s'accorde : « les solutions possibles ».",
    source: SOURCES.GR
  },

  /* ===== C7 — Vingt, cent, mille ===== */
  {
    id: "C7-01", notion: "C7",
    phrase: "Le devis s'élève à quatre-___ euros.", verbe: "vingt",
    choix: ["vingt", "vingts"], reponses: ["vingts"],
    regle: "« Vingt » prend un « s » quand il est multiplié (quatre × vingt) et n'est suivi d'aucun autre nombre.",
    source: SOURCES.AF
  },
  {
    id: "C7-02", notion: "C7",
    phrase: "Nous comptons quatre-___-cinq inscrits.", verbe: "vingt",
    choix: ["vingt", "vingts"], reponses: ["vingt"],
    regle: "Suivi d'un autre nombre (cinq), « vingt » ne prend pas de « s » : « quatre-vingt-cinq ».",
    source: SOURCES.AF
  },
  {
    id: "C7-03", notion: "C7",
    phrase: "La salle compte deux ___ places.", verbe: "cent",
    choix: ["cent", "cents"], reponses: ["cents"],
    regle: "« Cent » multiplié et non suivi d'un autre nombre prend un « s » : « deux cents ».",
    source: SOURCES.AF
  },
  {
    id: "C7-04", notion: "C7",
    phrase: "Le budget est de trois ___ cinquante euros.", verbe: "cent",
    choix: ["cent", "cents"], reponses: ["cent"],
    regle: "Suivi d'un autre nombre (cinquante), « cent » reste invariable : « trois cent cinquante ».",
    piege: "Depuis les rectifications de 1990, on peut aussi relier tous les nombres par des traits d'union : « trois-cent-cinquante ».",
    source: SOURCES.AF
  },
  {
    id: "C7-05", notion: "C7",
    phrase: "Le salon a accueilli deux ___ visiteurs.", verbe: "mille",
    choix: ["mille", "milles"], reponses: ["mille"],
    regle: "« Mille » (le nombre) est toujours invariable.",
    piege: "« Un mille » (unité de distance marine) est un nom et prend un « s » au pluriel, mais ce n'est pas le même mot.",
    source: SOURCES.AF
  },
  {
    id: "C7-06", notion: "C7",
    phrase: "Reportez-vous à la page deux ___ du rapport.", verbe: "cent",
    choix: ["cent", "cents"], reponses: ["cent"],
    regle: "Quand le nombre indique un rang (= deux-centième page), « cent » et « vingt » restent invariables : « page deux cent ».",
    source: SOURCES.GR
  },

  /* ===== D3 — Passé simple (-ai) ou imparfait (-ais) ===== */
  {
    id: "D3-01", notion: "D3",
    phrase: "Chaque lundi, je ___ le planning de la semaine.", verbe: "préparer",
    choix: ["préparai", "préparais"], reponses: ["préparais"],
    regle: "Une habitude passée (« chaque lundi ») s'exprime à l'imparfait : « je préparais ».",
    piege: "Astuce : passe à « il ». « Il préparait » (imparfait) convient, pas « il prépara » → -ais.",
    source: SOURCES.BC
  },
  {
    id: "D3-02", notion: "D3",
    phrase: "Soudain, je ___ l'erreur dans le tableau.", verbe: "remarquer",
    choix: ["remarquai", "remarquais"], reponses: ["remarquai"],
    regle: "Une action brève et soudaine dans un récit se met au passé simple : « je remarquai ».",
    piege: "Astuce : « Soudain, il remarqua » (passé simple) → -ai.",
    source: SOURCES.BC
  },
  {
    id: "D3-03", notion: "D3",
    phrase: "Autrefois, je ___ tous mes rapports à la main.", verbe: "rédiger",
    choix: ["rédigeai", "rédigeais"], reponses: ["rédigeais"],
    regle: "« Autrefois » marque une habitude : imparfait, « je rédigeais ».",
    source: SOURCES.BC
  },
  {
    id: "D3-04", notion: "D3",
    phrase: "Ce jour-là, je ___ le contrat puis je partis.", verbe: "signer",
    choix: ["signai", "signais"], reponses: ["signai"],
    regle: "Deux actions successives et ponctuelles dans un récit (« puis je partis ») : passé simple, « je signai ».",
    source: SOURCES.BC
  },
  {
    id: "D3-05", notion: "D3",
    phrase: "Pendant que je ___ mes mails, le téléphone sonna.", verbe: "consulter",
    choix: ["consultai", "consultais"], reponses: ["consultais"],
    regle: "L'action en cours (« pendant que ») est à l'imparfait ; l'action qui l'interrompt (« sonna ») au passé simple.",
    source: SOURCES.BC
  },
  {
    id: "D3-06", notion: "D3",
    phrase: "Tout à coup, je ___ que le fichier avait disparu.", verbe: "constater",
    choix: ["constatai", "constatais"], reponses: ["constatai"],
    regle: "« Tout à coup » introduit une action soudaine : passé simple, « je constatai ».",
    source: SOURCES.BC
  },

  /* ===== D4 — Impératif ===== */
  {
    id: "D4-01", notion: "D4",
    phrase: "___-moi le fichier dès que possible.", verbe: "envoyer (impératif, tu)",
    choix: ["Envoie", "Envoies", "Envoi"], reponses: ["Envoie"],
    regle: "À l'impératif, les verbes en -er ne prennent pas de « s » à la 2ᵉ personne du singulier : « envoie ».",
    piege: "« Envoi » est un nom (un envoi).",
    source: SOURCES.BC
  },
  {
    id: "D4-02", notion: "D4",
    phrase: "N'hésite pas : ___-y dès demain.", verbe: "aller (impératif, tu)",
    choix: ["va", "vas"], reponses: ["vas"],
    regle: "Devant « y » ou « en », on ajoute un « s » pour faciliter la prononciation : « vas-y ».",
    source: SOURCES.BC
  },
  {
    id: "D4-03", notion: "D4",
    phrase: "___ le rapport avant midi.", verbe: "finir (impératif, tu)",
    choix: ["Finis", "Finit", "Fini"], reponses: ["Finis"],
    regle: "Les verbes qui ne sont pas en -er gardent le « s » à l'impératif : « finis, prends, fais ».",
    source: SOURCES.BC
  },
  {
    id: "D4-04", notion: "D4",
    phrase: "Des exemples ? ___-en deux ou trois.", verbe: "donner (impératif, tu)",
    choix: ["Donne", "Donnes"], reponses: ["Donnes"],
    regle: "Devant « en », le verbe en -er prend un « s » : « donnes-en ».",
    source: SOURCES.BC
  },
  {
    id: "D4-05", notion: "D4",
    phrase: "___ la pièce jointe et dis-moi ce que tu en penses.", verbe: "ouvrir (impératif, tu)",
    choix: ["Ouvre", "Ouvres"], reponses: ["Ouvre"],
    regle: "Ouvrir, offrir, cueillir, souffrir se conjuguent comme les verbes en -er à l'impératif : pas de « s » (« ouvre »).",
    source: SOURCES.BC
  },
  {
    id: "D4-06", notion: "D4",
    phrase: "___ un peu de patience, la réponse arrive.", verbe: "avoir (impératif, tu)",
    choix: ["Aie", "Aies", "Ai"], reponses: ["Aie"],
    regle: "L'impératif d'« avoir » est « aie, ayons, ayez » (sans « s »).",
    source: SOURCES.BC
  },

  /* ===== D5 — Présent des verbes pièges ===== */
  {
    id: "D5-01", notion: "D5",
    phrase: "Je ___ ce problème aujourd'hui.", verbe: "résoudre (présent)",
    choix: ["résous", "résoud", "résouds"], reponses: ["résous"],
    regle: "Les verbes en -soudre perdent le « d » au présent : je résous, il résout.",
    source: SOURCES.BC
  },
  {
    id: "D5-02", notion: "D5",
    phrase: "Il ___ le client demain matin.", verbe: "rappeler (présent)",
    choix: ["rappelle", "rappele", "rapelle"], reponses: ["rappelle"],
    regle: "« Appeler » et ses dérivés doublent le « l » devant un « e » muet : il rappelle. Et « rappeler » prend deux « p ».",
    source: SOURCES.BC
  },
  {
    id: "D5-03", notion: "D5",
    phrase: "Nous ___ le projet lundi.", verbe: "commencer (présent)",
    choix: ["commençons", "commencons"], reponses: ["commençons"],
    regle: "Devant « a » ou « o », le « c » prend une cédille pour garder le son [s] : nous commençons.",
    source: SOURCES.BC
  },
  {
    id: "D5-04", notion: "D5",
    phrase: "La société ___ ses fournisseurs à trente jours.", verbe: "payer (présent)",
    choix: ["paie", "paye", "paies"], reponses: ["paie", "paye"],
    regle: "Les deux sont corrects : les verbes en -ayer peuvent garder le « y » ou le changer en « i » devant un « e » muet (il paie / il paye).",
    source: SOURCES.BC
  },
  {
    id: "D5-05", notion: "D5",
    phrase: "Je ___ toujours une copie du mail.", verbe: "joindre (présent)",
    choix: ["joins", "joint", "joinds"], reponses: ["joins"],
    regle: "Les verbes en -indre perdent le « d » au présent : je joins, il joint.",
    source: SOURCES.BC
  },
  {
    id: "D5-06", notion: "D5",
    phrase: "Ce rapport ___ une situation difficile.", verbe: "peindre (présent)",
    choix: ["peint", "peind", "peins"], reponses: ["peint"],
    regle: "Verbe en -indre : pas de « d » au présent. À la 3ᵉ personne : il peint.",
    source: SOURCES.BC
  },

  /* ===== D6 — Futur et conditionnel des irréguliers ===== */
  {
    id: "D6-01", notion: "D6",
    phrase: "Je vous ___ le dossier lundi.", verbe: "envoyer (futur)",
    choix: ["enverrai", "envoierai", "envoyerai"], reponses: ["enverrai"],
    regle: "Le futur d'« envoyer » est irrégulier : j'enverrai, nous enverrons.",
    source: SOURCES.BC
  },
  {
    id: "D6-02", notion: "D6",
    phrase: "Nous ___ pour attraper le dernier train.", verbe: "courir (futur)",
    choix: ["courrons", "courerons", "coururons"], reponses: ["courrons"],
    regle: "Au futur, « courir » prend deux « r » : nous courrons (on entend les deux « r »).",
    source: SOURCES.BC
  },
  {
    id: "D6-03", notion: "D6",
    phrase: "Si nous en avions les moyens, nous ___ ce logiciel.", verbe: "acquérir (conditionnel)",
    choix: ["acquerrions", "acquéririons", "aquerrions"], reponses: ["acquerrions"],
    regle: "Futur et conditionnel d'« acquérir » : radical « acquerr- » (sans accent, deux « r ») : nous acquerrions.",
    source: SOURCES.BC
  },
  {
    id: "D6-04", notion: "D6",
    phrase: "Vous ___ notre réponse demain.", verbe: "recevoir (futur)",
    choix: ["recevrez", "receverez", "recevrerez"], reponses: ["recevrez"],
    regle: "Futur de « recevoir » : radical « recevr- » : vous recevrez.",
    source: SOURCES.BC
  },
  {
    id: "D6-05", notion: "D6",
    phrase: "Nous ___ cela à la prochaine réunion.", verbe: "voir (futur)",
    choix: ["verrons", "voirons", "voierons"], reponses: ["verrons"],
    regle: "Futur de « voir » : radical « verr- » : nous verrons.",
    source: SOURCES.BC
  },
  {
    id: "D6-06", notion: "D6",
    phrase: "Nous ___ un compte rendu demain.", verbe: "faire (futur)",
    choix: ["ferons", "fairons", "ferrons"], reponses: ["ferons"],
    regle: "Futur de « faire » : radical « fer- » : nous ferons.",
    source: SOURCES.BC
  },

  /* ===== D7 — Auxiliaire être ou avoir ===== */
  {
    id: "D7-01", notion: "D7",
    phrase: "Il ___ passé à mon bureau ce matin.", verbe: "être ou avoir",
    choix: ["est", "a"], reponses: ["est"],
    regle: "Sans complément d'objet direct, « passer » (= se déplacer) se conjugue avec être.",
    source: SOURCES.BC
  },
  {
    id: "D7-02", notion: "D7",
    phrase: "Il ___ passé la journée en réunion.", verbe: "être ou avoir",
    choix: ["est", "a"], reponses: ["a"],
    regle: "Avec un complément d'objet direct (« la journée »), « passer » se conjugue avec avoir.",
    source: SOURCES.BC
  },
  {
    id: "D7-03", notion: "D7",
    phrase: "Elle ___ sorti les dossiers de l'armoire.", verbe: "être ou avoir",
    choix: ["est", "a"], reponses: ["a"],
    regle: "« Sortir les dossiers » : complément d'objet direct, donc auxiliaire avoir (et pas d'accord, le complément est après).",
    source: SOURCES.BC
  },
  {
    id: "D7-04", notion: "D7",
    phrase: "Elle ___ sortie déjeuner à midi.", verbe: "être ou avoir",
    choix: ["est", "a"], reponses: ["est"],
    regle: "Sans complément d'objet direct, « sortir » se conjugue avec être (et s'accorde avec le sujet).",
    source: SOURCES.BC
  },
  {
    id: "D7-05", notion: "D7",
    phrase: "Nous ___ monté les cartons au deuxième étage.", verbe: "être ou avoir",
    choix: ["sommes", "avons"], reponses: ["avons"],
    regle: "« Monter les cartons » : complément d'objet direct, donc auxiliaire avoir.",
    piege: "Même logique pour monter, descendre, rentrer, retourner, passer, sortir.",
    source: SOURCES.BC
  },
  {
    id: "D7-06", notion: "D7",
    phrase: "Les ventes ___ augmenté de 10 %.", verbe: "être ou avoir",
    choix: ["sont", "ont"], reponses: ["ont"],
    regle: "« Augmenter » se conjugue avec avoir : « les ventes ont augmenté ».",
    source: SOURCES.BC
  },

  /* ===== E2 — Après que + indicatif ===== */
  {
    id: "E2-01", notion: "E2",
    phrase: "Après que nous ___ signé, le projet a démarré.", verbe: "avoir",
    choix: ["avons", "ayons"], reponses: ["avons"],
    regle: "« Après que » est suivi de l'indicatif : l'action a réellement eu lieu.",
    piege: "« Après que nous ayons » est très répandu, mais fautif.",
    source: SOURCES.AF
  },
  {
    id: "E2-02", notion: "E2",
    phrase: "Après que vous ___ parti, le client a appelé.", verbe: "être",
    choix: ["étiez", "soyez"], reponses: ["étiez"],
    regle: "« Après que » + indicatif : ici le plus-que-parfait, « vous étiez parti ».",
    source: SOURCES.AF
  },
  {
    id: "E2-03", notion: "E2",
    phrase: "Avant que vous ___, pensez à fermer le dossier.", verbe: "partir",
    choix: ["partez", "partiez"], reponses: ["partiez"],
    regle: "À l'inverse, « avant que » est suivi du subjonctif : l'action n'a pas encore eu lieu.",
    source: SOURCES.AF
  },
  {
    id: "E2-04", notion: "E2",
    phrase: "Après qu'il ___ terminé sa présentation, nous voterons.", verbe: "avoir",
    choix: ["aura", "ait"], reponses: ["aura"],
    regle: "« Après que » + indicatif. Pour une action future, on emploie le futur antérieur : « après qu'il aura terminé ».",
    source: SOURCES.AF
  },
  {
    id: "E2-05", notion: "E2",
    phrase: "Je vous rappellerai après que la direction ___ statué.", verbe: "avoir",
    choix: ["aura", "ait"], reponses: ["aura"],
    regle: "Action future et accomplie : « après que » + futur antérieur, « aura statué ».",
    source: SOURCES.AF
  },
  {
    id: "E2-06", notion: "E2",
    phrase: "Avant que la direction ___ statué, rien ne sera signé.", verbe: "avoir",
    choix: ["aura", "ait"], reponses: ["ait"],
    regle: "« Avant que » + subjonctif : « avant que la direction ait statué ».",
    source: SOURCES.AF
  },

  /* ===== E4 — Conditionnel de politesse ===== */
  {
    id: "E4-01", notion: "E4",
    phrase: "___-vous me transmettre le document ?", verbe: "pouvoir (conditionnel)",
    choix: ["Pourriez", "Pouriez", "Pourrier"], reponses: ["Pourriez"],
    regle: "Conditionnel de « pouvoir » : radical « pourr- » (deux « r ») + terminaison « -iez » : pourriez.",
    source: SOURCES.BC
  },
  {
    id: "E4-02", notion: "E4",
    phrase: "J'___ avoir votre avis sur ce point.", verbe: "aimer (conditionnel)",
    choix: ["aimerais", "aimerai"], reponses: ["aimerais"],
    regle: "Un souhait formulé poliment se met au conditionnel : « j'aimerais » (-rais).",
    piege: "Astuce : « nous aimerions » (conditionnel) convient, pas « nous aimerons » → -rais.",
    source: SOURCES.BC
  },
  {
    id: "E4-03", notion: "E4",
    phrase: "___-vous l'amabilité de me rappeler ?", verbe: "avoir (conditionnel)",
    choix: ["Auriez", "Auriiez", "Aurriez"], reponses: ["Auriez"],
    regle: "Conditionnel d'« avoir » : radical « aur- » (un seul « r ») + « -iez » : auriez.",
    source: SOURCES.BC
  },
  {
    id: "E4-04", notion: "E4",
    phrase: "Nous ___ savoir si l'offre est toujours valable.", verbe: "souhaiter (conditionnel)",
    choix: ["souhaiterions", "souhaiterons"], reponses: ["souhaiterions"],
    regle: "Demande polie : conditionnel, terminaison « -rions » à la 1ʳᵉ personne du pluriel.",
    source: SOURCES.BC
  },
  {
    id: "E4-05", notion: "E4",
    phrase: "___-il possible de décaler la réunion ?", verbe: "être (conditionnel)",
    choix: ["Serait", "Serais", "Serai"], reponses: ["Serait"],
    regle: "Le sujet est « il » : 3ᵉ personne du singulier, terminaison « -ait » : serait.",
    source: SOURCES.BC
  },
  {
    id: "E4-06", notion: "E4",
    phrase: "___-vous disponible jeudi après-midi ?", verbe: "être (conditionnel)",
    choix: ["Seriez", "Seriiez", "Sériez"], reponses: ["Seriez"],
    regle: "Conditionnel d'« être » : radical « ser- » + « -iez » : seriez.",
    source: SOURCES.BC
  },

  /* ===== E5 — Concordance des temps ===== */
  {
    id: "E5-01", notion: "E5",
    phrase: "Il a dit qu'il ___ le lendemain.", verbe: "venir",
    choix: ["viendrait", "viendra", "vient"], reponses: ["viendrait"],
    regle: "Quand le verbe principal est au passé (« a dit »), un futur vu du passé s'exprime au conditionnel : « il viendrait ».",
    source: SOURCES.GR
  },
  {
    id: "E5-02", notion: "E5",
    phrase: "Elle m'a assuré qu'elle ___ envoyé le dossier la veille.", verbe: "avoir",
    choix: ["avait", "a", "aura"], reponses: ["avait"],
    regle: "Une action antérieure à un moment passé s'exprime au plus-que-parfait : « elle avait envoyé ».",
    source: SOURCES.GR
  },
  {
    id: "E5-03", notion: "E5",
    phrase: "Je pensais qu'il ___ déjà parti.", verbe: "être",
    choix: ["était", "est", "soit"], reponses: ["était"],
    regle: "Verbe principal au passé (« je pensais ») : l'action déjà accomplie se met au plus-que-parfait, « il était parti ».",
    source: SOURCES.GR
  },
  {
    id: "E5-04", notion: "E5",
    phrase: "Le client voulait que nous ___ le contrat.", verbe: "modifier",
    choix: ["modifiions", "modifions", "modifierions"], reponses: ["modifiions"],
    regle: "« Vouloir que » + subjonctif. Dans l'usage courant, on emploie le subjonctif présent même après un passé : « que nous modifiions » (avec deux « i »).",
    piege: "Le subjonctif imparfait (« que nous modifiassions ») est réservé à la langue littéraire.",
    source: SOURCES.GR
  },
  {
    id: "E5-05", notion: "E5",
    phrase: "Il m'a demandé si je ___ disponible la semaine suivante.", verbe: "être",
    choix: ["serais", "serai", "suis"], reponses: ["serais"],
    regle: "Futur vu du passé (« il m'a demandé… la semaine suivante ») : conditionnel, « je serais ».",
    source: SOURCES.GR
  },
  {
    id: "E5-06", notion: "E5",
    phrase: "Elle a expliqué qu'elle ___ malade ce jour-là.", verbe: "être",
    choix: ["était", "est", "sera"], reponses: ["était"],
    regle: "Fait simultané à un moment passé (« ce jour-là ») : imparfait, « elle était ».",
    source: SOURCES.GR
  },

  /* ===== E6 — Espérer, penser, croire ===== */
  {
    id: "E6-01", notion: "E6",
    phrase: "J'espère que vous ___ bien.", verbe: "aller",
    choix: ["allez", "alliez"], reponses: ["allez"],
    regle: "« Espérer que », à la forme affirmative, est suivi de l'indicatif : « j'espère que vous allez bien ».",
    source: SOURCES.AF
  },
  {
    id: "E6-02", notion: "E6",
    phrase: "J'espère que vous ___ venir à la réunion.", verbe: "pouvoir",
    choix: ["pourrez", "puissiez"], reponses: ["pourrez"],
    regle: "« Espérer que » + indicatif (ici le futur) : « vous pourrez ».",
    piege: "C'est « souhaiter que » qui demande le subjonctif, pas « espérer que ».",
    source: SOURCES.AF
  },
  {
    id: "E6-03", notion: "E6",
    phrase: "Je souhaite que vous ___ venir à la réunion.", verbe: "pouvoir",
    choix: ["pourrez", "puissiez"], reponses: ["puissiez"],
    regle: "« Souhaiter que » est suivi du subjonctif : « que vous puissiez ».",
    source: SOURCES.BC
  },
  {
    id: "E6-04", notion: "E6",
    phrase: "Je pense que c'___ la meilleure solution.", verbe: "être",
    choix: ["est", "soit"], reponses: ["est"],
    regle: "« Penser que » à la forme affirmative est suivi de l'indicatif.",
    source: SOURCES.GR
  },
  {
    id: "E6-05", notion: "E6",
    phrase: "Je crois que le client ___ raison.", verbe: "avoir",
    choix: ["a", "ait"], reponses: ["a"],
    regle: "« Croire que » à la forme affirmative est suivi de l'indicatif : « il a raison ».",
    source: SOURCES.GR
  },
  {
    id: "E6-06", notion: "E6",
    phrase: "Il me semble que le dossier ___ complet.", verbe: "être",
    choix: ["est", "soit"], reponses: ["est"],
    regle: "« Il me semble que » (avec « me ») est suivi de l'indicatif : on exprime une opinion assez sûre.",
    source: SOURCES.GR
  }
];
