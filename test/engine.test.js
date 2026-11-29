const E = require('../src/engine.js');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'PASS ' : 'FAIL ') + name); if (!cond) fails++; };
function game(n = 2) {
  const pl = [{ c: 0, name: 'R' }, { c: 2, name: 'Y' }, { c: 1, name: 'G' }, { c: 3, name: 'B' }].slice(0, n);
  return E.newGame(pl);
}
const setP = (g, c, arr) => arr.forEach((s, i) => { g.P[c][i] = { s, pr: null }; });
const pair = (g, c, i, j) => { g.P[c][i].pr = j; g.P[c][j].pr = i; };
// step for colour c landing on same track square as red step s
const at = (c, redStep) => (redStep - E.START[c] + 52) % 52;
function rollSeq(g, ds) { let r; for (const d of ds) { r = E.roll(g, d); g = r.g; } return r; }

// 1. Batch 6,3 -> 9 on one piece, or 6 & 3 on two pieces
{ let g = game(); setP(g, 0, [5, 20, -1, -1]); setP(g, 2, [-1, -1, -1, -1]);
  let r = rollSeq(g, [6, 3]); ok(r.ev.type === 'batch' && r.g.dice.join() === '6,3', 'batch 6,3 collected');
  g = r.g; let m = E.legal(g, 0, g.dice).find(o => o.i === 0 && o.d === 6); g = E.move(g, m).g;
  m = E.legal(g, 0, g.dice).find(o => o.i === 0 && o.d === 3); g = E.move(g, m).g;
  ok(g.P[0][0].s === 14 && E.cur(g) === 2, 'one piece moved 9, turn passes'); }

// 2. Triple six cancelled, same player rolls again
{ let g = game(); setP(g, 0, [5, -1, -1, -1]);
  let r = rollSeq(g, [6, 6, 6]); ok(r.ev.type === 'triple' && E.cur(r.g) === 0 && r.g.dice.length === 0, 'triple 6 resets, same player');
  r = rollSeq(r.g, [6, 6, 6]); ok(r.ev.type === 'triple', 'second triple also resets');
  r = E.roll(r.g, 4); ok(r.ev.type === 'batch' && r.g.dice.join() === '4', 'non-6 starts batch'); }

// 3. Need 6 to open
{ let g = game(); let r = E.roll(g, 4); ok(r.ev.type === 'cancel' && r.ev.reason === 'needSix' && E.cur(r.g) === 2, 'all in yard, no 6 -> cancel'); }

// 4. Exact roll at finish: 1 left, roll 2 -> cancel; roll 1 -> home
{ let g = game(); setP(g, 0, [55, 56, 56, 56]);
  let r = E.roll(g, 2); ok(r.ev.type === 'cancel' && r.ev.reason === 'exact', 'exact 1 needed, rolled 2 cancelled');
  r = rollSeq(g, [6, 1]); ok(r.ev.type === 'cancel', '6,1 with no use for 6 cancelled');
  r = E.roll(g, 1); g = r.g; const m = E.legal(g, 0, g.dice)[0]; const res = E.move(g, m);
  ok(res.ev.finished === 0 && res.g.ranks[0] === 0, 'exact 1 finishes, player ranked'); }

// 5. Full-roll requirement: 6,2 where 6 has no move -> cancel
{ let g = game(); setP(g, 0, [53, 56, 56, 56]); let r = rollSeq(g, [6, 2]); ok(r.ev.type === 'cancel', '6,2 near home with no use for 6 cancelled'); }

// 6. Must Kata: capture available but player moves another piece -> capturing piece sent to yard
{ let g = game(); setP(g, 0, [10, 30, -1, -1]); setP(g, 2, [at(2, 13 + 0) === 0 ? 1 : at(2, 13), -1, -1, -1]);
  // put yellow single on red step 13 (non-safe? red step 13 = square 13 = green start, safe). use step 14
  setP(g, 2, [at(2, 14), -1, -1, -1]);
  let r = E.roll(g, 4); g = r.g;
  const opts = E.legal(g, 0, g.dice); ok(opts.some(o => o.i === 0 && o.cap === 1), 'capture option exists');
  const res = E.move(g, opts.find(o => o.i === 1));
  ok(res.ev.penalty === 1 && res.g.P[0][0].s === -1 && res.g.P[0][1].s === 34, 'Must Kata missed: capturer cut, moved piece stays');
  ok(E.cur(res.g) === 2 && res.g.P[2][0].s === at(2, 14), 'no bonus, opponent untouched'); }

