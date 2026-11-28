const RORDER={"夯爆了":0,"頂級":1,"人上人":2,"NPC":3};
const RCLASS={"夯爆了":"r-boom","頂級":"r-top","人上人":"r-human","NPC":"r-npc"};
const grid=document.getElementById('grid'),countEl=document.getElementById('count'),statsEl=document.getElementById('stats');
const q=document.getElementById('q'),fSeason=document.getElementById('fSeason'),fRating=document.getElementById('fRating'),sortEl=document.getElementById('sort');
const seasons=[...new Set(DATA.map(x=>x.season))];
seasons.forEach(s=>{const o=document.createElement('option');o.textContent=s;o.value=s;fSeason.appendChild(o)});
function stats(){
  const byR={};DATA.forEach(x=>byR[x.rating]=(byR[x.rating]||0)+1);
  statsEl.innerHTML=`<span class="stat">共 ${DATA.length} 項</span>`+Object.keys(RORDER).map(r=>`<span class="stat">${r} ${byR[r]||0}</span>`).join('');
}
function esc(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function render(){
  let list=DATA.filter(x=>(!q.value||x.title.includes(q.value.trim()))&&(!fSeason.value||x.season===fSeason.value)&&(!fRating.value||x.rating===fRating.value));
  if(sortEl.value==='rating')list.sort((a,b)=>RORDER[a.rating]-RORDER[b.rating]||a.title.localeCompare(b.title,'zh-Hant'));
  else if(sortEl.value==='title')list.sort((a,b)=>a.title.localeCompare(b.title,'zh-Hant'));
  else list.sort((a,b)=>seasons.indexOf(a.season)-seasons.indexOf(b.season)||RORDER[a.rating]-RORDER[b.rating]);
  countEl.textContent=`顯示 ${list.length} / ${DATA.length} 項`;
  grid.innerHTML=list.map(x=>`<article class="card"><div class="cover">${x.cover?`<img loading="lazy" src="${esc(x.cover)}" alt="${esc(x.title)} 封面" onerror="this.remove();this.parentNode.insertAdjacentHTML('beforeend','<div class=fallback>${esc(x.title)}</div>')">`:`<div class="fallback">${esc(x.title)}</div>`}</div><div class="meta"><div class="title">${esc(x.title)}</div><div class="row"><span class="season">${esc(x.season)}</span><span class="badge ${RCLASS[x.rating]}">${esc(x.rating)}</span></div>${x.source?`<a class="src" href="${esc(x.source)}" target="_blank" rel="noopener">封面來源</a>`:''}</div></article>`).join('')||'<p>沒有符合的項目。</p>';
}
[q,fSeason,fRating,sortEl].forEach(el=>el.addEventListener('input',render));
stats();render();
