/* Barre « Devis gratuit » fixée en bas de l'écran sur mobile.
   Elle s'efface quand un formulaire de devis est déjà à l'écran, pour ne pas le masquer. */
(function(){
  if(window.innerWidth>860 && !matchMedia('(pointer:coarse)').matches) return;
  var surAccueil=!!document.getElementById('devis');
  var cible=document.getElementById('demande-devis')?'#demande-devis':(surAccueil?'#devis':'index.html#devis');
  var st=document.createElement('style');
  st.textContent='.cta-mob{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:80;display:flex;gap:8px;'
    +'transition:transform .25s ease,opacity .25s ease;font-family:var(--font-body,system-ui,sans-serif)}'
    +'.cta-mob a{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;min-height:50px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;box-shadow:0 12px 30px -10px rgba(0,0,0,.45)}'
    +'.cta-mob .tel{flex:0 0 auto;padding:0 18px;background:#fff;color:#0B1120;border:1px solid #E4E0D8}'
    +'.cta-mob .dev{background:#FF5A1F;color:#fff;border:1px solid #FF5A1F}'
    +'.cta-mob.off{transform:translateY(140%);opacity:0;pointer-events:none}'
    +'@media(min-width:861px){.cta-mob{display:none}}'
    +'body{padding-bottom:76px}';
  document.head.appendChild(st);
  var b=document.createElement('div'); b.className='cta-mob'; b.setAttribute('role','navigation'); b.setAttribute('aria-label','Demander un devis');
  b.innerHTML='<a class="tel" href="tel:+33618137645" aria-label="Appeler BETTHER">'
    +'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>Appeler</a>'
    +'<a class="dev" href="'+cible+'">Devis gratuit sous 24&nbsp;h</a>';
  document.body.appendChild(b);
  var zones=document.querySelectorAll('#devis, #demande-devis, .form-rapide, #ccForm, form'); if(!('IntersectionObserver' in window)||!zones.length) return;
  var vus=new Set();
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting) vus.add(e.target); else vus.delete(e.target); });
    b.classList.toggle('off', vus.size>0);
  },{threshold:0.15});
  Array.prototype.forEach.call(zones,function(z){ io.observe(z); });
})();
