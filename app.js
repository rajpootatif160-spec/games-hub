(function(){
const G=window.GAMES, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12-7.4a1 1 0 0 0 0-1.7l-12-7.4A1 1 0 0 0 7 4.6z"/></svg>';
const img=(g,n,sm)=>`img/${g.id}-${n}${sm?'-sm':''}.webp`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const isMP=g=>g.modes.includes('Multiplayer');
const href=g=>`play.html?g=${g.id}`;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

function card(g,i){
  const c=document.createElement('a');c.className='card';c.href=href(g);c.style.setProperty('--c',g.accent);c.style.animationDelay=Math.min(i,10)*55+'ms';
  c.dataset.id=g.id;c.setAttribute('aria-label','Play '+g.name);
  c.innerHTML=`<div class="thumb"><img class="on" src="${img(g,1,1)}" alt="${esc(g.name)} gameplay screenshot" width="640" height="360" loading="lazy" decoding="async">
   <span class="glasstag g">${esc(g.genres[0])}</span>${isMP(g)?'<span class="glasstag mp">Multiplayer</span>':''}
   <span class="prog">${Array.from({length:g.shots},(_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</span><span class="playfab">${PLAY}</span></div>
   <div class="cbody"><h3>${esc(g.name)}</h3><p>${esc(g.desc)}</p>
   <div class="cmeta"><div class="tags">${g.genres.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div><span class="plat">${esc(g.platform)}</span></div></div>`;
  // video-like preview: cycle screenshots on hover
  const th=$('.thumb',c);let timer,k=0,built=false;
  const show=n=>{k=n;$$('.thumb img',c).forEach((im,j)=>im.classList.toggle('on',j===n));$$('.prog i',c).forEach((p,j)=>p.classList.toggle('on',j<=n))};
  const start=()=>{if(reduce||!matchMedia('(hover:hover)').matches)return;
    if(!built){built=true;for(let n=2;n<=g.shots;n++){const im=new Image();im.src=img(g,n,1);im.alt='';im.decoding='async';th.insertBefore(im,$('.glasstag',th))}}
    clearInterval(timer);timer=setInterval(()=>{const m=$$('.thumb img',c).length;show((k+1)%m)},1100)};
  const stop=()=>{clearInterval(timer);show(0)};
  c.addEventListener('mouseenter',()=>{setTimeout(()=>{if(c.matches(':hover'))start()},120)});c.addEventListener('mouseleave',stop);
  c.addEventListener('focus',start);c.addEventListener('blur',stop);
  return c}
window.ArcadiaCard=card;

/* ---------- home ---------- */
const home=$('#grid');
if(home){
  // hero
  const feat=G.filter(g=>g.featured),hero=$('#hero'),slides=$('#slides'),picker=$('#picker'),dots=$('#dots');
  const DUR=7000;let cur=0,timer,start=0,left=DUR;
  feat.forEach((g,i)=>{
    const s=document.createElement('div');s.className='slide'+(i?'':' on');s.setAttribute('aria-hidden',i?'true':'false');
    s.innerHTML=`<img class="bg" src="${img(g,1)}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async" width="1280" height="720">
     <div class="copy"><span class="eyebrow"><i></i>Featured</span><h2>${esc(g.name)}</h2><p class="tl">${esc(g.tagline)}</p>
     <div class="tags">${g.genres.concat(g.modes).map(t=>`<span class="tag${t==='Multiplayer'?' mp':''}">${esc(t)}</span>`).join('')}</div>
     <div class="actions"><a class="btn primary" href="${href(g)}">${PLAY}Play now</a><a class="btn glass" href="#games" data-more>Browse all games</a></div></div>`;
    slides.appendChild(s);
    const p=document.createElement('button');p.className='pick'+(i?'':' on');p.type='button';p.setAttribute('aria-label','Show '+g.name);
    p.innerHTML=`<img src="${img(g,1,1)}" alt="" loading="lazy" width="84" height="48"><div><b>${esc(g.name)}</b><span>${esc(g.genres[0])}${isMP(g)?' · Multiplayer':''}</span></div><i class="bar"></i>`;
    p.onclick=()=>go(i,true);picker.appendChild(p);
    const d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Slide '+(i+1));if(!i)d.className='on';d.onclick=()=>go(i,true);dots.appendChild(d)});
  const S=$$('.slide',slides),P=$$('.pick',picker),D=$$('button',dots);
  function go(i,manual){cur=(i+feat.length)%feat.length;S.forEach((s,j)=>{s.classList.toggle('on',j===cur);s.setAttribute('aria-hidden',j===cur?'false':'true')});
    D.forEach((d,j)=>d.classList.toggle('on',j===cur));
    P.forEach((p,j)=>{p.classList.remove('on');if(j===cur){void p.offsetWidth;p.classList.add('on');p.style.setProperty('--dur',DUR+'ms')}});
    const nx=S[cur].querySelector('img.bg');nx&&nx.removeAttribute('loading');
    schedule(DUR)}
  function schedule(ms){clearTimeout(timer);left=ms;start=Date.now();if(!reduce)timer=setTimeout(()=>go(cur+1),ms)}
  hero.addEventListener('mouseenter',()=>{clearTimeout(timer);left=Math.max(500,left-(Date.now()-start));hero.classList.add('paused')});
  hero.addEventListener('mouseleave',()=>{hero.classList.remove('paused');schedule(left)});
  let tx=null;hero.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
  hero.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>45)go(cur+(dx<0?1:-1),true);tx=null});
  hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1,true);if(e.key==='ArrowLeft')go(cur-1,true)});
  document.addEventListener('visibilitychange',()=>{document.hidden?clearTimeout(timer):schedule(DUR)});
  schedule(DUR);P[0].style.setProperty('--dur',DUR+'ms');

  // filters
  const FILTERS=['All','Action','Board','Puzzle','Arcade','Multiplayer'];
  const match=(g,f)=>f==='All'||g.genres.includes(f)||g.modes.includes(f);
  const chips=$('#chips'),q=$('#q'),empty=$('#empty'),count=$('#count');let f='All';
  FILTERS.forEach(n=>{const b=document.createElement('button');b.type='button';b.className='chip'+(n==='All'?' on':'');b.dataset.f=n;
    b.innerHTML=`${n}<em>${G.filter(g=>match(g,n)).length}</em>`;b.onclick=()=>{f=n;$$('.chip',chips).forEach(x=>x.classList.toggle('on',x===b));render()};chips.appendChild(b)});
  const cards=G.map((g,i)=>card(g,i));cards.forEach(c=>home.appendChild(c));
  function render(){const t=q.value.trim().toLowerCase();let n=0;
    G.forEach((g,i)=>{const hay=(g.name+' '+g.desc+' '+g.tagline+' '+g.genres.join(' ')+' '+g.modes.join(' ')).toLowerCase();
      const ok=match(g,f)&&(!t||hay.includes(t));cards[i].style.display=ok?'':'none';if(ok){n++;cards[i].style.animation='none';void cards[i].offsetWidth;cards[i].style.animation='rise .45s both';cards[i].style.animationDelay=n*40+'ms'}});
    empty.style.display=n?'none':'block';count.textContent=n+(n===1?' game':' games')}
  q.addEventListener('input',render);render();
  document.addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==q&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();q.focus()}if(e.key==='Escape'&&document.activeElement===q){q.value='';render();q.blur()}});
  $('#statn').textContent=G.length;
}

