/**
 * script.js - Portfolio BTS SIO SISR
 * Auteur : Alternant Technicien Support Réseau chez Stelogy Vente Indirecte
 */

// =============================================================================
// 1. DATA: SITUATIONS PROFESSIONNELLES & PROJETS BTS SIO (FICHES E5)
// =============================================================================
const projectsData = {
  1: {
    title: "Déploiement & Industrialisation TP-Link OMADA (CdC, LLD & 2 PPTX)",
    context: "Stelogy Vente Indirecte (Situation Professionnelle en Entreprise - Projet Phare)",
    type: "Architecture Réseau, Multi-Tenant Cloud MSP & Sécurité Télécoms",
    competences: [
      "B1.4 : Travailler en mode projet et collaborer avec les acteurs du SI (CdC, LLD & 2 PPTX Internes)",
      "B1.5 : Mettre à disposition des utilisateurs un service informatique (Déploiement MSP & Support)",
      "B2.1 : Concevoir une solution d'infrastructure réseau (Spécifications techniques & LLD)",
      "B2.2 : Installer, tester et déployer une solution d'infrastructure (Routeur ER706W-4G & Failover 4G)",
      "B2.3 : Administrer et superviser les systèmes et réseaux (Contrôleur Omada Cloud & N1/N2)"
    ],
    duration: "Projet d'ingénierie & Déploiement national continu (Depuis Mars 2026)",
    technologies: [
      "Cahier des Charges (CdC)",
      "LLD (Low Level Design)",
      "2 Diaporamas Formation PPTX",
      "TP-Link Omada SDN",
      "Routeur ER706W-4G",
      "Multi-WAN (Fibre FTTX + 4G LTE)",
      "Arbre de Diagnostic FTTH (5 étapes)",
      "VLANs 802.1Q",
      "Omada Cloud Controller MSP"
    ],
    description: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Bannière Multi-Livrables : CdC + LLD + 2 PPTX -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-stelogy-yellow/40">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">1. CAHIER DES CHARGES</span>
                <span class="px-2 py-0.5 rounded bg-stelogy-yellow/20 text-stelogy-yellow text-[10px] font-mono font-bold">2. CONCEPTION LLD</span>
                <span class="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 text-[10px] font-mono font-bold">3. 2 DIAPORAMAS PPTX</span>
              </div>
              <h4 class="font-bold text-white text-base">Offre OMADA Vente Indirecte : Du Cadrage au Support Opérationnel</h4>
              <p class="text-xs text-slate-300 mt-1">Conception & Production : <strong class="text-white">Peter AUBRIE</strong>, <strong class="text-white">Christophe LERICHE</strong> & <strong class="text-stelogy-yellow">Mohamed RAGUED</strong> (Stelogy)</p>
            </div>
            <div class="flex flex-wrap gap-2 w-full sm:w-auto">
              <a href="cdc-omada.html" target="_blank" class="py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/40 transition-all shadow-sm">
                <i class="fa-solid fa-clipboard-list"></i>
                <span>CdC</span>
              </a>
              <a href="lld-omada.html" target="_blank" class="btn-primary-yellow py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20">
                <i class="fa-solid fa-book-open"></i>
                <span>LLD</span>
              </a>
              <a href="supports-omada.html" target="_blank" class="py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-orange-400 border border-orange-500/40 transition-all shadow-sm">
                <i class="fa-solid fa-file-powerpoint"></i>
                <span>2 PPTX</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 1. Le Cahier des Charges Fonctionnel & Technique -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-emerald-400 flex items-center gap-2">
            <i class="fa-solid fa-clipboard-check"></i>
            <span>1. Cahier des Charges – Offre OMADA Vente Indirecte</span>
          </h4>
          <p class="leading-relaxed mb-3">
            Le <strong>Cahier des Charges</strong> cadre les exigences fonctionnelles, techniques et organisationnelles de l'offre pour garantir un service unifié aux partenaires revendeurs et à leurs clients :
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Architecture & Infrastructure :</span>
              <span class="text-slate-300">Plateforme centralisée Omada Cloud avec <strong>tenant dédié par partenaire</strong>, routeur de référence <strong>ER706W-4G</strong> (Wi-Fi 6, 4G+ Cat 6), liaison FTTX + secours LTE (ou variante double LTE).</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Sécurité & Continuité :</span>
              <span class="text-slate-300">Cloisonnement strict des droits d'administration (RBAC), secrets techniques hors documents clients, failover automatique 4G transparent sans coupure.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Modèle Commercial & RH :</span>
              <span class="text-slate-300">Distribution en Vente Indirecte via partenaires revendeurs, synergie entre Ingénierie (conception/LLD), Production (Mohamed RAGUED) et Support N1/N2.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Plan de Déploiement en 6 Phases :</span>
              <span class="text-slate-300">1. Planification &rarr; 2. Collecte &rarr; 3. Configuration usine &rarr; 4. Rattachement tenant &rarr; 5. Vérification/Recette &rarr; 6. Mise en service.</span>
            </div>
          </div>
        </div>

        <!-- 2. Supports de formation & Guides internes PowerPoint -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-orange-500/30">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <h4 class="font-bold text-white text-sm text-orange-400 flex items-center gap-2">
              <i class="fa-solid fa-file-powerpoint"></i>
              <span>2. Supports Internes PowerPoint : Uniformisation des Pratiques</span>
            </h4>
            <span class="text-[11px] font-mono text-slate-400">Production : Christophe LERICHE & Mohamed RAGUED</span>
          </div>
          <p class="leading-relaxed mb-3">
            Afin d'uniformiser les méthodes de résolution d'incidents au sein de l'équipe Support & Production Stelogy, Mohamed RAGUED a co-conçu deux diaporamas de référence :
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold text-white">Support 1 : Arbre de diagnostic FTTH</span>
                <span class="font-mono text-orange-400 text-[10px]">9 Diapos</span>
              </div>
              <p class="text-slate-300">Procédure séquentielle en 5 étapes (Équipement en ligne &rarr; Port WAN actif &rarr; Signal optique Rx dBm &rarr; Connexion WAN PPPoE/DHCP &rarr; Escalade FAI/OI) avec checklist d'intervention rapide.</p>
              <div class="mt-2 flex items-center gap-2">
                <a href="Support_FTTH_Arbre_de_Diagnostic_Omada.pptx" download class="text-[11px] font-mono text-orange-400 hover:underline flex items-center gap-1">
                  <i class="fa-solid fa-download"></i> Télécharger (.pptx 818 Ko)
                </a>
              </div>
            </div>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800">
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold text-white">Support 2 : Gestion Routeur & Liens Omada</span>
                <span class="font-mono text-orange-400 text-[10px]">14 Diapos</span>
              </div>
              <p class="text-slate-300">Dépannage WAN déconnecté, secours LTE hors service, contrôle physique des voyants LTE Signal / SYS / WLAN / SFP, configuration APN Orange/Bouygues, WAN2 L2TP et diagnostic ports LAN.</p>
              <div class="mt-2 flex items-center gap-2">
                <a href="Support_Routeur_Gestion_Omada_Cloud.pptx" download class="text-[11px] font-mono text-orange-400 hover:underline flex items-center gap-1">
                  <i class="fa-solid fa-download"></i> Télécharger (.pptx 4.4 Mo)
                </a>
              </div>
            </div>
          </div>
          <div class="mt-3 text-right">
            <a href="supports-omada.html" target="_blank" class="inline-flex items-center gap-1.5 text-xs font-bold text-orange-400 hover:text-orange-300 font-mono">
              <span>Consulter le visualiseur complet des diaporamas en ligne &rarr;</span>
            </a>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-stelogy-yellow">3. Dossier de Conception Détaillée (LLD) & Industrialisation</h4>
          <p class="leading-relaxed">
            Pour répondre aux exigences du cahier des charges et outiller l'équipe technique, Mohamed RAGUED a participé activement avec l'ingénieur réseau Peter AUBRIE à la rédaction du <strong>Dossier LLD officiel de 22 pages</strong>.
          </p>
        </div>

        <div>
          <h4 class="font-bold text-white mb-2 text-sm">Missions Réalisées par Mohamed RAGUED :</h4>
          <ul class="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Rédaction du Document LLD (Low Level Design) :</strong> Spécification technique détaillée de 22 pages cadrant l'architecture matérielle (routeur ER706W-4G avec double connectivité Fibre + 4G LTE secours), la topologie IP, la segmentation par VLANs et les procédures d'exploitation.</li>
            <li><strong>Modélisation de la Gouvernance & Support :</strong> Définition de la matrice des acteurs (RACI) et de la pyramide d'escalade des incidents à 3 niveaux : N1 (Support Partenaire Revendeur), N2 (Mohamed RAGUED & Peter AUBRIE - Stelogy), N3 (R&D TP-Link / Constructeur).</li>
            <li><strong>Industrialisation du Déploiement :</strong> Conception de la procédure standardisée de configuration en atelier (Factory Reset, Upgrade Firmware de référence, injection du template de base, appairage au contrôleur Cloud Omada MSP).</li>
            <li><strong>Tests de Résilience & Bascule WAN (Failover) :</strong> Validation du basculement automatique et transparent du trafic vers la liaison mobile 4G LTE sans coupure des sessions en cas d'interruption du lien FTTX principal, et reprise arrière (failback) prioritaire.</li>
            <li><strong>Transfert de Compétences :</strong> Formation des équipes techniques partenaires à l'utilisation du contrôleur Cloud Omada (création des sites clients, surveillance des alertes, gestion des baux DHCP et des VLANs).</li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-emerald-400">Bilan & Impact Opérationnel</h4>
          <p class="leading-relaxed">
            Le cahier des charges, le LLD et les 2 diaporamas internes forment un écosystème documentaire complet validé par la direction technique de Stelogy. Plus de 50 routeurs ER706W-4G ont déjà été déployés avec succès auprès de partenaires revendeurs. Le temps moyen de déploiement d'un nouveau site a été réduit de plus de 40%, et la résolution des incidents FTTH/LTE au support a été accélérée grâce à l'arbre de diagnostic standardisé.
          </p>
        </div>
      </div>
    `
  },
  2: {
    title: "Supervision Réseau & Monitoring Opérateur (Centreon 2 - CdC & Procédure Inclus)",
    context: "Stelogy Vente Indirecte & Vente Directe (Projet d'Entreprise)",
    type: "Supervision Système & Réseau Opérateur (MCO / NOC)",
    competences: [
      "B1.1 : Gérer le patrimoine informatique (Inventaire fiable rapproché avec la base Claris)",
      "B1.2 : Répondre aux incidents et aux demandes d'assistance (Alerting e-mail proactif avant réclamation)",
      "B1.4 : Travailler en mode projet et collaborer avec les acteurs du SI (Rédaction du Cahier des Charges & Mode Opératoire)",
      "B2.3 : Administrer et superviser les systèmes et réseaux (Déploiement Centreon 2, tests ping/routeur/RADIUS, reload pollers)"
    ],
    duration: "Projet de migration & Activité continue en alternance (Gestion du parc télécoms)",
    technologies: [
      "Cahier des Charges (CdC)",
      "Document d'Exploitation (Mode Opératoire)",
      "Centreon 2",
      "Base de données Claris",
      "Segmentation VI / VD",
      "Protocole SNMP v2c / v3",
      "Tests Ping & Accès Routeur",
      "Contrôles Session RADIUS",
      "Alerting E-mail Proactif",
      "GTR 4h / SLA"
    ],
    description: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Bannière Cahier des Charges Centreon 2 -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-slate-900 border border-cyan-500/40">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 text-[10px] font-mono font-bold">CAHIER DES CHARGES (CdC)</span>
                <span class="text-xs text-slate-400">Projet de Supervision Centreon 2</span>
              </div>
              <h4 class="font-bold text-white text-base">Migration, Fiabilisation & Alerting Proactif</h4>
              <p class="text-xs text-slate-300 mt-1">Rédigé par : <strong class="text-stelogy-yellow">Mohamed RAGUED</strong> • Collaboration : <strong class="text-white">Christophe LERICHE</strong> (Stelogy)</p>
            </div>
            <div class="flex flex-wrap gap-2 w-full sm:w-auto">
              <a href="cdc-centreon.html" target="_blank" class="py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-cyan-500/40 transition-all shadow-sm">
                <i class="fa-solid fa-clipboard-list"></i>
                <span>Lire le CdC</span>
              </a>
              <a href="Cahier_des_Charges_Projet_Centreon_2.docx" download class="py-2 px-3 text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg flex items-center justify-center gap-1.5">
                <i class="fa-solid fa-download text-blue-400"></i>
                <span>Word (.docx)</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Bannière Document d'Exploitation Centreon NG -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-slate-900 to-slate-900 border border-emerald-500/40">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold">MODE OPÉRATOIRE OFFICIEL</span>
                <span class="text-xs text-slate-400">Ajout équipement Centreon NG - Document d'Exploitation</span>
              </div>
              <h4 class="font-bold text-white text-base">Procédure Opérationnelle & Export Poller</h4>
              <p class="text-xs text-slate-300 mt-1">Co-rédigé par : <strong class="text-white">J. MAILLARD</strong> (Resp. Ingénierie) & <strong class="text-stelogy-yellow">Mohamed RAGUED</strong> (Alternant Support) • 30/12/2025</p>
            </div>
            <div class="flex flex-wrap gap-2 w-full sm:w-auto">
              <a href="procedure-centreon.html" target="_blank" class="py-2 px-3 text-xs font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/40 transition-all shadow-sm">
                <i class="fa-solid fa-book-open"></i>
                <span>Consulter en ligne</span>
              </a>
              <a href="Ajout_equipement_Centreon_NG_Document_Exploitation.pdf" download class="py-2 px-3 text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-emerald-500/40 rounded-lg flex items-center justify-center gap-1.5 shadow-sm">
                <i class="fa-solid fa-file-pdf text-red-400"></i>
                <span>PDF Original (5.5 Mo)</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Synthèse du Cahier des Charges -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-cyan-400 flex items-center gap-2">
            <i class="fa-solid fa-clipboard-check"></i>
            <span>Exigences du Cahier des Charges Centreon 2</span>
          </h4>
          <p class="leading-relaxed mb-3">
            L'ancienne plateforme Centreon 1 présentait de multiples incohérences (doublons, liens obsolètes, confusion entre périmètres). Le cahier des charges formalise la feuille de route :
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Qualification via base Claris :</span>
              <span class="text-slate-300">Rapprochement unitaire de chaque lien avec la base Claris pour certifier la catégorie <strong>Vente Indirecte (VI)</strong> ou <strong>Vente Directe (VD)</strong> sans ambiguïté.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Tests Techniques Multi-Niveaux :</span>
              <span class="text-slate-300">Qualification systématique par ping ICMP, test d'accès aux routeurs (SSH/SNMP) et contrôle de l'état de session RADIUS.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Alerting E-mail Proactif :</span>
              <span class="text-slate-300">Notification instantanée dès qu'un lien devient indisponible afin d'engager le diagnostic <strong>avant</strong> l'appel du partenaire.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">Plan en 8 Phases Séquentielles :</span>
              <span class="text-slate-300">Export &rarr; Qualification Claris &rarr; Nettoyage &rarr; Création Centreon 2 &rarr; Tests &rarr; Alertes &rarr; Recette &rarr; Mise en service.</span>
            </div>
          </div>
        </div>

        <!-- Synthèse du Document d'Exploitation -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-emerald-400 flex items-center gap-2">
            <i class="fa-solid fa-list-check"></i>
            <span>Points Clés du Document d'Exploitation (Mode Opératoire)</span>
          </h4>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">1. Authentification & Accès :</span>
              <span class="text-slate-300">Portail sécurisé <code>monitoring01.elo.stelogy.com</code> avec authentification Windows AD Prod ou OpenID SSO Office.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">2. Configuration des Hôtes :</span>
              <span class="text-slate-300">Nommage strict <code>Nom_du_revendeur-Nom_du_client</code>, IP, Poller 1-5, template <code>Production_VI</code> et hostgroups <code>VI_</code>.</span>
            </div>
            <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
              <span class="font-bold text-white block mb-1">3. Reload Poller en 2 Temps :</span>
              <span class="text-slate-300">Génération sans warning, puis déplacement des fichiers et redémarrage de l'ordonnanceur (statut passant de OUI à NON).</span>
            </div>
          </div>
        </div>

        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-stelogy-yellow">Contexte & Enjeux Télécoms Opérateur</h4>
          <p class="leading-relaxed">
            Chez Stelogy Vente Indirecte, la satisfaction des partenaires dépend directement du respect strict de nos engagements de service (SLA) et de la <strong>Garantie de Temps de Rétablissement (GTR 4h)</strong>. La plateforme <strong>Centreon 2</strong> constitue le cœur névralgique de notre supervision (NOC) pour détecter en temps réel la moindre anomalie sur les liaisons data et voix des clients partenaires.
          </p>
        </div>

        <div>
          <h4 class="font-bold text-white mb-2 text-sm">Missions Réalisées par Mohamed RAGUED :</h4>
          <ul class="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Rédaction du Cahier des Charges :</strong> Cadrage formel des spécifications techniques, de la méthodologie de rapprochement et du plan de recette en 8 phases.</li>
            <li><strong>Co-rédaction du Mode Opératoire d'Exploitation :</strong> Rédaction avec J. MAILLARD du document technique officiel d'ajout d'équipement sous Centreon NG (11 pages), standardisant le paramétrage des hôtes et l'export poller.</li>
            <li><strong>Audit & Rapprochement Claris :</strong> Export des données de Centreon 1, croisement des identifiants avec la base Claris avec Christophe LERICHE, élimination des doublons et affectation VI / VD étanche.</li>
            <li><strong>Intégration et provisionnement des hôtes :</strong> Ajout sous Centreon 2 des routeurs d'accès clients (OneAccess, TP-Link, Cisco) et passerelles voix, avec ou sans routeur actif.</li>
            <li><strong>Déploiement des sondes et templates SNMP :</strong> Configuration des contrôles de joignabilité, interfaces physiques (Up/Down), débit entrant/sortant, métriques ICMP (latence, jitter, packet loss).</li>
            <li><strong>Mise en œuvre du flux d'alerting proactif :</strong> Configuration des règles de notification e-mail immédiates vers les techniciens d'astreinte et le support N2 dès qu'une défaillance survient, garantissant une intervention avant escalade client.</li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-emerald-400">Résultats & Bénéfices Opérationnels</h4>
          <p class="leading-relaxed">
            Grâce à cette refonte cadrée par le cahier des charges et à la supervision proactive sous Centreon 2, plus de 80% des incidents de coupure de lien sont détectés et traités avant signalement client, permettant de maintenir un taux de respect du SLA supérieur à 99.5%.
          </p>
        </div>
      </div>
    `
  },

    3: {
    title: "Système Réseau d'une Boulangerie (Architecture & Sécurité TPE)",
    context: "Projet Personnel & Prestation Réseau Commerce",
    type: "Architecture Réseau Local, Sécurité Monétique & Haute Disponibilité",
    competences: [
      "B1.3 : Développer la présence en ligne de l'organisation",
      "B1.5 : Mettre à disposition des utilisateurs un service informatique",
      "B2.1 : Concevoir une solution d'infrastructure réseau sécurisée",
      "B2.2 : Installer, tester et déployer une solution d'infrastructure",
      "B2.3 : Administrer et superviser les équipements réseaux"
    ],
    duration: "Projet personnel d'étude, maquettage et déploiement réel (40 heures)",
    technologies: [
      "VLANs 802.1Q",
      "Routeur Multi-WAN avec Failover 4G LTE",
      "Switch Managé Gigabit L2",
      "Monétique IP & TPE Dédiés",
      "Bornes Wi-Fi & SSID Isolés (Portail Captif)",
      "Vidéosurveillance IP (NVR)",
      "Onduleur Line-Interactive (UPS)",
      "VPN d'Administration Distante"
    ],
    description: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <div class="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-emerald-400">Problématique & Besoin Métier</h4>
          <p class="leading-relaxed">
            Une boulangerie artisanale disposant d'un espace salon de dégustation subissait des interruptions régulières de son système d'encaissement : lors des instabilités de la box Internet opérateur, les terminaux de paiement électronique (TPE) et la caisse tactile se bloquaient, générant des files d'attente et des pertes directes de chiffre d'affaires. De plus, les caméras IP de surveillance et le Wi-Fi offert aux clients partageaient tous le même réseau plat non sécurisé.
          </p>
        </div>

        <div>
          <h4 class="font-bold text-white mb-2 text-sm">Solution Technique Conçue et Déployée :</h4>
          <ul class="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Segmentation Réseau par VLANs (IEEE 802.1Q) :</strong>
              <ul class="list-circle pl-5 mt-1 space-y-1 text-slate-400">
                <li><span class="text-white font-mono">VLAN 10 - Monétique & Encaissement :</span> Caisse enregistreuse et TPE IP isolés de tout autre équipement, avec règles de filtrage pare-feu strictes vers les passerelles bancaires.</li>
                <li><span class="text-white font-mono">VLAN 20 - Sécurité & Caméras :</span> Caméras de vidéosurveillance IP et serveur enregistreur (NVR), sans accès sortant direct vers Internet non contrôlé.</li>
                <li><span class="text-white font-mono">VLAN 30 - Gestion & Bureautique :</span> Ordinateur de gestion du commerçant, imprimante réseau et accès aux plateformes fournisseurs.</li>
                <li><span class="text-white font-mono">VLAN 40 - Wi-Fi Public Client :</span> Réseau Wi-Fi invité avec portail captif, isolation entre clients (Client Isolation) et bridage de bande passante (QoS) pour ne pas saturer la ligne.</li>
              </ul>
            </li>
            <li><strong>Secours Internet Automatique (Failover 4G LTE) :</strong> Installation d'un routeur multi-WAN configuré avec bascule automatique à chaud : en cas de défaillance du lien ADSL/Fibre, le trafic monétique et caisse bascule instantanément sur un modem 4G LTE avec carte SIM de secours en moins de 10 secondes.</li>
            <li><strong>Protection Électrique :</strong> Intégration d'un onduleur ondulé pour la baie informatique assurant 45 minutes d'autonomie en cas de micro-coupure de courant.</li>
            <li><strong>Accès d'Administration Distante Sécurisé :</strong> Configuration d'un tunnel VPN chiffré permettant au commerçant d'accéder aux caméras et aux rapports de caisse à distance sur smartphone en toute sécurité.</li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-emerald-400">Bilan & Retour d'Expérience</h4>
          <p class="leading-relaxed">
            Le réseau est désormais totalement résilient. Depuis la mise en service, zéro panne d'encaissement n'a été constatée malgré plusieurs coupures du FAI principal (relais 4G transparent). La sécurité des transactions bancaires est assurée conformément aux recommandations de sécurité monétique.
          </p>
        </div>
      </div>
    `
  }
};


// =============================================================================
// 2. VEILLE TECHNOLOGIQUE DATA
// =============================================================================
const veilleData = {
  1: {
    title: "Synthèse Veille : La Révolution Wi-Fi 7 (IEEE 802.11be) & Réseaux d'Entreprise",
    content: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Cadre & Enjeux -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-slate-900 border border-cyan-500/30">
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold">SUJET PHARE SISR</span>
            <span class="text-xs text-slate-400">Norme IEEE 802.11be • Extremely High Throughput (EHT)</span>
          </div>
          <h4 class="font-bold text-white text-base">Le Wi-Fi 7 : Rupture Technologique vers le Sans-Fil Haute Performance</h4>
          <p class="text-xs text-slate-300 mt-1 leading-relaxed">
            Certifié par la <strong>Wi-Fi Alliance en janvier 2024</strong>, le Wi-Fi 7 marque le saut générationnel le plus ambitieux de l'histoire du sans-fil. Contrairement aux évolutions antérieures axées sur le débit crête théorique, le 802.11be est pensé pour garantir une <strong>latence déterministe prévisible (&lt; 5 ms)</strong>, une résilience sans-fil de niveau filaire et une efficacité spectrale maximale dans les environnements à très forte densité.
          </p>
        </div>

        <!-- Piliers Technologiques -->
        <div>
          <h4 class="font-bold text-white text-sm text-stelogy-yellow mb-2">Les 4 Piliers Technologiques Majeurs du Wi-Fi 7 :</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-link text-stelogy-yellow"></i>
                <span>1. Multi-Link Operation (MLO)</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Révolution architecturale majeure : un terminal compatible peut émettre et recevoir <strong>simultanément sur plusieurs bandes de fréquences (2.4 GHz, 5 GHz et 6 GHz)</strong>. En cas d'interférence ou de saturation sur une bande, les paquets basculent instantanément sans aucune rupture de session ni gigue.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-gauge-high text-cyan-400"></i>
                <span>2. Canaux 320 MHz & Modulation 4K-QAM</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Doublement de la largeur de canal maximale (passant de 160 MHz à <strong>320 MHz</strong> dans la bande des 6 GHz) et modulation <strong>4096-QAM</strong> (12 bits par symbole au lieu de 10), propulsant les débits théoriques jusqu'à <strong>46 Gbit/s</strong> (x4,8 par rapport au Wi-Fi 6).
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-puzzle-piece text-purple-400"></i>
                <span>3. Multi-RU & Preamble Puncturing</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Possibilité d'allouer plusieurs unités de ressources (RU) à un même utilisateur et de « trouer » un canal pollué par une interférence ponctuelle au lieu de condamner l'ensemble du spectre de 80, 160 ou 320 MHz.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-shield-halved text-emerald-400"></i>
                <span>4. Sécurité WPA3 & Chiffrement 192 bits</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Obligation stricte du protocole <strong>WPA3-Enterprise</strong> sur la bande des 6 GHz, éliminant les vulnérabilités WPA2 historiques (KRACK), avec authentification 802.1X et chiffrement de trames de gestion protégées (PMF).
              </p>
            </div>

          </div>
        </div>

        <!-- Impact Infrastructure SISR -->
        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white text-xs mb-1 text-stelogy-yellow flex items-center gap-1.5">
            <i class="fa-solid fa-server"></i>
            <span>Impact Direct sur l'Infrastructure Filaire (Switching & Câblage) :</span>
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            Le déploiement de bornes Wi-Fi 7 d'entreprise déplace le goulot d'étranglement vers le réseau filaire : les liaisons montantes (Uplink) en Gigabit Ethernet (1 Gbps) s'avèrent obsolètes et doivent migrer vers des ports <strong>Multi-Gigabit (2.5G ou 10GBASE-T)</strong>. De plus, la puissance requise par les points d'accès multi-radios impose l'adoption de commutateurs <strong>PoE+ (802.3at)</strong> voire <strong>PoE++ (802.3bt jusqu'à 60W)</strong> et un câblage cuivre blindé Cat 6A au minimum.
          </p>
        </div>

        <!-- Articles Analysés -->
        <div>
          <h4 class="font-bold text-white text-sm text-stelogy-yellow mb-2">Articles & Sources Clés Analysées :</h4>
          <div class="space-y-2">
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>Wi-Fi Alliance • Communiqué Officiel (2024)</span>
                <span class="font-mono text-cyan-400 text-[10px]">Certification Mondiale</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Wi-Fi CERTIFIED 7™ : The Next Generation of Wireless Connectivity »</div>
              <p class="text-xs text-slate-400 mt-1">Lancement officiel du programme d'interopérabilité, validation des spécifications MLO et calendrier d'adoption par les constructeurs grand public et entreprises.</p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>LeMagIT • Analyse Infrastructure (2024)</span>
                <span class="font-mono text-stelogy-yellow text-[10px]">Architecture Réseau</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Pourquoi le Wi-Fi 7 pousse les DSI à renouveler d'urgence leurs commutateurs »</div>
              <p class="text-xs text-slate-400 mt-1">Étude sur l'inadéquation des switchs Gigabit d'ancienne génération face aux bornes Wi-Fi 7 et calcul du retour sur investissement du câblage Cat 6A et du PoE++.</p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>IT-Connect • Dossier Technique (2024)</span>
                <span class="font-mono text-emerald-400 text-[10px]">Protocole & Radio</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Comprendre le Wi-Fi 7 (802.11be) : Bandes de fréquences, MLO, 4K-QAM et bande des 6 GHz en France »</div>
              <p class="text-xs text-slate-400 mt-1">Analyse du cadre réglementaire ARCEP en France, contraintes de coexistence avec les faisceaux hertziens et mécanismes de sélection dynamique de fréquence (DFS).</p>
            </div>
          </div>
        </div>

        <!-- Lien avec le parcours et la certif -->
        <div class="p-4 rounded-xl bg-slate-900/60 border border-emerald-500/30">
          <h4 class="font-bold text-white text-xs mb-1 text-emerald-400 flex items-center gap-1.5">
            <i class="fa-solid fa-graduation-cap"></i>
            <span>Corrélation avec ma Certification & Mon Alternance :</span>
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            Cette veille technologique s'inscrit en continuité directe de ma certification officielle <strong>TP-Link Omada Certified Network Administrator (Wireless - OCNA)</strong> obtenue en 2026. Chez Stelogy Vente Indirecte comme lors de mes projets d'infrastructure (ex: réseau de la boulangerie), la maîtrise des concepts Wi-Fi 7 (roaming 802.11k/v/r, MLO, portails captifs et planification spectrale) me permet d'anticiper les futurs renouvellements de bornes d'accès managées (gamme Omada EAP773 / EAP783) et de conseiller efficacement les intégrateurs partenaires.
          </p>
        </div>

      </div>
    `
  },
  2: {
    title: "Synthèse Veille : Sécurisation VoIP & Prévention Fraude Trunk SIP",
    content: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <p class="leading-relaxed">
          La téléphonie sur IP (VoIP) représente une cible privilégiée pour les cybercriminels à travers la fraude aux télécoms (<em>Toll Fraud</em>), consistant à pirater un autocommutateur IP pour émettre des milliers d'appels vers des numéros surtaxés à l'étranger pendant la nuit ou les week-ends.
        </p>

        <h4 class="font-bold text-white text-sm text-stelogy-yellow">Articles Analysés Récents :</h4>
        <div class="space-y-2">
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 text-xs">Bulletin ANSSI / CERT-FR • 2024</span>
            <div class="font-bold text-white">« Recommandations pour la sécurisation des passerelles et serveurs de téléphonie sur IP »</div>
            <p class="text-xs text-slate-400 mt-1">Sensibilisation à l'arrêt des mots de passe SIP par défaut, restriction des adresses IP autorisées et fermeture du port UDP 5060 sur Internet.</p>
          </div>
          <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
            <span class="text-slate-400 text-xs">IT-Connect • 2024</span>
            <div class="font-bold text-white">« Vishing et usurpation de numéro (Caller ID Spoofing) : Les mécanismes de protection STIR/SHAKEN »</div>
            <p class="text-xs text-slate-400 mt-1">Étude des protocoles d'authentification cryptographique des identités d'appelants imposés aux opérateurs télécoms.</p>
          </div>
        </div>

        <div class="p-3 rounded-lg bg-slate-900/60 border border-slate-800">
          <h4 class="font-bold text-white text-xs mb-1">Application concrète au Support Stelogy :</h4>
          <p class="text-xs text-slate-300">Au quotidien, nous vérifions scrupuleusement les IP sources lors de l'activation des Trunk SIP et nous paramétrons des seuils financiers de blocage automatique pour protéger nos partenaires revendeurs et leurs clients.</p>
        </div>
      </div>
    `
  }
};

// =============================================================================
// 3. INITIALIZATION & EVENT LISTENERS
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initProjectsFilter();
  initProjectModals();
  initVeilleModals();
  initTableauSyntheseFilter();
  initContactForm();
  initCopyEmail();
  initCVModals();
});

// Navbar scroll effects & mobile menu
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('shadow-xl', 'border-slate-800', 'bg-night/95');
    } else {
      navbar.classList.remove('shadow-xl');
    }
  });

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    const links = mobileMenu.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

// Project category filter buttons
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Project detail modal popup
function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('project-modal-close');
  const detailBtns = document.querySelectorAll('.btn-project-details');

  if (!modal || !modalContent) return;

  detailBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      const project = projectsData[projectId];

      if (!project) return;

      modalContent.innerHTML = `
        <div class="space-y-6">
          <div class="border-b border-slate-800 pb-4">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="badge-tag bg-stelogy-yellow/15 text-stelogy-yellow border border-stelogy-yellow/30 font-bold">
                ${project.context}
              </span>
              <span class="text-xs font-mono text-slate-400">${project.type}</span>
            </div>
            <h3 class="font-outfit font-black text-2xl text-white">${project.title}</h3>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase text-stelogy-yellow tracking-wider mb-2 font-bold">Compétences Référentiel BTS SIO Validées :</h4>
            <div class="flex flex-col gap-1.5">
              ${project.competences.map(c => `
                <div class="flex items-start gap-2 text-xs text-slate-300">
                  <i class="fa-solid fa-check text-emerald-400 mt-0.5"></i>
                  <span>${c}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <h4 class="text-xs font-mono uppercase text-slate-400 tracking-wider mb-2 font-bold">Technologies & Protocoles :</h4>
            <div class="flex flex-wrap gap-2">
              ${project.technologies.map(t => `<span class="skill-tag">${t}</span>`).join('')}
            </div>
          </div>

          <div class="border-t border-slate-800 pt-4">
            ${project.description}
          </div>

          <div class="pt-4 border-t border-slate-800 flex justify-end">
            <button onclick="document.getElementById('project-modal').classList.add('hidden')" class="btn-primary-yellow py-2 px-6 text-xs font-bold uppercase tracking-wider">
              Fermer la fiche
            </button>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.add('hidden');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });
}

// Veille detail modal popup
function initVeilleModals() {
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const veilleBtns = document.querySelectorAll('.btn-read-veille');

  if (!modal || !modalContent) return;

  veilleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const veilleId = btn.getAttribute('data-veille');
      const veille = veilleData[veilleId];

      if (!veille) return;

      modalContent.innerHTML = `
        <div class="space-y-6">
          <div class="border-b border-slate-800 pb-4">
            <span class="badge-tag bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 font-bold mb-2 inline-block">
              Veille Technologique SISR
            </span>
            <h3 class="font-outfit font-black text-2xl text-white">${veille.title}</h3>
          </div>

          <div>
            ${veille.content}
          </div>

          <div class="pt-4 border-t border-slate-800 flex justify-end">
            <button onclick="document.getElementById('project-modal').classList.add('hidden')" class="btn-primary-yellow py-2 px-6 text-xs font-bold uppercase tracking-wider">
              Fermer la veille
            </button>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');
    });
  });
}

