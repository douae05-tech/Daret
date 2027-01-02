const T={'Chaque semaine':'كل سيمانة','Toutes les deux semaines':'كل 15 يوم','Chaque mois':'كل شهر','Lancer le tour':'دير النوبة','Cotisations et paiements':'الخلاص','Décisions collectives':'قرارات الجماعة','Paramètres':'الإعدادات','Mon profil':'الحساب ديالي','Déconnexion':'خرج','Liste des participants':'لائحة المشاركين','Classement des participants':'ترتيب المشاركين','Choisir la cotisation':'ختار شحال تخلص','Payée':'خلص','En attente':'مازال','Épargne collective':'التوفير ديال الجماعة','Vue globale de votre Daret':'نظرة على الدارت ديالك','Cotisation individuelle':'الخلاص ديال كل واحد','Cagnotte totale':'الصندوق كامل','Tour actuel':'النوبة دابا','Bénéficiaire actuel':'اللي غادي ياخد دابا','Prochain bénéficiaire':'اللي من بعد','Montant à recevoir':'المبلغ اللي غادي ياخد','Ma situation personnelle':'الحساب ديالي','Total de mes cotisations':'شحال خلصت','Ma prochaine cotisation':'الخلاص الجاي','Mon tour':'النوبة ديالي','Dans':'من دابا','Progression des cotisations':'فين وصل الخلاص','Montant collecté':'شحال تجمع','Montant restant':'شحال باقي','Calendrier des tours':'ترتيب النوبات','Échange de tour':'بدل النوبة','Paramètres':'الإعدادات','Bilan du cycle':'الحساب','Décisions':'القرارات','Oui':'آه','Non':'لا','Tirer l’ordre complet':'دير ترتيب النوبات','Appliquer le résultat':'طبق النتيجة','Votre cotisation est payée':'راك خلصتي','Votre cotisation est attendue':'مازال ما خلصتيش','L’épargne marocaine, en direct.':'الدارت المغربية، مباشرة.','Se connecter':'دخل','Créer un compte':'صاوب حساب','Nom d’utilisateur':'سمية المستعمل','Mot de passe (6 caractères)':'كلمة السر (6 حروف)','Nom complet':'السمية الكاملة','Ville':'المدينة','Votre pseudo':'سميتك','Rejoindre la daret':'دخل للدارت','Ouvrir la daret':'حل الدارت','Scannez pour rejoindre':'سكاني باش تدخل','La daret est complète':'الدارت عامرة','La daret a commencé':'الدارت بدات','Tableau de bord':'الصفحة الرئيسية','Participants':'المشاركين','Cotisations':'الخلاص','Les tours':'النوبات','Imprévus et votes':'المفاجآت والتصويت','Historique':'اللي فات','Les règles':'القوانين','La daret et l’IA':'الدارت والذكاء الاصطناعي','Se déconnecter':'خرج','Cagnotte':'الصندوق','Tour':'النوبة','Dernier bénéficiaire':'آخر واحد خدا','Personne':'حتى واحد','Cotiser 100 DH':'خلص 100 درهم','Lancer le tirage':'دير القرعة','Marquer payé':'سجل خلص','Tout le monde a payé':'كلشي خلص','Recommencer la daret':'عاود من اللول','En attente d’un imprévu.':'كنتسناو شي مفاجأة.','Yallah, on continue':'يالاه نكملو','Chacun cotise le même montant à chaque tour.':'كل واحد كيخلص نفس المبلغ ف كل نوبة.','Un seul membre reçoit la cagnotte par tour.':'واحد فقط كياخد الصندوق ف كل نوبة.','Chacun la reçoit une seule fois, puis continue de cotiser.':'كل واحد كياخدو مرة وحدة، وكيبقى يخلص.','Pas d’intérêts : la daret repose sur la confiance.':'ما كايناش الفايدة: الدارت مبنية على الثقة.'};
const R=[[/^Cotiser (\d+) DH$/,'خلص $1 درهم'],[/^Demander le tour de (.*)$/,'طلب النوبة ديال $1'],[/^(.*) veut échanger son tour avec (.*)$/,'$1 بغات تبدل النوبة مع $2'],[/^Prochain bénéficiaire : (.*)$/,'اللي جاية: $1'],[/^Versé : (\d+) DH\. Reçu : (\d+) DH$/,'خلصتي: $1 درهم. خديتي: $2 درهم'],[/^(\d+) participants sur (\d+)$/,'$1 ديال المشاركين من $2'],[/^(.*) : payé$/,'$1 : خلص '],[/^(.*) : en attente$/,'$1 : مازال '],[/^Marhba (.*) !$/,'مرحبا $1!'],[/^Mabrouk (.*) !$/,'مبروك $1!'],[/^(.*) a reçu la cagnotte$/,'$1 خدا الصندوق']];
const A={accueil:'مرحبا بيك فالدارت. دخل سميتك وبرك على الزر.',p0:'هنا كتشوف الصندوق والنوبة. برك باش تخلص مية درهم.',p1:'هادو هما المشاركين فالدارت.',p2:'هنا كتشوف شكون خلص وشكون مازال.',p3:'هنا كتدار القرعة باش نعرفو شكون غادي ياخد.',p4:'وقعات مفاجأة. اختار الجواب ديالك.',p5:'هنا كتشوف شكون خدا من قبل.',p6:'كل واحد كيخلص نفس المبلغ، وكل واحد كياخد مرة وحدة.',p7:'الذكاء الاصطناعي يقدر يفكرك فالخلاص.',mabrouk:'مبروك! هاد المرة النوبة ديالك.'};
let ar=false;try{ar=localStorage.lang==='ar'}catch(e){}
function un(n){
 if(n.nodeType===3){
  if(!ar){if(n._fr&&n.nodeValue===n._ar)n.nodeValue=n._fr;return}
  const v=n.nodeValue;let x=T[v];
  if(!x)for(const[re,to]of R)if(re.test(v)){x=v.replace(re,to);break}
  if(x){n._fr=v;n._ar=x;n.nodeValue=x}
 }else if(!['SCRIPT','STYLE'].includes(n.nodeName)){
  if(n.placeholder!==undefined){n._p??=n.placeholder;n.placeholder=ar&&T[n._p]||n._p}
  n.childNodes.forEach(un);
 }
}
function parler(k){
 const dire=()=>{const u=new SpeechSynthesisUtterance(A[k]);u.lang='ar-MA';speechSynthesis.cancel();speechSynthesis.speak(u)};
 new Audio(k+'.mp3').play().catch(dire);
}
const barre=document.createElement('div');
barre.style.cssText='position:fixed;bottom:12px;right:12px;z-index:8;display:flex;gap:8px';
const lg=document.createElement('button'),son=document.createElement('button');
lg.className='sec';son.textContent='سمع';son.style.fontSize='1.2rem';barre.append(lg,son);document.body.append(barre);
function appliquer(){document.body.dir=ar?'rtl':'ltr';lg.textContent=ar?'Français':'الدارجة';un(document.body)}
lg.onclick=()=>{ar=!ar;try{localStorage.lang=ar?'ar':'fr'}catch(e){}appliquer()};
son.onclick=()=>{const p=[...document.querySelectorAll('main>.page')].find(e=>!e.hidden);parler(document.getElementById('fete')?'mabrouk':document.getElementById('app').hidden||!p?'accueil':p.id)};
new MutationObserver(l=>l.forEach(m=>m.type==='characterData'?un(m.target):m.addedNodes.forEach(un))).observe(document.body,{childList:true,subtree:true,characterData:true});
appliquer();
