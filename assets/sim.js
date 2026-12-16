/* Simulateur de débarras et comparateurs avant / après. Aucun prix affiché : la demande part vers Émile Mayer. */
(function(){
'use strict';
var ENDPOINT='https://formsubmit.co/ajax/couvreuremile76@gmail.com',PHONE='07 60 47 00 29',TEL='+33760470029';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function telOk(v){return /^(?:\+33|0033|0)[1-9]\d{8}$/.test((v||'').replace(/[\s.\-()]/g,''));}
function mailOk(v){return !v||/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);}
var Q=[
 {k:'logement',q:'Quel type de logement ?',o:['Maison','Appartement','Cave, grenier ou garage','Ferme ou dépendances','Local professionnel','Quelques meubles seulement']},
 {k:'surface',q:'Quelle surface environ ?',o:['Moins de 40 m²','40 à 80 m²','80 à 140 m²','Plus de 140 m²','Je ne sais pas']},
 {k:'encombrement',q:'Quel est le niveau d’encombrement ?',o:['Quelques meubles','Une ou deux pièces pleines','La plus grande partie du logement','Tout le logement, du sol au plafond']},
 {k:'commune',q:'Dans quelle commune ?',input:true},
 {k:'contexte',q:'Quel est le contexte du débarras ?',o:['Succession ou décès','Vente du logement','Départ en maison de retraite','Fin de bail ou déménagement','Logement très encombré','Autre situation']},
 {k:'contact',q:'Comment vous contacter ?',contact:true}];
document.querySelectorAll('[data-sim]').forEach(function(root){
 var S={i:0,a:{}},N=Q.length;
 function prog(){var h='<div class="sim-prog" aria-hidden="true">';for(var k=0;k<N;k++)h+='<i'+(k<=S.i?' class="on"':'')+'></i>';return h+'</div><div class="sim-t">Étape '+(S.i+1)+' sur '+N+'</div>';}
 function back(){return S.i?'<button type="button" class="back" data-b>Retour</button>':'';}
 function draw(){
  var s=Q[S.i],h=prog()+'<p class="q" tabindex="-1">'+esc(s.q)+'</p>';
  if(s.o){h+='<div class="opts">';s.o.forEach(function(o,n){h+='<label class="opt'+(s.o.length%2&&n===s.o.length-1?' full':'')+'"><input type="radio" name="o" value="'+esc(o)+'"'+(S.a[s.k]===o?' checked':'')+'><span>'+esc(o)+'</span></label>';});h+='</div><div class="navf">'+back()+'</div>';}
  else if(s.input){h+='<div class="f"><label for="s-c">Commune ou code postal</label><input type="text" id="s-c" autocomplete="address-level2" value="'+esc(S.a.commune||'')+'" placeholder="Par exemple : Le Havre"><div class="em" id="s-e">Indiquez la commune du logement.</div></div><div class="navf">'+back()+'<button type="button" class="btn" data-n>Continuer</button></div>';}
  else{
   h+='<div class="sim-sum"><b>Votre débarras :</b> '+esc([S.a.logement,S.a.surface,S.a.encombrement,S.a.commune,S.a.contexte].filter(Boolean).join(', '))+'</div>'+
   '<div class="f"><label for="s-n">Nom</label><input type="text" id="s-n" autocomplete="name"></div>'+
   '<div class="f"><label for="s-t">Téléphone</label><input type="tel" id="s-t" autocomplete="tel" inputmode="tel"><div class="em" id="s-te">Indiquez un numéro de téléphone valide.</div></div>'+
   '<div class="f"><label for="s-m">E-mail <i>(facultatif)</i></label><input type="email" id="s-m" autocomplete="email"><div class="em" id="s-me">Vérifiez l’adresse e-mail.</div></div>'+
   '<input type="text" name="_honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">'+
   '<p class="qs">Émile Mayer étudie votre demande et vous rappelle pour une estimation personnalisée, après visite ou sur photos.</p>'+
   '<div class="navf">'+back()+'<button type="button" class="btn" data-send>Demander mon estimation</button></div><div class="alert" id="s-er" hidden></div>';}
  root.innerHTML=h;var q=root.querySelector('.q');if(S.touched&&q)q.focus();
 }
 root.addEventListener('click',function(e){var o=e.target;if(o&&o.name==='o'&&!S.busy){S.busy=1;S.a[Q[S.i].k]=o.value;S.touched=1;setTimeout(function(){S.busy=0;S.i++;draw();},180);}});
 root.addEventListener('click',function(e){
  if(e.target.closest('[data-b]')){S.i--;S.touched=1;draw();}
  if(e.target.closest('[data-n]')){var v=root.querySelector('#s-c').value.trim();if(v.length<2){root.querySelector('#s-e').className='em on';return;}S.a.commune=v;S.i++;S.touched=1;draw();}
  if(e.target.closest('[data-send]')){
   var n=root.querySelector('#s-n').value.trim(),t=root.querySelector('#s-t').value.trim(),m=root.querySelector('#s-m').value.trim(),ok=true;
   root.querySelector('#s-te').className=telOk(t)?'em':'em on';root.querySelector('#s-me').className=mailOk(m)?'em':'em on';
   if(!telOk(t)||!mailOk(m))return;
   if(root.querySelector('input[name=_honey]').value)return;
   var fd=new FormData();fd.append('_subject','Simulateur débarras : '+(S.a.commune||''));fd.append('_template','table');fd.append('_captcha','false');if(m){fd.append('_replyto',m);fd.append('email',m);fd.append('_autoresponse','Bonjour, votre demande de débarras a bien été reçue par Émile Mayer. Il vous rappelle pour une estimation personnalisée. Pour une demande urgente : 07 60 47 00 29.');}
   fd.append('Nom',n);fd.append('Téléphone',t);fd.append('E-mail',m);['logement','surface','encombrement','commune','contexte'].forEach(function(k){fd.append(k,S.a[k]||'');});fd.append('Page',location.pathname);
   var b=e.target.closest('[data-send]');b.disabled=true;b.textContent='Envoi en cours';
   fetch(ENDPOINT,{method:'POST',body:fd,headers:{'Accept':'application/json'}}).then(function(r){return r.json().catch(function(){return{};}).then(function(j){if(!r.ok||String(j.success)!=='true')throw j;});}).then(function(){
    root.innerHTML='<div class="done stp"><p class="q" tabindex="-1">Demande envoyée</p><p>Merci. Émile Mayer vous rappelle au '+esc(t)+' pour organiser l’estimation de votre débarras.</p><p class="qs">Pour une demande urgente : <a href="tel:'+TEL+'">'+PHONE+'</a></p></div>';root.querySelector('.q').focus();
    if(window.dataLayer)window.dataLayer.push({event:'simulateur_envoye'});
   }).catch(function(x){b.disabled=false;b.textContent='Demander mon estimation';var er=root.querySelector('#s-er');er.hidden=false;er.innerHTML=(x&&/activ/i.test(x.message||'')?'Le formulaire est en cours d’activation. ':'L’envoi n’a pas abouti. ')+'Appelez directement Émile Mayer au <a href="tel:'+TEL+'">'+PHONE+'</a>.';});
  }
 });
 draw();
});
document.querySelectorAll('.cmp input[type=range]').forEach(function(r){r.addEventListener('input',function(){r.parentNode.style.setProperty('--p',r.value+'%');});});
})();
