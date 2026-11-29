// Deshi Ludu rules engine — pure functions, no DOM.
// Colours: 0 red (top-left), 1 green (top-right), 2 yellow (bottom-right), 3 blue (bottom-left)
// Piece step: -1 yard, 0..50 main track (0 = own start), 51..55 home column (last 5), 56 home.
const E = (() => {
  const SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
  const START = [0, 13, 26, 39];
  const sq = (c, s) => (START[c] + s) % 52;
  const clone = g => JSON.parse(JSON.stringify(g));

  function newGame(players) {
    // players: [{c, name}] sorted clockwise by colour
    players = players.slice().sort((a, b) => a.c - b.c);
    const P = [0, 1, 2, 3].map(() => [0, 1, 2, 3].map(() => ({ s: -1, pr: null })));
    return {
      players, colors: players.map(p => p.c), turn: 0, P, dice: [], phase: 'roll',
      bs: [[], [], [], []], mv: [[], [], [], []], fresh: [], pending: [], ranks: [], over: false
    };
  }

  function oppDoubleAt(g, c, q) {
    for (const oc of g.colors) {
      if (oc === c) continue;
      for (const p of g.P[oc]) if (p.pr !== null && p.s >= 0 && p.s <= 50 && sq(oc, p.s) === q) return true;
    }
    return false;
  }
  function partner(g, c, i, to) {
    for (let j = 0; j < 4; j++) if (j !== i && g.P[c][j].s === to && g.P[c][j].pr === null) return j;
    return -1;
  }

  // All rule-legal single-die moves (ignores the "all rolls must be usable" requirement)
  function gen(g, c, d, f = {}) {
    const P = g.P[c], out = [];
    for (let i = 0; i < 4; i++) {
      const p = P[i];
      if (p.s === -1) { if (d === 6) out.push({ c, i, j: null, k: 'exit', d, to: 0 }); continue; }
      if (p.s === 56) continue;
      if (p.pr !== null) {                       // a Double moves together
        if (i > p.pr) continue;
        if (d % 2) { f.odd = 1; continue; }       // odd rolls can't move a Double
        if (g.fresh.includes(c * 4 + Math.min(i, p.pr))) { f.fresh = 1; continue; } // formed this batch
        const to = p.s + d / 2;                   // 2→1, 4→2, 6→3 squares
        if (to > 56) { f.exact = 1; continue; }
        out.push({ c, i, j: p.pr, k: 'double', d, to }); // Doubles are never blocked by Doubles
        continue;
      }
      const to = p.s + d;
      if (to > 56) { f.exact = 1; continue; }
      let blocked = false;                        // opponent Double = wall for singles
      for (let s = p.s + 1; s < to && s <= 50; s++) if (oppDoubleAt(g, c, sq(c, s))) { blocked = true; break; }
      if (blocked) { f.wall = 1; continue; }
      if (to <= 50 && !SAFE.has(sq(c, to))) {
        const j = partner(g, c, i, to);
        if (j >= 0) {                             // would form a Double: not from the same stoppage together
          const b = g.bs[c];
          if (g.mv[c][j] && b[i] === b[j] && b[i] >= 0 && b[i] <= 50 && SAFE.has(sq(c, b[i]))) { f.stop = 1; continue; }
        }
      }
      out.push({ c, i, j: null, k: 'single', d, to });
    }
    return out;
  }

  function capAt(g, c, q, all) {
    let n = 0;
    for (const oc of g.colors) {
      if (oc === c) continue;
      for (const p of g.P[oc]) if (p.s >= 0 && p.s <= 50 && sq(oc, p.s) === q && (all || p.pr === null)) { p.s = -1; p.pr = null; n++; }
    }
    return n;
  }

  function apply(g0, m) {
    const g = clone(g0), c = m.c, P = g.P[c], ev = { cap: 0, formed: 0, broke: 0, home: 0 };
    if (m.k === 'exit') { P[m.i].s = 0; g.mv[c][m.i] = true; return { g, ev }; }
    if (m.k === 'double') {
      const A = P[m.i], B = P[m.j], key = c * 4 + Math.min(m.i, m.j);
      A.s = B.s = m.to; g.mv[c][m.i] = g.mv[c][m.j] = true;
      const dissolve = () => { A.pr = B.pr = null; g.fresh = g.fresh.filter(x => x !== key); };
      if (m.to > 50) { dissolve(); if (m.to === 56) ev.home = 2; }
      else {
        const q = sq(c, m.to);
        if (SAFE.has(q)) { dissolve(); ev.broke = 1; }
        else ev.cap = capAt(g, c, q, true);       // a Double cuts Doubles and singles
      }
      return { g, ev };
    }
    const A = P[m.i]; A.s = m.to; g.mv[c][m.i] = true;
    if (m.to === 56) ev.home = 1;
    if (m.to <= 50) {
      const q = sq(c, m.to);
      if (!SAFE.has(q)) {
        ev.cap = capAt(g, c, q, false);           // a single cuts singles only
        const j = partner(g, c, m.i, m.to);
        if (j >= 0) { A.pr = j; P[j].pr = m.i; g.fresh.push(c * 4 + Math.min(m.i, j)); ev.formed = 1; }
      }
    }
    return { g, ev };
  }

  const without = (a, k) => a.slice(0, k).concat(a.slice(k + 1));
  function canAll(g, c, dice) {
    if (!dice.length) return true;
    const seen = new Set();
    for (let k = 0; k < dice.length; k++) {
      if (seen.has(dice[k])) continue; seen.add(dice[k]);
      const rest = without(dice, k);
      for (const m of gen(g, c, dice[k])) if (canAll(apply(g, m).g, c, rest)) return true;
    }
    return false;
  }
  // Moves allowed now: legal by rules AND leave a way to use every remaining roll
  function legal(g, c, dice) {
    const out = [];
    dice.forEach((d, k) => {
      const rest = without(dice, k);
      for (const m of gen(g, c, d)) {
        const r = apply(g, m);
        if (canAll(r.g, c, rest)) out.push(Object.assign(m, { dk: k, cap: r.ev.cap }));
      }
    });
    return out;
  }
  function reason(g, c, dice) {
    const f = {}; dice.forEach(d => gen(g, c, d, f));
    if (g.P[c].every(p => p.s === -1 || p.s === 56) && !dice.includes(6)) return 'needSix';
    if (f.wall) return 'wall';
    if (f.exact) return 'exact';
    if (f.odd) return 'odd';
    return 'noMove';
  }

  const cur = g => g.colors[g.turn];
  const done = (g, c) => g.P[c].every(p => p.s === 56);

  function nextTurn(g) {
    g.dice = []; g.phase = 'roll'; g.pending = []; g.fresh = [];
    const left = g.colors.filter(c => !g.ranks.includes(c));
    if (left.length <= 1) { if (left.length) g.ranks.push(left[0]); g.over = true; g.phase = 'over'; return; }
    do { g.turn = (g.turn + 1) % g.colors.length; } while (g.ranks.includes(cur(g)));
  }

  // Roll one die. Returns {g, ev:{type:'six'|'triple'|'batch'|'cancel', reason}}
  function roll(g0, d) {
    const g = clone(g0), c = cur(g);
    g.dice.push(d);
    if (d === 6) {
      if (g.dice.length === 3) { g.dice = []; return { g, ev: { type: 'triple' } }; }
      return { g, ev: { type: 'six' } };
    }
    g.bs[c] = g.P[c].map(p => p.s); g.mv[c] = [false, false, false, false]; g.fresh = []; g.pending = [];
    if (!canAll(g, c, g.dice)) {
      const r = reason(g, c, g.dice), dice = g.dice.slice();
      nextTurn(g);
      return { g, ev: { type: 'cancel', reason: r, dice } };
    }
    g.phase = 'move';
    return { g, ev: { type: 'batch' } };
  }

  // Perform a move from legal(). Handles Must-Kata tracking and end of batch.
  function move(g0, m) {
    const c = cur(g0);
    const opts = legal(g0, c, g0.dice);
    const mine = opts.find(o => o.dk === m.dk && o.i === m.i && o.k === m.k);
    if (!mine) return null;
    const caps = opts.filter(o => o.cap > 0);
    const r = apply(g0, mine), g = r.g, ev = Object.assign({ penalty: 0, finished: null, mustMissed: 0 }, r.ev);
    const unitOf = o => [o.i, o.j].filter(x => x !== null);
    if (mine.cap > 0) {
      g.pending = g.pending.filter(u => !u.some(x => unitOf(mine).includes(x)));
    } else if (caps.length) {
      for (const o of caps) { const u = unitOf(o); if (!g.pending.some(p => p[0] === u[0])) g.pending.push(u); }
    }
    g.dice.splice(mine.dk, 1);
    if (!g.dice.length) {
      // Must-Kata penalty: the most advanced piece/Double that could have cut goes back to its yard
      const live = g.pending.map(u => u.filter(x => g.P[c][x].s >= 0 && g.P[c][x].s < 56)).filter(u => u.length);
      if (live.length) {
        live.sort((a, b) => g.P[c][b[0]].s - g.P[c][a[0]].s);
        for (const x of live[0]) {
          const p = g.P[c][x];
          if (p.pr !== null) g.P[c][p.pr].pr = null;
          p.s = -1; p.pr = null;
        }
        ev.penalty = live[0].length;
      }
      if (done(g, c) && !g.ranks.includes(c)) { g.ranks.push(c); ev.finished = c; }
      nextTurn(g);
    }
    return { g, ev };
  }

  return { SAFE, START, sq, newGame, gen, apply, legal, canAll, reason, roll, move, cur, clone };
})();
if (typeof module !== 'undefined') module.exports = E;
