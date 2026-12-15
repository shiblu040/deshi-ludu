// Deshi Ludu computer player. It searches every way of using the whole batch of rolls on the real
// rules engine (so Must Kata, Doubles, walls and "every roll must be usable" are all respected),
// scores the position after the batch, and plays the best sequence.
const AI = (() => {
  const Eng = typeof E !== 'undefined' ? E : require('./engine.js');

  // worth of one piece: out of the yard counts, then progress, home counts extra
  const val = s => s < 0 ? 0 : s === 56 ? 72 : 8 + s;

  function evalState(g, me) {
    const team = g.team ? Eng.teamOf(me) : null;
    const mine = c => c === me || (g.team && Eng.teamOf(c) === team);
    const opp = [];                                           // opponent pieces on the shared track
    let nOpp = 0;
    for (const c of g.colors) {
      if (mine(c)) continue;
      nOpp++;
      g.P[c].forEach(p => { if (p.s >= 0 && p.s <= 50) opp.push({ q: Eng.sq(c, p.s), dbl: p.pr !== null }); });
    }
    const oppW = nOpp <= 1 ? 1 : 0.6;
    let score = 0;
    for (const c of g.colors) {
      const isMine = mine(c);
      for (const p of g.P[c]) {
        const v = val(p.s);
        if (!isMine) { score -= oppW * v; continue; }
        if (p.s < 0 || p.s > 50) { score += v; continue; }  // yard, home column and home can't be cut
        const q = Eng.sq(c, p.s);
        if (Eng.SAFE.has(q)) { score += v + 1.5; continue; }
        // chance an opponent can cut this piece next turn (a Double can only be cut by a Double)
        let risk = 0;
        for (const o of opp) {
          const d = (q - o.q + 52) % 52;
          if (p.pr === null ? (d >= 1 && d <= 6) : (o.dbl && d >= 1 && d <= 3)) risk += 0.17;
        }
        score += v * (1 - Math.min(risk, 0.6)) + (p.pr !== null ? 2 : 0);
      }
    }
    return score;
  }

  // The best sequence of moves for the current batch: [{dk, c, i, k}, ...]. Empty if nothing to play.
  function plan(g, budgetMs = 500) {
    const me = Eng.cur(g), t0 = Date.now();
    let best = null;
    (function dfs(s, seq) {
      const keys = new Set();
      for (const m of Eng.legal(s, me, s.dice)) {
        const key = m.d + '|' + m.c + '|' + m.i + '|' + m.k;
        if (keys.has(key)) continue; keys.add(key);
        if (best && Date.now() - t0 > budgetMs) return;
        const r = Eng.move(s, m);
        if (!r) continue;
        const nseq = seq.concat([{ dk: m.dk, c: m.c, i: m.i, k: m.k }]);
        if (r.g.phase !== 'move' || !r.g.dice.length) {
          const sc = evalState(r.g, me) + Math.random() * 0.4;
          if (!best || sc > best.score) best = { score: sc, seq: nseq };
        } else dfs(r.g, nseq);
      }
    })(g, []);
    return best ? best.seq : [];
  }

  return { plan, evalState };
})();
if (typeof module !== 'undefined') module.exports = AI;
