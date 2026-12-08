/* =====================================================================
   Portfolio logic. You edit CONTENT and FEATURE SWITCHES in data.js.
   ===================================================================== */

const ICONS = {
  github:'<path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.46-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.34 9.34 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" fill="currentColor" stroke="none"/>',
  linkedin:'<path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" fill="currentColor" stroke="none"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  arrowUpRight:'<path d="M7 17 17 7M8 7h9v9"/>',
  chevronRight:'<path d="m9 6 6 6-6 6"/>',
  chevronDown:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  play:'<path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  palette:'<circle cx="13.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="17.5" cy="10.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="8.5" cy="7.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="6.5" cy="12.5" r="1.5" fill="currentColor" stroke="none"/><path d="M12 2a10 10 0 1 0 0 20c1.66 0 2-1.34 2-2 0-.5-.2-.96-.53-1.29-.32-.32-.47-.75-.47-1.21a1.5 1.5 0 0 1 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8z"/>',
  send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  database:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>',
  transform:'<path d="M4 8h13m0 0-3.5-3.5M17 8l-3.5 3.5"/><path d="M20 16H7m0 0 3.5-3.5M7 16l3.5 3.5"/>',
  shield:'<path d="M12 3l7 3v5.5c0 4.2-3 7.3-7 8.5-4-1.2-7-4.3-7-8.5V6z"/><path d="M9 12l2 2 4-4"/>',
  load:'<path d="M12 3v10m0 0 3.5-3.5M12 13 8.5 9.5"/><path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16"/>'
};
function icon(name, size){ const s=size||24; return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`; }
function esc(str){ return String(str==null?'':str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function fmt(v,f){ if(f==='compact'){ if(v>=1e6) return (v/1e6).toFixed(2).replace(/\.?0+$/,'')+'M'; if(v>=1e3) return Math.round(v/1e3)+'K'; return Math.round(v).toString(); } if(f==='pct1') return v.toFixed(1)+'%'; if(f==='pct0') return Math.round(v)+'%'; return Math.round(v).toLocaleString(); }
function pick(list){ return list[Math.floor(Math.random()*list.length)]; }

const D = PORTFOLIO;
const FEATURES = Object.assign({
  astronaut:true, fallingStars:true, game:true, fortuneCookie:true, moodSwitcher:true,
  secretChapter:true, secretMessageBox:true, sectionArrows:true, moonUnlocksChapter:true,
  astronautChallenge:true, dayNight:false, chatbot:true, log:true
}, D.features || {});

function header(eyebrow,title,intro){ return `<div class="reveal"><span class="eyebrow">${esc(eyebrow)}</span><h2 class="section-title">${esc(title)}</h2>${intro?`<p class="section-intro">${esc(intro)}</p>`:''}</div>`; }
function toast(msg){ const t=document.createElement('div'); t.className='toast'; t.textContent=msg; document.body.appendChild(t); requestAnimationFrame(()=>t.classList.add('show')); setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=>t.remove(),400); },2600); }

function buildNav(){
  const brand=document.getElementById('brand');
  if(D.logo){ brand.innerHTML=`<img class="brand-logo" src="${esc(D.logo)}" alt="${esc(D.name)}">`; brand.classList.add('brand-has-logo'); }
  else { brand.textContent=D.initials||(D.name?D.name[0]:'\u00b7'); }
  const links=[];
  if(D.about&&D.about.paragraphs&&D.about.paragraphs.length) links.push(['about','About']);
  if(D.skills&&D.skills.length) links.push(['skills','Skills']);
  if(D.projects&&D.projects.length) links.push(['work','Work']);
  if(D.experience&&D.experience.length) links.push(['experience','Experience']);
  if(FEATURES.log&&D.log) links.push(['log','Log']);
  if(FEATURES.game||(FEATURES.fortuneCookie&&D.fortunes&&D.fortunes.length)) links.push(['play','Play']);
  links.push(['contact','Contact']);
  document.getElementById('navLinks').innerHTML=links.map(l=>`<li><a class="nav-link" href="#${l[0]}" data-sec="${l[0]}">${l[1]}</a></li>`).join('');
  document.getElementById('navToggle').innerHTML=icon('menu',20);
}

function buildHero(){
  const s=D.social||{};
  const socials=[ s.github&&`<a href="${esc(s.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github',23)}</a>`,
    s.linkedin&&`<a href="${esc(s.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin',23)}</a>`,
    s.email&&`<a href="mailto:${esc(s.email)}" aria-label="Email">${icon('mail',23)}</a>` ].filter(Boolean).join('');
  const resumeBtn=D.resumeUrl?`<a href="${esc(D.resumeUrl)}" target="_blank" rel="noopener" class="btn btn-ghost">Resume ${icon('arrowUpRight',16)}</a>`:`<a href="#contact" class="btn btn-ghost">Get in touch</a>`;
  document.getElementById('top').innerHTML=`<div class="hero-inner">
    ${D.availability?`<p class="eyebrow-badge"><span class="pulse-dot"></span>${esc(D.availability)}</p>`:''}
    <h1 class="hero-name">${esc(D.name)}</h1><p class="hero-role">${esc(D.role)}</p><p class="hero-tagline">${esc(D.tagline)}</p>
    <div class="hero-cta"><a href="#work" class="btn btn-primary">View my work</a>${resumeBtn}</div>
    ${socials?`<div class="hero-social">${socials}</div>`:''}</div>
    <a href="#about" class="scroll-cue" aria-label="Scroll down">${icon('chevronDown',22)}</a>`;
}

