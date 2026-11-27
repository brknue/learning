/* Playing-card helpers shared by Blackjack and Poker */
var Cards = (function () {
  var RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K', 'A'];
  var SUITS = ['s', 'h', 'd', 'c'];
  var SYM = { s: '♠', h: '♥', d: '♦', c: '♣' };
  function deck(n) {
    var d = [];
    for (var k = 0; k < (n || 1); k++) SUITS.forEach(function (s) { RANKS.forEach(function (r) { d.push({ r: r, s: s }); }); });
    return d;
  }
  function label(c) { return c.r === 'T' ? '10' : c.r; }
  function html(c, cls) {
    if (!c) return '<div class="card back ' + (cls || '') + '"></div>';
    var red = c.s === 'h' || c.s === 'd';
    return '<div class="card ' + (red ? 'red ' : '') + (cls || '') + '" aria-label="' + label(c) + ' of ' + { s: 'spades', h: 'hearts', d: 'diamonds', c: 'clubs' }[c.s] + '">' +
      '<span>' + label(c) + '</span><span class="s">' + SYM[c.s] + '</span><span class="r2">' + label(c) + '</span></div>';
  }
  function row(cards, cls) { return '<div class="cards">' + cards.map(function (c) { return html(c, cls); }).join('') + '</div>'; }
  function text(c) { return label(c) + SYM[c.s]; }
  return { RANKS: RANKS, SUITS: SUITS, SYM: SYM, deck: deck, html: html, row: row, text: text, label: label };
})();
