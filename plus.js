import {getApp} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {getDatabase,ref,set,remove,onValue} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";
const db=getDatabase(getApp()),r=p=>ref(db,'daret/'+p),$=id=>document.getElementById(id),d={};
let uid,auto=false,lance=false;
const bloc=p=>{const e=document.createElement('div');e.className='page';$(p).append(e);return e};
const el=(t,x,f)=>{const e=document.createElement(t);e.textContent=x;if(f)e.onclick=f;return e};
const B={bord:bloc('p0'),regl:bloc('p1'),cal:bloc('p3'),ech:bloc('p4'),bilan:bloc('p5')};
function dessiner(){
 const s=Object.entries(d.slots||{}),noms=s.map(x=>x[1].nom),moi=s.find(x=>x[1].uid===uid),hote=d.hote===uid;
 const pay=d.paiements||{},servis=d.etat?.servis||[],m=d.reglage||100,payes=s.filter(([i])=>pay[i]).length;
 const ordre=(d.ordre||[]).filter(n=>noms.includes(n)),reste=ordre.filter(n=>!servis.includes(n));
 const barre=(t,v,max)=>{const p=el('progress','');p.max=max||1;p.value=v;p.style.width='100%';return [el('p',t),p]};
 B.bord.replaceChildren(el('p','Cotisation : '+m+' DH. Cagnotte complète : '+s.length*m+' DH'),
  ...barre('Cotisations : '+payes+' / '+s.length+'. Restant : '+(s.length-payes)*m+' DH',payes,s.length),
  ...barre('Cycle : '+servis.length+' / '+s.length+' tours',servis.length,s.length),
  el('p','Prochain bénéficiaire : '+(reste[0]||'à tirer')));
 if(moi){const n=moi[1].nom;B.bord.append(el('p','💰 Versé : '+(servis.length+(pay[moi[0]]?1:0))*m+' DH. Reçu : '+(servis.includes(n)?s.length*m:0)+' DH'),el('p',pay[moi[0]]?'✅ Votre cotisation est payée':'🔔 Votre cotisation est attendue'))}
 B.regl.replaceChildren();
 if(hote){B.regl.append(el('h2','Choisir la cotisation'));for(const v of [50,100,200,500,1000]){const b=el('button',v+' DH',()=>set(r('reglage'),v));b.disabled=v===m||payes>0||servis.length>0;B.regl.append(b)}
  B.regl.append(el('button',auto?'Distribution automatique : oui':'Distribution automatique : non',()=>{auto=!auto;dessiner()}))}
 const liste=el('ol','');ordre.forEach((n,i)=>liste.append(el('li',n+(servis.includes(n)?' ✅':n===reste[0]?' ⭐':' ⏳'))));
 B.cal.replaceChildren(el('h2','Calendrier des tours'),liste);
 if(hote){const b=el('button','🔀 Tirer l’ordre complet',()=>set(r('ordre'),[...noms].sort(()=>Math.random()-.5)));b.disabled=servis.length>0||noms.length<2;B.cal.append(b)}
 const q=d.echange,av=Object.values(d.avis||{}),oui=av.filter(Boolean).length,non=av.length-oui;
 B.ech.replaceChildren(el('h2','Échange de tour'),el('p','Simulation de propositions : échanger les tours, reporter le paiement ou s’entraider.'));
 if(q){B.ech.append(el('p',q.de+' veut échanger son tour avec '+q.avec));
  if(moi)B.ech.append(el('button','👍 Oui',()=>set(r('avis/'+uid),true)),el('button','👎 Non',()=>set(r('avis/'+uid),false)));
  B.ech.append(el('p','Oui : '+oui+'. Non : '+non));
  if(hote)B.ech.append(el('button','Appliquer le résultat',async()=>{
   const o=[...ordre],a=o.indexOf(q.de),b=o.indexOf(q.avec),ok=oui>non&&a>=0&&b>=0;
   if(ok){[o[a],o[b]]=[o[b],o[a]];await set(r('ordre'),o)}
   await set(r('decisions'),[...(d.decisions||[]),q.de+' ↔ '+q.avec+(ok?' : accepté':' : refusé')]);remove(r('echange'));remove(r('avis'))}));
 }else if(moi&&reste.includes(moi[1].nom)){reste.filter(n=>n!==moi[1].nom).forEach(n=>B.ech.append(el('button','Demander le tour de '+n,async()=>{await remove(r('avis')).catch(()=>{});set(r('echange/demande'),{uid,de:moi[1].nom,avec:n})})))}
 else B.ech.append(el('p','Il faut d’abord tirer l’ordre complet.'));
 const h=el('ul','');(d.decisions||[]).forEach(x=>h.append(el('li',x)));
 B.bilan.replaceChildren(el('h2','Bilan du cycle'),el('p','Total distribué : '+servis.length*s.length*m+' DH'),el('h2','Décisions'),h);
 const t=$('tirer');if(!t.disabled&&auto&&hote&&!lance){lance=true;setTimeout(()=>{t.click();setTimeout(()=>lance=false,6000)},1500)}
}
$('reset').addEventListener('click',()=>['ordre','echange','avis','decisions'].forEach(p=>remove(r(p))));
let suivi=false;
onAuthStateChanged(getAuth(getApp()),u=>{
 if(!u)return;uid=u.uid;
 if(suivi)return dessiner();suivi=true;
 for(const k of ['hote','slots','etat','paiements','reglage','ordre','echange','avis','decisions'])
  onValue(r(k),v=>{d[k]=k==='echange'?v.val()?.demande:v.val();dessiner()});
});
