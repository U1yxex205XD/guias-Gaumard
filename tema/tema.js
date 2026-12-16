// Tema profesional: barra superior con marca, secciones, buscador y avance; en celular las secciones van abajo.
(function(){
  const cfg=window.TEMA||{};const wrap=document.querySelector('.wrap'),aside=document.querySelector('aside'),tabs=document.querySelector('.tabs'),busca=document.querySelector('.busca');
  if(!wrap||!tabs)return;
  const bar=document.createElement('header');bar.className='appbar';
  bar.innerHTML=`<a class="brand" href="../" aria-label="Volver a las guías de simuladores Gaumard"><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--accent)"/><path d="M16 8v16M8 16h16" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg><span><b>${cfg.nombre||document.title}</b><small>${cfg.sub||'Guía de estudio'}</small></span></a><span class="slot-tabs" style="display:contents"></span><span class="slot-busca" style="display:contents"></span><div class="avance" aria-live="polite"><span><em>Llevas </em><b id="av-n">0 de 0</b> fichas</span><i><u id="av-bar"></u></i></div>`;
  document.body.insertBefore(bar,wrap);
  const ICON={explorar:'<circle cx="12" cy="5" r="2.5"/><path d="M12 8v7M8 11h8M10 21l2-6 2 6"/>',casos:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',procesos:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    consulta:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13v2"/>',examen:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>'};
  tabs.querySelectorAll('[role=tab]').forEach(b=>{const k=b.id.replace('tab-','');const p=ICON[k]||ICON.explorar;
    b.insertAdjacentHTML('afterbegin',`<svg class="ti" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`);});
  const nav=document.createElement('nav');nav.className='tabs';nav.setAttribute('aria-label','Secciones');
  tabs.replaceWith(nav);[...tabs.childNodes].forEach(n=>nav.appendChild(n));nav.setAttribute('role','tablist');
  const mq=matchMedia('(max-width:900px)'),slotT=bar.querySelector('.slot-tabs'),slotB=bar.querySelector('.slot-busca'),card=document.getElementById('card');
  function place(){if(mq.matches){nav.classList.add('botnav');document.body.appendChild(nav);if(busca&&aside)aside.insertBefore(busca,card);}
    else{nav.classList.remove('botnav');bar.insertBefore(nav,slotT);if(busca)bar.insertBefore(busca,slotB);}}
  place();mq.addEventListener?mq.addEventListener('change',place):mq.addListener(place);
  function avance(){let n=0,t=cfg.total||0;try{n=JSON.parse(localStorage.getItem(cfg.clave)||'[]').length;}catch(e){}
    try{if(!t&&typeof FEAT!=='undefined')t=FEAT.length;}catch(e){}n=Math.min(n,t||n);
    document.getElementById('av-n').textContent=`${n} de ${t}`;document.getElementById('av-bar').style.width=(t?n/t*100:0)+'%';}
  avance();setInterval(avance,2500);addEventListener('storage',avance);
})();