// 7. Must Kata with batch: use 6 elsewhere first, then capture with 3 -> no penalty
{ let g = game(); setP(g, 0, [11, 30, -1, -1]); setP(g, 2, [at(2, 14), -1, -1, -1]);
  let r = rollSeq(g, [6, 3]); g = r.g;
  let res = E.move(g, E.legal(g, 0, g.dice).find(o => o.i === 1 && o.d === 6)); g = res.g;
  res = E.move(g, E.legal(g, 0, g.dice).find(o => o.i === 0 && o.d === 3));
  ok(res.ev.cap === 1 && res.ev.penalty === 0 && E.cur(res.g) === 2, 'capture later in same batch, no penalty, no bonus'); }

// 8. Double forms on normal square; can't move in same batch (6,5 example)
{ let g = game(); setP(g, 0, [10, 15, 40, -1]); setP(g, 2, [-1, -1, -1, -1]);
  let r = rollSeq(g, [6, 5]); g = r.g;
  let res = E.move(g, E.legal(g, 0, g.dice).find(o => o.i === 0 && o.d === 5)); g = res.g;
  ok(res.ev.formed === 1 && g.P[0][0].pr === 1, 'double formed with 5');
  const o = E.legal(g, 0, g.dice); ok(!o.some(x => x.k === 'double'), 'new double cannot use remaining 6');
  ok(o.some(x => x.i === 2), '6 must go to other piece'); }

// 9. If forming double leaves 6 unusable, forming is not offered
{ let g = game(); setP(g, 0, [10, 15, 56, 56]); setP(g, 2, [-1, -1, -1, -1]);
  let r = rollSeq(g, [6, 5]); g = r.g;
  const o = E.legal(g, 0, g.dice); ok(!o.some(x => x.i === 0 && x.d === 5), 'cannot form double when 6 then unusable');
  ok(o.length > 0, 'separate moves still possible'); }

// 10. Double: odd roll can't move it; no other piece -> cancel
{ let g = game(); setP(g, 0, [15, 15, 56, 56]); pair(g, 0, 0, 1); setP(g, 2, [-1, -1, -1, -1]);
  let r = E.roll(g, 5); ok(r.ev.type === 'cancel' && r.ev.reason === 'odd', 'double + odd, no other piece -> cancel');
  r = E.roll(g, 4); g = r.g; const res = E.move(g, E.legal(g, 0, g.dice)[0]); ok(res.g.P[0][0].s === 17 && res.g.P[0][1].s === 17, 'double moves 4 -> 2 squares'); }

// 11. 6,6,5 example: double can take one or two 6s only if 5 usable elsewhere
{ let g = game(); setP(g, 0, [15, 15, 30, 56]); pair(g, 0, 0, 1); setP(g, 2, [-1, -1, -1, -1]);
  let r = rollSeq(g, [6, 6, 5]); ok(r.ev.type === 'batch', '6,6,5 with other piece -> playable');
  g = r.g; let o = E.legal(g, 0, g.dice); ok(o.some(x => x.k === 'double') && !o.some(x => x.k === 'double' && x.d === 5), 'double offered only with 6s');
  let g2 = game(); setP(g2, 0, [16, 16, 56, 56]); pair(g2, 0, 0, 1); setP(g2, 2, [-1, -1, -1, -1]);
  r = rollSeq(g2, [6, 6, 5]); ok(r.ev.type === 'cancel', '6,6,5 double-only -> whole batch cancelled'); }

// 12. Double breaks on stoppage; overshoot keeps it locked (6,2 example)
{ let g = game(); setP(g, 0, [6, 6, 56, 56]); pair(g, 0, 0, 1); setP(g, 2, [-1, -1, -1, -1]); // stoppage at step 8, 2 ahead
  let r = E.roll(g, 4); g = r.g; let res = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res.ev.broke === 1 && res.g.P[0][0].pr === null, 'double landing on stoppage splits');
  g = game(); setP(g, 0, [6, 6, 56, 56]); pair(g, 0, 0, 1); setP(g, 2, [-1, -1, -1, -1]);
  r = rollSeq(g, [6, 2]); g = r.g; ok(r.ev.type === 'batch', '6,2 double-only is playable (3+1 squares)');
  // 2 first lands on 7, then 6 -> 10; or 6 -> 9 then 2 -> 10. Either way crosses stoppage 8 and stays a double
  let res2 = E.move(g, E.legal(g, 0, g.dice).find(o => o.d === 6)); g = res2.g;
  res2 = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res2.g.P[0][0].s === 10 && res2.g.P[0][0].pr === 1, 'overshot stoppage: double stays locked (moved 4 total)');
}

