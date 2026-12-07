// Per-game share pages: OG tags for previews, then JS redirect to the live game (not the boxed player).
const fs=require('fs');global.window={};eval(fs.readFileSync(__dirname+'/../games.js','utf8'));
const B=window.SITE.base,esc=s=>s.replace(/"/g,'&quot;');
for(const g of window.GAMES){
  fs.mkdirSync(__dirname+'/../g/'+g.id,{recursive:true});
  const t=`${g.name} – Play free on Arcadia`,d=`${g.tagline} ${g.desc}`;
  fs.writeFileSync(__dirname+`/../g/${g.id}/index.html`,`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(d)}"><meta name="theme-color" content="#07090f">
<link rel="icon" href="../../favicon.svg" type="image/svg+xml"><link rel="canonical" href="${g.url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Arcadia"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(g.tagline)}">
<meta property="og:url" content="${B}g/${g.id}/"><meta property="og:image" content="${B}img/${g.id}-og.jpg"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t)}"><meta name="twitter:description" content="${esc(g.tagline)}"><meta name="twitter:image" content="${B}img/${g.id}-og.jpg">
<meta http-equiv="refresh" content="0;url=${g.url}"><script>location.replace(${JSON.stringify(g.url)})</script></head>
<body style="background:#07090f;color:#eef1f7;font-family:sans-serif;padding:30px;text-align:center"><p>Opening ${esc(g.name)}…</p><p><a href="${g.url}" style="color:#7aa2ff">Play ${esc(g.name)}</a></p></body></html>`);
}
console.log('ok',window.GAMES.length);
