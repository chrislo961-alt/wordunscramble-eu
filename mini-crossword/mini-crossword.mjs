const DAY = 86400000;
export const SEASON_START = '2026-12-22';
const START = Date.parse(SEASON_START + 'T00:00:00Z');
const STORE_KEY = 'wordunscramble.mini-crossword.v1';
export const dateKey = (date = new Date()) => new Date(date).toISOString().slice(0, 10);
export const dayIndex = (date = new Date()) => { const ms = new Date(date).getTime(); return Number.isFinite(ms) ? Math.floor((Date.parse(dateKey(ms)+'T00:00:00Z')-START)/DAY) : NaN; };
export const scheduledDate = index => dateKey(START + index*DAY);
export const timeText = seconds => Math.floor(Math.max(0, seconds)/60)+':'+String(Math.max(0,seconds)%60).padStart(2,'0');
export const emptyState = () => ({letters:Array(25).fill(''), assisted:[], elapsed:0, started:false, complete:false, bonus:false});
export function isSolved(puzzle, letters) {
  return puzzle.rows.join('').split('').every((ch,i)=>ch==='#'||letters[i]===ch);
}
export function streakFor(records,today=dateKey()) {
  const wins=new Set(Object.entries(records).filter(([key,state])=>key.startsWith('daily:')&&state.complete).map(([key])=>key.slice(6)));
  let ms=Date.parse(today+'T00:00:00Z'), n=0;
  if (!wins.has(dateKey(ms))) ms-=DAY;
  while (wins.has(dateKey(ms))) { n++; ms-=DAY; }
  return n;
}
export function dailyBest(records) {
  return Object.entries(records).filter(([k,s])=>k.startsWith('daily:')&&s.complete&&s.assisted.length===0).map(([,s])=>s.elapsed).reduce((a,b)=>a===null?b:Math.min(a,b),null);
}
export function normalizeState(puzzle, raw) {
  const initial=emptyState();
  if (!raw||typeof raw!=='object')return initial;
  const grid=puzzle.rows.join('');
  initial.letters=initial.letters.map((_,i)=>grid[i]!=='#'&&/^[A-Z]$/.test(raw.letters?.[i]||'')?raw.letters[i]:'');
  initial.assisted=Array.isArray(raw.assisted)?[...new Set(raw.assisted.filter(i=>Number.isInteger(i)&&i>=0&&i<25&&grid[i]!=='#'))]:[];
  initial.elapsed=Number.isFinite(raw.elapsed)?Math.max(0,Math.floor(raw.elapsed)):0;
  initial.started=!!raw.started||initial.letters.some(Boolean);
  initial.complete=isSolved(puzzle,initial.letters);
  initial.bonus=initial.complete&&!!raw.bonus;
  return initial;
}
const el=id=>document.getElementById(id);
function launch(puzzles) {
  const daily=puzzles.filter(p=>p.mode==='daily'),practice=puzzles.filter(p=>p.mode==='practice');
  let records={};
  try { const parsed=JSON.parse(localStorage.getItem(STORE_KEY)||'{}'); if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))records=parsed; } catch {}
  // Validate persisted records from known puzzle keys; don't trust old/corrupt state.
  for(const key of Object.keys(records)){
    let item=null;
    if(key.startsWith('daily:'))item=daily[dayIndex(key.slice(6)+'T00:00:00Z')];
    else if(key.startsWith('practice:'))item=practice.find(p=>String(p.id)===key.slice(9));
    if(item)records[key]=normalizeState(item,records[key]);else delete records[key];
  }
  let mode='daily', current=null, key='', state=null, selected=0, dir='across', incorrect=new Set(), practiceCursor=0;
  let today=()=>dateKey(), lastDate=today(), available=()=>Math.min(daily.length-1,dayIndex());
  const grid=el('mini-grid'), loading=el('mini-loading'), message=el('mini-message');
  const labelDate=d=>new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
  const allEntries=()=>[...current.clues.across.map(c=>({...c,dir:'across'})),...current.clues.down.map(c=>({...c,dir:'down'}))];
  const entryAt=(pos,d=dir)=>current.clues[d].find(c=>c.cells.includes(pos));
  const activeEntry=()=>entryAt(selected);
  const markMessage=t=>{message.textContent=t;};
  function event(name,fields={}) {
    // Respect the site's analytics configuration; game works without analytics.
    if(typeof window.gtag==='function')window.gtag('event',name,{game:'mini_crossword',mode,...fields});
  }
  function save() {
    if(state&&key)records[key]=state;
    try{localStorage.setItem(STORE_KEY,JSON.stringify(records));}catch{}
  }
  function modeButtons() { for(const name of ['daily','practice','archive'])el('mode-'+name).setAttribute('aria-pressed',String(mode===name)); }
  function stats() {
    const best=dailyBest(records);
    el('mini-streak').textContent=String(streakFor(records,today()));
    el('mini-best').textContent=best===null?'—':timeText(best);
    el('mini-time').textContent=state?timeText(state.elapsed):'0:00';
  }
  function countdown(){
    const idx=dayIndex();
    if(idx<0){el('mini-next').textContent='Season opens '+labelDate(SEASON_START);return;}
    if(idx>=daily.length-1){el('mini-next').textContent='Season archive available';return;}
    if(mode!=='daily'){el('mini-next').textContent='';return;}
    const seconds=Math.max(0,Math.ceil((Date.parse(today()+'T00:00:00Z')+DAY-Date.now())/1000));
    const h=String(Math.floor(seconds/3600)).padStart(2,'0'),m=String(Math.floor(seconds/60)%60).padStart(2,'0'),s=String(seconds%60).padStart(2,'0');
    el('mini-next').textContent='Next puzzle in '+h+':'+m+':'+s;
  }
  function refreshArchive(){
    const sel=el('mini-archive');sel.replaceChildren();
    for(let i=available();i>=0;i--){
      const d=scheduledDate(i),o=document.createElement('option');
      o.value=d;o.textContent=labelDate(d)+(records['daily:'+d]?.complete?' · Solved':'');
      sel.append(o);
    }
    el('mode-archive').disabled=available()<0;
  }
  function openDaily(date=today(),asArchive=false){
    const idx=dayIndex(date+'T00:00:00Z');
    if(idx<0){openPractice();markMessage('The daily season has not started yet. Try a practice puzzle.');return;}
    if(idx>=daily.length){openDaily(scheduledDate(daily.length-1),true);markMessage('Season complete. Browse earlier daily puzzles or play practice.');return;}
    if(idx>available())return;
    mode=asArchive?'archive':'daily';
    open(daily[idx],'daily:'+date);
    if(asArchive){refreshArchive();el('mini-archive').value=date;}
    el('mini-date').textContent=labelDate(date)+' · Puzzle '+(idx+1);
    countdown();
  }
  function openPractice(newBoard=false){
    mode='practice';
    if(newBoard)practiceCursor=(practiceCursor+1)%practice.length;
    const p=practice[practiceCursor];
    if(newBoard){save();delete records['practice:'+p.id];state=null;key='';}
    open(p,'practice:'+p.id);
    el('mini-date').textContent='Practice puzzle '+(practiceCursor+1)+' of '+practice.length;
    el('mini-next').textContent='';
  }
  function open(p,k) {
    save();
    current=p;key=k;state=normalizeState(p,records[k]);incorrect=new Set();
    dir='across';selected=p.clues.across[0].cells[0];
    modeButtons();
    el('mini-archive-bar').hidden=mode!=='archive';
    el('mini-new-practice').hidden=mode!=='practice';
    loading.hidden=true;el('mini-board-area').hidden=false;
    renderGrid();renderClues();update();
    markMessage(state.complete?'Puzzle solved. Play the bonus or share your result.':'Select a clue or square to begin.');
    if(state.complete)showResult(false);else el('mini-result').hidden=true;
  }
  function renderGrid(){
    grid.replaceChildren();
    const starts=new Map(allEntries().map(c=>[c.cells[0],c.number]));
    [...current.rows.join('')].forEach((letter,i)=>{
      if(letter==='#'){const block=document.createElement('div');block.className='mini-block';block.setAttribute('aria-hidden','true');grid.append(block);return;}
      const b=document.createElement('button');b.type='button';b.className='mini-cell';b.dataset.cell=i;
      const number=starts.get(i);
      if(number){const n=document.createElement('span');n.className='mini-number';n.textContent=number;n.setAttribute('aria-hidden','true');b.append(n);}
      const l=document.createElement('span');l.className='mini-letter';b.append(l);
      b.addEventListener('click',()=>{if(state.complete)return;if(selected===i)dir=dir==='across'?'down':'across';selected=i;update();});grid.append(b);
    });
  }
  function renderClues() {
    for(const d of ['across','down']){
      const list=el('mini-'+d);list.replaceChildren();
      for(const clue of current.clues[d]){
        const li=document.createElement('li'),b=document.createElement('button');
        b.type='button';b.dataset.dir=d;b.dataset.num=clue.number;
        const num=document.createElement('span'),txt=document.createElement('span'),len=document.createElement('span');
        num.className='mini-entry-number';num.textContent=clue.number;txt.textContent=clue.clue;len.className='mini-entry-length';len.textContent='('+clue.cells.length+')';
        b.append(num,txt,len);b.setAttribute('aria-label',clue.number+' '+d+', '+clue.clue+', '+clue.cells.length+' letters');
        b.addEventListener('click',()=>selectEntry({...clue,dir:d},true));li.append(b);list.append(li);
      }
    }
  }
  function update(){
    if(!current)return;
    const entry=activeEntry(), solution=current.rows.join('');
    for(const b of grid.querySelectorAll('button')){
      const i=Number(b.dataset.cell), letter=state.letters[i];
      b.querySelector('.mini-letter').textContent=letter;
      b.classList.toggle('selected',!state.complete&&i===selected);
      b.classList.toggle('in-word',!state.complete&&entry.cells.includes(i));
      b.classList.toggle('incorrect',incorrect.has(i)&&!state.complete);
      b.classList.toggle('assisted',state.assisted.includes(i));
      b.classList.toggle('bonus-cell',state.complete&&current.bonus.cells.includes(i));
      b.tabIndex=i===selected?0:-1;
      b.disabled=state.complete;
      b.setAttribute('aria-label','Row '+(Math.floor(i/5)+1)+', column '+(i%5+1)+(letter?', '+letter:', empty')+(state.assisted.includes(i)?', revealed':'')+(state.complete&&current.bonus.cells.includes(i)?', bonus letter':''));
      b.setAttribute('aria-pressed',String(i===selected&&!state.complete));
    }
    el('mini-current-label').textContent=entry.number+' '+(dir==='across'?'Across':'Down')+' · '+entry.cells.length+' letters';
    el('mini-current-clue').textContent=entry.clue;
    for(const b of el('mini-board-area').querySelectorAll('[data-dir]')){
      const match=current.clues[b.dataset.dir].find(c=>c.number===Number(b.dataset.num));
      b.classList.toggle('active',!state.complete&&b.dataset.dir===dir&&match.number===entry.number);
      b.classList.toggle('filled',match.cells.every(i=>state.letters[i]));
      b.setAttribute('aria-pressed',String(!state.complete&&b.dataset.dir===dir&&match.number===entry.number));
    }
    el('mini-filled').textContent=state.letters.filter(Boolean).length+' / '+[...solution].filter(ch=>ch!=='#').length+' filled';
    el('mini-hints').textContent=state.assisted.length+' '+(state.assisted.length===1?'hint':'hints');
    for(const id of ['mini-check','mini-hint','mini-direction','mini-prev','mini-next-clue'])el(id).disabled=state.complete;
    for(const b of el('mini-keyboard').querySelectorAll('button'))b.disabled=state.complete;
    stats();
  }
  function focusCell(){grid.querySelector('[data-cell="'+selected+'"]')?.focus({preventScroll:true});}
  function selectEntry(entry,focus=false){
    if(state.complete)return;
    dir=entry.dir;selected=entry.cells.find(i=>!state.letters[i])??entry.cells[0];update();
    if(focus)focusCell();
  }
  function nextClue(delta=1){
    const entries=allEntries(),entry=activeEntry();
    const n=entries.findIndex(c=>c.dir===dir&&c.number===entry.number);
    selectEntry(entries[(n+delta+entries.length)%entries.length],true);
  }
  function start(){if(!state.started){state.started=true;event('game_start');}}
  function advance(){
    const e=activeEntry(),pos=e.cells.indexOf(selected);
    if(pos<e.cells.length-1){selected=e.cells[pos+1];return;}
    const entries=allEntries(),n=entries.findIndex(c=>c.dir===dir&&c.number===e.number);
    for(let j=1;j<=entries.length;j++){
      const c=entries[(n+j)%entries.length],blank=c.cells.find(i=>!state.letters[i]);
      if(blank!==undefined){dir=c.dir;selected=blank;return;}
    }
  }
  function typeLetter(letter){
    if(state.complete)return;
    start();incorrect.delete(selected);
    // A hinted square isn't locked: players can revise it, but the hint still counts.
    state.letters[selected]=letter;
    advance();update();save();
    if(isSolved(current,state.letters)){complete();return;}
    if(state.letters.filter(Boolean).length===current.rows.join('').replaceAll('#','').length)markMessage('Every square is filled. Check the board for any incorrect letters.');
    else markMessage('');
  }
  function backspace(){
    if(state.complete)return;
    if(!state.letters[selected]){
      const e=activeEntry(),idx=e.cells.indexOf(selected);
      if(idx>0)selected=e.cells[idx-1];
    }
    state.letters[selected]='';incorrect.delete(selected);update();save();markMessage('');
  }
  function move(keyName){
    const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[keyName];
    const horizontal=Math.abs(delta)===1;dir=horizontal?'across':'down';
    let p=selected+delta;
    while(p>=0&&p<25&&(!horizontal||Math.floor(p/5)===Math.floor(selected/5))){
      if(current.rows.join('')[p]!=='#'){selected=p;break;}p+=delta;
    }
    update();focusCell();
  }
  function check(){
    if(state.complete)return;
    incorrect=new Set(state.letters.flatMap((l,i)=>l&&l!==current.rows.join('')[i]?[i]:[]));
    if(incorrect.size)markMessage(incorrect.size+' '+(incorrect.size===1?'letter needs':'letters need')+' another look.');
    else if(state.letters.some(Boolean))markMessage('All entered letters fit so far.');
    else markMessage('Fill at least one square to check.');
    event('game_check',{incorrect:incorrect.size});update();
  }
  function hint(){
    if(state.complete)return;start();
    const i=selected;
    if(!state.assisted.includes(i))state.assisted.push(i);
    state.letters[i]=current.rows.join('')[i];incorrect.delete(i);
    event('game_hint');advance();update();save();
    if(isSolved(current,state.letters))complete();else markMessage('One letter revealed.');
  }
  function complete(){
    state.complete=true;incorrect.clear();save();update();refreshArchive();if(mode==='archive')el('mini-archive').value=key.slice(6);
    event('game_complete',{elapsed_seconds:state.elapsed,hints:state.assisted.length});showResult(true);
  }
  function showResult(scroll){
    el('mini-result').hidden=false;
    el('mini-result-text').textContent='Solved in '+timeText(state.elapsed)+' with '+state.assisted.length+' '+(state.assisted.length===1?'hint':'hints')+'.';
    el('mini-bonus-letters').replaceChildren(...current.bonus.cells.map(i=>{const span=document.createElement('span');span.textContent=current.rows.join('')[i];return span;}));
    el('mini-bonus-clue').textContent=current.bonus.clue+' ('+current.bonus.answer.length+')';
    el('mini-bonus-input').value=state.bonus?current.bonus.answer:'';
    el('mini-bonus-input').disabled=state.bonus;
    el('mini-bonus-form').querySelector('button').disabled=state.bonus;
    el('mini-bonus-message').textContent=state.bonus?'Bonus solved!':'';
    markMessage('Puzzle complete! Solve the bonus or share your result.');
    if(scroll)el('mini-result').scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  async function share(){
    if(!state.complete)return;
    const name=mode==='practice'?'Practice crossword':'Daily Mini Crossword #'+current.id;
    const text=name+' — '+timeText(state.elapsed)+' · '+state.assisted.length+' hints'+(state.bonus?' · Bonus ✓':'')+'\n'+current.rows.map(row=>[...row].map(c=>c==='#'?'⬛':'🟩').join('')).join('\n')+'\nhttps://wordunscramble.eu/mini-crossword/';
    try {
      if(navigator.share){await navigator.share({text});event('game_share');return;}
      if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);markMessage('Result copied!');event('game_share');return;}
    } catch(err){if(err?.name==='AbortError')return;}
    // A selectable result also works on browsers without clipboard permission.
    window.prompt('Copy your result',text);
  }
  function keyboardAction(keyName){
    if(!state||state.complete)return false;
    if(/^[a-zA-Z]$/.test(keyName))typeLetter(keyName.toUpperCase());
    else if(keyName==='Backspace'||keyName==='Delete')backspace();
    else if(keyName==='Enter')nextClue();
    else if(keyName===' '){dir=dir==='across'?'down':'across';update();}
    else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(keyName))move(keyName);
    else return false;
    return true;
  }
  const keyboard=el('mini-keyboard');
  for(const row of ['QWERTYUIOP'.split(''),'ASDFGHJKL'.split(''),['Backspace',...'ZXCVBNM'.split(''),'Enter']]){
    const div=document.createElement('div');div.className='mini-keyrow';
    for(const keyName of row){const b=document.createElement('button');b.type='button';b.dataset.key=keyName;b.textContent=keyName==='Backspace'?'⌫':keyName==='Enter'?'Next':keyName;b.setAttribute('aria-label',keyName==='Backspace'?'Delete letter':keyName==='Enter'?'Next clue':keyName);b.addEventListener('click',()=>{keyboardAction(keyName);});div.append(b);}keyboard.append(div);
  }
  document.addEventListener('keydown',e=>{
    if(!state||state.complete||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select')||e.target.closest('a'))return;
    const focus=e.target.closest('.mini-game');
    if(!focus&&e.target!==document.body)return;
    if(['Enter',' '].includes(e.key)&&e.target.matches('button')&&!e.target.closest('#mini-grid'))return;
    if(keyboardAction(e.key)){e.preventDefault();if(e.target.closest('#mini-grid'))focusCell();}
  });
  el('mode-daily').addEventListener('click',()=>openDaily());
  el('mode-practice').addEventListener('click',()=>openPractice());
  el('mode-archive').addEventListener('click',()=>{if(available()>=0)openDaily(scheduledDate(Math.max(0,available()-1)),true);});
  el('mini-archive').addEventListener('change',e=>openDaily(e.target.value,true));
  el('mini-new-practice').addEventListener('click',()=>openPractice(true));
  el('mini-play-more').addEventListener('click',()=>{openPractice(mode==='practice');grid.scrollIntoView({block:'center',behavior:'smooth'});});
  el('mini-prev').addEventListener('click',()=>nextClue(-1));
  el('mini-next-clue').addEventListener('click',()=>nextClue(1));
  el('mini-direction').addEventListener('click',()=>{dir=dir==='across'?'down':'across';update();focusCell();});
  el('mini-check').addEventListener('click',check);
  el('mini-hint').addEventListener('click',hint);
  el('mini-share').addEventListener('click',share);
  el('mini-bonus-form').addEventListener('submit',e=>{
    e.preventDefault();if(!state.complete||state.bonus)return;
    const answer=el('mini-bonus-input').value.trim().toUpperCase();
    if(answer!==current.bonus.answer){el('mini-bonus-message').textContent='Not quite. Use the highlighted letters and try again.';return;}
    state.bonus=true;save();showResult(false);event('game_bonus_complete');
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});
  window.addEventListener('pagehide',save);
  refreshArchive();openDaily();
  setInterval(()=>{
    if(lastDate!==today()){lastDate=today();refreshArchive();if(mode==='daily')openDaily();}
    if(state?.started&&!state.complete&&!document.hidden){state.elapsed++;el('mini-time').textContent=timeText(state.elapsed);if(state.elapsed%5===0)save();}
    countdown();
  },1000);
}
if(typeof document!=='undefined'){
  fetch('/mini-crossword/puzzles.json?v=1').then(r=>{if(!r.ok)throw Error('Puzzle data unavailable');return r.json();}).then(data=>{
    if(!Array.isArray(data)||!data.some(p=>p.mode==='daily')||!data.some(p=>p.mode==='practice'))throw Error('Invalid puzzle data');
    launch(data);
  }).catch(()=>{el('mini-loading').textContent='The crossword could not load. Refresh the page to try again.';});
}
