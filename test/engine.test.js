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

// ================= Team Up (2 vs 2): red+yellow vs green+blue =================
function team() { return E.newGame([{ c: 0, name: 'R' }, { c: 1, name: 'G' }, { c: 2, name: 'Y' }, { c: 3, name: 'B' }], { team: true }); }
const clear = g => [1, 2, 3].forEach(c => setP(g, c, [-1, -1, -1, -1]));

// T1. Turn order is clockwise R -> G -> Y -> B; partners are diagonal
{ const g = team(); ok(g.team && E.mate(0) === 2 && E.mate(1) === 3 && g.colors.join() === '0,1,2,3', 'team: diagonal partners, clockwise order'); }

// T2. Landing on partner: no cut, no Double
{ let g = team(); clear(g); setP(g, 0, [10, -1, -1, -1]); setP(g, 2, [at(2, 14), -1, -1, -1]);
  let r = E.roll(g, 4); g = r.g; const res = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res.ev.cap === 0 && res.g.P[2][0].s === at(2, 14) && res.g.P[0][0].s === 14 && res.g.P[0][0].pr === null, 'team: landing on partner = no cut, no double'); }

// T3. Not unlocked (piece in yard): rolls only for own pieces
{ let g = team(); clear(g); setP(g, 0, [10, 20, 30, -1]); setP(g, 2, [5, -1, -1, -1]);
  let r = E.roll(g, 3); ok(!E.legal(r.g, 0, r.g.dice).some(o => o.c === 2), 'team: yard not empty -> cannot move partner'); }

// T4. Unlocked (no piece in yard): roll can move partner's piece
{ let g = team(); clear(g); setP(g, 0, [10, 20, 30, 56]); setP(g, 2, [5, -1, -1, -1]);
  let r = E.roll(g, 3); g = r.g; const m = E.legal(g, 0, g.dice).find(o => o.c === 2);
  ok(!!m, 'team: all out of yard -> partner move offered');
  const res = E.move(g, m); ok(res.g.P[2][0].s === 8 && E.cur(res.g) === 1, 'team: partner piece moved with my roll, turn passes'); }

// T5. Unlocks mid-set: 6 opens the last yard piece, then 3 can go to the partner
{ let g = team(); clear(g); setP(g, 0, [56, 56, 56, -1]); setP(g, 2, [5, -1, -1, -1]);
  let r = rollSeq(g, [6, 3]); ok(r.ev.type === 'batch', 'team: 6,3 playable via partner');
  g = r.g; let res = E.move(g, E.legal(g, 0, g.dice).find(o => o.k === 'exit'));
  ok(res.ev.shareOn === true, 'team: sharing unlocks the moment the yard empties');
  g = res.g; const o = E.legal(g, 0, g.dice); ok(o.some(x => x.c === 2 && x.d === 3), 'team: remaining 3 usable on partner'); }

// T6. Must Kata through partner's piece: penalty falls on the partner piece that could cut
{ let g = team(); clear(g); setP(g, 0, [40, 41, 42, 43]); setP(g, 2, [at(2, 10), -1, -1, -1]); setP(g, 1, [at(1, 14), -1, -1, -1]);
  let r = E.roll(g, 4); g = r.g; const o = E.legal(g, 0, g.dice);
  ok(o.some(x => x.c === 2 && x.cap === 1), 'team: partner piece can cut opponent');
  const res = E.move(g, o.find(x => x.c === 0 && x.i === 0));
  ok(res.ev.penalty === 1 && res.ev.penaltyColor === 2 && res.g.P[2][0].s === -1 && res.g.P[0][0].s === 44, 'team: Must Kata penalty hits partner piece, moved piece stays'); }

// T7. Must Kata never counts the partner as a target
{ let g = team(); clear(g); setP(g, 0, [10, 20, -1, -1]); setP(g, 2, [at(2, 14), -1, -1, -1]);
  let r = E.roll(g, 4); g = r.g; const res = E.move(g, E.legal(g, 0, g.dice).find(o => o.i === 1));
  ok(res.ev.penalty === 0 && res.g.P[0][0].s === 10, 'team: no Must Kata against partner'); }

// T8. Partner's Double is not a wall; opponent's Double still is
{ let g = team(); clear(g); setP(g, 0, [10, -1, -1, -1]); setP(g, 2, [at(2, 12), at(2, 12), -1, -1]); pair(g, 2, 0, 1);
  ok(E.roll(g, 4).ev.type === 'batch', 'team: can pass partner double');
  g = team(); clear(g); setP(g, 0, [14, -1, -1, -1]); setP(g, 1, [at(1, 16), at(1, 16), -1, -1]); pair(g, 1, 0, 1);
  const r = E.roll(g, 4); ok(r.ev.type === 'cancel' && r.ev.reason === 'wall', 'team: opponent double still a wall'); }

// T9. Doubles are own-colour only: partner's guti never pairs with mine
{ let g = team(); clear(g); setP(g, 0, [10, 56, 56, 56]); setP(g, 2, [at(2, 14), -1, -1, -1]);
  let r = E.roll(g, 4); g = r.g; const res = E.move(g, E.legal(g, 0, g.dice).find(o => o.c === 0));
  ok(res.g.P[0][0].pr === null && res.g.P[2][0].pr === null, 'team: no mixed-colour double'); }

// T10. A finished player is not skipped (keeps rolling for partner); team wins when both are home
{ let g = team(); clear(g); setP(g, 0, [56, 56, 56, 56]); setP(g, 2, [55, 56, 56, 56]); g.turn = 3;
  let r = E.roll(g, 4); ok(r.ev.type === 'cancel' && E.cur(r.g) === 0, 'team: finished player still gets the turn');
  g = r.g; r = E.roll(g, 1); g = r.g; const res = E.move(g, E.legal(g, 0, g.dice)[0]);
  ok(res.ev.teamWin === 0 && res.g.over && res.g.phase === 'over' && res.g.ranks.slice(0, 2).join() === '0,2', 'team: red+yellow win together'); }

// T11. Team Up needs 4 players; otherwise normal game
{ const g = E.newGame([{ c: 0 }, { c: 2 }], { team: true }); ok(g.team === false, 'team: ignored with 2 players'); }

// T12. Random Team Up games always finish, never stuck
{ let games = 0;
  for (let t = 0; t < 150; t++) {
    let g = team(), guard = 0;
    while (!g.over && guard++ < 40000) {
      if (g.phase === 'roll') { g = E.roll(g, 1 + Math.floor(Math.random() * 6)).g; continue; }
      const o = E.legal(g, E.cur(g), g.dice);
      if (!o.length) throw new Error('team stuck');
      g = E.move(g, o[Math.floor(Math.random() * o.length)]).g;
    }
    if (g.over && g.winTeam !== null) games++;
  }
  ok(games === 150, '150 random Team Up games finished with a winning team'); }
console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