function buildAbout(){
  const el=document.getElementById('about');
  if(!(D.about&&D.about.paragraphs&&D.about.paragraphs.length)){ el.remove(); return; }
  const hl=(D.about.highlights||[]).map(h=>`<div class="highlight reveal"><div class="highlight-value">${esc(h.value)}</div><div class="highlight-label">${esc(h.label)}</div></div>`).join('');
  el.innerHTML=`<div class="wrap"><div class="about-grid"><div class="about-text reveal"><span class="eyebrow">About</span><h2 class="section-title">A bit about me</h2>${D.about.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}</div>${hl?`<div class="highlights">${hl}</div>`:''}</div></div>`;
}
function buildSkills(){
  const el=document.getElementById('skills');
  if(!(D.skills&&D.skills.length)){ el.remove(); return; }
  const groups=D.skills.map(g=>`<div class="skill-group reveal"><h3>${esc(g.group)}</h3><div class="chips">${(g.items||[]).map(i=>`<span class="chip">${esc(i)}</span>`).join('')}</div></div>`).join('');
  el.innerHTML=`<div class="wrap">${header('Skills','What I work with','A toolkit built around resilient Hadoop infrastructure and dependable automation.')}<div class="skills-grid">${groups}</div></div>`;
}
function buildPipeline(){
  const el=document.getElementById('pipeline'); const p=D.pipeline;
  if(!(p&&p.stages&&p.stages.length)){ el.remove(); return; }
  el.innerHTML=`<div class="wrap">${header('Signature','The work, visualized','Instead of just listing skills — watch a validated data pipeline run.')}<div class="pipeline-shell reveal" id="pipelineShell"><div class="pipeline-launch" id="pipelineLaunch"><p>A live look at how data moves through extraction, transformation, and validation before it lands.</p><button class="btn btn-primary" id="runPipeline">${icon('play',17)} Run pipeline</button></div></div></div>`;
  document.getElementById('runPipeline').addEventListener('click',runPipeline);
}
function runPipeline(){
  const p=D.pipeline;
  const stages=p.stages.map((s,i)=>{ const conn=i<p.stages.length-1?`<div class="pconn"><span class="pdot" style="animation-delay:${(i*0.3).toFixed(1)}s"></span><span class="pdot" style="animation-delay:${(i*0.3+0.8).toFixed(1)}s"></span></div>`:''; return `<div class="pstage ${s.highlight?'hl':''}"><div class="pstage-icon">${icon(s.icon,26)}</div><div class="pstage-label">${esc(s.label)}</div><div class="pstage-sub">${esc(s.sub)}</div></div>${conn}`; }).join('');
  const metrics=p.metrics.map(m=>`<div class="pmetric"><div class="pmetric-label">${esc(m.label)}</div><div class="pmetric-value ${m.accent?'accent':''}" data-target="${m.value}" data-format="${m.format}">0</div></div>`).join('');
  document.getElementById('pipelineShell').innerHTML=`<div class="pipeline-viz"><div class="pv-head"><span class="pv-title">Banking data pipeline</span><span class="pv-badge"><span class="pv-live"></span>Live</span></div><div class="pipeline-flow">${stages}</div><div class="pmetrics">${metrics}</div><div class="pv-foot">${icon('clock',14)} Last run 8 min ago · next in 52 min</div></div>`;
  document.querySelectorAll('.pmetric-value').forEach(countUp);
}
function countUp(el){ const target=parseFloat(el.getAttribute('data-target')); const f=el.getAttribute('data-format'); const dur=1400; let start=null; function step(ts){ if(!start)start=ts; const prog=Math.min((ts-start)/dur,1); const eased=1-Math.pow(1-prog,3); el.textContent=fmt(target*eased,f); if(prog<1) requestAnimationFrame(step); else el.textContent=fmt(target,f); } requestAnimationFrame(step); }
function buildProjects(){
  const el=document.getElementById('work');
  if(!(D.projects&&D.projects.length)){ el.remove(); return; }
  const cards=D.projects.map(pr=>{ const tech=(pr.tech||[]).map(t=>`<span class="tech-pill">${esc(t)}</span>`).join(''); const link=pr.link?`<a href="${esc(pr.link)}" target="_blank" rel="noopener" class="project-link js-stop">View project ${icon('arrowUpRight',15)}</a>`:''; return `<article class="project reveal"><div class="project-top"><span class="project-tag">${esc(pr.tag)}</span><span class="project-toggle">${icon('chevronRight',20)}</span></div><h3>${esc(pr.title)}</h3><p class="project-summary">${esc(pr.summary)}</p><div class="project-detail"><div class="detail-block"><div class="detail-label">Problem</div><p>${esc(pr.problem)}</p></div><div class="detail-block"><div class="detail-label">Approach</div><p>${esc(pr.approach)}</p></div><div class="detail-block"><div class="detail-label">Result</div><p>${esc(pr.result)}</p></div>${tech?`<div class="project-tech">${tech}</div>`:''}${link}</div></article>`; }).join('');
  el.innerHTML=`<div class="wrap">${header('Work','Selected case studies','Click any card to see the problem, approach, and result.')}<div class="projects-grid">${cards}</div></div>`;
  el.querySelectorAll('.project').forEach(card=>{ card.addEventListener('click',e=>{ if(e.target.closest('.js-stop')) return; card.classList.toggle('open'); }); });
}
function buildExperience(){
  const el=document.getElementById('experience');
  if(!(D.experience&&D.experience.length)){ el.remove(); return; }
  const items=D.experience.map(x=>`<div class="tl-item reveal"><div class="tl-period">${esc(x.period)}</div><div class="tl-role">${esc(x.role)}</div><div class="tl-company">${esc(x.company)}</div><ul class="tl-points">${(x.points||[]).map(pt=>`<li>${esc(pt)}</li>`).join('')}</ul></div>`).join('');
  el.innerHTML=`<div class="wrap">${header('Experience','Where I\'ve worked','')}<div class="timeline">${items}</div></div>`;
}

/* =============================== CAPTAIN'S LOG =============================== */
function buildLog(){
  const el=document.getElementById('log');
  if(!FEATURES.log||!D.log){ if(el) el.remove(); return; }
  const posts=D.log.posts||[];
  let inner;
  if(!posts.length){ inner=`<div class="log-empty reveal"><div class="log-empty-icon">\ud83d\udce1</div><p>No transmissions yet — new posts, photos, and videos will land here soon.</p></div>`; }
  else { inner=`<div class="log-list">`+posts.map(logCard).join('')+`</div>`; }
  el.innerHTML=`<div class="wrap">${header(D.log.eyebrow||'Transmissions', D.log.heading||"Captain's Log", D.log.intro||'')}${inner}</div>`;
}
function logMedia(p){
  if(p.video){ const yt=String(p.video).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/); if(yt) return `<div class="log-video"><iframe src="https://www.youtube.com/embed/${yt[1]}" title="video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`; return `<video class="log-mediaEl" src="${esc(p.video)}" controls preload="metadata"></video>`; }
  if(p.image) return `<img class="log-mediaEl" src="${esc(p.image)}" alt="${esc(p.title||'')}" loading="lazy">`;
  return '';
}
function logCard(p){ const media=logMedia(p); return `<article class="log-post reveal">${media}<div class="log-body">${p.date?`<div class="log-date">${esc(p.date)}</div>`:''}${p.title?`<h3>${esc(p.title)}</h3>`:''}${p.body?`<p>${esc(p.body)}</p>`:''}</div></article>`; }