/* ---------- play ---------- */
const stage=$('#stage');
if(stage){
  const id=new URLSearchParams(location.search).get('g'),g=G.find(x=>x.id===id);
  if(!g){location.replace('./')}else{
    document.title=`${g.name} – Play free in your browser | Arcadia`;
    $('meta[name=description]').content=g.tagline+' '+g.desc;
    const share=location.origin+location.pathname.replace(/play\.html$/,'')+'g/'+g.id+'/';
    $('#t').textContent=g.name;
    $('#tags').innerHTML=g.genres.concat(g.modes).map(t=>`<span class="tag${t==='Multiplayer'?' mp':''}">${esc(t)}</span>`).join('');
    $('#ld').innerHTML=`<img src="${img(g,1,1)}" alt=""><div class="spin"></div><b>Loading ${esc(g.name)}…</b><a id="slow" href="${g.url}" target="_blank" rel="noopener">Taking long? Open in a new tab ↗</a>`;
    $('#nt').href=g.url;$('#about').textContent=g.desc;$('#how').textContent=g.controls;
    $('#meta').innerHTML=[['Genre',g.genres.join(', ')],['Mode',g.modes.join(' · ')],['Platform',g.platform],['Price','Free · no install']].map(([k,v])=>`<div class="kv"><span>${k}</span><b>${esc(v)}</b></div>`).join('');
    const f=$('#f');f.setAttribute('title',g.name);f.setAttribute('allow','fullscreen; autoplay; clipboard-write; gamepad; accelerometer; gyroscope; microphone; camera');
    const slow=setTimeout(()=>$('#slow').classList.add('show'),7000);
    f.addEventListener('load',()=>{clearTimeout(slow);$('#ld').classList.add('off')},{once:true});
    f.src=g.url;
    $('#rl').onclick=()=>{$('#ld').classList.remove('off');f.src=g.url;f.addEventListener('load',()=>$('#ld').classList.add('off'),{once:true})};
    // fullscreen (with iOS fallback)
    const fsEl=document.fullscreenElement!==undefined;
    const enter=()=>{if(stage.requestFullscreen)stage.requestFullscreen().catch(()=>stage.classList.add('pfs'));else if(stage.webkitRequestFullscreen)stage.webkitRequestFullscreen();else stage.classList.add('pfs')};
    const exit=()=>{stage.classList.remove('pfs');if(document.fullscreenElement)document.exitFullscreen()};
    $('#fs').onclick=()=>{(document.fullscreenElement||stage.classList.contains('pfs'))?exit():enter()};
    $('#xfs').onclick=exit;
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('pfs'))exit()});
    const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2000)};
    $('#sh').onclick=async()=>{try{if(navigator.share){await navigator.share({title:g.name+' on Arcadia',text:g.tagline,url:share})}else{await navigator.clipboard.writeText(share);toast('Link copied')}}catch(e){}};
    // more games
    const row=$('#row');G.filter(x=>x.id!==g.id).forEach((x,i)=>row.appendChild(card(x,i)));
  }
}
})();
