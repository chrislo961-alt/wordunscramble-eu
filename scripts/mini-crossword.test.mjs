import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateKey, dayIndex, scheduledDate, emptyState, isSolved, normalizeState, streakFor, dailyBest, timeText, SEASON_START } from '../mini-crossword/mini-crossword.mjs';

const puzzles=JSON.parse(readFileSync(new URL('../mini-crossword/puzzles.json',import.meta.url)));
test('60 daily and 12 distinct practice puzzles',()=>{
  assert.equal(puzzles.length,72);
  assert.equal(puzzles.filter(p=>p.mode==='daily').length,60);
  assert.equal(puzzles.filter(p=>p.mode==='practice').length,12);
  assert.equal(new Set(puzzles.map(p=>p.rows.join(''))).size,72);
  assert.equal(new Set(puzzles.map(p=>p.id)).size,72);
});
test('every board and clue is connected, fully crossed, numbered and consistent with its solution',()=>{
  for(const p of puzzles){
    const board=p.rows.join('');
    assert.equal(p.rows.length,5);assert(p.rows.every(r=>/^[A-Z#]{5}$/.test(r)));
    assert.equal(board.length,25);
    assert(board.includes('#'));
    assert.equal(p.clues.across.length,5);assert.equal(p.clues.down.length,5);
    const open=[...board].flatMap((x,i)=>x==='#'?[]:[i]);
    const covered=new Map(open.map(i=>[i,0]));
    const all=[...p.clues.across,...p.clues.down];
    assert.equal(new Set(all.map(c=>c.answer)).size,all.length);
    const expectedStarts=[...new Set(all.map(c=>c.cells[0]))].sort((a,b)=>a-b);
    for(const direction of ['across','down']){
      const seen=new Set();
      for(const clue of p.clues[direction]){
        assert(clue.clue.length>=4);
        assert(clue.cells.length>=3&&clue.cells.length<=5);
        assert.equal(clue.number,expectedStarts.indexOf(clue.cells[0])+1);
        assert.equal(clue.cells.map(i=>board[i]).join(''),clue.answer);
        const delta=direction==='across'?1:5;
        clue.cells.forEach((i,n)=>{
          assert(covered.has(i));assert(!seen.has(i));seen.add(i);
          covered.set(i,covered.get(i)+1);
          if(n>0){assert.equal(i-clue.cells[n-1],delta);if(direction==='across')assert.equal(Math.floor(i/5),Math.floor(clue.cells[0]/5));}
        });
      }
      assert.equal(seen.size,open.length);
    }
    assert([...covered.values()].every(n=>n===2));
    const visited=new Set([open[0]]),queue=[open[0]];
    while(queue.length){const i=queue.shift(),r=Math.floor(i/5),c=i%5;for(const j of [r>0?i-5:-1,r<4?i+5:-1,c>0?i-1:-1,c<4?i+1:-1])if(covered.has(j)&&!visited.has(j)){visited.add(j);queue.push(j);}}
    assert.equal(visited.size,open.length);
    assert.equal(p.bonus.cells.length,p.bonus.answer.length);
    assert.equal(new Set(p.bonus.cells).size,p.bonus.cells.length);
    assert.equal(p.bonus.cells.map(i=>board[i]).sort().join(''),[...p.bonus.answer].sort().join(''));
    assert(!all.some(c=>c.answer===p.bonus.answer));
    assert(isSolved(p,[...board].map(x=>x==='#'?'':x)));
    assert(!isSolved(p,emptyState().letters));
  }
});
test('no two puzzles reuse more than four of ten answers',()=>{
 for(let i=0;i<puzzles.length;i++)for(let j=0;j<i;j++){
  const a=new Set(Object.values(puzzles[i].clues).flat().map(x=>x.answer));
  const b=Object.values(puzzles[j].clues).flat().map(x=>x.answer);
  assert(b.filter(w=>a.has(w)).length<=4);
 }
});
test('UTC calendar and archive dates stay deterministic',()=>{
 assert.equal(SEASON_START,'2026-12-22');
 assert.equal(dayIndex(new Date('2026-12-22T23:59:59Z')),0);
 assert.equal(dayIndex(new Date('2026-12-23T00:00:00Z')),1);
 assert.equal(dayIndex('invalid'),NaN);
 assert.equal(scheduledDate(59),'2027-02-19');
 assert.equal(dateKey(new Date('2026-12-23T01:00:00+02:00')),'2026-12-22');
});
test('streak and best daily time exclude practice and assisted runs from best',()=>{
 const records={'daily:2026-12-22':{complete:true,assisted:[],elapsed:98},'daily:2026-12-23':{complete:true,assisted:[2],elapsed:30},'practice:61':{complete:true,assisted:[],elapsed:4}};
 assert.equal(streakFor(records,'2026-12-24'),2);
 assert.equal(streakFor(records,'2026-12-25'),0);
 assert.equal(dailyBest(records),98);
 assert.equal(dailyBest({'practice:61':records['practice:61']}),null);
 assert.equal(timeText(75),'1:15');
});
test('saved progress is validated, invalid letters and hint positions are discarded, completion and bonus are guarded',()=>{
 const p=puzzles[0],grid=p.rows.join(''),idx=[...grid].findIndex(x=>x!=='#');
 const raw={letters:[...grid].map(x=>x==='#'?'A':x),assisted:[idx,idx,-1,100],elapsed:81.9,started:true,complete:true,bonus:true};
 const state=normalizeState(p,raw);
 assert(state.complete&&state.bonus);assert.equal(state.elapsed,81);assert.deepEqual(state.assisted,[idx]);
 raw.letters[idx]='!';const invalid=normalizeState(p,raw);assert(!invalid.complete&&!invalid.bonus);assert.equal(invalid.letters[idx],'');
});