/* =============================== FUN & GAMES =============================== */
function buildPlay(){
  const el=document.getElementById('play');
  const hasGame=FEATURES.game;
  const hasFortune=FEATURES.fortuneCookie&&D.fortunes&&D.fortunes.length;
  if(!hasGame&&!hasFortune){ if(el) el.remove(); return; }
  const gameCard=hasGame?`<div class="play-card reveal"><h3>Tic-Tac-Toe</h3><p class="play-sub">Pick your mark and beat the machine. X always moves first.</p>
    <div class="ttt-controls">
      <div class="ttt-seg"><span class="ttt-seg-label">You</span><div class="ttt-choice" id="tttSym"><button data-sym="X">X</button><button data-sym="O">O</button></div></div>
      <div class="ttt-seg"><span class="ttt-seg-label">Level</span><div class="ttt-diff" id="tttDiff"><button data-diff="easy" class="on">Easy</button><button data-diff="hard">Hard</button></div></div>
    </div>
    <div class="ttt-board" id="tttBoard"></div><div class="ttt-msg" id="tttMsg">Your move.</div><button class="btn btn-ghost ttt-reset" id="tttReset">Restart</button></div>`:'';
  const fortuneCard=hasFortune?`<div class="play-card reveal"><h3>Digital Fortune Cookie</h3><p class="play-sub">A little something for your day.</p><div class="fortune"><div class="fortune-cookie" id="fortuneCookie" title="Crack it open" role="button" tabindex="0">\ud83e\udd60</div><p class="fortune-text" id="fortuneText"></p><p class="fortune-hint">tap the cookie for another</p></div></div>`:'';
  el.innerHTML=`<div class="wrap">${header('Take a break','Fun & Games','A couple of little things I built into the site for fun.')}<div class="play-grid ${(hasGame&&hasFortune)?'':'one'}">${gameCard}${fortuneCard}</div></div>`;
  if(hasGame) initGame();
  if(hasFortune) initFortune();
}

function initGame(){
  const boardEl=document.getElementById('tttBoard'), msgEl=document.getElementById('tttMsg'), diffEl=document.getElementById('tttDiff'), symEl=document.getElementById('tttSym'), resetBtn=document.getElementById('tttReset');
  const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  let board, over, busy=false, difficulty='easy';
  let playerSym=Math.random()<0.5?'X':'O';   // toggled for variety if the visitor doesn't choose
  let aiSym=other(playerSym);
  function other(s){ return s==='X'?'O':'X'; }
  function empties(b){ const e=[]; for(let i=0;i<9;i++) if(!b[i]) e.push(i); return e; }
  function winnerOf(b){ for(const line of LINES){ const a=line[0],c=line[1],d=line[2]; if(b[a]&&b[a]===b[c]&&b[a]===b[d]) return {who:b[a],line:line}; } return null; }
  function findWin(b,s){ for(const i of empties(b)){ b[i]=s; const w=winnerOf(b); b[i]=''; if(w&&w.who===s) return i; } return -1; }
  function minimax(b,ai,hu,turn,depth){
    const w=winnerOf(b); if(w) return { s: w.who===ai?10-depth:depth-10, i:-1 };
    if(empties(b).length===0) return { s:0, i:-1 };
    const max=(turn===ai); let best={ s:max?-1e9:1e9, i:-1 };
    for(const i of empties(b)){ b[i]=turn; const s=minimax(b,ai,hu,other(turn),depth+1).s; b[i]=''; if(max?s>best.s:s<best.s) best={s,i}; }
    return best;
  }
  function bestMove(b,ai,hu){ if(empties(b).length===9) return pick([0,2,6,8]); return minimax(b,ai,hu,ai,0).i; }
  function easyMove(b,ai,hu){
    const w=findWin(b,ai); if(w>=0) return w;                       // always take an obvious win
    if(Math.random()<0.20){ const bl=findWin(b,hu); if(bl>=0) return bl; }   // block only sometimes -> ~75% player win
    if(!b[4]&&Math.random()<0.6) return 4;                          // otherwise play with purpose
    const c=[0,2,6,8].filter(i=>!b[i]); if(c.length&&Math.random()<0.6) return pick(c);
    return pick(empties(b));
  }
  function hardMove(b,ai,hu){ if(Math.random()<0.008) return pick(empties(b)); return bestMove(b,ai,hu); }  // rare slip -> ~1% player win
  function aiMove(){ if(!empties(board).length) return; const idx=difficulty==='hard'?hardMove(board,aiSym,playerSym):easyMove(board,aiSym,playerSym); board[idx]=aiSym; }
  function render(winLine){ boardEl.innerHTML=board.map((v,i)=>{ const cls=v==='X'?'x':(v==='O'?'o':''); const filled=v?'filled':''; const win=winLine&&winLine.indexOf(i)>-1?'win':''; return `<button class="ttt-cell ${cls} ${filled} ${win}" data-i="${i}" aria-label="cell ${i+1}">${v?`<span class="mark">${v}</span>`:''}</button>`; }).join(''); }
  function endMsg(r){ if(r==='draw') return pick(D.game.drawPhrases); if(r===playerSym) return pick(D.game.winPhrases); return pick(D.game.losePhrases); }
  function finish(r){ over=true; busy=false; msgEl.textContent=endMsg(r); if(window.__lyricGame) window.__lyricGame(r==='draw'?'draw':(r===playerSym?'win':'loss')); }
  function afterMove(){ const w=winnerOf(board); if(w){ render(w.line); finish(w.who); return true; } if(empties(board).length===0){ render(); finish('draw'); return true; } return false; }
  function humanPlay(i){ if(over||busy||board[i]) return; board[i]=playerSym; render(); if(afterMove()) return; busy=true; msgEl.textContent='Thinking\u2026'; setTimeout(()=>{ aiMove(); if(!afterMove()){ render(); msgEl.textContent='Your move.'; } busy=false; },260); }
  function newGame(){ board=Array(9).fill(''); over=false; busy=false; aiSym=other(playerSym); render();
    if(playerSym!=='X'){ busy=true; msgEl.textContent='Thinking\u2026'; setTimeout(()=>{ aiMove(); render(); msgEl.textContent='Your move.'; busy=false; },260); }
    else { msgEl.textContent='Your move.'; } }
  function highlightSym(){ Array.prototype.forEach.call(symEl.children, b=> b.classList.toggle('on', b.dataset.sym===playerSym)); }
  boardEl.addEventListener('click', e=>{ const cell=e.target.closest('.ttt-cell'); if(!cell) return; humanPlay(parseInt(cell.dataset.i,10)); });
  diffEl.addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; difficulty=b.dataset.diff; Array.prototype.forEach.call(diffEl.children,c=>c.classList.toggle('on',c===b)); newGame(); });
  symEl.addEventListener('click', e=>{ const b=e.target.closest('button'); if(!b) return; playerSym=b.dataset.sym; highlightSym(); newGame(); });
  resetBtn.addEventListener('click', newGame);
  highlightSym(); newGame();
}

