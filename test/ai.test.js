const E = require('../src/engine.js');
const AI = require('../src/ai.js');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'PASS ' : 'FAIL ') + name); if (!cond) fails++; };
const d6 = () => 1 + Math.floor(Math.random() * 6);
const PL = [{ c: 0, name: 'R' }, { c: 1, name: 'G' }, { c: 2, name: 'Y' }, { c: 3, name: 'B' }];
const setP = (g, c, arr) => arr.forEach((s, i) => { g.P[c][i] = { s, pr: null }; });

// play one batch for the current player with `pick(g)` -> move; returns the new state
function playTurn(g, pick) {
  let r = E.roll(g, d6()); g = r.g;
  let guard = 0;
  while (g.phase === 'move' && guard++ < 20) {
    const m = pick(g); if (!m) throw new Error('no move chosen');
    const r2 = E.move(g, m); if (!r2) throw new Error('illegal move chosen');
    g = r2.g;
  }
  return g;
}
const aiPick = g => { const s = AI.plan(g)[0]; return s && E.legal(g, E.cur(g), g.dice).find(o => o.dk === s.dk && o.c === s.c && o.i === s.i && o.k === s.k); };
const rndPick = g => { const l = E.legal(g, E.cur(g), g.dice); return l[Math.floor(Math.random() * l.length)]; };

// 1. Must Kata: when a cut is available the computer takes it (no penalty)
{ let ok1 = true;
  for (let n = 0; n < 20; n++) {
    let g = E.newGame([PL[0], PL[2]]);
    setP(g, 0, [10, 20, -1, -1]); setP(g, 2, [38, -1, -1, -1]);   // red 10 + 2 = square 12 where yellow stands
    let r = E.roll(g, 2); g = r.g;
    const seq = AI.plan(g); const m = E.legal(g, 0, g.dice).find(o => o.dk === seq[0].dk && o.c === seq[0].c && o.i === seq[0].i && o.k === seq[0].k);
    const res = E.move(g, m);
    if (!(res.ev.cap === 1 && res.ev.penalty === 0)) ok1 = false;
  }
  ok(ok1, 'computer takes the cut instead of a Must Kata penalty'); }

// 2. It uses a whole batch legally and leaves a legal position (6,6,x style batches included)
{ let ok2 = true;
  for (let n = 0; n < 40; n++) {
    let g = E.newGame(PL.slice(0, 2));
    setP(g, 0, [3, 14, -1, -1]); setP(g, 2, [30, -1, -1, -1]);
    try { for (const d of [6, 6, 4]) { const r = E.roll(g, d); g = r.g; if (g.phase !== 'move') break; }
      if (g.phase === 'move') { let guard = 0; while (g.phase === 'move' && guard++ < 10) g = E.move(g, aiPick(g)).g; } }
    catch (e) { ok2 = false; }
  }
  ok(ok2, 'plans a multi-roll batch with legal moves only'); }

// 3. Self-play: computer vs computer finishes in 2, 3, 4 players and Team Up
for (const [n, team] of [[2, false], [3, false], [4, false], [4, true]]) {
  let fin = 0; const games = 8;
  for (let k = 0; k < games; k++) {
    let g = E.newGame(PL.slice(0, n).map(p => Object.assign({}, p)), { team });
    if (n === 2) g = E.newGame([PL[0], PL[2]]);
    let t = 0;
    while (!g.over && t++ < 4000) g = playTurn(g, aiPick);
    if (g.over) fin++;
  }
  ok(fin === games, `computer self-play finishes: ${n} players${team ? ' team' : ''} (${fin}/${games})`);
}

// 4. It is clearly stronger than random play (2 players, 30 games)
{ let wins = 0; const games = 30;
  for (let k = 0; k < games; k++) {
    let g = E.newGame([PL[0], PL[2]]); let t = 0;
    while (!g.over && t++ < 4000) g = playTurn(g, E.cur(g) === 0 ? aiPick : rndPick);
    if (g.ranks[0] === 0) wins++;
  }
  ok(wins >= 18, `computer beats random play (${wins}/${games})`); }

console.log(fails ? `\n${fails} FAILED` : '\nAll AI checks passed');
process.exit(fails ? 1 : 0);