// 13. Opponent double wall: single 3 behind, roll 4 -> cancel; roll 3 lands on it
{ let g = game(); setP(g, 0, [10, -1, -1, -1]); setP(g, 2, [at(2, 13 + 0), -1, -1, -1]);
  setP(g, 2, [at(2, 14), at(2, 14), -1, -1]); pair(g, 2, 0, 1);  // yellow double at red step 14? 10+3=13 is safe; use 11
  setP(g, 0, [11, -1, -1, -1]);
  let r = E.roll(g, 4); ok(r.ev.type === 'cancel' && r.ev.reason === 'wall', 'cannot jump opponent double');
  r = E.roll(g, 3); g = r.g; let res = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res.ev.cap === 0 && res.g.P[0][0].s === 14 && res.g.P[2][0].s === at(2, 14), 'single lands on double, no capture'); }

// 14. Own double does not block own single
{ let g = game(); setP(g, 0, [10, 12, 12, -1]); pair(g, 0, 1, 2); setP(g, 2, [-1, -1, -1, -1]);
  let r = E.roll(g, 5); g = r.g; ok(E.legal(g, 0, g.dice).some(o => o.i === 0 && o.to === 15), 'own single passes own double'); }

// 15. Double captures opponent double; double passes over doubles
{ let g = game(); setP(g, 0, [9, 9, 56, 56]); pair(g, 0, 0, 1);
  setP(g, 2, [at(2, 11), at(2, 11), -1, -1]); pair(g, 2, 0, 1);
  let r = E.roll(g, 4); g = r.g; let res = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res.ev.cap === 2 && res.g.P[2][0].s === -1 && res.g.P[2][1].s === -1, 'double cuts opponent double');
  g = game(); setP(g, 0, [9, 9, 56, 56]); pair(g, 0, 0, 1); setP(g, 2, [at(2, 10), at(2, 10), -1, -1]); pair(g, 2, 0, 1);
  r = E.roll(g, 4); ok(r.ev.type === 'batch' && E.legal(r.g,0,r.g.dice)[0].to === 11, 'double passes over opponent double'); }

// 16. Cannot form double from same stoppage together (6,6 from step 8 -> both to 14)
{ let g = game(); setP(g, 0, [8, 8, 30, -1]); setP(g, 2, [-1, -1, -1, -1]);
  let r = rollSeq(g, [6, 6, 1]); g = r.g;
  let res = E.move(g, E.legal(g, 0, g.dice).find(o => o.i === 0 && o.d === 6)); g = res.g;
  const o = E.legal(g, 0, g.dice); ok(!o.some(x => x.i === 1 && x.d === 6), 'no double from same stoppage in one batch'); }

// 17. Home column: no wall, no double
{ let g = game(); setP(g, 0, [50, 50, 56, 56]); setP(g, 2, [-1, -1, -1, -1]);
  let r = E.roll(g, 2); g = r.g; let res = E.move(g, E.legal(g, 0, g.dice)[0]); ok(res.g.P[0][0].pr === null, 'no doubles in home column'); }

// 18. Random self-play: engine never gets stuck and games finish
{ let games = 0, moves = 0;
  for (let t = 0; t < 300; t++) {
    let g = game(2 + (t % 3)), guard = 0;
    while (!g.over && guard++ < 20000) {
      if (g.phase === 'roll') { g = E.roll(g, 1 + Math.floor(Math.random() * 6)).g; continue; }
      const o = E.legal(g, E.cur(g), g.dice);
      if (!o.length) throw new Error('stuck with dice ' + g.dice);
      g = E.move(g, o[Math.floor(Math.random() * o.length)]).g; moves++;
    }
    if (g.over) games++;
  }
  ok(games === 300, `300 random games finished (${moves} moves)`); }
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
