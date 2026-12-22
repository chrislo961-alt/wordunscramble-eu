#!/usr/bin/env python3
"""Build original 5x5 mini crosswords from our own clue bank, deterministically."""
from collections import Counter, defaultdict
from pathlib import Path
import random, json

ROOT = Path(__file__).resolve().parents[1]
BANK = dict(line.split('\t', 1) for line in (ROOT/'scripts/mini-crossword-clues.tsv').read_text().splitlines() if line)
RNG = random.Random(2261222)
PATTERNS = [
    "#..../...../...../...../....#",
    "##.../...../...../...../...##",
    "....#/...../...../...../#....",
    "#...#/...../...../...../#...#",
    "...##/...../...../...../##...",
    "#..../#..../...../....#/....#",
    "##.../#..../...../....#/...##",
    "##.../##.../...../...##/...##",
    "....#/....#/...../#..../#....",
    "...##/....#/...../#..../##...",
    "...##/...##/...../##.../##..."
]
bylen = defaultdict(set); index = defaultdict(set)
for word in BANK:
    bylen[len(word)].add(word)
    for i, ch in enumerate(word): index[(len(word), i, ch)].add(word)
used = Counter()
seen = set()
answer_sets = []
out = []
def slots(pattern):
    board = list(pattern.replace('/',''))
    result = []
    for pos,c in enumerate(board):
        if c=='#': continue
        r,col=divmod(pos,5)
        for key, step, start in [('across',1,col==0 or board[pos-1]=='#'), ('down',5,r==0 or board[pos-5]=='#')]:
            if not start:continue
            cells=[]
            x=pos
            while x<25 and board[x]!='#':
                cells.append(x)
                if step==1 and x%5==4:break
                x+=step
            if len(cells)<3: raise ValueError(f'Short slot: {pattern}')
            result.append((key,tuple(cells)))
    return board,result
def solve(pattern, max_nodes=50000):
    board, entries=slots(pattern)
    assigned={}; used_here=set(); nodes=0
    def search():
        nonlocal nodes
        nodes+=1
        if nodes>max_nodes: return False
        if len(assigned)==len(entries): return ''.join(board) not in seen and all(len(used_here & prior)<=4 for prior in answer_sets)
        best=None
        for n,(_,cells) in enumerate(entries):
            if n in assigned:continue
            cands=bylen[len(cells)]
            for i,pos in enumerate(cells):
                if board[pos]!='.': cands=cands & index[(len(cells),i,board[pos])]
                if not cands: return False
            cands=cands-used_here
            # avoid repeating a word too often across the schedule
            cands={w for w in cands if used[w] < 4}
            if not cands: return False
            if best is None or len(cands)<len(best[1]):best=(n,cands)
        n,cands=best
        _,cells=entries[n]
        words=sorted(cands)
        RNG.shuffle(words)
        words.sort(key=lambda w:used[w])
        for word in words:
            if nodes>max_nodes:return False
            changes=[]
            for pos,ch in zip(cells,word):
                if board[pos]=='.': board[pos]=ch; changes.append(pos)
            assigned[n]=word;used_here.add(word)
            if all(len(used_here & prior)<=4 for prior in answer_sets) and search():return True
            used_here.remove(word);del assigned[n]
            for pos in changes:board[pos]='.'
        return False
    if not search(): return None
    grid=''.join(board)
    words=list(assigned.values())
    # Find a distinct bonus answer that can be assembled from the grid's letters.
    counts=Counter(c for c in grid if c!='#')
    bonuses=[w for w in sorted(bylen[4]|bylen[5]) if w not in used_here and not Counter(w)-counts and used[w]<3]
    if not bonuses: return None
    bonus=RNG.choice(bonuses)
    remaining=list(range(25))
    picks=[]
    scramble=list(bonus); RNG.shuffle(scramble)
    if ''.join(scramble)==bonus:scramble=scramble[1:]+scramble[:1]
    for ch in scramble:
        p=RNG.choice([p for p in remaining if grid[p]==ch]);remaining.remove(p);picks.append(p)
    # screen reading uses ascending position order, independent of original order.
    # Do not impose an answer order; the player rearranges the highlighted letters.
    numbers={i:n+1 for n,i in enumerate(sorted(set(cells[0] for _,cells in entries)))}
    result={
      'id':len(out)+1,
      'rows':[grid[i:i+5] for i in range(0,25,5)],
      'clues':{d:[{'number':numbers[cells[0]],'cells':list(cells),'answer':assigned[n],'clue':BANK[assigned[n]]} for n,(direction,cells) in enumerate(entries) if direction==d] for d in ['across','down']},
      'bonus':{'cells':sorted(picks),'answer':bonus,'clue':BANK[bonus]}
    }
    return result, words+[bonus], grid
for i in range(72):
    # Rotate through symmetric patterns, retrying a different one if a dense pattern is hard.
    options=PATTERNS[:]; RNG.shuffle(options)
    options.sort(key=lambda p: p.count('#')<4)
    for pattern in options:
        solved=solve(pattern, max_nodes=35000)
        if solved:
            item, words, grid=solved
            item['mode']='daily' if i<60 else 'practice'
            out.append(item);used.update(words);seen.add(grid);answer_sets.append(set(words[:-1]))
            print(f"{i+1:02d}: {'/'.join(item['rows'])} ({len(words)-1} clues), bonus {item['bonus']['answer']}")
            break
    else: raise RuntimeError(f'Could not fill puzzle {i+1}')
target=ROOT/'mini-crossword/puzzles.json'
target.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
print(f'Generated {len(out)} distinct puzzles; {len(used)} distinct clue answers; most repetitions {used.most_common(5)}; {target.stat().st_size} bytes')
