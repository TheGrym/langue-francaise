/* Langue Française — moteur de l'application (sans compte, progression stockée sur l'appareil). */
(function () {
  "use strict";

  var CLE = "lf-progression-v1";
  /* Révision espacée : délai (en jours) avant de reposer un exercice, selon son niveau. */
  var INTERVALLES = [1, 1, 3, 7, 14, 30, 60];
  var NIVEAU_ACQUIS = 3;
  var MAX_REVISIONS = 15;
  var app = document.getElementById("app");
  var nav = document.getElementById("nav");
  var onglet = "accueil";
  var session = null;

  /* ===================== Icônes ===================== */

  var ICONES = {
    accueil: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    parcours: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    stats: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
    reglages: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    flamme: '<path d="M12 22c4 0 7-3 7-7 0-3-2-5.5-3.5-7-.5 2-1.5 3-3 3.5C13 8 12 5 9 2c0 4-4 6.5-4 11 0 5 3 9 7 9z"/>',
    fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
    fleche: '<path d="M9 6l6 6-6 6"/>',
    eclair: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    revision: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>',
    cerveau: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4.5A2.5 2.5 0 0 0 9 4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    cible: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    check: '<path d="M5 12.5 10 17 19 7"/>',
    croix: '<path d="M7 7l10 10M17 7 7 17"/>',
    trophee: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    bulle: '<path d="M4 5h16v11H8l-4 4z"/>'
  };

  function ico(nom) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[nom] + "</svg>";
  }

  /* ===================== Progression (localStorage) ===================== */

  function charger() {
    var p = null;
    try { p = JSON.parse(localStorage.getItem(CLE)); } catch (e) { p = null; }
    if (!p || !p.exercices) p = { version: 1, exercices: {} };
    if (!p.jours) p.jours = {};
    if (!p.reglages) p.reglages = { objectif: 10 };
    // Migration : les exercices enregistrés avant la révision espacée reçoivent un niveau et une date.
    Object.keys(p.exercices).forEach(function (id) {
      var e = p.exercices[id];
      if (e.prochaine) return;
      var jour = e.date ? cleJour(new Date(e.date)) : cleJour();
      e.niveau = e.dernier ? 1 : 0;
      e.prochaine = ajouterJours(jour, INTERVALLES[e.niveau]);
    });
    return p;
  }

  function ajouterJours(cle, n) {
    var p = cle.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return cleJour(d);
  }

  function ecartJours(cleA, cleB) {
    var a = cleA.split("-"), b = cleB.split("-");
    return Math.round((new Date(+b[0], +b[1] - 1, +b[2]) - new Date(+a[0], +a[1] - 1, +a[2])) / 864e5);
  }

  var progression = charger();

  function sauver() {
    try { localStorage.setItem(CLE, JSON.stringify(progression)); } catch (e) { /* stockage indisponible */ }
  }

  function deux(n) { return (n < 10 ? "0" : "") + n; }
  function cleJour(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
  }

  function enregistrer(exId, juste) {
    var auj = cleJour();
    var e = progression.exercices[exId] || { reussites: 0, echecs: 0, niveau: 0 };
    var duJour = !e.prochaine || e.prochaine <= auj; // nouvel exercice ou révision due
    if (juste) e.reussites++; else e.echecs++;
    e.dernier = juste;
    e.date = new Date().toISOString();

    if (!juste) {
      // Erreur : retour au début, l'exercice revient dès demain.
      e.niveau = 0;
      e.prochaine = ajouterJours(auj, INTERVALLES[0]);
    } else if (duJour) {
      // Réussite au bon moment : on monte d'un niveau et on espace la prochaine révision.
      e.niveau = Math.min((e.niveau || 0) + 1, INTERVALLES.length - 1);
      e.prochaine = ajouterJours(auj, INTERVALLES[e.niveau]);
    }
    // Réussite avant l'échéance (exercice rejoué le même jour) : pas de montée de niveau.
    progression.exercices[exId] = e;

    var k = cleJour();
    var j = progression.jours[k] || { faits: 0, justes: 0 };
    j.faits++;
    if (juste) j.justes++;
    progression.jours[k] = j;
    sauver();
    return { niveauMonte: juste && duJour, jours: ecartJours(auj, e.prochaine), acquis: e.niveau >= NIVEAU_ACQUIS };
  }

  function etatExercice(x) {
    var p = progression.exercices[x.id];
    if (!p) return "nouveau";
    if (!p.dernier) return "erreur";
    if ((p.niveau || 0) >= NIVEAU_ACQUIS) return "acquis";
    return "apprentissage";
  }

  function aReviser(x) {
    var p = progression.exercices[x.id];
    return !!(p && p.prochaine && p.prochaine <= cleJour());
  }

  function exercicesAReviser() {
    return EXERCICES.filter(aReviser).sort(function (a, b) {
      var pa = progression.exercices[a.id], pb = progression.exercices[b.id];
      return pa.prochaine < pb.prochaine ? -1 : pa.prochaine > pb.prochaine ? 1 : pa.niveau - pb.niveau;
    });
  }

  function prochaineRevisionDans() {
    var auj = cleJour(), min = null;
    Object.keys(progression.exercices).forEach(function (id) {
      var p = progression.exercices[id];
      if (p.prochaine && p.prochaine > auj && (!min || p.prochaine < min)) min = p.prochaine;
    });
    return min ? ecartJours(auj, min) : null;
  }

  function delaiTexte(n) {
    if (n <= 1) return "demain";
    if (n < 7) return "dans " + n + " jours";
    if (n < 14) return "dans 1 semaine";
    if (n < 30) return "dans " + Math.round(n / 7) + " semaines";
    return "dans " + Math.round(n / 30) + " mois";
  }

  /* ===================== Calculs ===================== */

  function exercicesDe(notionId) {
    return EXERCICES.filter(function (x) { return x.notion === notionId; });
  }
  function notionDe(id) { return NOTIONS.filter(function (n) { return n.id === id; })[0]; }
  function moduleDe(id) { return MODULES.filter(function (m) { return m.id === id.charAt(0); })[0]; }
  function couleur(id) { return "--c:var(--mod-" + id.charAt(0) + ")"; }

  function statsListe(liste) {
    var s = { total: liste.length, tentes: 0, maitrises: 0, acquis: 0, reussites: 0, echecs: 0 };
    liste.forEach(function (x) {
      var p = progression.exercices[x.id];
      if (!p) return;
      s.tentes++;
      if (p.dernier) s.maitrises++;
      if (p.dernier && (p.niveau || 0) >= NIVEAU_ACQUIS) s.acquis++;
      s.reussites += p.reussites;
      s.echecs += p.echecs;
    });
    s.reponses = s.reussites + s.echecs;
    s.taux = s.reponses ? s.reussites / s.reponses : 0;
    return s;
  }

  function statsNotion(id) { return statsListe(exercicesDe(id)); }
  function statsModule(id) {
    return statsListe(EXERCICES.filter(function (x) { return x.notion.charAt(0) === id; }));
  }

  function statut(s) {
    if (s.total === 0) return "bientot";
    if (s.acquis === s.total) return "acquis";
    if (s.maitrises === s.total) return "maitrise";
    if (s.tentes > 0) return "encours";
    return "nouveau";
  }

  function notionsJouables() {
    return NOTIONS.filter(function (n) { return exercicesDe(n.id).length > 0; });
  }

  function notionRecommandee() {
    var liste = notionsJouables().slice().sort(function (a, b) { return a.priorite - b.priorite; });
    for (var i = 0; i < liste.length; i++) {
      var st = statut(statsNotion(liste[i].id));
      if (st !== "maitrise" && st !== "acquis") return liste[i];
    }
    return null;
  }

  function aujourdhui() { return progression.jours[cleJour()] || { faits: 0, justes: 0 }; }

  function serieActuelle() {
    var n = 0, d = new Date();
    if (!(progression.jours[cleJour(d)] || {}).faits) d.setDate(d.getDate() - 1);
    while ((progression.jours[cleJour(d)] || {}).faits) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function meilleureSerie() {
    var cles = Object.keys(progression.jours).filter(function (k) { return progression.jours[k].faits > 0; }).sort();
    var max = 0, cour = 0, prec = null;
    cles.forEach(function (k) {
      var p = k.split("-");
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      cour = prec && Math.round((d - prec) / 864e5) === 1 ? cour + 1 : 1;
      if (cour > max) max = cour;
      prec = d;
    });
    return max;
  }

  /* ===================== Outils d'affichage ===================== */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function melanger(liste) {
    var a = liste.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }
  function pct(x) { return Math.round(x * 100); }

  function anneau(valeur, taille, epaisseur, centre, teinte) {
    var r = (taille - epaisseur) / 2, c = 2 * Math.PI * r, m = taille / 2;
    var off = c * (1 - Math.max(0, Math.min(1, valeur)));
    return '<div class="anneau" style="width:' + taille + "px;height:" + taille + "px;color:" + teinte + '">' +
      '<svg viewBox="0 0 ' + taille + " " + taille + '" aria-hidden="true">' +
      '<circle class="anneau-fond" cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke-width="' + epaisseur + '"/>' +
      '<circle class="anneau-val" cx="' + m + '" cy="' + m + '" r="' + r + '" fill="none" stroke="currentColor" stroke-width="' +
      epaisseur + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(2) + '" stroke-dashoffset="' + off.toFixed(2) +
      '" transform="rotate(-90 ' + m + " " + m + ')"/></svg>' +
      '<div class="anneau-centre">' + centre + "</div></div>";
  }

  function phraseHTML(ex, remplissage) {
    var morceaux = ex.phrase.split("___");
    var trou = remplissage
      ? '<span class="trou rempli">' + esc(remplissage) + "</span>"
      : '<span class="trou">……</span>';
    return esc(morceaux[0]) + trou + esc(morceaux[1] || "");
  }

  function lier(selecteur, fn) {
    app.querySelectorAll(selecteur).forEach(function (el) {
      el.addEventListener("click", function () { fn(el); });
    });
  }

  function afficher(html, avecNav) {
    app.innerHTML = '<div class="vue">' + html + "</div>";
    app.classList.toggle("sans-nav", !avecNav);
    nav.hidden = !avecNav;
    window.scrollTo(0, 0);
  }

  /* ===================== Navigation ===================== */

  var ONGLETS = [
    { id: "accueil", nom: "Accueil", vue: vueAccueil },
    { id: "parcours", nom: "Parcours", vue: vueParcours },
    { id: "stats", nom: "Stats", vue: vueStats },
    { id: "reglages", nom: "Réglages", vue: vueReglages }
  ];

  function dessinerNav() {
    nav.innerHTML = '<div class="nav-interne">' + ONGLETS.map(function (o) {
      return '<button class="nav-btn" data-onglet="' + o.id + '"' + (o.id === onglet ? ' aria-current="page"' : "") + ">" +
        ico(o.id) + "<span>" + o.nom + "</span></button>";
    }).join("") + "</div>";
    nav.querySelectorAll("[data-onglet]").forEach(function (b) {
      b.addEventListener("click", function () { ouvrir(b.getAttribute("data-onglet")); });
    });
  }

  function ouvrir(id) {
    onglet = id;
    session = null;
    dessinerNav();
    ONGLETS.filter(function (o) { return o.id === id; })[0].vue();
  }

  /* ===================== Onglet Accueil ===================== */

  function vueAccueil() {
    var j = aujourdhui();
    var obj = progression.reglages.objectif;
    var serie = serieActuelle();
    var g = statsListe(EXERCICES);
    var reco = notionRecommandee();
    var date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    var reste = obj - j.faits;

    var html =
      '<header class="hero">' +
      '<p class="hero-date">' + esc(date) + "</p>" +
      "<h1>Bonjour</h1>" +
      '<div class="hero-carte">' +
      anneau(j.faits / obj, 92, 9, "<strong>" + j.faits + "</strong><span>/ " + obj + "</span>", "#ffffff") +
      "<div>" +
      '<p class="hero-titre">Objectif du jour</p>' +
      '<p class="hero-texte">' + (reste <= 0 ? "Objectif atteint, bravo !" : pluriel(reste, "exercice") + " pour l'atteindre") + "</p>" +
      '<span class="pastille pastille-serie">' + ico("flamme") + pluriel(serie, "jour") + " de suite</span>" +
      "</div></div></header>";

    var dues = exercicesAReviser().length;
    html += '<h2 class="section-titre">Pour toi aujourd\'hui</h2>';
    if (dues > 0) {
      html += '<button class="action action-revision" id="btn-revisions" style="--c:var(--or)">' +
        '<span class="action-icone">' + ico("revision") + "</span>" +
        '<span class="action-corps"><span class="action-titre">Révisions du jour</span><br>' +
        '<span class="action-texte">' + pluriel(dues, "exercice") + " à revoir pour vérifier que c'est bien acquis</span></span>" +
        '<span class="compteur-rond">' + dues + "</span></button>";
    } else {
      var dans = prochaineRevisionDans();
      if (dans !== null) {
        html += '<div class="info-revision">' + ico("check") +
          "<span>Révisions à jour. Prochaine révision " + delaiTexte(dans) + ".</span></div>";
      }
    }
    html += '<button class="action' + (dues > 0 ? "" : " action-principale") + '" id="btn-seance">' +
      '<span class="action-icone" style="--c:var(--marque-2)">' + ico("eclair") + "</span>" +
      '<span class="action-corps"><span class="action-titre">Séance rapide</span><br>' +
      '<span class="action-texte">10 exercices mélangés, priorité à tes erreurs</span></span>' +
      '<span class="action-fleche">' + ico("fleche") + "</span></button>";

    if (reco) {
      var s = statsNotion(reco.id);
      html += '<button class="action" id="btn-reco" style="' + couleur(reco.id) + '">' +
        '<span class="action-icone">' + reco.id + "</span>" +
        '<span class="action-corps"><span class="action-titre">' + (s.tentes ? "Continuer" : "Découvrir") + " : " + esc(reco.titre) + "</span><br>" +
        '<span class="action-texte">' + esc(moduleDe(reco.id).titre) + " · " + s.maitrises + "/" + s.total + " réussis</span>" +
        '<span class="mini-barre"><span style="width:' + pct(s.maitrises / s.total) + '%"></span></span></span>' +
        '<span class="action-fleche">' + ico("fleche") + "</span></button>";
    }

    html += '<h2 class="section-titre">En bref</h2><div class="tuiles">' +
      tuile("cible", g.reponses ? pct(g.taux) + "<small>%</small>" : "–", "Réussite", "--c:var(--juste)") +
      tuile("check", g.maitrises + "<small>/" + g.total + "</small>", "Exercices réussis", "--c:var(--marque-2)") +
      tuile("cerveau", g.acquis + "<small>/" + g.total + "</small>", "Acquis durablement", "--c:var(--or)") +
      "</div>";

    afficher(html, true);
    document.getElementById("btn-seance").addEventListener("click", demarrerSeance);
    if (dues > 0) document.getElementById("btn-revisions").addEventListener("click", demarrerRevisions);
    if (reco) document.getElementById("btn-reco").addEventListener("click", function () { demarrerNotion(reco.id); });
  }

  function tuile(icone, valeur, libelle, style) {
    return '<div class="carte tuile" style="' + (style || "") + '">' +
      '<div class="tuile-ico">' + ico(icone) + "</div>" +
      '<div class="tuile-val">' + valeur + "</div>" +
      '<div class="tuile-lib">' + libelle + "</div></div>";
  }

  /* ===================== Onglet Parcours ===================== */

  var LIBELLES = { acquis: "Acquis", maitrise: "Réussi", encours: "En cours", nouveau: "Nouveau", bientot: "Bientôt" };

  function vueParcours() {
    var html = '<header class="page-titre"><h1>Parcours</h1><p>5 modules, du plus courant au plus subtil.</p></header>';

    MODULES.forEach(function (m) {
      var sm = statsModule(m.id);
      var notions = NOTIONS.filter(function (n) { return n.id.charAt(0) === m.id; });
      html += '<section class="carte module" style="--c:var(--mod-' + m.id + ')">' +
        '<div class="module-tete"><span class="module-lettre">' + m.id + "</span>" +
        '<div class="module-info"><div class="module-titre">' + esc(m.titre) + "</div>" +
        '<div class="module-meta">' + pluriel(notions.length, "notion") +
        (sm.total ? " · " + sm.maitrises + "/" + sm.total + " exercices réussis" : " · à venir") + "</div>" +
        (sm.total ? '<div class="mini-barre"><span style="width:' + pct(sm.maitrises / sm.total) + '%"></span></div>' : "") +
        "</div>" +
        (sm.total ? '<span class="module-pct">' + pct(sm.maitrises / sm.total) + "%</span>" : "") +
        '</div><ul class="notions">';

      notions.forEach(function (n) {
        var s = statsNotion(n.id);
        var st = statut(s);
        var mini = s.total
          ? anneau(s.maitrises / s.total, 34, 4, "", "var(--c)")
          : '<span style="width:34px;display:inline-block"></span>';
        var meta = s.total ? s.maitrises + "/" + s.total + " réussis" + (s.acquis ? " · " + s.acquis + " acquis" : "") +
          (s.reponses ? " · " + pct(s.taux) + " %" : "") : "Exercices en préparation";
        var etiquettes = (n.priorite === 1 && st !== "maitrise" && st !== "acquis" ? '<span class="etiquette essentiel">Essentiel</span> ' : "") +
          '<span class="etiquette ' + st + '">' + LIBELLES[st] + "</span>";
        var contenu = mini + '<span class="notion-corps"><span class="notion-titre">' + esc(n.titre) + "</span><br>" +
          '<span class="notion-meta">' + meta + "</span></span>" + etiquettes;
        html += st === "bientot"
          ? '<li><div class="notion inactive">' + contenu + "</div></li>"
          : '<li><button class="notion" data-notion="' + n.id + '">' + contenu + "</button></li>";
      });
      html += "</ul></section>";
    });

    afficher(html, true);
    lier("[data-notion]", function (el) { demarrerNotion(el.getAttribute("data-notion")); });
  }

  /* ===================== Onglet Stats ===================== */

  function vueStats() {
    var g = statsListe(EXERCICES);
    var html = '<header class="page-titre"><h1>Statistiques</h1><p>Ta progression, jour après jour.</p></header>';

    html += '<div class="tuiles deux">' +
      tuile("cible", g.reponses ? pct(g.taux) + "<small>%</small>" : "–", "Taux de réussite", "--c:var(--juste)") +
      tuile("bulle", String(g.reponses), "Réponses données", "--c:var(--marque-2)") +
      tuile("flamme", pluriel(serieActuelle(), "jour"), "Série en cours", "--c:var(--or)") +
      tuile("trophee", pluriel(meilleureSerie(), "jour"), "Meilleure série", "--c:var(--mod-D)") +
      "</div>";

    html += '<h2 class="section-titre">Mémorisation</h2>' + carteMemorisation();
    html += '<h2 class="section-titre">7 derniers jours</h2>' + grapheSemaine();

    html += '<h2 class="section-titre">Maîtrise par module</h2><div class="carte">';
    MODULES.forEach(function (m) {
      var s = statsModule(m.id);
      html += '<div class="ligne-module" style="--c:var(--mod-' + m.id + ')">' +
        '<span class="module-lettre">' + m.id + "</span>" +
        '<div class="module-info"><div class="module-titre">' + esc(m.titre) + "</div>" +
        '<div class="mini-barre"><span style="width:' + (s.total ? pct(s.maitrises / s.total) : 0) + '%"></span></div></div>' +
        '<span class="module-pct">' + (s.total ? pct(s.maitrises / s.total) + "%" : "–") + "</span></div>";
    });
    html += "</div>";

    var faibles = notionsJouables().map(function (n) { return { n: n, s: statsNotion(n.id) }; })
      .filter(function (x) { return x.s.echecs > 0; })
      .sort(function (a, b) { return a.s.taux - b.s.taux; })
      .slice(0, 5);

    html += '<h2 class="section-titre">À retravailler</h2><div class="carte">';
    if (!faibles.length) {
      html += '<p class="vide">' + (g.reponses ? "Aucune erreur pour l'instant. Continue comme ça !" : "Fais quelques exercices pour voir apparaître tes points faibles ici.") + "</p>";
    } else {
      html += '<ul class="notions" style="padding-top:8px">' + faibles.map(function (x) {
        return '<li><button class="notion" data-notion="' + x.n.id + '" style="' + couleur(x.n.id) + '">' +
          anneau(x.s.taux, 34, 4, "", "var(--c)") +
          '<span class="notion-corps"><span class="notion-titre">' + esc(x.n.titre) + "</span><br>" +
          '<span class="notion-meta">' + pct(x.s.taux) + " % de réussite · " + pluriel(x.s.echecs, "erreur") + "</span></span>" +
          '<span class="action-fleche">' + ico("fleche") + "</span></button></li>";
      }).join("") + "</ul>";
    }
    html += "</div>";

    afficher(html, true);
    lier("[data-notion]", function (el) { demarrerNotion(el.getAttribute("data-notion")); });
  }

  function carteMemorisation() {
    var etats = [
      { id: "acquis", nom: "Acquis", couleur: "var(--juste)" },
      { id: "apprentissage", nom: "En apprentissage", couleur: "var(--marque-2)" },
      { id: "erreur", nom: "À revoir", couleur: "var(--faux)" },
      { id: "nouveau", nom: "Jamais vus", couleur: "var(--bord)" }
    ];
    var n = { acquis: 0, apprentissage: 0, erreur: 0, nouveau: 0 };
    EXERCICES.forEach(function (x) { n[etatExercice(x)]++; });
    var total = EXERCICES.length;
    var dues = exercicesAReviser().length;
    var dans = prochaineRevisionDans();

    return '<div class="carte graphe">' +
      '<div class="graphe-tete"><span class="graphe-titre">' + n.acquis + " / " + total + " acquis durablement</span></div>" +
      '<div class="pile-horiz" role="img" aria-label="' + etats.map(function (e) { return n[e.id] + " " + e.nom; }).join(", ") + '">' +
      etats.map(function (e) {
        return n[e.id] ? '<span style="flex:' + n[e.id] + ";background:" + e.couleur + '"></span>' : "";
      }).join("") + "</div>" +
      '<ul class="legende-liste">' + etats.map(function (e) {
        return '<li><i style="background:' + e.couleur + '"></i>' + e.nom + "<b>" + n[e.id] + "</b></li>";
      }).join("") + "</ul>" +
      '<p class="note-revision">' + ico("revision") + "<span>" +
      (dues ? pluriel(dues, "exercice") + " à réviser aujourd'hui."
        : dans !== null ? "Prochaine révision " + delaiTexte(dans) + "." : "Les révisions apparaîtront après tes premiers exercices.") +
      "</span></p></div>";
  }

  function grapheSemaine() {
    var jours = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date();
      d.setDate(d.getDate() - i);
      var v = progression.jours[cleJour(d)] || { faits: 0, justes: 0 };
      jours.push({ d: d, faits: v.faits, justes: v.justes, auj: i === 0 });
    }
    var max = Math.max.apply(null, jours.map(function (x) { return x.faits; }).concat([progression.reglages.objectif]));
    var total = jours.reduce(function (a, x) { return a + x.faits; }, 0);

    return '<div class="carte graphe">' +
      '<div class="graphe-tete"><span class="graphe-titre">' + pluriel(total, "exercice") + "</span>" +
      '<span class="legende"><span><i style="background:var(--juste)"></i>justes</span>' +
      '<span><i style="background:var(--faux)"></i>erreurs</span></span></div>' +
      '<div class="barres">' + jours.map(function (x) {
        var hj = max ? (100 * x.justes) / max : 0;
        var he = max ? (100 * (x.faits - x.justes)) / max : 0;
        var nom = x.d.toLocaleDateString("fr-FR", { weekday: "short" }).replace(".", "");
        return '<div class="barre-col' + (x.auj ? " aujourdhui" : "") + '" role="img" aria-label="' +
          esc(x.d.toLocaleDateString("fr-FR", { weekday: "long" })) + " : " + x.faits + " exercices, " + x.justes + ' justes">' +
          '<div class="barre-zone"><span class="barre-val">' + (x.faits || "") + "</span>" +
          '<div class="barre-pile" style="height:' + (hj + he).toFixed(1) + '%">' +
          '<span class="j" style="flex:' + x.justes + '"></span><span class="e" style="flex:' + (x.faits - x.justes) + '"></span></div></div>' +
          '<span class="barre-jour">' + esc(nom) + "</span></div>";
      }).join("") + "</div></div>";
  }

  /* ===================== Onglet Réglages ===================== */

  function vueReglages() {
    var obj = progression.reglages.objectif;
    var html = '<header class="page-titre"><h1>Réglages</h1><p>Ton entraînement, à ton rythme.</p></header>';

    html += '<div class="carte">' +
      '<div class="reglage"><div class="reglage-titre">Objectif quotidien</div>' +
      '<div class="reglage-texte">Nombre d\'exercices à faire chaque jour.</div>' +
      '<div class="segments">' + [5, 10, 15, 20].map(function (v) {
        return '<button class="segment" data-objectif="' + v + '" aria-pressed="' + (v === obj) + '">' + v + "</button>";
      }).join("") + "</div></div>" +
      '<div class="reglage"><div class="reglage-titre">Tes données</div>' +
      '<div class="reglage-texte">Ta progression est enregistrée uniquement sur cet appareil, sans compte. ' +
      "Elle disparaît si tu effaces les données du navigateur.</div>" +
      '<button class="btn-danger" id="btn-reset">Réinitialiser ma progression</button></div>' +
      "</div>";

    html += '<h2 class="section-titre">Comment marchent les révisions</h2><div class="carte reglage">' +
      '<div class="reglage-texte">Chaque exercice réussi revient de plus en plus tard pour vérifier que la règle est retenue : ' +
      "<strong>1 jour, 3 jours, 1 semaine, 2 semaines, 1 mois, puis 2 mois</strong>. " +
      "Une erreur le fait revenir dès le lendemain. Après 3 réussites espacées, l'exercice est <strong>acquis</strong>.</div>" +
      '<div class="reglage-texte" style="margin-top:8px">Rejouer une série le même jour sert à s\'entraîner, mais ne fait pas avancer la mémorisation : seules les réussites au bon moment comptent.</div></div>';

    html += '<h2 class="section-titre">Sources des règles</h2><div class="carte reglage">' +
      '<div class="reglage-texte">Chaque règle expliquée dans l\'application s\'appuie sur :</div>' +
      '<ul class="liste-sources">' + Object.keys(SOURCES).map(function (k) { return "<li>" + esc(SOURCES[k]) + "</li>"; }).join("") + "</ul>" +
      '<div class="reglage-texte" style="margin-top:10px">Les orthographes rectifiées de 1990 sont acceptées.</div></div>';

    afficher(html, true);
    lier("[data-objectif]", function (el) {
      progression.reglages.objectif = Number(el.getAttribute("data-objectif"));
      sauver();
      vueReglages();
    });
    document.getElementById("btn-reset").addEventListener("click", function () {
      if (!window.confirm("Effacer toute ta progression ? Cette action est définitive.")) return;
      var objectif = progression.reglages.objectif;
      progression = { version: 1, exercices: {}, jours: {}, reglages: { objectif: objectif } };
      sauver();
      vueReglages();
    });
  }

  /* ===================== Séances d'exercices ===================== */

  function demarrerNotion(notionId) {
    var liste = melanger(exercicesDe(notionId));
    lancer({ titre: notionDe(notionId).titre, liste: liste, rejouer: function () { demarrerNotion(notionId); } });
  }

  function demarrerSeance() {
    // Priorité : erreurs récentes, puis exercices jamais faits, puis exercices déjà réussis.
    var notes = EXERCICES.map(function (x) {
      var p = progression.exercices[x.id];
      var base = !p ? 2 : p.dernier ? 0 : 3;
      return { x: x, note: base + Math.random() * 1.5 };
    }).sort(function (a, b) { return b.note - a.note; });
    var liste = melanger(notes.slice(0, 10).map(function (n) { return n.x; }));
    lancer({ titre: "Séance rapide", liste: liste, rejouer: demarrerSeance });
  }

  function demarrerRevisions() {
    var liste = exercicesAReviser().slice(0, MAX_REVISIONS);
    if (!liste.length) { ouvrir("accueil"); return; }
    lancer({ titre: "Révisions du jour", revision: true, liste: melanger(liste), rejouer: demarrerRevisions });
  }

  function lancer(s) {
    session = s;
    session.index = 0;
    session.score = 0;
    session.erreurs = [];
    afficherQuestion();
  }

  function afficherQuestion() {
    var ex = session.liste[session.index];
    var choix = melanger(ex.choix);
    var n = notionDe(ex.notion);
    var total = session.liste.length;

    var html =
      '<div class="ex-tete">' +
      '<button class="btn-fermer" id="btn-fermer" aria-label="Quitter la série">' + ico("fermer") + "</button>" +
      '<div class="ex-progression" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + session.index + '">' +
      '<span style="width:' + pct(session.index / total) + '%"></span></div>' +
      '<span class="ex-compteur">' + (session.index + 1) + "/" + total + "</span></div>" +
      '<span class="ex-notion" style="' + couleur(ex.notion) + '"><b>' + ex.notion + "</b>" + esc(n.titre) + "</span>" +
      '<div class="carte ex-carte"><p class="consigne">Choisis la bonne forme de <strong>' + esc(ex.verbe) + "</strong></p>" +
      '<p class="phrase" id="phrase">' + phraseHTML(ex, null) + "</p></div>" +
      '<div class="choix">' + choix.map(function (c, i) {
        return '<button class="choix-btn" data-i="' + i + '">' + esc(c) + "</button>";
      }).join("") + "</div>" +
      '<div id="zone-reponse"></div>';

    afficher(html, false);
    document.getElementById("btn-fermer").addEventListener("click", function () { ouvrir(onglet); });
    lier(".choix-btn", function (el) { repondre(ex, choix, Number(el.getAttribute("data-i"))); });
  }

  function repondre(ex, choix, i) {
    var choisi = choix[i];
    var juste = ex.reponses.indexOf(choisi) !== -1;
    var suivi = enregistrer(ex.id, juste);
    if (juste) session.score++; else session.erreurs.push({ ex: ex, choisi: choisi });

    app.querySelectorAll(".choix-btn").forEach(function (b) {
      var c = choix[Number(b.getAttribute("data-i"))];
      b.disabled = true;
      if (ex.reponses.indexOf(c) !== -1) b.classList.add("juste");
      else if (c === choisi) b.classList.add("faux");
    });
    document.getElementById("phrase").innerHTML = phraseHTML(ex, juste ? choisi : ex.reponses[0]);
    var barre = app.querySelector(".ex-progression > span");
    if (barre) barre.style.width = pct((session.index + 1) / session.liste.length) + "%";

    var dernier = session.index === session.liste.length - 1;
    var zone = document.getElementById("zone-reponse");
    zone.innerHTML =
      '<div class="feedback ' + (juste ? "ok" : "ko") + '" role="status">' +
      '<p class="verdict">' + ico(juste ? "check" : "croix") + (juste ? "Bonne réponse !" : "Pas tout à fait") + "</p>" +
      (juste ? "" : "<p>La bonne réponse est <strong>" + esc(ex.reponses.join(" ou ")) + "</strong>.</p>") +
      '<p class="regle">' + esc(ex.regle) + "</p>" +
      (ex.piege ? '<p class="piege"><strong>Piège : </strong>' + esc(ex.piege) + "</p>" : "") +
      '<p class="source">Source : ' + esc(ex.source) + "</p>" +
      '<p class="note-revision">' + ico("revision") + "<span>" +
      (!juste ? "Cet exercice reviendra demain en révision."
        : suivi.niveauMonte ? (suivi.acquis ? "Acquis ! " : "") + "Prochaine révision " + delaiTexte(suivi.jours) + "."
        : "Déjà réussi aujourd'hui : prochaine révision " + delaiTexte(suivi.jours) + ".") +
      "</span></p></div>" +
      '<button class="btn-principal" id="btn-suivant">' + (dernier ? "Voir mon résultat" : "Continuer") + ico("fleche") + "</button>";

    document.getElementById("btn-suivant").addEventListener("click", function () {
      if (dernier) { afficherResultat(); return; }
      session.index++;
      afficherQuestion();
    });
    zone.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function afficherResultat() {
    var total = session.liste.length;
    var score = session.score;
    var ratio = score / total;
    var titre = ratio === 1 ? "Parfait !" : ratio >= 0.7 ? "Bien joué !" : "On continue !";
    var message = ratio === 1 ? "Sans aucune faute, bravo."
      : ratio >= 0.7 ? "Encore un petit effort et c'est acquis."
      : "Relis les règles ci-dessous, puis retente la série.";
    var teinte = ratio === 1 ? "var(--juste)" : ratio >= 0.7 ? "var(--marque-2)" : "var(--or)";

    var html = '<div class="carte resultat">' +
      anneau(ratio, 132, 12, "<strong>" + score + "/" + total + "</strong><span>" + pct(ratio) + " %</span>", teinte) +
      "<h2>" + titre + "</h2><p>" + esc(session.titre) + " · " + message + "</p>" +
      '<div class="resultat-chiffres">' +
      '<span class="pastille p-juste">' + ico("check") + pluriel(score, "juste") + "</span>" +
      '<span class="pastille p-faux">' + ico("croix") + pluriel(total - score, "erreur") + "</span></div></div>";

    if (session.erreurs.length) {
      html += '<h2 class="section-titre">À revoir</h2><ul class="erreurs">' +
        session.erreurs.map(function (e) {
          return '<li class="carte"><p class="phrase petite">' + phraseHTML(e.ex, e.ex.reponses[0]) + "</p>" +
            '<p class="detail">Ta réponse : <s>' + esc(e.choisi) + "</s> — " + esc(e.ex.regle) + "</p></li>";
        }).join("") + "</ul>";
    }

    var restantes = exercicesAReviser().length;
    html += session.revision
      ? (restantes ? '<button class="btn-principal" id="btn-rejouer">Continuer les révisions (' + restantes + ")</button>" : "")
      : '<button class="btn-principal" id="btn-rejouer">Recommencer</button>';
    html +=
      '<button class="btn-secondaire" id="btn-terminer">Terminer</button>';

    afficher(html, false);
    var rejouer = session.rejouer;
    var btnRejouer = document.getElementById("btn-rejouer");
    if (btnRejouer) btnRejouer.addEventListener("click", rejouer);
    document.getElementById("btn-terminer").addEventListener("click", function () { ouvrir(onglet); });
  }

  ouvrir("accueil");
})();