function initFortune(){
  const cookie=document.getElementById('fortuneCookie'), text=document.getElementById('fortuneText'), list=D.fortunes; let last=-1;
  function show(){ let i=Math.floor(Math.random()*list.length); if(list.length>1&&i===last) i=(i+1)%list.length; last=i; text.style.animation='none'; void text.offsetWidth; text.style.animation='pop .3s ease'; text.textContent=list[i]; }
  cookie.addEventListener('click',show);
  cookie.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); show(); } });
  show();
}

/* =============================== SECRET CHAPTER =============================== */
function buildSecret(){
  const el=document.getElementById('secret'); const sc=D.secretChapter;
  if(!FEATURES.secretChapter||!(sc&&sc.passions&&sc.passions.length)){ if(el) el.remove(); return; }
  const cards=sc.passions.map(p=>`<div class="passion reveal"><div class="passion-emoji">${esc(p.emoji)}</div><div><h3>${esc(p.title)}</h3><p>${esc(p.note)}</p></div></div>`).join('');
  const msgBox=FEATURES.secretMessageBox?`<div class="secret-msg reveal"><h3>Secret Message Box</h3><p class="sm-sub">${esc(sc.messagePrompt||'Leave a secret, a note, or just say hi — no name needed.')}</p><div class="sm-form"><textarea class="sm-input" id="smInput" maxlength="280" placeholder="Type your secret and send it into the stars..."></textarea><div class="sm-actions"><button class="btn btn-primary" id="smSend">${icon('send',16)} Send to the stars</button><span class="sm-confirm" id="smConfirm">${esc(sc.messageConfirm||'Your secret is safe among the stars. \u2728')}</span></div></div><div class="sm-wall"><div class="sm-wall-label">${icon('clock',14)} Secret wall</div><div class="sm-wall-msg" id="smWall"></div></div></div>`:'';
  el.innerHTML=`<div class="wrap">${header('Off the clock','Secret Chapter of Me', sc.intro||'')}<p class="secret-note">You found this by exploring all the way down. Welcome. \ud83c\udf19</p><div class="secret-grid">${cards}</div>${msgBox}</div>`;
  if(FEATURES.secretMessageBox) initSecretMessages();
}
function initSecretMessages(){
  const input=document.getElementById('smInput'), send=document.getElementById('smSend'), confirmEl=document.getElementById('smConfirm'), wall=document.getElementById('smWall');
  const seeds=(D.secretChapter&&D.secretChapter.wallSeeds)||[];
  function load(){ try{ return JSON.parse(localStorage.getItem('secretMessages')||'[]'); }catch(e){ return []; } }
  function save(a){ try{ localStorage.setItem('secretMessages',JSON.stringify(a)); }catch(e){} }
  let all=seeds.concat(load()), wi=0;
  function rotate(){ if(!all.length){ wall.textContent='Be the first to leave a secret.'; return; } wall.style.opacity='0'; setTimeout(()=>{ wall.textContent='\u201c'+all[wi%all.length]+'\u201d'; wall.style.opacity='1'; wi++; },300); }
  rotate(); setInterval(rotate,4500);
  function submit(){ const v=(input.value||'').trim(); if(!v) return; const mine=load(); mine.push(v); save(mine); all=seeds.concat(mine); input.value=''; confirmEl.classList.add('show'); setTimeout(()=>confirmEl.classList.remove('show'),3200); }
  send.addEventListener('click',submit);
  input.addEventListener('keydown',e=>{ if((e.metaKey||e.ctrlKey)&&e.key==='Enter'){ e.preventDefault(); submit(); } });
}
let SECRET_UNLOCKED=false;
function revealSecret(scrollTo){ const sec=document.getElementById('secret'); if(!sec) return; if(!SECRET_UNLOCKED){ SECRET_UNLOCKED=true; sec.classList.add('unlocked'); sec.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')); toast('\u2728 You found the Secret Chapter'); } if(scrollTo){ setTimeout(()=>sec.scrollIntoView({behavior:'smooth',block:'start'}),140); } }
function setupSecretGate(){ const sec=document.getElementById('secret'); if(!sec) return; function check(){ if(SECRET_UNLOCKED) return; if(window.scrollY+window.innerHeight>=document.body.offsetHeight-60){ revealSecret(false); window.removeEventListener('scroll',check); } } window.addEventListener('scroll',check,{passive:true}); setTimeout(check,700); }

/* =============================== MOOD SWITCHER =============================== */
function initMood(){
  const wrap=document.getElementById('mood'); const moods=(D.moods&&D.moods.length)?D.moods:null;
  if(!FEATURES.moodSwitcher||!moods||!wrap){ if(wrap) wrap.remove(); return; }
  const btn=document.getElementById('moodBtn'), panel=document.getElementById('moodPanel');
  btn.innerHTML=icon('palette',22);
  panel.innerHTML=`<div class="mood-title">Pick a mood</div>`+moods.map((m,i)=>`<button class="mood-opt" data-i="${i}"><span class="mood-swatch" style="background:linear-gradient(135deg, ${esc(m.accent)}, ${esc(m.accent2)})"></span>${esc(m.name)}</button>`).join('');
  function apply(m){ const r=document.documentElement.style; if(m.accent) r.setProperty('--accent',m.accent); if(m.accent2) r.setProperty('--accent-2',m.accent2); if(m.bg) r.setProperty('--bg',m.bg); try{ localStorage.setItem('portfolioMood',m.name); }catch(e){} }
  try{ const saved=localStorage.getItem('portfolioMood'); if(saved){ const m=moods.find(x=>x.name===saved); if(m) apply(m); } }catch(e){}
  btn.addEventListener('click',e=>{ e.stopPropagation(); panel.classList.toggle('open'); });
  panel.addEventListener('click',e=>{ const b=e.target.closest('.mood-opt'); if(!b) return; apply(moods[parseInt(b.dataset.i,10)]); panel.classList.remove('open'); });
  document.addEventListener('click',()=>panel.classList.remove('open'));
}

/* =============================== ASTRONAUT + MOON (v2) =============================== */
function initAstronaut(){
  const space=document.getElementById('astroSpace'); if(!space) return;
  const moon=document.getElementById('moon'), astro=document.getElementById('astro'), bubble=document.getElementById('astroBubble');
  if(!moon||!astro) return;
  const reduce=(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)||false;
  function W(){ return window.innerWidth; } function H(){ return window.innerHeight; }
  function MW(){ return moon.offsetWidth||54; } function MH(){ return moon.offsetHeight||54; }
  function AW(){ return astro.offsetWidth||92; } function AH(){ return astro.offsetHeight||144; }
  const margin=8, offX=-6, offY=110, BREAK=250, REATTACH=64, FLING=20;
  let m={ x:W()-MW()/2-46, y:120 }, a={ x:0, y:0 };
  a.x=m.x+offX; a.y=m.y+offY;
  let mv={x:0,y:0}, av={x:0,y:0}, drag=null, grab={x:0,y:0}, down={x:0,y:0}, broken=false, lastPt={x:0,y:0,t:0}, pv={x:0,y:0};
  function clampC(c,w,h){ c.x=Math.max(w/2+margin,Math.min(W()-w/2-margin,c.x)); c.y=Math.max(h/2+margin,Math.min(H()-h/2-margin,c.y)); }
  function place(el,c,w,h,rot){ el.style.transform=`translate(${(c.x-w/2).toFixed(1)}px, ${(c.y-h/2).toFixed(1)}px)`+(rot?` rotate(${rot.toFixed(1)}deg)`:''); }
  clampC(m,MW(),MH()); clampC(a,AW(),AH()); place(moon,m,MW(),MH()); place(astro,a,AW(),AH());
  function start(which,el){ return function(e){ drag=which; const c=which==='moon'?m:a; grab.x=e.clientX-c.x; grab.y=e.clientY-c.y; down.x=e.clientX; down.y=e.clientY; lastPt={x:e.clientX,y:e.clientY,t:Date.now()}; pv={x:0,y:0}; if(el.setPointerCapture){ try{ el.setPointerCapture(e.pointerId); }catch(err){} } el.classList.add('grabbing'); }; }
  function onMove(e){ if(!drag) return; const now=Date.now(), dt=Math.max(8,now-lastPt.t); pv.x=Math.max(-60,Math.min(60,(e.clientX-lastPt.x)/dt*16)); pv.y=Math.max(-60,Math.min(60,(e.clientY-lastPt.y)/dt*16)); lastPt={x:e.clientX,y:e.clientY,t:now}; const c=drag==='moon'?m:a; c.x=e.clientX-grab.x; c.y=e.clientY-grab.y; if(drag==='moon') clampC(m,MW(),MH()); else clampC(a,AW(),AH()); }
  function onUp(e){ if(!drag) return; const wasMoon=drag==='moon', el=wasMoon?moon:astro; el.classList.remove('grabbing'); if(el.releasePointerCapture){ try{ el.releasePointerCapture(e.pointerId); }catch(err){} } const speed=Math.hypot(pv.x,pv.y); const dist=Math.hypot(a.x-(m.x+offX),a.y-(m.y+offY)); if(wasMoon){ mv.x=pv.x; mv.y=pv.y; if(speed>FLING) setBroken(true); } else { av.x=pv.x; av.y=pv.y; if(speed>FLING||dist>BREAK) setBroken(true); } const clickDist=Math.hypot((e.clientX||down.x)-down.x,(e.clientY||down.y)-down.y); drag=null; if(clickDist<6){ if(wasMoon&&FEATURES.moonUnlocksChapter) revealSecret(true); else if(!wasMoon&&FEATURES.astronautChallenge&&document.getElementById('play')){ toast(pick(['Astronaut: think you can beat me? \ud83d\ude80','Astronaut: I challenge you to Tic-Tac-Toe! \ud83e\udd16'])); setTimeout(()=>{ const pl=document.getElementById('play'); if(pl) pl.scrollIntoView({behavior:'smooth',block:'start'}); },200); } } }
  function setBroken(v){ if(v===broken) return; broken=v; if(bubble) bubble.classList.toggle('show',v); if(v&&window.__lyricNotify) window.__lyricNotify('Commander, our astronaut drifted off! \ud83d\ude80 Guide him back near the moon to reconnect.','exclaim'); }
  moon.addEventListener('pointerdown',start('moon',moon));
  astro.addEventListener('pointerdown',start('astro',astro));
  window.addEventListener('pointermove',onMove);
  window.addEventListener('pointerup',onUp);
  window.addEventListener('pointercancel',onUp);
  window.addEventListener('resize',()=>{ clampC(m,MW(),MH()); clampC(a,AW(),AH()); });
  let t=0,lastStar=0;
  function frame(ts){
    t++;
    if(drag==='moon'){ mv.x=0; mv.y=0; } else { const wallX=(m.x<W()/2)?(MW()/2+margin):(W()-MW()/2-margin); mv.x+=(wallX-m.x)*0.012; if(!reduce) mv.y+=Math.sin(t*0.02)*0.25; mv.x*=0.9; mv.y*=0.9; m.x+=mv.x; m.y+=mv.y; clampC(m,MW(),MH()); }
    const tx=m.x+offX, ty=m.y+offY, dist=Math.hypot(a.x-tx,a.y-ty);
    if(!broken&&dist>BREAK) setBroken(true);
    if(broken&&dist<REATTACH) setBroken(false);
    if(drag==='astro'){ av.x=0; av.y=0; } else { const k=broken?0.0035:0.05, damp=broken?0.99:0.8; av.x+=(tx-a.x)*k; av.y+=(ty-a.y)*k; av.x*=damp; av.y*=damp; a.x+=av.x; a.y+=av.y; clampC(a,AW(),AH()); }
    const tilt=Math.max(-16,Math.min(16,av.x*2.2));
    place(moon,m,MW(),MH()); place(astro,a,AW(),AH(),tilt);
    if(bubble&&broken) bubble.style.transform=`translate(${(a.x-38).toFixed(0)}px, ${(a.y-AH()/2-30).toFixed(0)}px)`;
    if(FEATURES.fallingStars&&!reduce&&ts-lastStar>1500&&(Math.abs(av.x)+Math.abs(av.y)>0.35||Math.random()<0.25)){ lastStar=ts; dropStar(a.x+(Math.random()*20-10), a.y+AH()*0.15); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  function dropStar(x,y){ const s=document.createElement('span'); s.className='astro-star'; s.textContent='\u2726'; s.style.left=(x-6)+'px'; s.style.top=(y-6)+'px'; space.appendChild(s); setTimeout(()=>s.remove(),1400); }
}

/* =============================== LYRIC — anime space guide (rule-based) =============================== */
function mascotSVG(mood){
  const m=mood||'happy';
  let ex;
  if(m==='sad'){
    ex=`<path d="M35 46 L45 49" stroke="#4a3b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M65 46 L55 49" stroke="#4a3b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="40" cy="55" r="5.6" fill="#fff"/><circle cx="40" cy="56.6" r="3.7" fill="var(--accent)"/><circle cx="41.4" cy="55" r="1.2" fill="#fff"/><circle cx="60" cy="55" r="5.6" fill="#fff"/><circle cx="60" cy="56.6" r="3.7" fill="var(--accent)"/><circle cx="61.4" cy="55" r="1.2" fill="#fff"/><ellipse cx="35.5" cy="63" rx="1.8" ry="3" fill="#7fd3ff" opacity=".9"/><path d="M44 68 Q50 64 56 68" stroke="#d6607a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  } else if(m==='angry'){
    ex=`<path d="M34 47 L46 51" stroke="#4a3b6b" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M66 47 L54 51" stroke="#4a3b6b" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="40" cy="55" r="5.2" fill="#fff"/><circle cx="40" cy="55" r="3.6" fill="var(--accent)"/><circle cx="60" cy="55" r="5.2" fill="#fff"/><circle cx="60" cy="55" r="3.6" fill="var(--accent)"/><path d="M44 66 Q50 63.5 56 66" stroke="#d6607a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  } else if(m==='exclaim'){
    ex=`<path d="M34 43 Q40 40 46 43" stroke="#4a3b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M54 43 Q60 40 66 43" stroke="#4a3b6b" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="40" cy="53" r="7" fill="#fff"/><circle cx="40" cy="53.4" r="4.4" fill="var(--accent)"/><circle cx="41.8" cy="51.6" r="1.6" fill="#fff"/><circle cx="60" cy="53" r="7" fill="#fff"/><circle cx="60" cy="53.4" r="4.4" fill="var(--accent)"/><circle cx="61.8" cy="51.6" r="1.6" fill="#fff"/><ellipse cx="50" cy="66" rx="3.4" ry="4.4" fill="#c0506a"/>`;
  } else if(m==='neutral'){
    ex=`<circle cx="40" cy="53" r="6" fill="#fff"/><circle cx="40" cy="53" r="4.2" fill="var(--accent)"/><circle cx="41.6" cy="51.4" r="1.4" fill="#fff"/><circle cx="60" cy="53" r="6" fill="#fff"/><circle cx="60" cy="53" r="4.2" fill="var(--accent)"/><circle cx="61.6" cy="51.4" r="1.4" fill="#fff"/><path d="M45 64 Q50 66.5 55 64" stroke="#d6607a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  } else { // happy
    ex=`<path d="M33 54 Q39.5 47 46 54" stroke="#4a3b6b" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M54 54 Q60.5 47 67 54" stroke="#4a3b6b" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M43 63 Q50 70 57 63" stroke="#d6607a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="mascot mascot-${m}">`
    +`<path d="M17 58 Q10 20 50 13 Q90 20 83 58 Q86 72 78 84 L73 60 Q70 40 50 38 Q30 40 30 60 L22 84 Q14 72 17 58Z" fill="#6d5de0"/>`
    +`<ellipse cx="50" cy="53" rx="27" ry="28" fill="#ffe3d3"/>`
    +`<path d="M23 46 Q25 21 50 19 Q75 21 77 46 Q66 35 58 41 Q54 31 50 41 Q46 31 42 41 Q34 35 23 46Z" fill="#8b7cf6"/>`
    +`<g transform="translate(72,29)"><path d="M0 -6 L1.8 -1.9 L6.2 -1.9 L2.6 0.8 L4 5.4 L0 2.6 L-4 5.4 L-2.6 0.8 L-6.2 -1.9 L-1.8 -1.9 Z" fill="var(--accent-2)"/></g>`
    +`<ellipse cx="33" cy="61" rx="5.4" ry="3.4" fill="#ff9db0" opacity=".7"/><ellipse cx="67" cy="61" rx="5.4" ry="3.4" fill="#ff9db0" opacity=".7"/>`
    +ex+`</svg>`;
}

function buildLyric(){
  const root=document.getElementById('lyric');
  if(!FEATURES.chatbot||!root){ if(root) root.remove(); return; }
  const cfg=D.chatbot||{}; const name=cfg.name||'Lyric';
  root.innerHTML=`<button class="lyric-launcher" id="lyricLauncher" aria-label="Open ${esc(name)}"><span class="lyric-ava" id="lyricLauncherFace">${mascotSVG('happy')}</span><span class="lyric-ping"></span></button>
    <div class="lyric-tip" id="lyricTip"></div>
    <section class="lyric-panel" id="lyricPanel" aria-hidden="true">
      <header class="lyric-head"><span class="lyric-ava sm" id="lyricHeadFace">${mascotSVG('happy')}</span><div class="lyric-head-txt"><strong>${esc(name)}</strong><span>Mission guide</span></div><button class="lyric-close" id="lyricClose" aria-label="Close">${icon('close',18)}</button></header>
      <div class="lyric-msgs" id="lyricMsgs"></div>
      <div class="lyric-chips" id="lyricChips"></div>
      <div class="lyric-input"><input id="lyricText" type="text" placeholder="Ask me anything..." autocomplete="off" maxlength="200"><button id="lyricSend" aria-label="Send">${icon('send',18)}</button></div>
    </section>`;
  const launcher=document.getElementById('lyricLauncher'), panel=document.getElementById('lyricPanel'), closeBtn=document.getElementById('lyricClose'),
    msgs=document.getElementById('lyricMsgs'), chipsEl=document.getElementById('lyricChips'), input=document.getElementById('lyricText'),
    sendBtn=document.getElementById('lyricSend'), lFace=document.getElementById('lyricLauncherFace'), hFace=document.getElementById('lyricHeadFace'), tip=document.getElementById('lyricTip');
  let greeted=false, lastNotify=0;
  const CHIPS=['Show me the projects','Who built this?','Play a game','Tell me a space fact','Is this mobile-friendly?'];
  function renderChips(){ chipsEl.innerHTML=CHIPS.map(c=>`<button class="lyric-chip">${esc(c)}</button>`).join(''); }
  function setMood(m){ lFace.innerHTML=mascotSVG(m); hFace.innerHTML=mascotSVG(m); }
  function addMsg(who,text){ const el=document.createElement('div'); el.className='lyric-msg '+who; if(who==='bot') el.innerHTML=`<span class="lyric-msg-ava">${mascotSVG('happy')}</span><span class="lyric-bubble">${esc(text)}</span>`; else el.innerHTML=`<span class="lyric-bubble">${esc(text)}</span>`; msgs.appendChild(el); msgs.scrollTop=msgs.scrollHeight; }
  function botSay(reply){ addMsg('bot',reply.text); setMood(reply.mood||'happy'); if(reply.action&&reply.action.scrollTo){ const t=document.getElementById(reply.action.scrollTo); if(t){ setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'start'}),300); if(window.innerWidth<=600) setTimeout(close,600); } } }
  function handle(text){ text=(text||'').trim(); if(!text) return; addMsg('user',text); const reply=lyricReply(text); setTimeout(()=>botSay(reply),260); }
  function open(){ panel.classList.add('open'); panel.setAttribute('aria-hidden','false'); launcher.classList.add('hide'); tip.classList.remove('show'); if(!greeted){ greeted=true; renderChips(); setTimeout(()=>botSay({text:(cfg.greeting||('Welcome aboard, Commander! I\'m '+name+'. Want a tour, a game, or a space fact?')),mood:'happy'}),200); } setTimeout(()=>{ try{ input.focus(); }catch(e){} },360); }
  function close(){ panel.classList.remove('open'); panel.setAttribute('aria-hidden','true'); launcher.classList.remove('hide'); }
  launcher.addEventListener('click',open);
  closeBtn.addEventListener('click',close);
  sendBtn.addEventListener('click',()=>{ handle(input.value); input.value=''; });
  input.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); handle(input.value); input.value=''; } });
  chipsEl.addEventListener('click',e=>{ const b=e.target.closest('.lyric-chip'); if(!b) return; handle(b.textContent); });
  window.__lyricNotify=function(text,mood){ const now=Date.now(); if(now-lastNotify<20000) return; lastNotify=now; if(panel.classList.contains('open')) botSay({text:text,mood:mood||'exclaim'}); else { setMood(mood||'exclaim'); tip.textContent=text; tip.classList.add('show'); setTimeout(()=>tip.classList.remove('show'),6000); } };
  window.__lyricGame=function(result){ if(!panel.classList.contains('open')) return; if(result==='win') botSay({text:pick(['Victory! You outsmarted the machine. \ud83c\udf89','Stellar play, Commander! \ud83c\udf1f']),mood:'happy'}); else if(result==='loss') botSay({text:pick(['The machine takes this one. Rematch? \ud83e\udd16','So close! Try Hard mode... if you dare. \ud83d\ude0f']),mood:'angry'}); else botSay({text:'A draw! Evenly matched. \ud83e\udd1d',mood:'neutral'}); };
}

