/* 3D atlas page: Kit.atlas3d({ key, lead, how, noun, nouns, regions: [[label, [groups]]], info: { name: note }, twoD: '2d/', systems: true })
   systems: adds a "Which system?" quiz (groups named "Skeleton · …", "Muscles · …", "Organs · <system>").
   Uses window.MODEL3D (from the tool's model.js) and assets/viewer3d.js.
   Quiz names are part names; left and right copies share a name, and tapping either one counts. */
Kit.atlas3d = function (cfg) {
  'use strict';
  var $ = Kit.$, esc = Kit.esc, M = window.MODEL3D;
  var noun = cfg.noun || 'part', nouns = cfg.nouns || noun + 's';
  var regions = cfg.regions || [['Whole body', null]];
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  wrap.innerHTML = '<p class="lead">' + cfg.lead + '</p><div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode"><button data-v="explore" aria-pressed="true">Explore</button><button data-v="find">Find it</button><button data-v="name">Name it</button>' + (cfg.systems ? '<button data-v="system">Which system?</button>' : '') + '</div></label>' +
    '<label>Region<select id="region">' + regions.map(function (r, i) { return '<option value="' + i + '">' + esc(r[0]) + '</option>'; }).join('') + '</select></label>' +
    '<label class="o-quiz">Session<select id="qmode"><option value="learn">Learn</option><option value="test">Test</option></select></label>' +
    '<label class="o-type">Answer by<select id="how"><option value="choice">Picking</option><option value="type">Typing</option></select></label>' +
    '<label class="o-count">Questions<select id="count"><option>10</option><option>25</option><option>50</option><option value="0">All</option></select></label>' +
    '<label>Side<div class="seg" id="side"><button data-v="both" aria-pressed="true">Both</button><button data-v="L">Left</button><button data-v="R">Right</button></div></label>' +
    '<label>View<div class="v3tools"><button type="button" class="btn" id="xray" aria-pressed="false">X-ray</button><button type="button" class="btn" id="peel" aria-pressed="false">Peel mode</button><button type="button" class="btn" id="unhide">Show hidden</button><button type="button" class="btn" id="rv">Reset view</button></div></label>' +
    '<label>Find ' + (/^[aeiou]/i.test(noun) ? 'an ' : 'a ') + esc(noun) + '<input type="text" id="search" list="names3d" placeholder="e.g. ' + esc(M.parts[0].name) + '" autocomplete="off"><datalist id="names3d"></datalist></label>' +
    '</div>' +
    '<div class="stage v3stage"><div class="v3q" id="qbox"></div><div class="v3view" id="view"><div class="v3card hide" id="card"></div><svg class="v3line" id="line"><line/></svg>' +
    '<div class="v3zoom"><button class="iconbtn" id="zin" aria-label="Zoom in">+</button><button class="iconbtn" id="zout" aria-label="Zoom out">−</button><button class="iconbtn" id="turn" aria-label="Turn around">⟲</button></div>' +
    '<p class="v3hint">Drag to turn · pinch or scroll to zoom · two fingers or right-drag to move</p></div></div>' +
    '<div class="how"><h2>How it works</h2><ul>' + (cfg.how || '') +
    '<li><b>Explore</b>: tap any ' + esc(noun) + ' to see its name, or step through them with the arrows. <b>Find it</b>: you get a name; tap that ' + esc(noun) + '. <b>Name it</b>: one ' + esc(noun) + ' lights up; pick or type its name.</li>' +
    '<li><b>X-ray</b> makes everything see-through except what is lit, so you can tap things hidden behind. <b>Peel mode</b> hides each ' + esc(noun) + ' you tap; <b>Show hidden</b> brings them back.</li>' +
    '<li>Left and right copies have one name: tap either. <b>Side</b> shows one half only. Choosing a region on the left leaves the rest as faint glass.</li>' +
    (cfg.twoD ? '<li>Prefer flat labelled drawings? The <a href="' + (window.LEARNING_MEDIA || '') + cfg.twoD + '">2D diagrams</a> are still here.</li>' : '') + '</ul>' +
    '<p class="credits">3D model: ' + M.credit + ' Simplified and coloured for this site.</p></div>';
  main.appendChild(wrap);
  var st = document.createElement('style');
  st.textContent = '.v3stage{padding:0;overflow:hidden;position:relative}' +
    '.v3q{padding:14px 16px 6px;text-align:center;position:relative;z-index:2}.v3q .prompt{margin:0 0 6px}.v3q .choices{max-width:none}' +
    '.v3nav{display:flex;align-items:center;justify-content:center;gap:14px}.v3nav .prompt{margin:0;min-width:0}.v3nav button{flex:0 0 auto}' +
    '.v3count{font-family:var(--mono);font-size:11px;color:var(--mut)}' +
    '.v3view{position:relative;height:calc(100vh - 210px);height:calc(100dvh - 210px);max-height:900px;min-height:360px}.v3view canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab}' +
    '.v3view canvas:active{cursor:grabbing}' +
    '.v3card{position:absolute;z-index:3;pointer-events:none;background:var(--panel);border:1px solid var(--acc);color:var(--head);border-radius:6px;padding:4px 10px;font-weight:600;font-size:14px;white-space:nowrap;transform:translate(-50%,-100%)}' +
    '.v3card small{display:block;font-family:var(--mono);font-weight:400;font-size:10.5px;color:var(--mut)}' +
    '.v3line{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}.v3line line{stroke:var(--acc);stroke-width:1.2}' +
    '.v3zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px;z-index:3}.v3zoom .iconbtn{background:var(--bg);font-size:17px}' +
    '.v3hint{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-family:var(--mono);font-size:10.5px;color:var(--mut);margin:0;pointer-events:none}' +
    '.v3tools{display:flex;flex-wrap:wrap;gap:6px}.v3tools .btn{min-height:32px;padding:3px 10px;font-size:12.5px}.v3tools .btn[aria-pressed=true]{border-color:var(--acc);background:var(--accbg);color:var(--acc)}' +
    '@media (max-width:899px){.v3view{height:54vh;height:54dvh;min-height:300px}.v3hint{display:none}}';
  document.head.appendChild(st);

  var stats = new Kit.Stats($('#stats')), qbox = $('#qbox');
  var view = new Viewer3D($('#view'), M);
  if (!view.ok) return;
  var P = view.parts;
  var COL = { sel: [0.43, 0.82, 0.91], ok: [0.37, 0.83, 0.55], bad: [1, 0.45, 0.4], ask: [0.95, 0.72, 0.25] };
  var byName = {}; P.forEach(function (p) { (byName[p.name] = byName[p.name] || []).push(p.i); });
  $('#names3d').innerHTML = Object.keys(byName).sort().map(function (n) { return '<option value="' + esc(n) + '">'; }).join('');
  var saved = Kit.store.get(cfg.key + '.settings', {});
  ['region', 'how', 'qmode', 'count'].forEach(function (id) { var e = $('#' + id); if (saved[id] != null) e.value = saved[id]; if (e.selectedIndex < 0) e.selectedIndex = 0; e.addEventListener('change', changed); });
  var mode = Kit.seg($('#mode'), changed); if (saved.mode) mode.set(saved.mode);
  var side = Kit.seg($('#side'), function () { applyVisible(); changed(); });
  [].forEach.call($('#region').options, function (o, i) { o.setAttribute('data-n', namesIn(i).length); });

  function regionGroups(i) { return regions[i == null ? +$('#region').value : i][1]; }
  function inRegion(p, i) { var g = regionGroups(i); return !g || g.indexOf(p.group) >= 0; }
  function sideOk(p) { return side.value === 'both' || !p.side || p.side === side.value; }
  function namesIn(i) { var s = {}; P.forEach(function (p) { if (inRegion(p, i) && sideOk(p)) s[p.name] = 1; }); return Object.keys(s); }
  var peeled = {};
  function applyVisible() { P.forEach(function (p) { view.setHidden(p.i, !sideOk(p) || !!peeled[p.i]); view.setGhost(p.i, !inRegion(p)); }); }

  // ---- name card with a leader line ----
  var cardFor = -1;
  function showCard(i, sub) {
    cardFor = i;
    var c = $('#card');
    if (i < 0) { c.classList.add('hide'); $('#line').style.display = 'none'; return; }
    c.innerHTML = esc(P[i].full || P[i].name) + (sub ? '<small>' + sub + '</small>' : '');
    c.classList.remove('hide'); $('#line').style.display = ''; placeCard();
  }
  function placeCard() {
    if (cardFor < 0) return;
    var pt = view.project(cardFor), c = $('#card'), vw = $('#view').clientWidth;
    var x = Math.max(70, Math.min(vw - 70, pt.x + (pt.x < vw / 2 ? -60 : 60))), y = Math.max(46, pt.y - 50);
    c.style.left = x + 'px'; c.style.top = y + 'px';
    var l = $('#line line'); l.setAttribute('x1', x); l.setAttribute('y1', y); l.setAttribute('x2', pt.x); l.setAttribute('y2', pt.y);
  }
  view.onDraw = placeCard;
  function light(name, col) { (byName[name] || []).forEach(function (i) { view.setColor(i, col); }); }
  function focusName(name) { var l = (byName[name] || []).filter(function (i) { return !P[i].hidden; }); view.focus(l.length ? l : byName[name] || []); }

  // ---- view tools ----
  var xray = $('#xray'), peel = $('#peel');
  xray.onclick = function () { view.xray = !view.xray; xray.setAttribute('aria-pressed', view.xray); view.draw(); };
  peel.onclick = function () { var on = peel.getAttribute('aria-pressed') !== 'true'; peel.setAttribute('aria-pressed', on); };
  $('#unhide').onclick = function () { peeled = {}; applyVisible(); };
  $('#rv').onclick = function () { view.reset(); };
  $('#zin').onclick = function () { view.zoom(0.7); };
  $('#zout').onclick = function () { view.zoom(1.4); };
  $('#turn').onclick = function () { view.turn(view.cam.yaw + Math.PI); };
  $('#search').addEventListener('change', function () {
    var q = Kit.norm(this.value), hit = Object.keys(byName).filter(function (n) { return Kit.norm(n) === q; })[0] || Object.keys(byName).filter(function (n) { return Kit.norm(n).indexOf(q) >= 0; })[0];
    if (!hit) return;
    if (mode.value !== 'explore') { mode.set('explore'); changed(); }
    exploreShow(hit); this.value = ''; this.blur();
    document.body.classList.remove('sheet');
  });
  view.onPick = function (i) {
    if (i < 0) return;
    if (peel.getAttribute('aria-pressed') === 'true') { peeled[i] = 1; view.setHidden(i, true); if (cardFor === i) showCard(-1); return; }
    if (tap) tap(P[i]);
  };
  var tap = null;

  // ---- explore ----
  var exList = [], exAt = 0;
  function exploreShow(name) {
    view.clearColors(); light(name, COL.sel);
    exAt = Math.max(0, exList.indexOf(name));
    var i = (byName[name] || []).filter(function (k) { return !P[k].hidden; })[0]; if (i == null) i = byName[name][0];
    qbox.querySelector('.prompt').innerHTML = '<small>Explore · ' + esc(regions[+$('#region').value][0]) + '</small>' + esc(name);
    qbox.querySelector('.v3count').textContent = (exList.indexOf(name) + 1 || '–') + ' of ' + exList.length + (cfg.info && cfg.info[name] ? ' · ' + cfg.info[name] : '');
    showCard(i, P[i].group); focusName(name);
  }
  function explore() {
    stats.reset(); view.clearColors(); showCard(-1);
    exList = namesIn().sort(); exAt = 0;
    qbox.innerHTML = '<div class="v3nav"><button class="iconbtn" id="prev" aria-label="Previous">‹</button><div class="prompt"><small>Explore · ' + esc(regions[+$('#region').value][0]) + '</small>Tap any ' + esc(noun) + '</div><button class="iconbtn" id="next" aria-label="Next">›</button></div><p class="v3count">' + exList.length + ' ' + esc(nouns) + '</p>';
    $('#prev').onclick = function () { exploreShow(exList[(exAt - 1 + exList.length) % exList.length]); };
    $('#next').onclick = function () { exploreShow(exList[cardFor < 0 ? 0 : (exAt + 1) % exList.length]); };
    tap = function (p) { exploreShow(p.name); };
  }
  document.addEventListener('keydown', function (e) {
    if (mode.value !== 'explore' || /INPUT|SELECT|TEXTAREA|CANVAS/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') $('#next').click(); else if (e.key === 'ArrowLeft') $('#prev').click();
  });

  // ---- find it ----
  var boxes = new Kit.Boxes(cfg.key), order = [], idx = 0, cur = null, misses = [], done = false, tries = 0;
  function startFind(only) {
    view.clearColors(); showCard(-1); misses = []; idx = 0;
    var p = only || namesIn();
    if ($('#qmode').value === 'test') { order = Kit.shuffle(p); var n = +$('#count').value; if (n && !only) order = order.slice(0, n); stats.reset(order.length); }
    else { order = p; stats.reset(0); }
    nextFind();
  }
  function nextFind() {
    view.clearColors(); showCard(-1); done = false; tries = 0;
    if ($('#qmode').value === 'test') { if (idx >= order.length) return endFind(); cur = order[idx++]; }
    else cur = boxes.weighted(order, function (x) { return 'f:' + x; }, cur && 'f:' + cur);
    qbox.innerHTML = '<div class="prompt"><small>Find it' + ($('#qmode').value === 'test' ? ' · ' + idx + ' of ' + order.length : '') + '</small>' + esc(cur) + '</div><div class="fbwrap"></div><div class="row" style="margin-top:6px"><button class="btn" id="give">Show me</button></div>';
    $('#give').onclick = function () { finishFind(false); };
    tap = function (p) {
      if (done) return;
      if (p.name === cur) return finishFind(tries === 0);
      tries++; view.setColor(p.i, COL.bad); showCard(p.i, 'not this one');
      qbox.querySelector('.fbwrap').innerHTML = '<div class="fb bad">That is the ' + esc(p.name) + '.' + (tries < 2 ? ' Try again.' : '') + '</div>';
      if (tries >= 2) finishFind(false);
    };
  }
  function finishFind(ok) {
    done = true; stats.add(ok ? 'right' : 'wrong'); boxes.mark('f:' + cur, ok); if (!ok) misses.push(cur);
    light(cur, ok ? COL.ok : COL.ask);
    var i = byName[cur].filter(function (k) { return !P[k].hidden; })[0]; if (i == null) i = byName[cur][0];
    showCard(i, ok ? 'correct' : 'here it is'); if (!ok) focusName(cur);
    qbox.querySelector('.fbwrap').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Correct!' : 'It is the one lit in orange.') + (cfg.info && cfg.info[cur] ? '<span class="more">' + esc(cfg.info[cur]) + '</span>' : '') + '</div>';
    qbox.querySelector('.row').innerHTML = '<button class="btn primary" id="nx">Next ⏎</button>';
    $('#nx').onclick = nextFind; if (!Kit.touch) $('#nx').focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) { if (done && e.key === 'Enter' && mode.value === 'find' && $('#nx') && e.target.tagName !== 'BUTTON') { e.preventDefault(); nextFind(); } });
  function endFind() {
    stats.stop(); tap = null;
    qbox.innerHTML = '<div class="result" style="padding:10px 0"><h2>Finished</h2><div class="score">' + stats.score() + ' / ' + stats.done + '</div><div class="row"><button class="btn primary" id="again">Go again</button>' +
      (misses.length ? '<button class="btn" id="miss">Practise the ' + misses.length + ' miss' + (misses.length > 1 ? 'es' : '') + '</button>' : '') + '</div>' +
      (misses.length ? '<p style="text-align:center;color:var(--mut)">' + misses.map(esc).join(', ') + '</p>' : '') + '</div>';
    var pct = Math.round(stats.score() / Math.max(1, stats.done) * 100), best = Kit.store.get(cfg.key + '.best', null);
    if (best == null || pct > best) Kit.store.set(cfg.key + '.best', pct);
    $('#again').onclick = function () { startFind(); };
    if (misses.length) $('#miss').onclick = function () { startFind(misses.slice()); };
  }

  // ---- name it ----
  var quiz = new Kit.Quiz({
    stage: qbox, stats: stats, key: cfg.key + '.n',
    pool: function () { return namesIn(); }, id: function (n) { return n; },
    mode: function () { return $('#qmode').value; }, count: function () { return +$('#count').value; },
    ask: function (n, pool) {
      view.clearColors(); showCard(-1); light(n, COL.ask); focusName(n);
      var q = { type: $('#how').value, prompt: '<small>Name it · what is lit in orange?</small>', label: esc(n), answer: esc(n), plain: n, accept: [], explain: cfg.info && cfg.info[n] ? esc(cfg.info[n]) : '' };
      if (q.type === 'choice') {
        var same = pool.filter(function (x) { return x !== n && P[byName[x][0]].group === P[byName[n][0]].group; });
        q.choices = Kit.options(esc(n), (same.length >= 3 ? same : pool).map(esc), 4);
      }
      return q;
    },
    onShowAnswer: function (n, res) { light(n, res === 'wrong' ? COL.bad : COL.ok); var i = byName[n][0]; showCard(i); }
  });

  // ---- which system? (Body Explorer) ----
  function systemOf(n) {
    var g = P[byName[n][0]].group.split(' · ');
    return g[0] === 'Skeleton' ? 'Skeletal system' : g[0] === 'Muscles' ? 'Muscular system' : g[1] === 'Heart' ? 'Circulatory system' : (g[1] || g[0]) + ' system';
  }
  var sysQuiz = cfg.systems && new Kit.Quiz({
    stage: qbox, stats: stats, key: cfg.key + '.s',
    pool: function () { return namesIn(); }, id: function (n) { return n; },
    mode: function () { return $('#qmode').value; }, count: function () { return +$('#count').value; },
    ask: function (n, pool) {
      view.clearColors(); showCard(-1); light(n, COL.ask); focusName(n);
      var a = systemOf(n), all = {}; P.forEach(function (p) { all[systemOf(p.name)] = 1; });
      return { type: 'choice', prompt: '<small>Which system?</small>Which body system does the <b>' + esc(n) + '</b> (lit in orange) belong to?', label: esc(n), answer: esc(a), plain: a,
        choices: Kit.options(esc(a), Object.keys(all).filter(function (x) { return x !== a; }).map(esc), 4) };
    },
    onShowAnswer: function (n, res) { light(n, res === 'wrong' ? COL.bad : COL.ok); showCard(byName[n][0]); }
  });

  function changed() {
    var s = { mode: mode.value }; ['region', 'how', 'qmode', 'count'].forEach(function (id) { s[id] = $('#' + id).value; });
    Kit.store.set(cfg.key + '.settings', s);
    var m = mode.value;
    document.querySelector('.o-type').classList.toggle('hide', m !== 'name');   // "Which system?" is always picking
    document.querySelector('.o-quiz').classList.toggle('hide', m === 'explore');
    document.querySelector('.o-count').classList.toggle('hide', m === 'explore' || $('#qmode').value !== 'test');
    tap = null; applyVisible();
    var names = namesIn(); view.focus([].concat.apply([], names.map(function (n) { return byName[n]; })));
    if (m === 'explore') explore();
    else if (m === 'find') startFind();
    else if (m === 'system' && sysQuiz) { tap = function () {}; sysQuiz.start(); }
    else { tap = function () {}; quiz.start(); }
  }
  changed();
};
