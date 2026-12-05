if(/github\.io$/.test(location.hostname) && !/[?&]proba/.test(location.search)) location.replace('https://dosijei-app.andrija-radmilovic1990.workers.dev/');

/* pojavljivanje pri skrolu */
(function(){
  var el=document.querySelectorAll('.pojavi');
  if(!('IntersectionObserver' in window)){el.forEach(function(e){e.classList.add('vidi')});return;}
  var io=new IntersectionObserver(function(ul){ul.forEach(function(u){if(u.isIntersecting){u.target.classList.add('vidi');io.unobserve(u.target);}})},{rootMargin:'0px 0px -8% 0px'});
  el.forEach(function(e){io.observe(e)});
})();

/* plejer */
(function(){
  if(!document.getElementById('snimak')) return;
  var a=document.getElementById('snimak'), b=document.getElementById('pusti'), t=document.getElementById('talas'),
      tren=document.getElementById('tren'), duz=document.getElementById('duz'), ik=document.getElementById('ikona');
  var N=40, s=7;
  for(var i=0;i<N;i++){ s=(s*9301+49297)%233280; var r=s/233280; var x=document.createElement('i');
    x.style.height=(18+Math.round(78*Math.abs(Math.sin(i*0.55)*0.6+r*0.4)))+'%'; t.appendChild(x); }
  var stubci=t.children;
  function mm(x){x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+('0'+x%60).slice(-2);}
  a.addEventListener('loadedmetadata',function(){ if(isFinite(a.duration)) duz.textContent=mm(a.duration); });
  a.addEventListener('timeupdate',function(){
    var p=a.duration?a.currentTime/a.duration:0; tren.textContent=mm(a.currentTime);
    for(var i=0;i<N;i++) stubci[i].classList.toggle('pusteno', i/N < p);
  });
  function ikona(play){ ik.innerHTML = play ? '<path d="M7 4l14 8-14 8z"/>' : '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>'; b.setAttribute('aria-label', play?'Pusti snimak':'Pauziraj'); }
  a.addEventListener('play',function(){ikona(false)}); a.addEventListener('pause',function(){ikona(true)}); a.addEventListener('ended',function(){ikona(true)});
  b.addEventListener('click',function(){ a.paused ? a.play() : a.pause(); });
  t.addEventListener('click',function(e){ if(!a.duration) return; var r=t.getBoundingClientRect(); a.currentTime=a.duration*Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)); });
})();

/* prijava */
(function(){
  if(!document.getElementById('forma')) return;
  var forma=document.getElementById('forma'), polje=document.getElementById('kontakt'),
      poruka=document.getElementById('poruka'), dugme=document.getElementById('posalji');
  var MEJL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, INSTA=/^@?[A-Za-z0-9._]{2,30}$/;
  function javi(t,v){poruka.textContent=t;poruka.className='poruka-forme '+v;}
  try{ if(localStorage.getItem('dosijei_prijavljen')) javi('Već si na spisku. Javićemo se.','ok'); }catch(e){}
  forma.addEventListener('submit',function(e){
    e.preventDefault();
    var k=polje.value.trim();
    if(!MEJL.test(k) && !INSTA.test(k)){ javi('Upiši ispravan mejl ili Instagram (npr. @ime).','greska'); polje.focus(); return; }
    dugme.disabled=true; javi('Šaljem…','');
    fetch('../../prijava',{method:'POST',headers:{'content-type':'application/json'},
      body:JSON.stringify({kontakt:k,adresa2:forma.adresa2.value})})
    .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})
    .then(function(x){
      if(x.ok){ javi(x.j.vec?'Već si na spisku. Javićemo se.':'Upisano. Javićemo se kad sledeći dosije bude spreman.','ok'); polje.value='';
        try{localStorage.setItem('dosijei_prijavljen','1');}catch(e){} }
      else javi(x.j.greska||'Nešto nije u redu. Probaj ponovo.','greska');
    })
    .catch(function(){ javi('Nema veze sa serverom. Probaj ponovo za minut.','greska'); })
    .then(function(){ dugme.disabled=false; });
  });
})();

/* porudžbina */
(function(){
  if(!document.getElementById('pforma')) return;
  var f=document.getElementById('pforma'), por=document.getElementById('pporuka'), d=document.getElementById('pposalji');
  function javi(t,v){por.textContent=t;por.className='poruka-forme '+v;}
  try{ var b=localStorage.getItem('dosijei_porudzbina'); if(b) javi('Vaša porudžbina br. '+b+' je primljena. Javićemo se telefonom pre slanja.','ok'); }catch(e){}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var p={ime:f.ime.value,telefon:f.telefon.value,ulica:f.ulica.value,mesto:f.mesto.value,kom:f.kom.value,mejl:f.mejl.value,napomena:f.napomena.value,adresa2:f.adresa2.value};
    if(p.ime.trim().length<3){javi('Upiši ime i prezime.','greska');f.ime.focus();return;}
    if(p.telefon.replace(/\D/g,'').length<8){javi('Upiši ispravan broj telefona (kurir zove pre dostave).','greska');f.telefon.focus();return;}
    if(p.ulica.trim().length<4){javi('Upiši ulicu i broj.','greska');f.ulica.focus();return;}
    if(p.mesto.trim().length<2){javi('Upiši mesto i poštanski broj.','greska');f.mesto.focus();return;}
    d.disabled=true; javi('Šaljem…','');
    fetch('../../porudzbina',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(p)})
    .then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});})
    .then(function(x){
      if(x.ok){ javi('Hvala! Porudžbina br. '+x.j.br+' je primljena. Javićemo se telefonom pre slanja.','ok'); f.reset();
        try{localStorage.setItem('dosijei_porudzbina',String(x.j.br));}catch(e){} }
      else javi(x.j.greska||'Nešto nije u redu. Probaj ponovo.','greska');
    })
    .catch(function(){ javi('Nema veze sa serverom. Probaj ponovo za minut.','greska'); })
    .then(function(){ d.disabled=false; });
  });
})();

/* meni: tamna pozadina posle prvog skrola */
(function(){
  var m=document.querySelector('.meni'); if(!m) return;
  function p(){ m.classList.toggle('pun', window.scrollY>40); }
  addEventListener('scroll',p,{passive:true}); p();
})();