function lyricReply(raw){
  const t=(raw||'').toLowerCase(); const cfg=D.chatbot||{}; const owner=D.name||'the site owner';
  const facts=(cfg.spaceFacts&&cfg.spaceFacts.length)?cfg.spaceFacts:['Footprints on the Moon can last millions of years — there\'s no wind to erase them. \ud83c\udf19'];
  const has=(...w)=>w.some(x=>t.indexOf(x)>-1);
  if(/(^|\b)(hi|hey|hello|hiya|hola|howdy|sup)(\b|$)/.test(t)) return {text:`Hey there, Commander! \ud83d\udc4b I'm ${cfg.name||'Lyric'}. Ask me about the projects, try a game, or say "space fact".`,mood:'happy'};
  if(has('who are you','your name','what are you')) return {text:`I'm ${cfg.name||'Lyric'} — your space guide aboard this site. I can beam you to any section or keep you company. \ud83d\ude80`,mood:'happy'};
  if(has('who built','who made','who created','creator','the owner','about the dev','about bharath','site owner','about him')) return {text: cfg.resume ? cfg.resume : `This mission was engineered by ${owner} — someone who blends data and design into user-friendly experiences.`,mood:'happy'};
  if(has('skill','tech','stack','tools','language')) return {text:`${owner} works across data & analytics — SQL, Python, pipeline validation, and visualization. I'll take you to the Skills bay.`,mood:'happy',action:{scrollTo:'skills'}};
  if(has('project','work','portfolio','case stud')) return {text:`Beaming you to the Work section — tap any card for the problem, approach, and result. \ud83d\udef0\ufe0f`,mood:'happy',action:{scrollTo:'work'}};
  if(has('experience','career','where do you work','company','accenture','job')) return {text:`Here's the experience log. \ud83e\uddd1\u200d\ud83d\ude80`,mood:'happy',action:{scrollTo:'experience'}};
  if(has('contact','email','hire','reach','get in touch','connect')) return {text:`Let's get you to the contact dock — the fastest way to reach ${owner} is email. \ud83d\udce1`,mood:'happy',action:{scrollTo:'contact'}};
  if(has('resume','cv')) return {text: D.resumeUrl?`You can grab the full resume from the button up top, Commander.`:(cfg.resume||(owner+' works in data & analytics.')),mood:'happy'};
  if(has('tic','tac','toe','game','play','bored')) return {text:`Fancy a duel? \ud83c\udfae Tic-Tac-Toe awaits — Easy to warm up, Hard if you're brave. Beaming you over!`,mood:'happy',action:{scrollTo:'play'}};
  if(has('astronaut','moon','space guy','drift','rescue','float')) return {text:`Drag the moon and our astronaut follows by gravity — fling it and he'll break away shouting "Help me!" \ud83c\udf0c Guide him back near the moon to reconnect.`,mood:'exclaim'};
  if(has('mobile','phone','responsive','tablet','device')) return {text:`Yes, Commander — this site is fully mobile-friendly, optimized for every device in the fleet. \ud83d\udcf1`,mood:'happy'};
  if(has('log','blog','post','update','news','transmission')) return {text:`Check the Captain's Log for updates, photos, and videos. \ud83d\udcd3`,mood:'happy',action:{scrollTo:'log'}};
  if(has('fact','space','tell me something','cool','interesting')) return {text:pick(facts),mood:'exclaim'};
  if(has('thank','thanks','cheers')) return {text:`Anytime, Commander. \ud83c\udf1f I'm always on deck.`,mood:'happy'};
  if(has('bye','goodbye','see ya','exit','cya')) return {text:`Safe travels, Commander! \ud83d\udc4b Ping me anytime.`,mood:'happy'};
  if(has('help','what can you do','menu','option','command')) return {text:`I can guide you to Work, Skills, Experience, the Log, or Contact — challenge you to a game, share space facts, or tell you about ${owner}. What'll it be?`,mood:'happy'};
  return {text:pick([`I'm still charting that part of the galaxy \ud83c\udf20 — try asking about projects, skills, the game, or a space fact.`,`Not sure I caught that, Commander. Ask me to show the projects, play a game, or share a space fact!`]),mood:'neutral'};
}

