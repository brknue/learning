/* Atlas engine: shows a labelled diagram with its labels hidden and a numbered dot where each label was.
   Kit.atlas({ key, lead, how, diagrams: [{ id, name, src, unitW, hide: '10-40,52', items: [[name, x, y], …], credit }] })
   unitW: item coordinates were measured on a rendering this many pixels wide (omit = SVG user units).
   hide: indexes into svg.querySelectorAll('path,polygon,rect') to hide (labels drawn as shapes). */
Kit.atlas = function (cfg) {
  'use strict';
  var $ = Kit.$, esc = Kit.esc, NS = 'http://www.w3.org/2000/svg';
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  var multi = cfg.diagrams.length > 1;
  wrap.innerHTML = '<p class="lead">' + cfg.lead + '</p><div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode"><button data-v="explore">Explore</button><button data-v="find" aria-pressed="true">Find it</button><button data-v="name">Name it</button></div></label>' +
    (multi ? '<label>Diagram<select id="dia">' + cfg.diagrams.map(function (d, i) { return '<option value="' + i + '" data-n="' + d.items.length + '">' + esc(d.name) + '</option>'; }).join('') + '</select></label>' : '') +
    '<label class="o-type">Answer by<select id="how"><option value="choice">Choosing</option><option value="type">Typing</option></select></label>' +
    '<label class="o-quiz">Session<select id="qmode"><option value="learn">Learn (endless)</option><option value="test">Test</option></select></label>' +
    '<label class="o-count">Questions<select id="count"><option>10</option><option>25</option><option>50</option><option value="0">All</option></select></label>' +
    '</div>' +
    '<div class="atl-grid"><div class="stage atl-q" id="qbox"></div>' +
    '<div class="atl-fig"><div class="atl-tools"><button class="iconbtn" id="zin" aria-label="Zoom in">+</button><button class="iconbtn" id="zout" aria-label="Zoom out">−</button></div><div id="fig" class="atl-svg"></div></div></div>' +
    '<div class="how"><h2>How it works</h2><ul>' + (cfg.how || '') +
    '<li><b>Explore</b>: tap any dot to see what it points to. <b>Find it</b>: you get a name; tap its dot. <b>Name it</b>: one dot lights up; choose or type its name.</li>' +
    '<li>Lines run from each dot to the part it names. Use + and − (or pinch) to zoom into busy areas.</li>' +
    '<li><b>Learn</b> sessions bring back what you miss; <b>Test</b> asks each once and then lets you practise the misses.</li></ul>' +
    '<p class="credits" id="credit"></p></div>';
  main.appendChild(wrap);
  if (!document.getElementById('atl-css')) {
    var st = document.createElement('style'); st.id = 'atl-css';
    st.textContent = '.atl-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}' +
      '.atl-q{padding:12px 16px;min-height:0!important}.atl-q.pin{position:sticky;top:8px;z-index:3;box-shadow:0 6px 18px rgba(0,0,0,.25)}.atl-q .prompt{margin-bottom:8px}.atl-q .choices{max-width:none}' +
      '.atl-fig{position:relative;border:1px solid var(--line);border-radius:12px;background:#fff;overflow:auto;max-height:82vh;-webkit-overflow-scrolling:touch}' +
      '.atl-svg svg{display:block;width:100%;height:auto;max-height:76vh}.atl-svg.zoomed svg{max-height:none}' +
      '.atl-tools{position:sticky;top:8px;float:right;margin:8px;display:flex;flex-direction:column;gap:6px;z-index:2;height:0;overflow:visible}' +
      '.atl-q{min-height:0}.atl-q .prompt{font-size:20px}' +
      '@media (max-width:899px){.atl-q.pin{top:0}}' +
      '.mk{cursor:pointer}.mk .dot{fill:#1f6feb;stroke:#fff}.mk text{fill:#fff;font-family:system-ui,sans-serif;font-weight:700;text-anchor:middle;dominant-baseline:central;pointer-events:none}' +
      '.mk.sel .dot{fill:#d29922}.mk.ok .dot{fill:#1a7f37}.mk.bad .dot{fill:#cf222e}.mk.dim{opacity:.35}' +
      '.mk.pulse .dot{animation:atlp 1s ease-in-out infinite}@keyframes atlp{50%{stroke-width:var(--sw2)}}' +
      '.mk .hit{fill:transparent}';
    document.head.appendChild(st);
  }
  var stats = new Kit.Stats($('#stats')), qbox = $('#qbox'), fig = $('#fig');
  var saved = Kit.store.get(cfg.key + '.settings', {});
  ['dia', 'how', 'qmode', 'count'].forEach(function (id) { var e = $('#' + id); if (!e) return; if (saved[id] != null) e.value = saved[id]; e.addEventListener('change', id === 'dia' ? load : changed); });
  var mode = Kit.seg($('#mode'), changed); if (saved.mode) mode.set(saved.mode);
  var D = null, items = [], marks = {}, svg = null, zoom = 1, tapHandler = null;
  function dia() { return cfg.diagrams[multi ? +$('#dia').value : 0]; }
  $('#zin').onclick = function () { setZoom(zoom * 1.5); };
  $('#zout').onclick = function () { setZoom(zoom / 1.5); };
  function setZoom(z) { zoom = Math.max(1, Math.min(4, z)); fig.style.width = (zoom * 100) + '%'; fig.classList.toggle('zoomed', zoom > 1); }

  function ranges(s) {
    var out = {}; (s || '').split(',').forEach(function (p) { if (!p) return; var a = p.split('-'), x = +a[0], y = a[1] ? +a[1] : x; for (var i = x; i <= y; i++) out[i] = 1; }); return out;
  }
  function load() {
    D = dia(); setZoom(1);
    $('#credit').innerHTML = 'Diagram: ' + D.credit;
    fig.innerHTML = '<p style="padding:20px;color:#666">Loading…</p>';
    var src = (window.ATLAS_SVG && window.ATLAS_SVG[D.src]);
    (src ? Promise.resolve(src) : fetch(D.src).then(function (r) { return r.text(); })).then(function (txt) {
      fig.innerHTML = txt.replace(/<\?xml[^>]*>/, '').replace(/<!DOCTYPE[^>]*>/i, '');
      svg = fig.querySelector('svg');
      if (!svg.getAttribute('viewBox')) svg.setAttribute('viewBox', '0 0 ' + parseFloat(svg.getAttribute('width')) + ' ' + parseFloat(svg.getAttribute('height')));
      svg.removeAttribute('width'); svg.removeAttribute('height');
      svg.querySelectorAll('script,foreignObject').forEach(function (e) { e.remove(); });
      var hide = ranges(D.hide);
      if (D.hide) svg.querySelectorAll('path,polygon,rect').forEach(function (e, i) { if (hide[i]) e.style.display = 'none'; });
      svg.querySelectorAll('text,flowRoot').forEach(function (e) { e.remove(); });
      var vb = svg.viewBox.baseVal, k = D.unitW ? vb.width / D.unitW : 1, ox = D.unitW ? vb.x : 0, oy = D.unitW ? vb.y : 0;
      var r = D.r || Math.max(vb.width, vb.height) * 0.014;
      r = Math.max(r, 8.5 * vb.width / Math.max(200, fig.clientWidth)); /* at least ~9px on screen, for fingers */
      var g = document.createElementNS(NS, 'g'); svg.appendChild(g);
      items = D.items.map(function (it, i) {
        var x = ox + it[1] * k, y = oy + it[2] * k;
        var m = document.createElementNS(NS, 'g'); m.setAttribute('class', 'mk'); m.setAttribute('data-i', i);
        m.setAttribute('role', 'button'); m.setAttribute('tabindex', '0'); m.setAttribute('aria-label', 'Point ' + (i + 1));
        m.style.setProperty('--sw2', (r * 0.5) + 'px');
        m.innerHTML = '<circle class="hit" cx="' + x + '" cy="' + y + '" r="' + (r * 2.1) + '"/><circle class="dot" cx="' + x + '" cy="' + y + '" r="' + r + '" stroke-width="' + (r * 0.18) + '"/>' +
          '<text x="' + x + '" y="' + y + '" font-size="' + (r * 1.05) + '">' + (i + 1) + '</text>';
        g.appendChild(m);
        return { name: it[0], el: m, i: i };
      });
      svg.addEventListener('click', function (e) { var m = e.target.closest && e.target.closest('.mk'); if (m && tapHandler) tapHandler(items[+m.getAttribute('data-i')]); });
      svg.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var m = e.target.closest && e.target.closest('.mk'); if (m && tapHandler) { e.preventDefault(); tapHandler(items[+m.getAttribute('data-i')]); } });
      changed();
    }).catch(function () { fig.innerHTML = '<p style="padding:20px">Could not load the diagram.</p>'; });
  }
  function clearMarks() { items.forEach(function (it) { it.el.setAttribute('class', 'mk'); }); }
  function setMark(it, c) { it.el.setAttribute('class', 'mk ' + c); }
  function uniqNames() { return Kit.uniq(items.map(function (i) { return i.name; })); }
  function scrollTo(it) {
    if (zoom === 1) return;
    var b = it.el.getBoundingClientRect(), f = fig.parentNode.getBoundingClientRect();
    fig.parentNode.scrollBy({ left: b.left - f.left - f.width / 2, top: b.top - f.top - f.height / 2, behavior: 'smooth' });
  }

  /* explore */
  function explore() {
    stats.reset(); clearMarks();
    qbox.innerHTML = '<p style="margin:0;text-align:center;color:var(--mut)">Tap any dot.</p>';
    tapHandler = function (it) { clearMarks(); setMark(it, 'sel'); qbox.innerHTML = '<div class="prompt" style="margin:0"><small>Point ' + (it.i + 1) + '</small>' + esc(it.name) + '</div>'; };
  }
  /* find: name -> tap its dot (any dot with the same name counts) */
  var order = [], idx = 0, cur = null, misses = [], done = false, tries = 0;
  function idOf(n) { return D.id + ':' + n; }
  function startFind(only) {
    clearMarks(); misses = []; idx = 0;
    var p = only || uniqNames();
    if ($('#qmode').value === 'test') { order = Kit.shuffle(p); var n = +$('#count').value; if (n && !only) order = order.slice(0, n); stats.reset(order.length); }
    else { order = p; stats.reset(0); }
    nextFind();
  }
  function nextFind() {
    clearMarks(); done = false; tries = 0;
    if ($('#qmode').value === 'test') { if (idx >= order.length) return endFind(); cur = order[idx++]; }
    else cur = boxes.weighted(order, function (x) { return 'f' + idOf(x); }, cur && 'f' + idOf(cur));
    qbox.innerHTML = '<div class="prompt" style="margin:0"><small>Tap the dot for</small>' + esc(cur) + '</div><div class="fbwrap"></div><div class="row"><button class="btn" id="give">Show me</button></div>';
    $('#give').onclick = function () { finishFind(false); };
    tapHandler = function (it) {
      if (done) return;
      if (it.name === cur) return finishFind(tries === 0);
      tries++; setMark(it, 'bad');
      qbox.querySelector('.fbwrap').innerHTML = '<div class="fb bad">That is the ' + esc(it.name) + '.' + (tries < 2 ? ' Try again.' : '') + '</div>';
      if (tries >= 2) finishFind(false);
    };
  }
  function finishFind(ok) {
    done = true; stats.add(ok ? 'right' : 'wrong'); boxes.mark('f' + idOf(cur), ok);
    if (!ok) misses.push(cur);
    items.forEach(function (it) { if (it.name === cur) { setMark(it, ok ? 'ok' : 'sel pulse'); scrollTo(it); } });
    qbox.querySelector('.fbwrap').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Correct!' : 'It is the flashing dot.') + '</div>';
    qbox.querySelector('.row').innerHTML = '<button class="btn primary" id="nx">Next ⏎</button>';
    $('#nx').onclick = nextFind; $('#nx').focus({ preventScroll: true });
  }
  function endFind() {
    stats.stop(); tapHandler = null;
    qbox.innerHTML = '<div class="result"><h2>Finished</h2><div class="score">' + stats.score() + ' / ' + stats.done + '</div><div class="row"><button class="btn primary" id="again">Go again</button>' +
      (misses.length ? '<button class="btn" id="miss">Practise the ' + misses.length + ' miss' + (misses.length > 1 ? 'es' : '') + '</button>' : '') + '</div>' +
      (misses.length ? '<p style="text-align:center;color:var(--mut)">' + misses.map(esc).join(', ') + '</p>' : '') + '</div>';
    $('#again').onclick = function () { startFind(); };
    if (misses.length) $('#miss').onclick = function () { startFind(misses.slice()); };
  }
  var boxes = new Kit.Boxes(cfg.key);
  /* name: highlighted dot -> choose/type */
  var quiz = new Kit.Quiz({
    stage: qbox, stats: stats, key: cfg.key + '.n',
    pool: function () { return items; }, id: function (it) { return idOf(it.name) + '#' + it.i; },
    mode: function () { return $('#qmode').value; }, count: function () { return +$('#count').value; },
    ask: function (it, p) {
      clearMarks(); setMark(it, 'sel pulse'); scrollTo(it);
      var q = { type: $('#how').value, prompt: '<small>What does dot ' + (it.i + 1) + ' point to?</small>', label: 'Dot ' + (it.i + 1), answer: esc(it.name), plain: it.name, accept: [] };
      if (q.type === 'choice') q.choices = Kit.options(esc(it.name), uniqNames().map(esc), 4);
      return q;
    },
    onShowAnswer: function (it, res) { setMark(it, res === 'wrong' ? 'bad' : 'ok'); }
  });
  function changed() {
    if (!items.length) return;
    var s = { mode: mode.value }; ['dia', 'how', 'qmode', 'count'].forEach(function (id) { var e = $('#' + id); if (e) s[id] = e.value; });
    Kit.store.set(cfg.key + '.settings', s);
    var m = mode.value;
    document.querySelector('.o-type').classList.toggle('hide', m !== 'name');
    document.querySelector('.o-quiz').classList.toggle('hide', m === 'explore');
    document.querySelector('.o-count').classList.toggle('hide', m === 'explore' || $('#qmode').value !== 'test');
    tapHandler = null;
    qbox.classList.toggle('pin', m !== 'name');
    if (m === 'explore') explore();
    else if (m === 'find') startFind();
    else { tapHandler = function () {}; quiz.start(); }
  }
  load();
};
