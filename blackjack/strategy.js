/* Blackjack basic strategy for 4–8 decks, plus Illustrious 18 / Fab 4 and counting systems.
   Up card: 2–10, 11 = ace. Rules: { h17: bool, das: bool, sur: bool }.
   Codes: H hit, S stand, D double (else hit), Ds double (else stand), P split,
          R surrender (else hit), Rs surrender (else stand), Rp surrender (else split). */
var BJ = (function () {
  function hard(t, u, r) {
    if (r.sur) {
      if (t === 16 && u >= 9) return 'R';
      if (t === 15 && u === 10) return 'R';
      if (r.h17 && t === 15 && u === 11) return 'R';
      if (r.h17 && t === 17 && u === 11) return 'Rs';
    }
    if (t <= 8) return 'H';
    if (t === 9) return u >= 3 && u <= 6 ? 'D' : 'H';
    if (t === 10) return u <= 9 ? 'D' : 'H';
    if (t === 11) return u <= 10 || r.h17 ? 'D' : 'H';
    if (t === 12) return u >= 4 && u <= 6 ? 'S' : 'H';
    if (t <= 16) return u <= 6 ? 'S' : 'H';
    return 'S';
  }
  function soft(x, u, r) { /* x = the non-ace card, 2..9 (A,A is a pair) */
    if (x <= 3) return u === 5 || u === 6 ? 'D' : 'H';
    if (x <= 5) return u >= 4 && u <= 6 ? 'D' : 'H';
    if (x === 6) return u >= 3 && u <= 6 ? 'D' : 'H';
    if (x === 7) {
      if (u >= (r.h17 ? 2 : 3) && u <= 6) return 'Ds';
      if (u <= 8) return 'S';
      return 'H';
    }
    if (x === 8) return r.h17 && u === 6 ? 'Ds' : 'S';
    return 'S';
  }
  function pair(v, u, r) { /* v = card value 2..11 */
    if (v === 11) return 'P';
    if (v === 10) return 'S';
    if (v === 9) return u === 7 || u >= 10 ? 'S' : 'P';
    if (v === 8) return r.h17 && r.sur && u === 11 ? 'Rp' : 'P';
    if (v === 7) return u <= 7 ? 'P' : 'H';
    if (v === 6) return (r.das ? u <= 6 : u >= 3 && u <= 6) ? 'P' : 'H';
    if (v === 5) return hard(10, u, r);
    if (v === 4) return r.das && (u === 5 || u === 6) ? 'P' : 'H';
    return (r.das ? u <= 7 : u >= 4 && u <= 7) ? 'P' : 'H'; /* 2,2 and 3,3 */
  }
  /* situation: {kind:'hard'|'soft'|'pair', n, u} */
  function code(sit, r) {
    if (sit.kind === 'hard') return hard(sit.n, sit.u, r);
    if (sit.kind === 'soft') return soft(sit.n, sit.u, r);
    return pair(sit.n, sit.u, r);
  }
  /* What to actually press on a two-card hand */
  function action(c, r, canSplit) {
    if (c === 'D' || c === 'Ds') return 'double';
    if (c === 'R') return r.sur ? 'surrender' : 'hit';
    if (c === 'Rs') return r.sur ? 'surrender' : 'stand';
    if (c === 'Rp') return r.sur ? 'surrender' : 'split';
    if (c === 'P') return canSplit === false ? 'hit' : 'split';
    return c === 'H' ? 'hit' : 'stand';
  }
  /* After the first decision (3+ cards), double is not possible */
  function later(c) {
    if (c === 'D' || c === 'R') return 'hit';
    if (c === 'Ds' || c === 'Rs') return 'stand';
    return c === 'H' ? 'hit' : 'stand';
  }
  var NAMES = { H: 'Hit', S: 'Stand', D: 'Double (hit if not allowed)', Ds: 'Double (stand if not allowed)', P: 'Split', R: 'Surrender (hit if not allowed)', Rs: 'Surrender (stand if not allowed)', Rp: 'Surrender (split if not allowed)' };

  var I18 = [
    { kind: 'ins', n: 0, u: 11, idx: 3, above: 'insure', below: 'no insurance', label: 'Insurance' },
    { kind: 'hard', n: 16, u: 10, idx: 0, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 15, u: 10, idx: 4, above: 'stand', below: 'hit' },
    { kind: 'pair', n: 10, u: 5, idx: 5, above: 'split', below: 'stand' },
    { kind: 'pair', n: 10, u: 6, idx: 4, above: 'split', below: 'stand' },
    { kind: 'hard', n: 10, u: 10, idx: 4, above: 'double', below: 'hit' },
    { kind: 'hard', n: 12, u: 3, idx: 2, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 12, u: 2, idx: 3, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 11, u: 11, idx: 1, above: 'double', below: 'hit' },
    { kind: 'hard', n: 9, u: 2, idx: 1, above: 'double', below: 'hit' },
    { kind: 'hard', n: 10, u: 11, idx: 4, above: 'double', below: 'hit' },
    { kind: 'hard', n: 9, u: 7, idx: 3, above: 'double', below: 'hit' },
    { kind: 'hard', n: 16, u: 9, idx: 5, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 13, u: 2, idx: -1, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 12, u: 4, idx: 0, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 12, u: 5, idx: -2, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 12, u: 6, idx: -1, above: 'stand', below: 'hit' },
    { kind: 'hard', n: 13, u: 3, idx: -2, above: 'stand', below: 'hit' }
  ];
  var FAB4 = [
    { kind: 'hard', n: 14, u: 10, idx: 3, above: 'surrender', below: 'hit', fab: 1 },
    { kind: 'hard', n: 15, u: 10, idx: 0, above: 'surrender', below: 'hit', fab: 1 },
    { kind: 'hard', n: 15, u: 9, idx: 2, above: 'surrender', below: 'hit', fab: 1 },
    { kind: 'hard', n: 15, u: 11, idx: 1, above: 'surrender', below: 'hit', fab: 1 }
  ];

  var SYSTEMS = {
    hilo: { name: 'Hi-Lo', v: { 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 0, 8: 0, 9: 0, 10: -1, 11: -1 } },
    ko: { name: 'KO (Knock-Out)', v: { 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 0, 9: 0, 10: -1, 11: -1 } },
    hiopt1: { name: 'Hi-Opt I', v: { 2: 0, 3: 1, 4: 1, 5: 1, 6: 1, 7: 0, 8: 0, 9: 0, 10: -1, 11: 0 } }
  };
  function value(c) { return c.r === 'A' ? 11 : 'TJQK'.indexOf(c.r) >= 0 ? 10 : +c.r; }
  function total(cards) {
    var t = 0, aces = 0;
    cards.forEach(function (c) { var v = value(c); t += v; if (v === 11) aces++; });
    while (t > 21 && aces) { t -= 10; aces--; }
    return { t: t, soft: aces > 0 };
  }
  /* classify a hand of 2+ cards into a chart situation */
  function situation(cards, u) {
    if (cards.length === 2 && value(cards[0]) === value(cards[1])) return { kind: 'pair', n: value(cards[0]), u: u };
    var tt = total(cards);
    if (tt.soft && tt.t <= 20 && tt.t >= 13) return { kind: 'soft', n: tt.t - 11, u: u };
    return { kind: 'hard', n: Math.min(tt.t, 21), u: u };
  }
  return { code: code, action: action, later: later, NAMES: NAMES, I18: I18, FAB4: FAB4, SYSTEMS: SYSTEMS, value: value, total: total, situation: situation };
})();
if (typeof module !== 'undefined') module.exports = BJ;
