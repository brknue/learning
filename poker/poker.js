/* Texas hold'em helpers: hand evaluator, ranges. Cards are {r:'2'..'A', s:'s|h|d|c'}. */
var PK = (function () {
  var R = '23456789TJQKA';
  var CATS = ['High card', 'One pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush', 'Royal flush'];
  function rv(c) { return R.indexOf(c.r); }
  /* score a 5-card hand: higher is better */
  function eval5(cs) {
    var v = cs.map(rv).sort(function (a, b) { return b - a; });
    var flush = cs.every(function (c) { return c.s === cs[0].s; });
    var uniq = v.filter(function (x, i) { return v.indexOf(x) === i; });
    var straightHigh = -1;
    if (uniq.length === 5) {
      if (v[0] - v[4] === 4) straightHigh = v[0];
      else if (v[0] === 12 && v[1] === 3 && v[4] === 0) straightHigh = 3; /* wheel A-2-3-4-5 */
    }
    var cnt = {}; v.forEach(function (x) { cnt[x] = (cnt[x] || 0) + 1; });
    var groups = Object.keys(cnt).map(Number).sort(function (a, b) { return cnt[b] - cnt[a] || b - a; });
    var shape = groups.map(function (g) { return cnt[g]; }).join('');
    var cat;
    if (straightHigh >= 0 && flush) cat = straightHigh === 12 ? 9 : 8;
    else if (shape === '41') cat = 7;
    else if (shape === '32') cat = 6;
    else if (flush) cat = 5;
    else if (straightHigh >= 0) cat = 4;
    else if (shape === '311') cat = 3;
    else if (shape === '221') cat = 2;
    else if (shape === '2111') cat = 1;
    else cat = 0;
    var tie = (cat === 4 || cat === 8 || cat === 9) ? [straightHigh] : groups;
    var score = cat === 9 ? 8 : cat; /* royal ranks as the top straight flush */
    for (var i = 0; i < 5; i++) score = score * 13 + (tie[i] || 0);
    return { score: score, cat: cat };
  }
  function best(cards) { /* best 5 of 5-7 cards */
    var top = null, n = cards.length, pick = [];
    (function go(start) {
      if (pick.length === 5) {
        var hand = pick.map(function (i) { return cards[i]; }), e = eval5(hand);
        if (!top || e.score > top.score) { top = e; top.cards = hand; }
        return;
      }
      for (var i = start; i <= n - (5 - pick.length); i++) { pick.push(i); go(i + 1); pick.pop(); }
    })(0);
    return top;
  }
  function deck() { var d = []; 'shdc'.split('').forEach(function (s) { R.split('').forEach(function (r) { d.push({ r: r, s: s }); }); }); return d; }
  function same(a, b) { return a.r === b.r && a.s === b.s; }
  function without(d, used) { return d.filter(function (c) { return !used.some(function (u) { return same(u, c); }); }); }

  /* ranges: "66+, A9s+, A5s, KTs+, AJo+, KQo" -> set of hand codes like "AKs", "QJo", "77" */
  function expand(str) {
    var out = {};
    str.split(',').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (t) {
      var plus = t.slice(-1) === '+'; if (plus) t = t.slice(0, -1);
      var range = t.indexOf('-') > 0 ? t.split('-') : null;
      if (range) { /* e.g. A5s-A2s */
        var hi = range[0], lo = range[1], k = R.indexOf(hi[1]); var kl = R.indexOf(lo[1]);
        for (var i = kl; i <= k; i++) out[hi[0] + R[i] + hi[2]] = 1;
        return;
      }
      if (t.length === 2) { /* pair */
        for (var p = R.indexOf(t[0]); p <= (plus ? 12 : R.indexOf(t[0])); p++) out[R[p] + R[p]] = 1;
        return;
      }
      var a = R.indexOf(t[0]), b = R.indexOf(t[1]), s = t[2];
      for (var j = b; j <= (plus ? a - 1 : b); j++) out[t[0] + R[j] + s] = 1;
    });
    return out;
  }
  var RANGES = {
    UTG: expand('66+, A9s+, A5s, KTs+, QTs+, JTs, T9s, AJo+, KQo'),
    HJ: expand('55+, A8s+, A5s-A4s, K9s+, Q9s+, J9s+, T9s, 98s, ATo+, KJo+, QJo'),
    CO: expand('33+, A2s+, K8s+, Q9s+, J9s+, T8s+, 98s, 87s, 76s, A9o+, KTo+, QTo+, JTo'),
    BTN: expand('22+, A2s+, K5s+, Q7s+, J7s+, T7s+, 97s+, 86s+, 75s+, 65s, 54s, A5o+, K9o+, Q9o+, J9o+, T9o'),
    SB: expand('22+, A2s+, K7s+, Q8s+, J8s+, T8s+, 97s+, 87s, 76s, 65s, A7o+, K9o+, QTo+, JTo')
  };
  function code(c1, c2) { /* "AKs", "72o", "99" */
    var a = rv(c1), b = rv(c2);
    if (a < b) { var t = c1; c1 = c2; c2 = t; }
    if (c1.r === c2.r) return c1.r + c2.r;
    return c1.r + c2.r + (c1.s === c2.s ? 's' : 'o');
  }
  function comb(n, k) { var r = 1; for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; }
  return { R: R, CATS: CATS, eval5: eval5, best: best, deck: deck, without: without, same: same, RANGES: RANGES, code: code, comb: comb, rv: rv, expand: expand };
})();
if (typeof module !== 'undefined') module.exports = PK;
