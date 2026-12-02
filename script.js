/**
 * script.js - Portfolio BTS SIO SISR
 * Auteur : Alternant Technicien Support Réseau chez Stelogy Vente Indirecte
 */

// =============================================================================
// 1. DATA: SITUATIONS PROFESSIONNELLES & PROJETS BTS SIO (FICHES E5)
// =============================================================================
const projectsData = {
  1: {
    title: "Déploiement & Industrialisation TP-Link OMADA (LLD & 2 PPTX)",
    context: "Stelogy Vente Indirecte (Situation Professionnelle en Entreprise - Projet Phare)",
    type: "Architecture Réseau, Multi-Tenant Cloud MSP & Sécurité Télécoms",
    competences: [
      "B1.4 : Travailler en mode projet et collaborer avec les acteurs du SI (LLD & 2 PPTX Internes)",
      "B1.5 : Mettre à disposition des utilisateurs un service informatique (Déploiement MSP & Support)",
      "B2.1 : Concevoir une solution d'infrastructure réseau (Spécifications techniques & LLD)",
      "B2.2 : Installer, tester et déployer une solution d'infrastructure (Routeur ER706W-4G & Failover 4G)",
      "B2.3 : Administrer et superviser les systèmes et réseaux (Contrôleur Omada Cloud & N1/N2)"
    ],
    duration: "Projet d'ingénierie & Déploiement national continu (Depuis Mars 2026)",
    technologies: [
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
        <!-- Bannière Multi-Livrables : LLD + 2 PPTX -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-stelogy-yellow/40">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1">
                <span class="px-2 py-0.5 rounded bg-stelogy-yellow/20 text-stelogy-yellow text-[10px] font-mono font-bold">1. CONCEPTION LLD</span>
                <span class="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 text-[10px] font-mono font-bold">2. 2 DIAPORAMAS PPTX</span>
              </div>
              <h4 class="font-bold text-white text-base">Offre OMADA Vente Indirecte : Conception &amp; Support Opérationnel</h4>
              <p class="text-xs text-slate-300 mt-1">Conception &amp; Production : <strong class="text-white">Peter AUBRIE</strong>, <strong class="text-white">Christophe LERICHE</strong> &amp; <strong class="text-stelogy-yellow">Mohamed RAGUED</strong> (Stelogy)</p>
            </div>
            <div class="flex flex-wrap gap-2 w-full sm:w-auto">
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

        <!-- 1. Supports de formation & Guides internes PowerPoint -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-orange-500/30">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
            <h4 class="font-bold text-white text-sm text-orange-400 flex items-center gap-2">
              <i class="fa-solid fa-file-powerpoint"></i>
              <span>1. Supports Internes PowerPoint : Uniformisation des Pratiques</span>
            </h4>
            <span class="text-[11px] font-mono text-slate-400">Production : Christophe LERICHE &amp; Mohamed RAGUED</span>
          </div>
          <p class="leading-relaxed mb-3">
            Afin d'uniformiser les méthodes de résolution d'incidents au sein de l'équipe Support &amp; Production Stelogy, Mohamed RAGUED a co-conçu deux diaporamas de référence :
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
                <span class="font-bold text-white">Support 2 : Gestion Routeur &amp; Liens Omada</span>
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
          <h4 class="font-bold text-white mb-1 text-sm text-stelogy-yellow">2. Dossier de Conception Détaillée (LLD) &amp; Industrialisation</h4>
          <p class="leading-relaxed">
            Pour outiller l'équipe technique et industrialiser le déploiement des routeurs partenaires, Mohamed RAGUED a participé activement avec l'ingénieur réseau Peter AUBRIE à la rédaction du <strong>Dossier LLD officiel de 22 pages</strong>.
          </p>
        </div>

        <div>
          <h4 class="font-bold text-white mb-2 text-sm">Missions Réalisées par Mohamed RAGUED :</h4>
          <ul class="list-disc pl-5 space-y-2 text-slate-300">
            <li><strong>Rédaction du Document LLD (Low Level Design) :</strong> Spécification technique détaillée de 22 pages cadrant l'architecture matérielle (routeur ER706W-4G avec double connectivité Fibre + 4G LTE secours), la topologie IP, la segmentation par VLANs et les procédures d'exploitation.</li>
            <li><strong>Modélisation de la Gouvernance &amp; Support :</strong> Définition de la matrice des acteurs (RACI) et de la pyramide d'escalade des incidents à 3 niveaux : N1 (Support Partenaire Revendeur), N2 (Mohamed RAGUED &amp; Peter AUBRIE - Stelogy), N3 (R&amp;D TP-Link / Constructeur).</li>
            <li><strong>Industrialisation du Déploiement :</strong> Conception de la procédure standardisée de configuration en atelier (Factory Reset, Upgrade Firmware de référence, injection du template de base, appairage au contrôleur Cloud Omada MSP).</li>
            <li><strong>Tests de Résilience &amp; Bascule WAN (Failover) :</strong> Validation du basculement automatique et transparent du trafic vers la liaison mobile 4G LTE sans coupure des sessions en cas d'interruption du lien FTTX principal, et reprise arrière (failback) prioritaire.</li>
            <li><strong>Transfert de Compétences :</strong> Formation des équipes techniques partenaires à l'utilisation du contrôleur Cloud Omada (création des sites clients, surveillance des alertes, gestion des baux DHCP et des VLANs).</li>
          </ul>
        </div>

        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white mb-1 text-sm text-emerald-400">Bilan &amp; Impact Opérationnel</h4>
          <p class="leading-relaxed">
            Le LLD et les 2 diaporamas internes forment un écosystème documentaire complet validé par la direction technique de Stelogy. Plus de 50 routeurs ER706W-4G ont déjà été déployés avec succès auprès de partenaires revendeurs. Le temps moyen de déploiement d'un nouveau site a été réduit de plus de 40%, et la résolution des incidents FTTH/LTE au support a été accélérée grâce à l'arbre de diagnostic standardisé.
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
    title: "Mise en Service Liens Opérateur V.I. (50%) & Paramétrage Routeurs TP-Link",
    context: "Stelogy Vente Indirecte (Procédures Opérationnelles de Production)",
    type: "Provisioning Lien Opérateur & Pré-configuration Routeurs Clients",
    competences: [
      "B1.1 : Gérer le patrimoine informatique (Suivi des commandes liens 50% sur ELO/Claris, traçabilité SharePoint et paramètres opérateurs)",
      "B1.2 : Répondre aux incidents et aux demandes d'assistance (Standardisation de la mise en service et notification proactive des revendeurs)",
      "B1.5 : Mettre à disposition des utilisateurs un service informatique (Création de comptes Radius CODEPI et préparation complète des routeurs TP-Link)",
      "B2.2 : Installer, tester et déployer une solution d'infrastructure (Configuration WAN PPPoE/VLAN/DNS, LAN 192.168.1.1, SIP ALG, Firewall, HTTPS & module 4G)",
      "B2.3 : Administrer et superviser les systèmes et réseaux (Activation SNMP, autorisation du Ping WAN pour la supervision Centreon et configuration horaire)"
    ],
    duration: "Procédures standards de production • Activité continue en alternance",
    technologies: [
      "ELO & Claris (Gestion Commandes)",
      "CODEPI (Compte Radius Universel)",
      "CRM Zoho & SharePoint BU VI",
      "WAN PPPoE / VLAN / MTU Opérateurs",
      "Routeur TP-Link (192.168.0.1 → 192.168.1.1)",
      "Wi-Fi & Band Steering",
      "SIP ALG & Firewall (Ping WAN)",
      "SNMP / HTTPS / Accès Distant & 4G"
    ],
    description: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Bannière regroupement & documents PDF / PowerPoint -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-slate-900 to-slate-900 border border-emerald-500/40">
          <div class="flex flex-col gap-3">
            <div>
              <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">2 PROCÉDURES COMPLÉMENTAIRES • PDF &amp; PPTX</span>
              <h4 class="font-bold text-white text-base mt-1">Pourquoi regrouper ces deux process ?</h4>
              <p class="text-xs text-slate-300 mt-1 leading-relaxed">
                Chez Stelogy Vente Indirecte, les partenaires commandent soit <strong>un lien seul</strong>, soit <strong>un routeur seul</strong>, soit <strong>un lien suivi de son routeur</strong>. Ces deux procédures distinctes s'enchaînent donc logiquement dans la chaîne de livraison client.
              </p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div class="p-3 rounded-lg bg-slate-950/85 border border-slate-800 flex flex-col justify-between gap-2">
                <div>
                  <span class="font-bold text-emerald-400 block">1. Mise en service des liens V.I. 50%</span>
                  <span class="text-[11px] text-slate-400">ELO, Claris, CODEPI Radius, Zoho, Mail &amp; SharePoint (34 diapositives)</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <a href="Process_Mise_en_Service_Lien_VI_Stelogy.pdf" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-pdf mr-1"></i>Ouvrir PDF</a>
                  <a href="Process_Mise_en_Service_Lien_VI_Stelogy.pdf" download class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-[11px]" title="Télécharger le PDF"><i class="fa-solid fa-download"></i></a>
                  <a href="Process_Mise_en_Service_Lien_VI_Stelogy.pptx" download class="px-2.5 py-1 rounded bg-orange-500/15 hover:bg-orange-500/25 text-orange-300 border border-orange-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-powerpoint mr-1"></i>PowerPoint (.pptx)</a>
                </div>
              </div>
              <div class="p-3 rounded-lg bg-slate-950/85 border border-slate-800 flex flex-col justify-between gap-2">
                <div>
                  <span class="font-bold text-orange-400 block">2. Paramétrage Routeur TP-Link</span>
                  <span class="text-[11px] text-slate-400">Connexion, Wi-Fi, WAN, LAN, SIP ALG, SNMP, HTTPS &amp; 4G (60 diapositives)</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <a href="Process_Parametrage_Routeur_TPLink_ER706W_Stelogy.pdf" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1 rounded bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-pdf mr-1"></i>Ouvrir PDF</a>
                  <a href="Process_Parametrage_Routeur_TPLink_ER706W_Stelogy.pdf" download class="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-mono text-[11px]" title="Télécharger le PDF"><i class="fa-solid fa-download"></i></a>
                  <a href="Process_Parametrage_Routeur_TPLink_ER706W_Stelogy.pptx" download class="px-2.5 py-1 rounded bg-orange-500/15 hover:bg-orange-500/25 text-orange-300 border border-orange-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-powerpoint mr-1"></i>PowerPoint (.pptx)</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Process 1 : Mise en service des liens V.I. 50% -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-emerald-400 flex items-center gap-2">
            <i class="fa-solid fa-network-wired"></i>
            <span>Process 1 — Mise en service des liens V.I. à 50%</span>
          </h4>
          <ul class="list-disc pl-5 space-y-1.5 text-slate-300">
            <li><strong>Repérage des commandes (ELO → Claris) :</strong> Sous <code>ELO &gt; Eligibilité &gt; Commandes</code>, filtrage sur le statut <code>50%</code>, copie de la référence (<code>E...</code>) puis recherche dans <code>Claris &gt; Infos Cmde &gt; IDocsimple</code> pour vérifier le <code>PrestaID</code>, la date/heure de RDV et la présence du Radius.</li>
            <li><strong>Provisioning Radius (CODEPI → Claris) :</strong> Si absent, recherche du <code>PrestaID</code> sous <code>CODEPI &gt; Prestations</code>, contrôle du client/référence/FTTH ou FTTO, puis création d'un <code>Nouveau Compte Radius Universelle</code> (<code>Profil Radius</code> + <code>Pool WAN public</code> + <code>Passer la commande</code>).</li>
            <li><strong>Renseignement Claris &amp; Paramètres Opérateurs :</strong> Saisie de l'identifiant, du mot de passe, de l'IP WAN, des DNS Google (<code>8.8.8.8</code> / <code>8.8.4.4</code>), du VLAN opérateur et du MTU (<em>Orange : 1456 ; Kosc, Bouygues Telecom, SFR, Lumière : 1492 ; Prizz, Covage : 1440</em>), validés par initiales et date.</li>
            <li><strong>Communication &amp; SharePoint :</strong> Identification du Gestionnaire de Compte sous <code>Zoho</code> et de l'e-mail technique sous <code>ELO &gt; Revendeurs</code>, envoi du mail de notification (Cc : déploiement, coordination, commercial Stelogy) et mise à jour du fichier <code>Déploiement liens 2025</code> (SharePoint BU VI).</li>
          </ul>
        </div>

        <!-- Process 2 : Paramétrage Routeur TP-Link -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-orange-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-orange-400 flex items-center gap-2">
            <i class="fa-solid fa-sliders"></i>
            <span>Process 2 — Paramétrage basique d'un routeur TP-Link</span>
          </h4>
          <ul class="list-disc pl-5 space-y-1.5 text-slate-300">
            <li><strong>Première connexion &amp; Accès local :</strong> Connexion sur l'adresse par défaut <code>http://192.168.0.1</code> et réinitialisation initiale du mot de passe administrateur.</li>
            <li><strong>Configuration Wi-Fi :</strong> Paramétrage sans fil standard et configuration avancée du Wi-Fi.</li>
            <li><strong>Network (WAN &amp; LAN) :</strong> Configuration de l'accès WAN opérateur (ex. FTTH Orange), puis passage du LAN vers <code>192.168.1.1</code> (sauvegarde, débranchement RJ45 5 secondes pour renouveler l'interface et reconnexion sur <code>192.168.1.1</code>).</li>
            <li><strong>Transmission &amp; Firewall :</strong> Désactivation du <code>SIP ALG</code> (téléphonie VoIP) et désactivation du <code>Block Ping du WAN</code> dans le Firewall.</li>
            <li><strong>System Tools &amp; Option 4G :</strong> Configuration du protocole <code>SNMP</code>, réglage des fuseaux horaires, activation <code>HTTPS</code> / <code>Accès Distant</code>, finalisation <code>Admin Setup</code> et ajout des informations dédiées pour les routeurs 4G.</li>
          </ul>
        </div>
      </div>
    `
  },

  4: {
    title: "Déploiement & Configuration Linux Debian 12 (VMware Workstation)",
    context: "ScholaNova • TP École BTS SIO SISR 2ème année (29 Octobre 2026)",
    type: "Virtualisation, Administration Système GNU/Linux & Recette CLI",
    competences: [
      "B1.1 : Gérer le patrimoine informatique (Dimensionnement matériel, partitionnement LVM, conventions de nommage)",
      "B1.5 : Mettre à disposition des utilisateurs un service informatique (Installation Debian 12 & environnement Xfce)",
      "B2.1 : Concevoir une solution d'infrastructure (Respect strict du cahier des charges technique)",
      "B2.2 : Installer, tester et déployer une solution d'infrastructure (Recette complète en ligne de commande)"
    ],
    duration: "TP Atelier Système • 29 Octobre 2026",
    technologies: [
      "GNU/Linux Debian 12.14 (Bookworm)",
      "VMware Workstation Pro",
      "Amorçage UEFI & GRUB",
      "Partitionnement LVM",
      "Réseau NAT & DHCP",
      "Xfce Desktop",
      "CLI Linux (lscpu, free, lsblk, ip)"
    ],
    description: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Bannière Téléchargements PDF & Word -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 via-slate-900 to-slate-900 border border-indigo-500/40">
          <div class="flex flex-col gap-3">
            <div>
              <span class="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold">TP SYSTÈME LINUX • SCHOLANOVA</span>
              <h4 class="font-bold text-white text-base mt-1">Documents du TP : Compte-Rendu Illustré &amp; Consignes</h4>
              <p class="text-xs text-slate-300 mt-0.5">Auteur : <strong class="text-stelogy-yellow">Mohamed RAGUED</strong> • BTS SIO SISR 2ème année • 29/10/2026</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
                <span class="font-semibold text-white">Compte-Rendu (avec captures)</span>
                <div class="flex gap-1.5">
                  <a href="TP_Linux_Debian_Compte_Rendu_Mohamed_RAGUED.pdf" download class="px-2.5 py-1 rounded bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-pdf mr-1"></i>PDF</a>
                  <a href="TP_Linux_Debian_Compte_Rendu_Mohamed_RAGUED.docx" download class="px-2.5 py-1 rounded bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-word mr-1"></i>Word</a>
                </div>
              </div>
              <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
                <span class="font-semibold text-white">Consignes &amp; Cahier des Charges</span>
                <div class="flex gap-1.5">
                  <a href="TP_Linux_Debian_Consignes.pdf" download class="px-2.5 py-1 rounded bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-pdf mr-1"></i>PDF</a>
                  <a href="TP_Linux_Debian_Consignes.docx" download class="px-2.5 py-1 rounded bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 font-mono font-bold text-[11px]"><i class="fa-solid fa-file-word mr-1"></i>Word</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Spécifications Techniques -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-indigo-500/30">
          <h4 class="font-bold text-white mb-2 text-sm text-indigo-300">Spécifications Respectées (VMware Workstation)</h4>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">CPU :</span><strong class="text-white">2 CPU / 2 Cœurs (4 vCPU)</strong></div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">RAM :</span><strong class="text-white">4096 Mo (4 Go)</strong></div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">Disque :</span><strong class="text-white">100 Go (LVM dynamique)</strong></div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">Réseau &amp; Boot :</span><strong class="text-white">NAT • Firmware UEFI</strong></div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">Hostname :</span><strong class="text-stelogy-yellow font-mono">ragued</strong></div>
            <div class="p-2 rounded bg-slate-950/80 border border-slate-800"><span class="text-slate-400 block">Utilisateur :</span><strong class="text-stelogy-yellow font-mono">mohamed</strong></div>
          </div>
        </div>

        <!-- Recette et Validation CLI -->
        <div>
          <h4 class="font-bold text-white mb-2 text-sm">Recette &amp; Validation en Ligne de Commande :</h4>
          <ul class="list-disc pl-5 space-y-1.5 text-slate-300">
            <li><code>hostname</code> / <code>whoami</code> : Validation du nom d'hôte (<code>ragued</code>) et du compte utilisateur standard (<code>mohamed</code>).</li>
            <li><code>lscpu</code> &amp; <code>free -h</code> : Confirmation des 4 vCPUs (cœurs 0-3) et des 3,8 GiB de mémoire vive.</li>
            <li><code>lsblk</code> : Vérification du disque <code>sda</code> (100 Go), partition EFI (<code>sda1</code>), <code>/boot</code> (<code>sda2</code>) et groupe de volumes LVM <code>ragued--vg</code> (<code>root</code> + <code>swap_1</code>).</li>
            <li><code>ip address</code> &amp; <code>ip route</code> : Contrôle de l'interface <code>ens33</code> en DHCP NAT (<code>192.168.137.133/24</code>) et passerelle par défaut (<code>192.168.137.2</code>).</li>
          </ul>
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
    title: "Axe 1 : Fondamentaux du Wi-Fi d'Entreprise & Évolution vers le Wi-Fi 6 / 6E",
    content: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Cadre -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-slate-900 to-slate-900 border border-cyan-500/30">
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[10px] font-bold">AXE 1 • FONDAMENTAUX WLAN</span>
            <span class="text-xs text-slate-400">Wi-Fi 4 (802.11n) → Wi-Fi 5 (802.11ac) → Wi-Fi 6 / 6E (802.11ax)</span>
          </div>
          <h4 class="font-bold text-white text-base">Maîtriser les architectures sans-fil professionnelles avant la transition Wi-Fi 7</h4>
          <p class="text-xs text-slate-300 mt-1 leading-relaxed">
            Avant d'aborder le Wi-Fi 7, une veille sur les standards sans-fil repose sur la compréhension fine de la couche radio (IEEE 802.11), de la cohabitation multi-utilisateurs et de l'administration centralisée par contrôleur SDN.
          </p>
        </div>

        <!-- 4 Blocs techniques -->
        <div>
          <h4 class="font-bold text-white text-sm text-cyan-400 mb-2">Concepts Clés du Wi-Fi d'Entreprise :</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-tower-broadcast text-cyan-400"></i>
                <span>1. Bandes 2,4 / 5 / 6 GHz &amp; Canaux</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                <strong>2,4 GHz :</strong> forte portée mais congestionné (seuls 3 canaux non chevauchants : 1, 6, 11). <strong>5 GHz :</strong> débit supérieur et canaux plus larges (attention au mécanisme radar <em>DFS</em>). <strong>6 GHz (Wi-Fi 6E) :</strong> spectre dédié sans équipements hérités lents.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-people-arrows text-stelogy-yellow"></i>
                <span>2. OFDMA, MU-MIMO &amp; Roaming</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Introduit avec le Wi-Fi 6 (802.11ax), l'<strong>OFDMA</strong> découpe un canal en sous-porteuses pour servir plusieurs clients simultanément, tandis que le <strong>BSS Coloring</strong> limite les interférences entre bornes voisines et que <strong>802.11k/v/r</strong> assure un roaming fluide.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-lock text-emerald-400"></i>
                <span>3. Sécurité WPA2 → WPA3 &amp; 802.1X</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Segmentation des réseaux par VLAN (<em>Corporate</em>, <em>Invités</em> via portail captif, <em>IoT</em>) et passage vers <strong>WPA3-Enterprise (chiffrement SAE / 802.1X RADIUS)</strong> avec protection des trames de gestion (PMF).
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-cloud text-purple-400"></i>
                <span>4. Gestion Centralisée (Omada SDN)</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Pilotage unifié des bornes d'accès (provisioning Zero-Touch, ajustement dynamique de puissance d'émission et de canal <em>AI WLAN Optimization</em>, suivi en temps réel des clients).
              </p>
            </div>
          </div>
        </div>

        <!-- Sources -->
        <div>
          <h4 class="font-bold text-white text-sm text-stelogy-yellow mb-2">Ressources &amp; Référentiels Consultés :</h4>
          <div class="space-y-2">
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>TP-Link Training • Référentiel OCNA Wireless (2026)</span>
                <span class="font-mono text-cyan-400 text-[10px]">Certification Validée</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Omada Certified Network Administrator – Conception, Roaming &amp; Optimisation RF »</div>
              <p class="text-xs text-slate-400 mt-1">Couverture radio, planification des canaux, isolation client, portails captifs et dépannage sans-fil en architecture multi-sites.</p>
            </div>
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>IT-Connect • Guide Réseaux Sans-Fil</span>
                <span class="font-mono text-emerald-400 text-[10px]">Sécurité &amp; Normes</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Évolution du Wi-Fi et sécurisation WPA3 / 802.1X en entreprise »</div>
              <p class="text-xs text-slate-400 mt-1">Comparatif détaillé entre WPA2-PSK, WPA3-SAE (résistance aux attaques par dictionnaire hors-ligne) et authentification RADIUS en entreprise.</p>
            </div>
          </div>
        </div>

        <!-- Lien parcours -->
        <div class="p-4 rounded-xl bg-slate-900/60 border border-cyan-500/30">
          <h4 class="font-bold text-white text-xs mb-1 text-cyan-400 flex items-center gap-1.5">
            <i class="fa-solid fa-certificate"></i>
            <span>Lien Direct avec ma Certification OCNA Wireless (09/06/2026) :</span>
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            L'obtention de ma certification officielle <strong>TP-Link Omada OCNA Wireless</strong> (ID : <code>CAB4CF1D5F7044F1</code>) le 09 juin 2026 valide cette maîtrise des fondamentaux Wi-Fi et me donne les bases concrètes pour accompagner le déploiement des futures générations Wi-Fi 7.
          </p>
        </div>
      </div>
    `
  },
  2: {
    title: "Axe 2 : Le Wi-Fi 7 (IEEE 802.11be EHT) & Impacts sur les Infrastructures",
    content: `
      <div class="space-y-4 text-xs sm:text-sm text-slate-300">
        <!-- Cadre & Enjeux -->
        <div class="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-stelogy-yellow/35">
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded bg-stelogy-yellow/20 text-stelogy-yellow font-mono text-[10px] font-bold">AXE 2 • WI-FI 7 (EHT)</span>
            <span class="text-xs text-slate-400">Norme IEEE 802.11be • Extremely High Throughput</span>
          </div>
          <h4 class="font-bold text-white text-base">Le Wi-Fi 7 : Très Haut Débit, Latence Déterministe &amp; Migration Filaire</h4>
          <p class="text-xs text-slate-300 mt-1 leading-relaxed">
            Lancé commercialement avec la certification <strong>Wi-Fi CERTIFIED 7™ (janvier 2024)</strong> et largement déployé en <strong>2025–2026</strong> dans les box fibre opérateurs comme sur les bornes d'entreprise, le Wi-Fi 7 vise autant la <strong>stabilité de la latence (&lt; 5 ms)</strong> et la tenue en haute densité que les débits bruts jusqu'à <strong>46 Gbit/s</strong>.
          </p>
        </div>

        <!-- 4 Piliers -->
        <div>
          <h4 class="font-bold text-white text-sm text-stelogy-yellow mb-2">Les 4 Piliers Technologiques du Wi-Fi 7 :</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-link text-stelogy-yellow"></i>
                <span>1. Multi-Link Operation (MLO)</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Un terminal compatible peut agréger et utiliser <strong>simultanément les bandes 2,4 GHz, 5 GHz et 6 GHz</strong>. En cas de congestion ou de perturbation sur une bande, le trafic bascule instantanément sans couper la session.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-gauge-high text-cyan-400"></i>
                <span>2. Canaux 320 MHz &amp; 4096-QAM (4K-QAM)</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Doublement de la largeur de canal dans la bande 6 GHz (<strong>320 MHz</strong> contre 160 MHz) combiné à la modulation <strong>4K-QAM</strong> (12 bits/symbole, +20 % de densité par rapport à 1024-QAM), portant le débit crête théorique à <strong>46 Gbit/s</strong>.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-puzzle-piece text-purple-400"></i>
                <span>3. Multi-RU &amp; Preamble Puncturing</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                Permet d'assigner plusieurs unités de ressources (RU) à un seul terminal et de « percer » (<em>puncturer</em>) uniquement la portion de canal perturbée par une interférence radar ou voisine, au lieu de perdre l'ensemble du canal large.
              </p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900/90 border border-slate-800">
              <span class="font-bold text-white flex items-center gap-1.5 mb-1">
                <i class="fa-solid fa-shield-halved text-emerald-400"></i>
                <span>4. Sécurité WPA3 &amp; Réglementation ARCEP</span>
              </span>
              <p class="text-xs text-slate-400 leading-relaxed">
                <strong>WPA3 obligatoire</strong> sur le 6 GHz. En France / Europe (cadre <strong>ARCEP / ANFR</strong>), seule la bande basse 6 GHz (<code>5945–6425 MHz</code>, 480 MHz) est ouverte, limitant le nombre de canaux 320 MHz non chevauchants et rendant le <em>Puncturing</em> essentiel.
              </p>
            </div>

          </div>
        </div>

        <!-- Impact Filaire -->
        <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 class="font-bold text-white text-xs mb-1 text-stelogy-yellow flex items-center gap-1.5">
            <i class="fa-solid fa-server"></i>
            <span>Impact Direct sur l'Infrastructure Filaire (Switchs, PoE &amp; Câblage SISR) :</span>
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            L'arrivée des bornes d'accès Wi-Fi 7 déplace le goulot d'étranglement sur le LAN : les ports switchs <strong>1 Gbit/s deviennent insuffisants</strong> et imposent des uplinks <strong>Multi-Gigabit (2.5G ou 10GBASE-T)</strong>. La consommation multi-radio exige également des switchs <strong>PoE+ (802.3at) voire PoE++ (802.3bt)</strong> et un câblage cuivre <strong>Cat 6A</strong> au minimum.
          </p>
        </div>

        <!-- Sources Analysées -->
        <div>
          <h4 class="font-bold text-white text-sm text-stelogy-yellow mb-2">Articles &amp; Sources Suivis :</h4>
          <div class="space-y-2">
            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>Wi-Fi Alliance • Programme Officiel (Janv. 2024 – 2026)</span>
                <span class="font-mono text-cyan-400 text-[10px]">Standard &amp; Certification</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Wi-Fi CERTIFIED 7™ : Multi-Link Operation, 320 MHz et performances déterministes »</div>
              <p class="text-xs text-slate-400 mt-1">Spécifications d'interopérabilité mondiales et accélération de l'adoption sur les équipements d'entreprise et passerelles FTTH.</p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>LeMagIT • Analyse Infrastructure Entreprise</span>
                <span class="font-mono text-stelogy-yellow text-[10px]">Switching &amp; PoE++</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Pourquoi le Wi-Fi 7 impose le renouvellement des switchs vers le Multi-Gigabit et le PoE++ »</div>
              <p class="text-xs text-slate-400 mt-1">Dimensionnement électrique PoE++ (802.3bt), ports 2.5G/10G et modernisation du câblage Cat 6A pour absorber le trafic sans-fil.</p>
            </div>

            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>ARCEP / IT-Connect • Réglementation &amp; Technique France (2024–2026)</span>
                <span class="font-mono text-emerald-400 text-[10px]">Spectre 6 GHz France</span>
              </div>
              <div class="font-bold text-white text-xs mt-0.5">« Bande des 6 GHz en France et prospective Wi-Fi 7 sur réseaux fixe-mobile »</div>
              <p class="text-xs text-slate-400 mt-1">Enjeux de la bande basse <code>5945–6425 MHz</code> autorisée en France, coexistence spectrale et démocratisation sur les accès fibre très haut débit.</p>
            </div>
          </div>
        </div>

        <!-- Synthèse alternance -->
        <div class="p-4 rounded-xl bg-slate-900/60 border border-emerald-500/30">
          <h4 class="font-bold text-white text-xs mb-1 text-emerald-400 flex items-center gap-1.5">
            <i class="fa-solid fa-briefcase"></i>
            <span>Intérêt Concret pour Mon Parcours SISR &amp; Stelogy :</span>
          </h4>
          <p class="text-xs text-slate-300 leading-relaxed">
            Chez <strong>Stelogy Vente Indirecte</strong>, le déploiement de liens fibre FTTO/FTTH performants et de contrôleurs SDN (TP-Link Omada) s'inscrit directement dans cette transition : comprendre les exigences du Wi-Fi 7 (MLO, bande 6 GHz ARCEP, PoE++ et uplinks 2.5G/10G) permet d'anticiper les goulots d'étranglement et de conseiller efficacement les partenaires lors des renouvellements de bornes et de switchs.
          </p>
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