// Tableau de synthèse BTS SIO Filter & Export
function initTableauSyntheseFilter() {
  const filterBtns = document.querySelectorAll('.matrix-filter-btn');
  const rows = document.querySelectorAll('#matrix-tbody tr');
  const printPdfBtn = document.getElementById('btn-print-table-pdf');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      // Update button active states
      filterBtns.forEach(b => {
        b.classList.remove('bg-stelogy-yellow', 'text-night', 'shadow-md', 'shadow-amber-500/20');
        b.classList.add('bg-slate-900', 'text-slate-300');
      });
      btn.classList.remove('bg-slate-900', 'text-slate-300');
      btn.classList.add('bg-stelogy-yellow', 'text-night', 'shadow-md', 'shadow-amber-500/20');

      // Filter rows and section headers
      rows.forEach(row => {
        const cat = row.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  });

  // Export / Print PDF Handler
  if (printPdfBtn) {
    printPdfBtn.addEventListener('click', () => {
      // Afficher toutes les lignes pour le PDF complet
      rows.forEach(row => row.style.display = '');
      filterBtns.forEach(b => {
        b.classList.remove('bg-stelogy-yellow', 'text-night', 'shadow-md', 'shadow-amber-500/20');
        b.classList.add('bg-slate-900', 'text-slate-300');
      });
      const allBtn = document.querySelector('.matrix-filter-btn[data-filter="all"]');
      if (allBtn) {
        allBtn.classList.remove('bg-slate-900', 'text-slate-300');
        allBtn.classList.add('bg-stelogy-yellow', 'text-night', 'shadow-md', 'shadow-amber-500/20');
      }

      document.body.classList.add('print-table-mode');
      showToast('Ouverture de la fenêtre d\'export PDF (sélectionnez "Enregistrer au format PDF")...', 'info');

      setTimeout(() => {
        window.print();
        setTimeout(() => {
          document.body.classList.remove('print-table-mode');
        }, 1200);
      }, 400);
    });
  }

  // Téléchargement direct du fichier Excel officiel préformaté
  const btnExcel = document.getElementById('btn-download-excel');
  if (btnExcel) {
    btnExcel.addEventListener('click', () => {
      showToast('Téléchargement du Tableau de Synthèse Excel (.xlsx) en cours...', 'info');
    });
  }
}

