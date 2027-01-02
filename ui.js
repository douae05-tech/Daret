import {getApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {getDatabase,ref,onValue} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
const db=getDatabase(getApp()),$=id=>document.getElementById(id),d={};
const h=(t,c,...k)=>{const e=document.createElement(t);e.className=c;e.append(...k);return e};
document.head.append(h('style','',`#app{grid-template-columns:260px 1fr}nav{background:#062e27;border-radius:20px;padding:16px 10px}
nav button{display:flex;gap:12px;align-items:center}.logo{color:var(--o);font:700 2.4rem 'El Messiri',serif;padding:0 12px 14px;line-height:1}.logo small{display:block;color:#fff;font:400 .9rem Figtree}
#qui{align-self:flex-end;background:var(--v);color:#fff;border-radius:12px;padding:10px 18px}.tb>.row>b,#gens,#p1>h2,#compte2,#p3 ol{display:none}
.tab{width:100%;overflow-x:auto}.tab table{width:100%;border-collapse:collapse;background:#fff}.tab th{background:var(--v);color:#fff}.tab th,.tab td{padding:9px;text-align:start;border-bottom:1px solid #eadfc2}
.badge{padding:3px 10px;border-radius:20px;background:#e6efe4}.badge.o{background:#fde3a7}.filtres{display:flex;gap:10px;flex-wrap:wrap;width:100%}
@media(max-width:700px){#app{grid-template-columns:1fr}}`));
const main=document.querySelector('main'),nav=document.querySelector('nav');
const page=(id,titre)=>{const p=h('div','page',h('h2','',titre));p.id=id;p.hidden=true;main.append(p);return p};
const param=page('p8','Paramètres'),profil=page('p9','Mon profil'),qui=h('div','','👤');qui.id='qui';main.prepend(qui);
const boutons=[...nav.children],sortie=boutons[8];
const habiller=(b,ic,t,o)=>{b.replaceChildren(h('span','',ic),t);b.style.order=o};
[['🏠','Tableau de bord'],['👥','Participants'],['🪙','Cotisations et paiements'],['📅','Les tours'],['🤝','Décisions collectives'],['🕒','Historique']].forEach(([i,t],n)=>habiller(boutons[n],i,t,n+1));
boutons[6].hidden=boutons[7].hidden=true;
const ajouter=(ic,t,o,p)=>{const b=h('button','');habiller(b,ic,t,o);nav.append(b);b.onclick=()=>{main.querySelectorAll(':scope>.page').forEach(x=>x.hidden=x!==p);[...nav.querySelectorAll('button')].forEach(x=>x.classList.toggle('on',x===b))}};
ajouter('⚙️','Paramètres',7,param);ajouter('👤','Mon profil',8,profil);
if(sortie)habiller(sortie,'↪️','Déconnexion',9);
const logo=h('div','logo','Daret.',h('small','','Épargne collective'));logo.style.order=0;nav.prepend(logo);
const places=$('p1').querySelector(':scope>div.h:not(.page)');if(places)param.append(places);
param.append(h('h2','','Les règles'),$('p6').querySelector('ul'),h('h2','','La daret et l’IA'),$('p7').querySelector('ul'));
const reglage=$('p1').querySelector(':scope>.page');if(reglage)$('p2').insertBefore(reglage,$('paie'));
if($('profil'))profil.append($('profil'));
const cherche=h('input',''),filtre=h('select','',new Option('Tous les statuts',''),new Option('Payée','1'),new Option('En attente','0'));
cherche.placeholder='Rechercher un participant';cherche.oninput=filtre.onchange=()=>dessiner();
const liste=h('div','tab'),rang=h('div','tab');
$('p1').append(h('h2','','Liste des participants'),h('div','filtres',cherche,filtre),liste);
$('p3').append(h('h2','','Classement des participants'),rang);
const table=(titres,lignes)=>h('table','',h('tr','',...titres.map(t=>h('th','',t))),...lignes.map(l=>h('tr','',...l.map(c=>h('td','',c)))));
let uid;
function dessiner(){
 const s=Object.entries(d.slots||{}),noms=s.map(x=>x[1].nom),pay=d.paiements||{},servis=d.etat?.servis||[];
 const ordre=(d.ordre||[]).filter(x=>noms.includes(x)),moi=s.find(x=>x[1].uid===uid);
 qui.textContent='👤 '+(moi?moi[1].nom:d.hote===uid?'Gestionnaire':'Invité');
 const badge=(t,o)=>h('span','badge'+(o?' o':''),t),tour=n=>{const i=ordre.indexOf(n);return i<0?'à tirer':'Tour n°'+(i+1)};
 const statut=n=>n===d.etat?.gagnant?badge('Dernier bénéficiaire',1):servis.includes(n)?badge('Terminé'):badge('Participant');
 const vus=s.filter(([i,x])=>x.nom.toLowerCase().includes(cherche.value.toLowerCase())&&(!filtre.value||!!pay[i]===(filtre.value==='1')));
 liste.replaceChildren(table(['#','Participant','Ordre de passage','Cotisation du tour','Cagnotte reçue','Statut'],
  vus.map(([i,x],n)=>[String(n+1),x.uid===uid?h('b','',x.nom,' ⭐'):x.nom,tour(x.nom),pay[i]?'✅ Payée':'⏳ En attente',servis.includes(x.nom)?badge('Reçue'):'À venir',statut(x.nom)])));
 const classes=[...ordre,...noms.filter(n=>!ordre.includes(n))];
 rang.replaceChildren(table(['Rang','Participant','Statut'],classes.map((n,i)=>[ordre.length?String(i+1):'—',n,statut(n)])));
}
let suivi=false;
onAuthStateChanged(getAuth(getApp()),u=>{
 if(!u)return;uid=u.uid;
 if(suivi)return dessiner();suivi=true;
 for(const k of ['hote','slots','etat','paiements','ordre'])onValue(ref(db,'daret/'+k),v=>{d[k]=v.val();dessiner()});
});
