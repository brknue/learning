/* A quiz page for "A ↔ B" facts (country → capital, state → capital).
   Kit.pairs({ key, items:[{a, b, group, alt:[], note}], aName, bName, groupName, groups }) */
Kit.pairs = function (cfg) {
  'use strict';
  var esc = Kit.esc, $ = Kit.$;
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  var saved = Kit.store.get(cfg.key + '.settings', {});
  wrap.innerHTML =
    '<p class="lead">' + cfg.lead + '</p>' +
    '<div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode"><button data-v="explore">Explore</button><button data-v="learn" aria-pressed="true">Learn</button><button data-v="test">Test</button></div></label>' +
    '<label>' + esc(cfg.groupName) + '<select id="group"><option value="">All</option>' +
      cfg.groups.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select></label>' +
    '<label>Question<select id="dir"><option value="ab">' + esc(cfg.aName) + ' → ' + esc(cfg.bName) + '</option><option value="ba">' + esc(cfg.bName) + ' → ' + esc(cfg.aName) + '</option></select></label>' +
    '<label>Answer by<select id="how"><option value="choice">Choosing</option><option value="type">Typing</option></select></label>' +
    '<label class="t-only">Difficulty<select id="diff"><option value="easy">Easy</option><option value="hard">Hard (look-alike options)</option></select></label>' +
    '<label class="t-only">Questions<select id="count"><option>10</option><option>25</option><option>50</option><option value="0">All</option></select></label>' +
    '<button class="btn" id="reset" type="button" title="Forget what you have mastered">Reset progress</button>' +
    '</div>' +
    '<div class="stage" id="stage"></div>' +
    '<div class="how"><h2>How it works</h2><ul>' +
    '<li><b>Explore</b> lists everything; search it, read the notes.</li>' +
    '<li><b>Learn</b> never ends. It uses spaced repetition: anything you miss comes back sooner, anything you know comes back less.</li>' +
    '<li><b>Test</b> asks each one once. At the end you can practise only the ones you missed. Typed answers forgive accents and small spelling mistakes (half a point).</li>' +
    '<li>Keys: <kbd>1</kbd>–<kbd>4</kbd> to choose, <kbd>Enter</kbd> for the next question.</li>' +
    (cfg.how || '') + '</ul></div>';
  main.appendChild(wrap);

  var stats = new Kit.Stats($('#stats'));
  var stage = $('#stage');
  var mode = Kit.seg($('#mode'), changed);
  ['group', 'dir', 'how', 'diff', 'count'].forEach(function (id) {
    if (saved[id] != null) $('#' + id).value = saved[id];
    $('#' + id).addEventListener('change', changed);
  });
  if (saved.mode) mode.set(saved.mode);

  cfg.items.forEach(function (it) {
    it.id = it.a;
    it.altA = cfg.items.filter(function (x) { return x !== it && Kit.norm(x.b) === Kit.norm(it.b); }).map(function (x) { return x.a; });
  });

  function pool() {
    var g = $('#group').value;
    return cfg.items.filter(function (it) { return !g || it.group === g; });
  }

  var quiz = new Kit.Quiz({
    stage: stage, stats: stats, key: cfg.key,
    pool: pool,
    id: function (it) { return it.id + '|' + $('#dir').value; },
    mode: function () { return mode.value; },
    count: function () { return +$('#count').value; },
    ask: function (it, p) {
      var ab = $('#dir').value === 'ab';
      var answer = ab ? it.b : it.a;
      var others = ($('#diff').value === 'hard' ? p.filter(function (x) { return x.group === it.group; }) : []);
      if (others.length < 4) others = p.length >= 4 ? p : cfg.items;
      others = others.filter(function (x) { return Kit.norm(x.b) !== Kit.norm(it.b) && x.a !== it.a; });
      var q = {
        type: $('#how').value,
        prompt: '<small>' + esc(ab ? cfg.askB : cfg.askA) + '</small><span style="font-size:30px">' + esc(ab ? it.a : it.b) + '</span>',
        label: esc(ab ? it.a : it.b),
        answer: esc(answer),
        accept: ab ? it.alt : (it.altA || []),
        explain: it.note ? esc(it.note) : (ab ? '' : esc(it.b) + ' is the capital of ' + esc(it.a) + '.')
      };
      q.plain = answer;
      if (q.type === 'choice') q.choices = Kit.options(esc(answer), others.map(function (x) { return esc(ab ? x.b : x.a); }), 4);
      return q;
    }
  });

  function explore() {
    stats.reset();
    var p = pool();
    stage.innerHTML = '<input class="search" id="find" type="search" placeholder="Search" style="width:100%;height:42px;border:1px solid var(--line);border-radius:8px;padding:0 12px;background:var(--bg);margin-bottom:10px">' +
      '<ul class="misslist" id="elist"></ul>';
    var list = $('#elist'), find = $('#find');
    function draw() {
      var f = Kit.norm(find.value);
      list.innerHTML = p.filter(function (it) { return !f || Kit.norm(it.a + ' ' + it.b).indexOf(f) >= 0; }).map(function (it) {
        var box = quiz.boxes.get(it.id + '|ab');
        return '<li><span><b>' + esc(it.a) + '</b>' + (it.note ? '<br><small style="color:var(--mut)">' + esc(it.note) + '</small>' : '') + '</span><span>' + esc(it.b) +
          (it.alt.length ? '<br><small>also: ' + esc(it.alt.join(', ')) + '</small>' : '') + (box >= 3 ? '<br><small>✓ mastered</small>' : '') + '</span></li>';
      }).join('') || '<li>No match</li>';
    }
    find.addEventListener('input', draw);
    draw();
  }

  function changed() {
    var s = {}; ['group', 'dir', 'how', 'diff', 'count'].forEach(function (id) { s[id] = $('#' + id).value; });
    s.mode = mode.value;
    Kit.store.set(cfg.key + '.settings', s);
    document.querySelectorAll('.t-only').forEach(function (e) { e.classList.toggle('hide', mode.value === 'explore'); });
    $('#count').parentNode.classList.toggle('hide', mode.value !== 'test');
    if (mode.value === 'explore') explore(); else quiz.start();
  }
  $('#reset').addEventListener('click', function () {
    if (confirm('Forget your saved progress for this tool?')) { quiz.boxes.clear(); changed(); }
  });
  changed();
};
