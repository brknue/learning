/* Page logic shared by World Countries and World Flags. Kit.geoTool({ kind: 'countries'|'flags', flagBase }) */
Kit.geoTool = function (cfg) {
  'use strict';
  var $ = Kit.$, esc = Kit.esc;
  var FLAGS = window.LEARNING_FLAGS || cfg.flagBase;
  var INFO = {}; COUNTRIES.forEach(function (c) { INFO[c.country] = c; });
  var flagUrl = function (n) { return window.LEARNING_FLAGDATA ? window.LEARNING_FLAGDATA[ISO[n][0]] : FLAGS + ISO[n][0] + '.svg'; };
  var flagImg = function (n, h) { return '<img src="' + flagUrl(n) + '" alt="" style="height:' + (h || 60) + 'px;border:1px solid var(--line);border-radius:3px;vertical-align:middle;background:#fff">'; };
  var isFlags = cfg.kind === 'flags';
  var modes = isFlags
    ? [['explore', 'Explore'], ['flag', 'Flag → country'], ['pickflag', 'Country → flag'], ['find', 'Find on map']]
    : [['explore', 'Explore'], ['find', 'Find on map'], ['name', 'Name it']];
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  wrap.innerHTML = '<p class="lead">' + cfg.lead + '</p><div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode">' + modes.map(function (m, i) { return '<button data-v="' + m[0] + '"' + (i === 1 ? ' aria-pressed="true"' : '') + '>' + m[1] + '</button>'; }).join('') + '</div></label>' +
    '<label>Region<select id="region"><option value="">Whole world</option>' + ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania'].map(function (r) { return '<option>' + r + '</option>'; }).join('') + '</select></label>' +
    '<label class="o-type">Answer by<select id="how"><option value="choice">Choosing</option><option value="type">Typing</option></select></label>' +
    '<label class="o-quiz">Session<select id="qmode"><option value="learn">Learn (endless)</option><option value="test">Test</option></select></label>' +
    '<label class="o-count">Questions<select id="count"><option>10</option><option>25</option><option>50</option><option value="0">All</option></select></label>' +
    '<label>Map<select id="view"><option value="globe">3D globe</option><option value="flat">Flat map</option></select></label>' +
    '</div>' +
    '<div class="stage" id="qbox" style="min-height:0;margin-bottom:10px;position:sticky;top:0;z-index:3"></div>' +
    '<div style="position:relative"><canvas id="map" style="width:100%;height:min(68vh,560px);display:block;border:1px solid var(--line);border-radius:12px;cursor:grab"></canvas>' +
    '<div style="position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:6px">' +
    '<button class="iconbtn" id="zin" aria-label="Zoom in">+</button><button class="iconbtn" id="zout" aria-label="Zoom out">−</button><button class="iconbtn" id="zreset" aria-label="Reset view">⟲</button><button class="iconbtn" id="names" aria-label="Show names" title="Show names">Aa</button></div></div>' +
    '<div id="grid"></div>' +
    '<div class="how"><h2>How it works</h2><ul>' + cfg.how +
    '<li>Drag to turn the globe (or move the flat map). Pinch, scroll or use + and − to zoom. Very small countries are shown as dots so you can tap them.</li>' +
    '<li><b>Learn</b> sessions never end and bring back the ones you miss. <b>Test</b> asks each once, then lets you practise your misses.</li></ul>' +
    '<p class="credits">Map: <a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a> 1:50m (public domain). Flags: <a href="https://github.com/lipis/flag-icons" rel="noopener">flag-icons</a> (MIT). Map drawing: d3-geo (ISC).</p></div>';
  main.appendChild(wrap);

  var stats = new Kit.Stats($('#stats')), qbox = $('#qbox');
  var saved = Kit.store.get(cfg.kind + '.settings', {});
  ['region', 'how', 'qmode', 'count', 'view'].forEach(function (id) { if (saved[id]) $('#' + id).value = saved[id]; $('#' + id).addEventListener('change', changed); });
  [].forEach.call($('#region').options, function (o) { o.setAttribute('data-n', COUNTRIES.filter(function (c) { return !o.value || c.region === o.value; }).length); });
  Kit.hints(cfg.key);
  var mode = Kit.seg($('#mode'), changed); if (saved.mode) mode.set(saved.mode);
  var map = new WorldMap($('#map'), { globe: $('#view').value === 'globe', onTap: tapped }); window._map = map;
  $('#zin').onclick = function () { map.zoom(1.5); };
  $('#zout').onclick = function () { map.zoom(1 / 1.5); };
  $('#zreset').onclick = function () { map.reset(); };
  $('#names').onclick = function () { map.showNames = !map.showNames; map.draw(); };
  var boxes = new Kit.Boxes(cfg.kind);
  var C_OK = '#4ac26b', C_BAD = '#ff7b72', C_SEL = '#5b8def', C_HINT = '#f2cc60';

  function pool() {
    var r = $('#region').value;
    return COUNTRIES.filter(function (c) { return (!r || c.region === r) && map.byName[c.country]; }).map(function (c) { return c.country; });
  }
  function info(n) {
    var c = INFO[n];
    return '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center">' + flagImg(n, 54) +
      '<div><b style="font-size:20px">' + esc(n) + '</b><br><span style="color:var(--mut)">Capital: ' + esc(c.capital) + ' · ' + esc(c.region) + '</span></div></div>';
  }

  /* ---------- explore ---------- */
  var tapHandler = null;
  function tapped(n) { if (tapHandler) tapHandler(n); }
  function explore() {
    stats.reset(); map.clear();
    qbox.innerHTML = '<p style="margin:0;text-align:center;color:var(--mut)">Tap any country' + (isFlags ? ' or flag' : '') + '.</p>';
    tapHandler = function (n) { if (!n) return; map.clear(); map.mark(n, C_SEL); qbox.innerHTML = info(n); };
    if (isFlags) {
      var p = pool();
      $('#grid').innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:14px">' + p.map(function (n) {
        return '<button class="btn" style="padding:8px;display:flex;flex-direction:column;align-items:center;gap:4px;font-weight:500;font-size:13px" data-n="' + esc(n) + '">' + flagImg(n, 48) + '<span>' + esc(n) + '</span></button>';
      }).join('') + '</div>';
      $('#grid').querySelectorAll('[data-n]').forEach(function (b) { b.onclick = function () { var n = b.getAttribute('data-n'); tapHandler(n); map.flyTo(n); window.scrollTo({ top: qbox.getBoundingClientRect().top + scrollY - 10, behavior: 'smooth' }); }; });
    }
  }

  /* ---------- find on map (custom loop) ---------- */
  var order = [], idx = 0, cur = null, misses = [], done = false, tries = 0;
  function startFind(only) {
    map.clear(); misses = []; idx = 0;
    var p = only || pool();
    if ($('#qmode').value === 'test') { order = Kit.shuffle(p); var n = +$('#count').value; if (n && !only) order = order.slice(0, n); stats.reset(order.length); }
    else { order = p; stats.reset(0); }
    nextFind();
  }
  function nextFind() {
    map.clear(); done = false; tries = 0;
    if ($('#qmode').value === 'test') { if (idx >= order.length) return endFind(); cur = order[idx++]; }
    else cur = boxes.weighted(order, function (x) { return 'find' + x; }, cur && 'find' + cur);
    qbox.innerHTML = '<div class="prompt" style="margin:0">' + (isFlags ? '<small>Tap the country with this flag</small>' + flagImg(cur, 70) : '<small>Tap on the map</small>' + esc(cur)) + '</div><div class="fbwrap"></div>' +
      '<div class="row"><button class="btn" id="hint">Hint</button><button class="btn" id="give">Show me</button></div>';
    $('#hint').onclick = function () { qbox.querySelector('.fbwrap').innerHTML = '<div class="fb warn">It is in ' + esc(INFO[cur].region) + '.' + (isFlags ? ' Capital: ' + esc(INFO[cur].capital) + '.' : '') + '</div>'; map.flyTo(cur, false); tries++; };
    $('#give').onclick = function () { finishFind(false); };
    tapHandler = function (n) {
      if (done || !n) return;
      if (n === cur) return finishFind(tries === 0);
      tries++;
      map.mark(n, C_BAD);
      qbox.querySelector('.fbwrap').innerHTML = '<div class="fb bad">That is ' + esc(n) + '. ' + (tries >= 2 ? '' : 'Try again.') + '</div>';
      if (tries >= 2) finishFind(false);
    };
  }
  function finishFind(ok) {
    done = true;
    stats.add(ok ? 'right' : 'wrong'); boxes.mark('find' + cur, ok);
    if (!ok) misses.push(cur);
    map.mark(cur, ok ? C_OK : C_HINT); map.setFocus(cur); map.flyTo(cur, !ok);
    qbox.querySelector('.fbwrap').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Correct!' : 'Here it is.') + '<span class="more">' + info(cur) + '</span></div>';
    qbox.querySelector('.row').innerHTML = '<button class="btn primary" id="nx">Next ⏎</button>';
    $('#nx').onclick = nextFind; $('#nx').focus();
  }
  function endFind() {
    stats.stop(); tapHandler = null;
    qbox.innerHTML = '<div class="result"><h2>Finished</h2><div class="score">' + stats.score() + ' / ' + stats.done + '</div><div class="row"><button class="btn primary" id="again">Go again</button>' +
      (misses.length ? '<button class="btn" id="miss">Practise the ' + misses.length + ' miss' + (misses.length > 1 ? 'es' : '') + '</button>' : '') + '</div>' +
      (misses.length ? '<p style="text-align:center;color:var(--mut)">' + misses.map(esc).join(', ') + '</p>' : '') + '</div>';
    misses.forEach(function (m) { map.mark(m, C_BAD); });
    $('#again').onclick = function () { startFind(); };
    if (misses.length) $('#miss').onclick = function () { var m = misses.slice(); startFind(m); };
  }

  /* ---------- choice / typing questions via Kit.Quiz ---------- */
  var quiz = new Kit.Quiz({
    stage: qbox, stats: stats, key: cfg.kind + '.q',
    pool: pool, id: function (n) { return mode.value + n; },
    mode: function () { return $('#qmode').value; }, count: function () { return +$('#count').value; },
    ask: function (n, p) {
      var m = mode.value, region = INFO[n].region;
      var near = p.filter(function (x) { return INFO[x].region === region && x !== n; });
      var cands = near.length >= 3 ? near : p.filter(function (x) { return x !== n; });
      map.clear();
      if (m === 'pickflag') {
        var opts = Kit.options(n, cands, 4);
        return { type: 'choice', prompt: '<small>Which is the flag of</small>' + esc(n), label: esc(n), answer: flagImg(n, 44),
          choices: opts.map(function (o) { return flagImg(o, 44); }), explain: '',
          after: function () { map.mark(n, C_SEL); map.flyTo(n, false); } };
      }
      var q = {
        type: $('#how').value,
        prompt: m === 'flag' ? '<small>Which country has this flag?</small>' + flagImg(n, 90) : '<small>Which country is highlighted?</small>',
        label: esc(n), answer: esc(n), plain: n, accept: [],
        explain: 'Capital: ' + esc(INFO[n].capital),
        after: function () { if (m === 'name') { map.mark(n, C_SEL); map.setFocus(n); map.flyTo(n); } }
      };
      if (q.type === 'choice') q.choices = Kit.options(esc(n), cands.map(esc), 4);
      return q;
    },
    onShowAnswer: function (n, res) { map.mark(n, res === 'wrong' ? C_HINT : C_OK); map.flyTo(n, false); }
  });

  function changed() {
    var s = { mode: mode.value }; ['region', 'how', 'qmode', 'count', 'view'].forEach(function (id) { s[id] = $('#' + id).value; });
    Kit.store.set(cfg.kind + '.settings', s);
    if (map.isGlobe() !== ($('#view').value === 'globe')) map.setGlobe($('#view').value === 'globe');
    var m = mode.value;
    document.querySelector('.o-type').classList.toggle('hide', !(m === 'name' || m === 'flag'));
    document.querySelector('.o-quiz').classList.toggle('hide', m === 'explore');
    document.querySelector('.o-count').classList.toggle('hide', m === 'explore' || $('#qmode').value !== 'test');
    $('#grid').innerHTML = ''; tapHandler = null;
    if (m === 'explore') explore();
    else if (m === 'find') startFind();
    else { tapHandler = function (n) { if (n) qbox.querySelector('.mastery') || 0; }; quiz.start(); }
  }
  changed();
};
