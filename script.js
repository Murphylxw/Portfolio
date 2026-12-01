/* ==================== JAVASCRIPT ====================
   Partie 1 : les DONNÉES. C’est ici que tu modifies ton contenu, sans toucher au reste. */
// B = dossier de tes pages de détail de projets (chemin relatif depuis index.html)
var B="src/projets/";
// G = noms des 3 groupes de projets (le 0 / 1 / 2 au début de chaque ligne de P renvoie à ce tableau)
var G=["Expérience pro","Projets de cours","Esport & gaming"];
// P = projets : [groupe, nom, rôle ou statut, description, tags séparés par |, lien, (1 = affiché « en ligne »)]
var P=[[0,"Experconnect","Stage de 1re & 2e année","","VBA & Excel|React & NodeJS|Déploiement & config NGINX",B+"experconnect/experconnect.html"],
[1,"Gourmetise","Concours fictif de boulangeries","Création d’un concours impliquant des boulangeries notées par des juges.","Co-working|Web|Mobile|BDD","https://github.com/Murphylxw/Gourmetise"],
[1,"Scrabble","Mini-jeu WPF","Reproduire une partie de scrabble entre 2 joueurs.","Figma|BDD|C#","https://github.com/Murphylxw/PROJET_SLAM_SCRABBLE"],
[1,"Multibureau","Entreprise virtuelle","Base de données, site web, app WPF, Figma, Notion…","PHP|HTML/CSS|SQL|C#|BDD","https://github.com/orgs/MULTIBURO-Project/repositories"],
[2,"DearPurple Esport","Président d'une association esport sous loi 1901","","Esport|Compétition|Communauté",B+"dearpurple/dearpurple.html"],
[2,"Oserv Esport","Chargé de projet · Head of Valorant","Management d’une équipe et encadrement du pôle Valorant.","Entraînements|Plannings|Communication & recrutement",B+"oserv/oserv.html"],
[2,"Cicadas Gaming","Manager & assistant coach","Équipe Valorant, durant quelques mois.","Entraînements|Plannings|Stratégies",B+"cicadas/cicadas.html"],
[2,"Eterny Esport","Coach, manager & joueur semi-pro","Équipe Valorant d’une structure esport loi 1901.","Entraînements|Plannings|Stratégies",B+"eterny/eterny.html"],
[2,"PandoraUHC","Modérateur & helpeur","Infrastructure de jeu communautaire sur Minecraft, à but non lucratif (CA ~5 000 €).","Gestion de projet|Game design|Testing|Anti-triche",B+"pandora/pandora.html"],
[2,"YouTube @murphyyyx","Création de contenu · en ligne","Vidéos retranscrivant des parties de jeu, montées et dynamisées.","Montage|SFX|VFX","https://www.youtube.com/@murphyyyx",1],
[2,"Twitch @mxrphylaw","Streaming · en ligne","Partager du gameplay et créer une communauté.","OBS|Mixage audio|Social","https://www.twitch.tv/mxrphylaw",1]];
// F = formations : [titre, établissement, détail]
var F=[["Brevet","Collège Ponsard","Admis mention très bien"],["BAC Général","Lycée Ella Fitzgérald","Spé LLCE & HGGSP"],["BTS SIO","Lycée Ella Fitzgérald","Option SLAM · Délégué les 2 ans"]];
// O = objectifs de carrière : [titre, sous-titre, texte]
var O=[["Développeur Full-Stack","Web / Data / PO","Être capable de m’occuper de n’importe quel projet."],["N’importe quoi dans l’esport","Une réelle passion","J'aimerais trouver un poste en tant que staff dans une équipe esport."],["Développeur Applications","Applis ou jeux","Si vous avez des contacts chez Riot Games, svp !"]];
// S = compétences par catégorie : [nom, sous-titre, années d’expérience, détails séparés par |]
// La barre de maîtrise = années × 25 % (4 ans = 100 %)
var S=[["Développement",[["Développement web","PHP • HTML/CSS • JavaScript",2,"Symfony|TailwindCSS|NodeJS|VueJS"],["Applications","Java • C# • Skript",2,"C# natif & WPF|Plugins Java Minecraft|Scripts Skript"],["Base de données & Excel","SQL • VBA",2,"MySQL|VBA : fichiers et tableaux automatiques"]]],
["Système & infrastructure",[["Systèmes et réseaux","Linux • Windows • VM",2,"Administration Linux et Windows|Machines virtuelles|Réseaux et services|Sécurité et accès"],["VPS & déploiement","VPS • Web • Serveur",1,"Maintenance de VPS|Déploiement web|Domaines et SSL|HTTP Basic Auth"]]],
["Créatif & multimédia",[["Montage vidéo","DaVinci • Derush • VFX",4,"DaVinci Resolve|CapCut|Mix audio|Contenu YouTube & Tiktok"],["Montage photo","Incrustation • Couleurs",2,"Retouche et correction|Gestion avancée des couleurs|Miniatures et assets"]]],
["Gaming & esport",[["Game design","Création • Équilibrage • Testing",3,"Design et équilibrage|Testing complet|Assistance anti-triche|Expérience joueur"],["Managing & coaching","Organisation • Plannings • Stratégies",3,"DearPurple|Oserv Esport|CicadasGaming|EternyEsport"]]]];
/* Partie 2 : les FONCTIONS qui construisent la page à partir des données */
// Raccourci pour document.getElementById
function $(i){return document.getElementById(i)}
// Les liens externes (http…) s’ouvrent dans un nouvel onglet ; les pages du site s’ouvrent dans le même onglet
function T(u){return /^https?:/.test(u)?' target="_blank" rel="noopener"':''}
function li(t){return t.split('|').map(function(c){return '<li>'+c+'</li>'}).join('')}
// Additionne les années de toutes les compétences : c’est le « score de maîtrise »
var total=0;S.forEach(function(s){s[1].forEach(function(k){total+=k[2]})});
// Génère les 5 colonnes de stats : [titre, sous-titre, nombre (facultatif), symbole dans le cercle]
// C’est ici que tu modifies Rang, Honneur, Trophée, Diplôme.
$('stats').innerHTML=[
["Rang esport","Semi-pro","","⚔","<div class='st-card rank'><img class='rank-image' src='valo.jfif' alt='Valorant'><div><b>TOP 8000 Europe</b><small>Valorant</small></div></div><div class='st-card rank'><span class='st-symbol'>◆</span><div><b>Top 1</b><small>Tournois Discord</small></div></div>"],
["Honneur","Délégué 2 ans","","★","<div class='st-card honour'><span class='st-symbol'>★</span><div><b>DÉLÉGUÉ</b><small>2 ans de BTS</small></div></div>"],
["Score de maîtrise","Points de compétence",total,"&lt;/&gt;","<div class='mastery-layout'><div class='mastery-title'>MEILLEURE MAÎTRISE DES LANGAGES</div><div class='mastery-row'><div class='mastery-language mastery-api'><div class='language-image'><img src='php.png' alt='API'></div><b>API</b></div><div class='mastery-language mastery-web'><div class='language-image'><img src='web.png' alt='Web'></div><b>"+total+"</b><small>WEB</small></div><div class='mastery-language mastery-po'><div class='language-image'><img src='C.png' alt='PO'></div><b>PO</b></div></div></div>"],
["Trophée","Top 9 · Gamers Assembly","","♛","<div class='st-card trophy'><img src='src/projets/oserv/GA.png' alt='Gamers Assembly'><div><b>TOP 9</b><small>Gamers Assembly<br>avec Oserv Esport</small></div></div>"],
["Diplôme","BTS SIO · SLAM","","⚑","<div class='st-card diploma'><img src='src/logo.jpg' alt='BTS SIO'><div><b>JUIN 2026</b><small>BTS SIO · Option SLAM</small></div></div>"]
].map(function(s){return '<div class="st" tabindex="0"><small>'+s[0]+'</small><em>'+s[1]+'</em>'+(s[2]?'<big>'+s[2]+'</big>':'')+'<div class="ring">'+s[3]+'</div><div class="st-detail">'+s[4]+'</div></div>'}).join('');
// Remplit les cartes simples (formations et objectifs)
function simple(id,a){$(id).innerHTML=a.map(function(x){return '<div class="card"><h4>'+x[0]+'</h4><div class="role">'+x[1]+'</div><p>'+x[2]+'</p></div>'}).join('')}
simple('formations',F);simple('objectifs',O);
// Page Projets : une section par groupe, une carte par projet
$('projs').innerHTML=G.map(function(g,i){return '<h3 class="sec">'+g+'</h3><div class="grid">'+P.filter(function(p){return p[0]===i}).map(function(p){var text=/github\.com\//.test(p[5]||'')?'Voir le GitHub →':'Voir le détail →';return '<div class="card"><h4>'+p[1]+'</h4><div class="role">'+p[2]+'</div>'+(p[3]?'<p>'+p[3]+'</p>':'')+'<div class="chips">'+p[4].split('|').map(function(c){return '<span>'+c+'</span>'}).join('')+'</div>'+(p[5]?'<a href="'+p[5]+'"'+T(p[5])+'>'+text+'</a>':'')+'</div>'}).join('')+'</div>'}).join('');
// Panneau social : mêmes données P, présentées comme une liste d’amis (clic = ouvre le projet)
$('social').innerHTML=G.map(function(g,i){var a=P.filter(function(p){return p[0]===i});return '<div class="g"><div class="gh" onclick="this.parentNode.classList.toggle(\'cl\')">'+g+' ('+a.length+')</div>'+a.map(function(p){return '<a class="fr'+(p[6]?' on':'')+'"'+(p[5]?' href="'+p[5]+'"'+T(p[5]):'')+'><span class="av">'+p[1].slice(0,2).toUpperCase()+'</span><span><b>'+p[1]+'</b><small>'+p[2]+'</small></span></a>'}).join('')+'</div>'}).join('');
// Page Compétences : cartes avec barre de maîtrise
$('skills').innerHTML=S.map(function(s){return '<h3 class="sec">'+s[0]+'</h3><div class="grid">'+s[1].map(function(k){return '<div class="card"><h4>'+k[0]+'</h4><div class="role">'+k[1]+'</div><div class="lvl"><span>Maîtrise</span><span>'+k[2]+(k[2]>1?' ans':' an')+'</span></div><div class="bar"><i style="width:'+Math.min(100,k[2]*25)+'%"></i></div><ul class="d">'+li(k[3])+'</ul></div>'}).join('')+'</div>'}).join('');
// Navigation : affiche la page correspondant au #hash de l’URL et met l’onglet en surbrillance
function route(){var h=(location.hash||'#accueil').slice(1);if(!$(h))h='accueil';document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('on',v.id===h)});document.querySelectorAll('.tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});$('C').scrollTop=0;window.scrollTo(0,0)}
addEventListener('hashchange',route);route();
