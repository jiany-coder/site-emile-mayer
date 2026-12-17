{
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const toast=m=>{const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',4500)};
const EMAIL='mayer.emile98@icloud.com';
const sendMail=(subject,lines,done)=>{
 const body=lines.filter(l=>l!==null&&l!==undefined).join('\n');
 const url='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 let opened=false;const mark=()=>{opened=true};
 document.addEventListener('visibilitychange',mark,{once:true});
 addEventListener('blur',mark,{once:true});
 location.href=url;
 setTimeout(()=>{document.removeEventListener('visibilitychange',mark);removeEventListener('blur',mark);done(opened)},1300);
};
const okToast=()=>toast('✅ Votre messagerie s’est ouverte avec le message prêt : cliquez sur Envoyer pour que votre demande parte à Émile.');
const koToast=()=>toast('⚠️ Impossible d’ouvrir une messagerie sur cet appareil. Appelez le 07 60 47 00 29 ou écrivez sur WhatsApp.');

if($('burger')&&$('mm')){const mm=$('mm'),set=o=>{mm.hidden=!o;$('burger').setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};$('burger').onclick=()=>set(true);$('mmx').onclick=()=>set(false);mm.querySelectorAll('a').forEach(x=>x.addEventListener('click',()=>set(false)));addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}
if($('nav'))$('nav').addEventListener('click',e=>{if(e.target.closest('a')){$('nav').classList.remove('open');document.body.style.overflow=''}});

const words=['pour une succession.','pour une maison.','pour un grenier.','pour vos antiquités.','pour votre argenterie.'];
let wi=0;if($('rot')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{wi=(wi+1)%words.length;$('rot').textContent=words[wi]},2600);

// rappel en 3 étapes
const cb=[['Votre numéro de téléphone','Téléphone','tel'],['Votre nom','Nom et prénom','text'],['Code postal du bien','Code postal ou ville','text']];
let ci=0;const cv=[];
if($('cbf')){const cbShow=()=>{$('cblab').textContent=cb[ci][0];const i=$('cb-in');i.placeholder=cb[ci][1];i.type=cb[ci][2];i.value=cv[ci]||'';$('cbbar').style.width=((ci+1)/3*100)+'%';$('cbn').textContent=(ci+1)+' sur 3';$('cbgo').textContent=ci<2?'Suivant':'Me faire rappeler';$('cbgo').className='btn '+(ci<2?'b-line':'b-rouge')};
$('cbf').addEventListener('submit',e=>{e.preventDefault();const v=$('cb-in').value.trim();if(!ci&&v.replace(/\D/g,'').length<9){$('cb-in').focus();toast('Indiquez un numéro de téléphone valide.');return}if(ci===1&&!v){$('cb-in').focus();toast('Indiquez votre nom.');return}if(ci===2&&!v){$('cb-in').focus();toast('Indiquez votre ville ou code postal.');return}cv[ci]=v;if(ci<2){ci++;cbShow();$('cb-in').focus()}else{const go=$('cbgo');go.disabled=true;go.textContent='Envoi...';sendMail('Demande de rappel - '+(cv[1]||'un visiteur'),['Nom : '+(cv[1]||'-'),'Téléphone : '+(cv[0]||'-'),'Ville / code postal : '+(cv[2]||'-'),'','Demande envoyée depuis antiquitaire-76-27.fr'],opened=>{opened?okToast():koToast();go.disabled=false;ci=0;cv.length=0;cbShow()})}})}

// objets antiquaire
const objs=[['Mobilier ancien','Armoires, commodes, buffets, sièges','armoire-480'],['Tableaux et peintures','Huiles, aquarelles, gravures, cadres','salon-480'],['Argenterie','Couverts, ménagères, orfèvrerie','argenterie-480'],['Montres anciennes','Gousset, montres de marque, mécaniques',''],['Bronzes et sculptures','Art déco, animaliers, régules','bronze-480'],['Objets de collection','Globes, marine, instruments, jouets','globe-480'],['Porcelaine et faïence','Vases, services, faïences de Rouen','vase-289'],['Bijoux anciens','Bagues, broches, chaînes, or et argent','']];
if($('objs'))$('objs').innerHTML=objs.map(o=>`<article class="obj">${o[2]?`<img src="img/${o[2]}.webp" alt="${esc(o[0])} : estimation et rachat au Havre" loading="lazy">`:`<div class="ph"><img src="img/badge-128.webp" alt="" loading="lazy"></div>`}<div><h3>${o[0]}</h3><p>${o[1]}</p></div></article>`).join('');

if($('pills'))$('pills').innerHTML=['Meubles vintage','Argenterie','Objets de marine','Pendules','Lampes et luminaires','Faïences','Jouets anciens','Outils anciens','Livres et cartes','Décoration','Collections'].map(p=>`<span>${p}</span>`).join('');

const sits=[['Une succession','Après un décès, Émile s’occupe de tout','salon-480','debarras-succession'],['Une maison','Du gros meuble au dernier placard','armoire-480','debarras-maison'],['Un appartement','Étages et accès pris en compte','lampe-480','debarras-appartement'],['Cave, grenier, garage','Sans tout sortir au préalable','malles-480','debarras-cave-grenier'],['Après un décès','Vider le logement d’un proche','globe-480','debarras-apres-deces'],['Vide maison au Havre','Rachat puis évacuation','bronze-480','vide-maison-le-havre']];
if($('g6'))$('g6').innerHTML=sits.map(s=>`<a class="sit" href="${s[3]}/index.html"><img src="img/${s[2]}.webp" alt="" loading="lazy"><span><h3>${s[0]}</h3><p>${s[1]}</p></span></a>`).join('');

if($('zl'))$('zl').innerHTML=[['Le Havre','sur place'],['Sainte-Adresse','4 km'],['Harfleur','8 km'],['Fontaine-la-Mallet','9 km'],['Montivilliers','10 km'],['Octeville-sur-Mer','10 km'],['Gonfreville-l’Orcher','11 km'],['Épouville','13 km'],['Saint-Romain-de-Colbosc','20 km'],['Criquetot-l’Esneval','24 km']].map(z=>`<li>${z[0]}<small>${z[1]}</small></li>`).join('');

const faq=[['Combien coûte un débarras ?','Le prix dépend du volume, des accès et de ce qui peut être racheté. Il est fixé après la visite, par écrit. La valeur des objets rachetés vient en déduction.'],['Le débarras peut-il être gratuit ?','Oui, quand la valeur des objets rachetés couvre le coût du vidage. Sinon, cette valeur vient en déduction du prix.'],['Comment faire estimer un objet ancien ?','Envoyez quelques photos ou appelez le 07 60 47 00 29. Émile donne un premier avis sur photos, puis se déplace pour une estimation sur place, sans engagement.'],['Que rachetez-vous ?','Meubles anciens et vintage, argenterie, bijoux, montres, tableaux, objets de marine, pendules, bronzes, faïences, jouets anciens, outils et collections, après examen.'],['Dois-je être présent pour un débarras ?','Pas forcément. Avec un accord écrit précisant ce qui peut partir ou non, vous pouvez être absent.'],['Dans quelles zones intervenez-vous ?','Au Havre et dans son agglomération en priorité, dans toute la Seine-Maritime et dans le Calvados. Un forfait de déplacement peut s’appliquer selon la distance, annoncé avant la visite.'],['Que devient ce qui n’est pas revendu ?','Ce qui peut servir est orienté vers le réemploi quand c’est possible, le reste vers les filières de collecte adaptées.']];
if($('faql'))$('faql').innerHTML=faq.map((f,i)=>`<details${i?'':' open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');

// vrai formulaire d'estimation
if($('estform'))$('estform').addEventListener('submit',e=>{e.preventDefault();
 const nom=$('es-nom').value.trim(),tel=$('es-tel').value.trim(),email=$('es-email').value.trim(),ville=$('es-ville').value.trim(),msg=$('es-msg').value.trim();
 if(!nom){$('es-nom').focus();toast('Indiquez votre nom.');return}
 if(tel.replace(/\D/g,'').length<9){$('es-tel').focus();toast('Indiquez un numéro de téléphone valide.');return}
 if(!ville){$('es-ville').focus();toast('Indiquez votre ville ou code postal.');return}
 if(!msg){$('es-msg').focus();toast('Décrivez votre demande en quelques mots.');return}
 const btn=$('estform').querySelector('button');btn.disabled=true;btn.textContent='Envoi...';
 sendMail('Demande d’estimation - '+nom,['Nom : '+nom,'Téléphone : '+tel,email?('Email : '+email):null,'Ville / code postal : '+ville,'','Message :',msg],opened=>{
  opened?okToast():koToast();
  btn.disabled=false;btn.textContent='Envoyer ma demande';
  if(opened)$('estform').reset();
 });
});

// estimateur
const Q=[
 {k:'Situation',q:'Quelle est votre situation ?',s:'Choisissez ce qui vous ressemble le plus.',o:[['La maison d’un proche décédé','Succession'],['Une vente immobilière'],['Un départ en maison de retraite'],['Un déménagement ou une fin de bail'],['Un logement très encombré'],['Des locaux professionnels','Bureaux, commerce, entrepôt'],['Je veux seulement vendre des objets','Antiquités, brocante']]},
 {k:'Bien',q:'Que faut-il vider ?',o:[['Une maison'],['Un appartement'],['Une cave, un grenier ou un garage'],['Un hangar, une ferme, une dépendance']]},
 {k:'Surface',q:'Quelle surface ?',s:'Une estimation suffit.',o:[['Moins de 60 m²'],['60 à 80 m²'],['80 à 140 m²'],['140 à 180 m²'],['Plus de 180 m²']]},
 {k:'Volume',q:'Combien faut-il vider ?',o:[['Quelques meubles et objets'],['Une ou deux pièces'],['La plus grande partie'],['Tout le bien','De la cave au grenier']]},
 {k:'Objets anciens',q:'Des objets anciens à faire estimer ?',s:'Ils sont rachetés avant le vidage et déduits du prix.',o:[['Oui, plusieurs','Meubles, argenterie, tableaux…'],['Peut-être, je ne sais pas'],['Non']]},
 {k:'Date',q:'Une date à tenir ?',s:'Vente, fin de bail, état des lieux : dites-nous votre date.',o:[['Avant la fin de la semaine'],['Dans les 2 à 3 semaines'],['Dans 1 à 2 mois'],['Pas de date précise']]}];
let st={i:0,a:[]};
const er=()=>{
 const n=Q.length,left=n-st.i;
 $('ebar').style.width=Math.max(8,st.i/n*100)+'%';
 $('eleft').textContent=left>1?`Encore ${left} questions`:left===1?'Dernière question':'Votre estimation';
 if(st.i<n){const q=Q[st.i];
  $('ebody').innerHTML=`<h3 style="font-size:clamp(26px,3.4vw,34px)">${q.q}</h3>${q.s?`<p>${q.s}</p>`:''}<div class="opts">${q.o.map((o,j)=>`<button class="opt${st.a[st.i]===o[0]||(!j&&!st.i&&!st.a[0])?' hot':''}" data-j="${j}">${o[0]}${o[1]?`<small>${o[1]}</small>`:''}</button>`).join('')}</div>${st.i?'<button class="back" id="eback">← Question précédente</button>':''}`;
  if(st.i===0&&st.a[0]==='Je veux seulement vendre des objets'){}
 }else{
  $('ebody').innerHTML=`<h3 style="font-size:clamp(26px,3.4vw,34px)">Votre débarras, en bref</h3><p>Indicatif, confirmé sur place par Émile.</p><ul class="recap">${Q.map((q,i)=>st.a[i]?`<li><span>${q.k}</span><b>${esc(st.a[i])}</b></li>`:'').join('')}</ul><form id="ef" class="fs" novalidate><label for="e-tel">Votre numéro pour être rappelé</label><input class="in" id="e-tel" type="tel" placeholder="Téléphone" autocomplete="tel" inputmode="tel"><button class="btn b-rouge">Demander ma visite</button></form><p class="conf">Visite sans engagement · Devis écrit · Jamais de démarchage.</p><button class="back" id="eredo">Recommencer</button>`;
  $('ef').addEventListener('submit',e=>{e.preventDefault();const v=$('e-tel').value;if(v.replace(/\D/g,'').length<9){toast('Indiquez un numéro de téléphone valide.');return}const btn=$('ef').querySelector('button');btn.disabled=true;btn.textContent='Envoi...';sendMail('Demande de visite - estimation en ligne',['Téléphone : '+v,'',...Q.map((q,i)=>st.a[i]?q.k+' : '+st.a[i]:null)],opened=>{opened?okToast():koToast();st={i:0,a:[]};er()})});
  $('eredo').onclick=()=>{st={i:0,a:[]};er()};
 }
 const b=$('eback');if(b)b.onclick=()=>{st.i--;er()};
};
if($('ebody')){$('ebody').addEventListener('click',e=>{const o=e.target.closest('.opt');if(!o)return;const v=Q[st.i].o[+o.dataset.j][0];st.a[st.i]=v;
 if(st.i===0&&+o.dataset.j===6){st.a[1]=st.a[2]=st.a[3]='';st.a[4]='Oui, plusieurs';st.i=5}else if(st.i===0)st.i=1;else st.i++;
 er();o.closest('.box')?.scrollIntoView({block:'nearest'})||$('ebody').scrollIntoView({block:'nearest'})});
er();}
}

}