/* =============================== SECTION ARROWS / DAY-NIGHT / REVEAL / NAV =============================== */
function addSectionCues(){
  if(!FEATURES.sectionArrows) return;
  const order=['about','skills','pipeline','work','experience','log','play','contact'];
  const ids=order.filter(id=>document.getElementById(id));
  for(let i=0;i<ids.length-1;i++){ const el=document.getElementById(ids[i]); const wrap=el.querySelector('.wrap')||el; const a=document.createElement('a'); a.className='section-cue'; a.href='#'+ids[i+1]; a.setAttribute('aria-label','Scroll to next section'); a.innerHTML=icon('chevronDown',24); wrap.appendChild(a); }
}
function applyDayNight(){ if(!FEATURES.dayNight) return; const moon=document.getElementById('moon'); if(!moon) return; const h=new Date().getHours(); moon.classList.toggle('sun', h>=6&&h<18); }
function setupReveal(){ const io=new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }); },{threshold:0.12,rootMargin:'0px 0px -40px 0px'}); document.querySelectorAll('.reveal').forEach(el=>io.observe(el)); }
function setupNav(){
  const nav=document.getElementById('nav'); const links=Array.prototype.slice.call(document.querySelectorAll('.nav-link')); const sections=links.map(l=>document.getElementById(l.dataset.sec)).filter(Boolean);
  function onScroll(){ nav.classList.toggle('scrolled',window.scrollY>10); let current=''; const y=window.scrollY+120; sections.forEach(sec=>{ if(sec.offsetTop<=y) current=sec.id; }); links.forEach(l=>l.classList.toggle('active',l.dataset.sec===current)); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  const toggle=document.getElementById('navToggle'), menu=document.getElementById('navLinks');
  toggle.addEventListener('click',()=>{ const open=menu.classList.toggle('open'); toggle.setAttribute('aria-expanded',open); toggle.innerHTML=icon(open?'close':'menu',20); });
  menu.addEventListener('click',e=>{ if(e.target.closest('.nav-link')){ menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.innerHTML=icon('menu',20); } });
}

/* =============================== CONTACT + FOOTER =============================== */
function buildContact(){
  const c=D.contact||{}, s=D.social||{};
  const socials=[ s.github&&`<a href="${esc(s.github)}" target="_blank" rel="noopener" aria-label="GitHub">${icon('github',21)}</a>`, s.linkedin&&`<a href="${esc(s.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin',21)}</a>`, (c.email||s.email)&&`<a href="mailto:${esc(c.email||s.email)}" aria-label="Email">${icon('mail',21)}</a>` ].filter(Boolean).join('');
  document.getElementById('contact').innerHTML=`<div class="wrap"><div class="reveal"><span class="eyebrow" style="justify-content:center">Contact</span><h2 class="section-title">${esc(c.heading||'Get in touch')}</h2><p class="contact-text">${esc(c.text||'')}</p>${(c.email||s.email)?`<a href="mailto:${esc(c.email||s.email)}" class="btn btn-primary">${icon('mail',17)} ${esc(c.email||s.email)}</a>`:''}${socials?`<div class="contact-social">${socials}</div>`:''}</div></div>`;
  document.getElementById('footerText').textContent=`\u00a9 ${new Date().getFullYear()} ${D.name} \u00b7 Built and deployed on GitHub Pages`;
}

/* =============================== INIT =============================== */
document.addEventListener('DOMContentLoaded',()=>{
  buildNav(); buildHero(); buildAbout(); buildSkills(); buildPipeline(); buildProjects(); buildExperience();
  buildLog(); buildPlay(); buildContact(); buildSecret();
  initMood(); addSectionCues(); applyDayNight(); buildLyric();
  if(FEATURES.astronaut) initAstronaut(); else { const sp=document.getElementById('astroSpace'); if(sp) sp.remove(); }
  setupSecretGate(); setupReveal(); setupNav();
});
