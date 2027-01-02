import {getApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {getDatabase,ref,onValue} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
const db=getDatabase(getApp()),d={},p0=document.getElementById('p0');
const style=document.createElement('style');
style.textContent=`#p0>h2,#p0>.stats,#p0>.page,#p0>#profil{display:none}
.tb{width:100%;display:grid;gap:12px}.tb .l{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}
.tb .d{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px}
.tb .k{background:var(--v);color:#fff;border-radius:14px;padding:16px;display:flex;gap:12px;align-items:center}
.tb .k b{display:block;font-size:1.6rem;color:var(--o)}.tb .ic{font-size:2rem}
.tb .c{background:#fff;border:1px solid #eadfc2;border-radius:14px;padding:16px;display:grid;gap:10px;align-content:start}
.tb .or{background:#fdf1d6}.tb .vr{background:#e6efe4}.tb .g{font-size:1.5rem;font-weight:600;display:block}
.tb .row{display:flex;justify-content:space-between;align-items:center;gap:10px}
.tb progress{width:100%;height:18px;accent-color:var(--v)}.tb h1{font-size:2rem;color:var(--e)}`;
document.head.append(style);
const h=(t,c,...k)=>{const e=document.createElement(t);e.className=c;e.append(...k);return e};
const boite=h('div','tb');p0.prepend(boite);
let uid;
function dessiner(){
 const s=Object.entries(d.slots||{}),noms=s.map(x=>x[1].nom),n=s.length,m=d.reglage||100,pay=d.paiements||{};
 const moi=s.find(x=>x[1].uid===uid),servis=d.etat?.servis||[],fait=servis.length,fini=n>0&&fait>=n;
 const ordre=(d.ordre||[]).filter(x=>noms.includes(x)),payes=s.filter(([i])=>pay[i]).length;
 const carte=(ic,t,v)=>h('div','k',h('span','ic',ic),h('div','',h('span','',t),h('b','',v)));
 const benef=(cl,ic,t,nom,tour,t2,v2)=>h('div','c row '+cl,h('div','',h('span','',ic+' '),h('span','',t),h('span','g',nom),h('span','',tour)),h('div','',h('span','',t2),h('span','g',v2)));
 const ligne=(t,v)=>h('div','row',h('span','',t),h('b','',v));
 const alerte=moi&&!pay[moi[0]]&&!fini;
 const tete=h('div','row',h('div','',h('h1','','Tableau de bord'),h('span','','Vue globale de votre Daret')),h('b','',(alerte?'🔔🔴 ':'🔔 ')+(moi?moi[1].nom:'Gestion')));
 const pct=n?Math.round(payes/n*100):0;
 const perso=h('div','c',h('h2','','👤 Ma situation personnelle'));
 if(moi){const i=ordre.indexOf(moi[1].nom);
  perso.append(ligne('Total de mes cotisations',(fait+(pay[moi[0]]&&!fini?1:0))*m+' DH'),
   ligne('Ma prochaine cotisation',(fini||(pay[moi[0]]&&fait+1>=n)?0:m)+' DH'),
   ligne('Mon tour',i<0?'à tirer':'n°'+(i+1)),
   ligne('Dans',i<0?'à tirer':i<fait?'déjà reçu':(i-fait)+' tour(s)'))
 }else perso.append(h('p','','Rejoignez la daret pour voir votre situation.'));
 const barre=h('progress','');barre.max=100;barre.value=pct;
 boite.replaceChildren(tete,
  h('div','l',carte('👥','Participants',n+' / '+(d.limite||15)),carte('🪙','Cotisation individuelle',m+' DH'),carte('💰','Cagnotte totale',n*m+' DH'),carte('📊','Tour actuel',(fini?n:n?fait+1:0)+' / '+n)),
  h('div','d',benef('or','👑','Bénéficiaire actuel',fini?'Cycle terminé':ordre[fait]||'à tirer','Tour n°'+(fini?n:fait+1),'Montant à recevoir',(fini?0:n*m)+' DH'),
   benef('vr','📅','Prochain bénéficiaire',ordre[fait+1]||'—','Tour n°'+(fait+2),'Dans',ordre[fait+1]?'1 tour':'—')),
  h('div','d',h('div','c',h('h2','','🪙 Progression des cotisations'),h('div','row',barre,h('b','',pct+' %')),h('span','',payes+' / '+n+' participants ont cotisé'),
   h('div','l',h('div','c vr',h('span','','✅ Montant collecté'),h('span','g',payes*m+' DH')),h('div','c or',h('span','','🕒 Montant restant'),h('span','g',(n-payes)*m+' DH')))),perso));
}
let suivi=false;
onAuthStateChanged(getAuth(getApp()),u=>{
 if(!u)return;uid=u.uid;
 if(suivi)return dessiner();suivi=true;
 for(const k of ['slots','etat','paiements','reglage','ordre','limite'])onValue(ref(db,'daret/'+k),v=>{d[k]=v.val();dessiner()});
});