// Contact form handling with real mailto dispatch
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-alert');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      if (alertBox) {
        alertBox.className = 'p-3 rounded-lg text-xs font-medium bg-red-950/80 border border-red-800 text-red-200 block';
        alertBox.innerHTML = '<i class="fa-solid fa-triangle-exclamation mr-1.5 text-red-400"></i> Veuillez remplir tous les champs obligatoires (*).';
      }
      return;
    }

    const recipient = 'm.ragued75@gmail.com';
    const emailSubject = `[Portfolio BTS SIO] ${subject}`;
    const emailBody = `Bonjour Mohamed,\n\n${message}\n\n----------------------------------------\nExpéditeur : ${name}\nAdresse email : ${email}\nEnvoyé depuis votre Portfolio BTS SIO SISR`;
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // Feedback visuel clair
    if (alertBox) {
      alertBox.className = 'p-3.5 rounded-lg text-xs font-medium bg-emerald-950/90 border border-emerald-700 text-emerald-200 block';
      alertBox.innerHTML = `<i class="fa-solid fa-circle-check mr-1.5 text-emerald-400"></i> Merci <strong>${name}</strong> ! Votre logiciel de messagerie s'ouvre pour expédier le message vers <strong>${recipient}</strong>.`;
    }

    showToast('Ouverture de votre boîte mail en cours...', 'success');

    // Déclenchement de l'envoi mailto
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 400);

    form.reset();

    setTimeout(() => {
      if (alertBox) alertBox.classList.add('hidden');
    }, 8000);
  });
}

// Copy email helper
function initCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText('m.ragued75@gmail.com').then(() => {
        showToast('Adresse email (m.ragued75@gmail.com) copiée dans le presse-papiers !', 'info');
      }).catch(() => {
        showToast('Email : m.ragued75@gmail.com', 'info');
      });
    });
  }
}

// CV Modals & Print
function initCVModals() {
  const cvModal = document.getElementById('cv-modal');
  const openBtns = [
    document.getElementById('cv-modal-open'),
    document.getElementById('cv-modal-open-mobile'),
    document.getElementById('cv-modal-open-2'),
    document.getElementById('cv-modal-open-3')
  ];
  const closeBtn = document.getElementById('cv-modal-close');
  const printBtn = document.getElementById('btn-print-cv');
  const downloadBtn = document.getElementById('btn-download-cv-file');

  if (!cvModal) return;

  openBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        cvModal.classList.remove('hidden');
      });
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      cvModal.classList.add('hidden');
    });
  }

  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) {
      cvModal.classList.add('hidden');
    }
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      showToast('Téléchargement du CV officiel de Mohamed RAGUED en cours...', 'success');
    });
  }
}

// Custom Toast System
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bgClass = type === 'success' 
    ? 'bg-slate-900 border-emerald-500 text-emerald-300' 
    : 'bg-slate-900 border-stelogy-yellow text-slate-200';

  toast.className = `p-4 rounded-xl border shadow-2xl text-xs font-semibold flex items-center gap-3 transition-all transform duration-300 translate-y-4 opacity-0 ${bgClass}`;
  toast.innerHTML = `
    <i class="fa-solid ${type === 'success' ? 'fa-circle-check text-emerald-400' : 'fa-bell text-stelogy-yellow'} text-base"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-4');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}