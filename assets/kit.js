/* Shared helpers for every Learning tool.
   All tools share the brknue.github.io origin with the other sites, so every
   localStorage key here starts with "learning." (tools use their own
   dark theme, learning.theme). */
(function () {
  /* Tools are dark by default; Preferences can switch to light (saved as learning.theme, not shared with the home page). */
  var t = null, z = null;
  try { t = JSON.parse(localStorage.getItem('learning.theme')); z = JSON.parse(localStorage.getItem('learning.size')); } catch (e) {}
  document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  if (z) document.documentElement.setAttribute('data-size', z);
})();

var Kit = (function () {
  'use strict';
  var K = {};

  K.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var actx = null;
  K.audio = function () {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!actx) actx = new AC();
    if (actx.state === 'suspended') actx.resume();
    return actx;
  };
  function unlock() {
    var a = K.audio();
    if (a) { var b = a.createBuffer(1, 1, 22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(0); }
    if (window.speechSynthesis && !K._spoke) { try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); K._spoke = 1; } catch (e) {} }
    ['touchend', 'pointerdown', 'keydown'].forEach(function (ev) { document.removeEventListener(ev, unlock, true); });
  }
  ['touchend', 'pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, unlock, true); });
  K.touch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
  K.say = function (text, lang, rate) {
    if (!window.speechSynthesis) return false;
    var u = new SpeechSynthesisUtterance(text); u.lang = lang || 'en-US'; u.rate = rate || 0.9;
    var vs = speechSynthesis.getVoices(), l = (lang || 'en').toLowerCase();
    var v = vs.filter(function (x) { return x.lang && x.lang.toLowerCase().replace('_', '-') === l; })[0] || vs.filter(function (x) { return x.lang && x.lang.toLowerCase().slice(0, 2) === l.slice(0, 2); })[0];
    if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u); return true;
  };
  K.$ = function (sel, root) { return (root || document).querySelector(sel); };
  K.el = function (tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    }
    if (html != null) e.innerHTML = html;
    return e;
  };
  K.shuffle = function (a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  };
  K.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  K.sample = function (a, n) { return K.shuffle(a).slice(0, n); };
  K.uniq = function (a) { var s = {}, o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; };

  K.store = {
    get: function (k, d) { try { var v = localStorage.getItem('learning.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('learning.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* Loose answer matching for typed answers */
  K.norm = function (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['\u2019`.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/^the /, '').replace(/(^| )saint(?= |$)/g, '$1st').replace(/ /g, '');
  };
  K.lev = function (a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  };
  /* returns 'right' | 'close' | 'wrong' */
  K.grade = function (given, answers, strict) {
    var g = K.norm(given);
    if (!g) return 'wrong';
    var best = 99;
    for (var i = 0; i < answers.length; i++) {
      var a = K.norm(answers[i]);
      if (g === a) return 'right';
      best = Math.min(best, K.lev(g, a) / Math.max(1, a.length) * 10 + (a.length < 5 ? 5 : 0));
    }
    return !strict && best <= 2.6 ? 'close' : 'wrong';
  };

  /* Page shell: header with stats, list panel (left), stage (middle), settings (right).
     Built after the tool has made its own .controls / #stats / .stage inside <main>, so every tool gets it. */
  var LIST_IDS = ['dia', 'region', 'group', 'set', 'drill', 'script', 'fam', 'course'];
  var LIST_NAMES = { dia: 'Study one diagram at a time', region: 'Regions', group: 'Groups', set: 'Sets', drill: 'Drills, in order', script: 'Scripts', fam: 'Families', course: 'Courses' };
  var MODE_INFO = {
    explore: 'Go through everything at your own pace, tap anything to see its name. No score.',
    learn: 'Questions without an end. Misses come back a few questions later until you get them right.',
    test: 'Each one once, timed, no help. Your best score is saved in this browser.'
  };
  function fire(el) {
    if (!el) return;
    if (el.classList && el.classList.contains('seg')) { var b = el.querySelector('[aria-pressed=true]'); if (b) b.click(); }
    else el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function segBtn(seg, v) { return seg && seg.querySelector('button[data-v="' + v + '"]'); }
  function modal(html, cls) {
    var m = K.el('div', { class: 'sh-modal' + (cls ? ' ' + cls : ''), role: 'dialog', 'aria-modal': 'true' });
    m.innerHTML = '<div><button class="x" type="button" aria-label="Close">×</button>' + html + '</div>';
    function close() { m.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    m.addEventListener('click', function (e) { if (e.target === m || e.target.classList.contains('x')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(m);
    var f = m.querySelector('.sh-pick button, button.x'); if (f && !K.touch) f.focus();
    m.close = close;
    return m;
  }
  K.modal = modal;

  K.chrome = function () {
    var main = document.querySelector('main');
    var title = document.body.getAttribute('data-title') || document.title;
    var home = window.LEARNING_HOME || document.body.getAttribute('data-home') || '../';
    var words = title.split(' ');
    var h1 = words.length > 1 ? K.esc(words.slice(0, -1).join(' ')) + ' <em>' + K.esc(words[words.length - 1]) + '</em>' : '<em>' + K.esc(title) + '</em>';
    var leadEl = main.querySelector('.lead');
    var statsEl = main.querySelector('.stats');
    var controls = main.querySelector('.controls');
    var stage = main.querySelector('.stage');
    var how = main.querySelector('.how');
    var credits = how && how.querySelector('.credits');
    if (!stage) { oldChrome(main, title, home); return; }

    var top = K.el('header', { class: 'sh-top' });
    top.innerHTML = '<div class="sh-brand"><a class="sh-home" href="' + home + '">← All tools</a><h1>' + h1 + '</h1>' +
      (leadEl ? '<p>' + leadEl.innerHTML + '</p>' : '') + '</div><div class="sh-stats"></div>';
    if (statsEl) top.querySelector('.sh-stats').appendChild(statsEl);

    var grid = K.el('div', { class: 'sh-grid' });
    var left = K.el('aside', { class: 'sh-l panel', 'aria-label': 'Choose what to study' });
    var mid = K.el('section', { class: 'sh-c' });
    var right = K.el('aside', { class: 'sh-r panel', id: 'settings', 'aria-label': 'Settings' });
    // everything the tool made goes in the middle, in order (lead/how are hidden there by CSS)
    while (main.firstChild) mid.appendChild(main.firstChild);
    // unwrap plain wrapper divs so lead/how/controls sit directly in the middle column
    [].slice.call(mid.children).forEach(function (c) {
      if (c.tagName === 'DIV' && !c.className && !c.id && c.querySelector('.stage')) { while (c.firstChild) mid.insertBefore(c.firstChild, c); c.remove(); }
    });

    // ---- left list from the first suitable <select> ----
    var listSel = null;
    if (controls) for (var i = 0; i < LIST_IDS.length && !listSel; i++) {
      var s = controls.querySelector('select#' + LIST_IDS[i]);
      if (s && s.options.length >= 2 && s.options.length <= 40) listSel = s;
    }
    if (listSel) {
      var lab = listSel.closest('label');
      var name = lab ? (lab.firstChild && lab.firstChild.nodeType === 3 ? lab.firstChild.textContent.trim() : '') : '';
      left.innerHTML = '<p class="ph3">' + K.esc(LIST_NAMES[listSel.id] && !/^(Diagram|Region|Group|Set)$/.test(name) ? name || LIST_NAMES[listSel.id] : LIST_NAMES[listSel.id] || name) + '</p><ul class="sh-list"></ul>';
      var ul = left.querySelector('ul');
      var paintList = function () {
        ul.innerHTML = [].map.call(listSel.options, function (o) {
          var cnt = o.getAttribute('data-n');
          return '<li><button type="button" data-v="' + K.esc(o.value) + '" aria-pressed="' + (o.value === listSel.value) + '"><span>' + K.esc(o.textContent) + '</span>' + (cnt ? '<small>' + K.esc(cnt) + '</small>' : '') + '</button></li>';
        }).join('');
      };
      paintList();
      ul.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        listSel.value = b.getAttribute('data-v');
        listSel.dispatchEvent(new Event('change', { bubbles: true }));
        paintList();
      });
      listSel.addEventListener('change', paintList);
      if (lab) lab.classList.add('sh-gone');
      K.refreshList = paintList;
    } else grid.classList.add('nolist');

    // ---- one Mode control: Explore / Learn / Test, like every tool ----
    var modeSeg = controls && controls.querySelector('.seg#mode');
    var qmode = controls && controls.querySelector('#qmode');
    var unified = null;
    if (modeSeg && qmode && segBtn(modeSeg, 'explore')) {
      var mlab = modeSeg.closest('label');
      var qlab = qmode.closest('label');
      unified = K.el('label', { class: 'sh-mode' });
      unified.innerHTML = 'Mode<div class="seg"><button type="button" data-v="explore">Explore</button><button type="button" data-v="learn">Learn</button><button type="button" data-v="test">Test</button></div>';
      var useg = unified.querySelector('.seg');
      var qmodeIsSeg = qmode.classList.contains('seg');
      var setQ = function (v) { if (qmodeIsSeg) qmode.set(v); else qmode.value = v; };
      var getQ = function () { return qmodeIsSeg ? qmode.value : qmode.value; };
      var paintU = function () {
        var v = modeSeg.value === 'explore' ? 'explore' : getQ();
        useg.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v); });
        if (mlab) mlab.classList.toggle('sh-gone', v === 'explore');
      };
      useg.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var v = b.getAttribute('data-v');
        if (v === 'explore') segBtn(modeSeg, 'explore').click();
        else {
          setQ(v);
          if (modeSeg.value === 'explore') { var nb = [].filter.call(modeSeg.querySelectorAll('button'), function (x) { return x.getAttribute('data-v') !== 'explore'; })[0]; nb.click(); }
          else if (qmodeIsSeg) fire(qmode); else qmode.dispatchEvent(new Event('change', { bubbles: true }));
        }
        paintU();
      });
      modeSeg.addEventListener('click', function () { setTimeout(paintU); });
      segBtn(modeSeg, 'explore').classList.add('sh-gone');
      if (mlab && mlab.firstChild && mlab.firstChild.nodeType === 3) mlab.firstChild.textContent = 'Questions';
      if (qlab) qlab.classList.add('sh-gone');
      controls.insertBefore(unified, controls.firstChild);
      paintU();
      K.setMode = function (v) { var b = useg.querySelector('[data-v="' + v + '"]'); if (b) b.click(); };
    } else if (modeSeg) {
      K.setMode = function (v) { var b = segBtn(modeSeg, v); if (b) b.click(); };
      var ml = modeSeg.closest('label'); if (ml) controls.insertBefore(ml, controls.firstChild);
    }

    // ---- right panel: settings ----
    right.innerHTML = '<div class="sh-done"><b>Settings</b><button class="btn" type="button" data-a="close">Done</button></div>';
    if (controls) right.appendChild(controls);
    var acts = K.el('div', { class: 'sh-acts' });
    acts.innerHTML = '<button class="btn primary" type="button" data-a="restart">Restart</button><button class="btn" type="button" data-a="clean">Clean view</button>';
    right.appendChild(acts);
    var note = K.el('p', { class: 'sh-note' });
    right.appendChild(note);
    var links = K.el('div', { class: 'sh-links' });
    links.innerHTML = '<button type="button" data-a="prefs">Preferences</button><button type="button" data-a="keys">Keys</button>' + (how ? '<button type="button" data-a="how">How it works</button>' : '');
    right.appendChild(links);
    if (credits) {
      var d = K.el('details'); d.innerHTML = '<summary>Credits</summary>'; d.appendChild(credits); right.appendChild(d);
    }
    right.appendChild(K.el('p', { class: 'sh-foot' }, 'Part of <a href="' + home + '">Learning</a>. Progress stays in this browser.'));

    if (listSel) grid.appendChild(left); grid.appendChild(mid); grid.appendChild(right);
    main.appendChild(top); main.appendChild(grid);
    var bar = K.el('div', { class: 'sh-bar' }, '<button class="btn" type="button" data-a="open">Settings</button>');
    main.appendChild(bar);
    document.body.appendChild(K.el('div', { class: 'sh-scrim' }));
    document.body.appendChild(K.el('button', { class: 'btn sh-exit', type: 'button' }, 'Exit clean view'));

    // ---- notes: best score and how much is learned ----
    var key = document.body.getAttribute('data-key') || (location.pathname.split('/').filter(Boolean).slice(-1)[0] || '').replace(/\.html$/, '');
    function paintNote() {
      var best = K.store.get(key + '.best', null), bx = K.store.get(key + '.boxes', null);
      var known = 0; if (bx) for (var j in bx) if (bx[j] >= 3) known++;
      note.innerHTML = (best == null ? 'No test taken here yet.' : 'Best test: ' + best + '%') + '<br>Learned so far: ' + known;
    }
    paintNote();
    setInterval(paintNote, 4000);

    // ---- actions ----
    function openSheet(on) { document.body.classList.toggle('sheet', on); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (e.target.classList.contains('sh-scrim')) return openSheet(false);
      if (e.target.classList.contains('sh-exit')) return document.body.classList.remove('clean');
      if (!b || !b.closest('.sh-r,.sh-bar')) return;
      var a = b.getAttribute('data-a');
      if (a === 'open') openSheet(true);
      else if (a === 'close') openSheet(false);
      else if (a === 'restart') { openSheet(false); restart(); }
      else if (a === 'clean') { openSheet(false); document.body.classList.add('clean'); }
      else if (a === 'prefs') prefs();
      else if (a === 'keys') keys();
      else if (a === 'how') { var c = how.cloneNode(true); var cr = c.querySelector('.credits'); if (cr) cr.remove(); modal('<p class="k">' + K.esc(title) + '</p><h2>How it works</h2>' + c.outerHTML); }
    });
    function restart() {
      if (modeSeg) fire(modeSeg);
      else if (controls) { var f = controls.querySelector('select,.seg'); fire(f); }
    }
    K.restart = restart;
    function keys() {
      var rows = [['1 – 9', 'Pick an answer'], ['Enter', 'Check, then next question'], ['Esc', 'Close a window']];
      if (document.querySelector('.play,[data-a=replay]') || /morse|birds|accents|languages/.test(key)) rows.push(['Space', 'Play the sound again (where there is one)']);
      if (document.querySelector('canvas')) rows.push(['Drag · pinch · wheel', 'Move and zoom the map']);
      modal('<p class="k">' + K.esc(title) + '</p><h2>Keys</h2><table class="keys">' + rows.map(function (r) { return '<tr><td><kbd>' + r[0] + '</kbd></td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>');
    }
    function prefs() {
      var th = document.documentElement.getAttribute('data-theme'), sz = document.documentElement.getAttribute('data-size') || '100';
      var m = modal('<p class="k">' + K.esc(title) + '</p><h2>Preferences</h2>' +
        '<div class="sh-pref"><span>Theme</span><div class="seg" id="pTheme"><button data-v="dark">Dark</button><button data-v="light">Light</button></div></div>' +
        '<div class="sh-pref"><span>Text size</span><div class="seg" id="pSize"><button data-v="100">100%</button><button data-v="115">115%</button><button data-v="130">130%</button></div></div>' +
        '<p class="small">Saved in this browser for every tool.</p>');
      var t = K.seg(m.querySelector('#pTheme'), function (v) { document.documentElement.setAttribute('data-theme', v); K.store.set('theme', v); }); t.set(th);
      var z = K.seg(m.querySelector('#pSize'), function (v) { document.documentElement.setAttribute('data-size', v); K.store.set('size', v); }); z.set(sz);
    }

    // ---- start dialog: what would you like to do? ----
    if (K.setMode && !window.LEARNING_NO_START) {
      var have = modeSeg ? (unified ? ['explore', 'learn', 'test'] : ['explore', 'learn', 'test'].filter(function (v) { return segBtn(modeSeg, v); })) : [];
      if (have.length >= 2) {
        var m = modal('<p class="k">' + K.esc(title) + '</p><h2>What would you like to do?</h2><div class="sh-pick">' +
          have.map(function (v) { return '<button type="button" data-v="' + v + '"><b>' + v + '</b><span>' + MODE_INFO[v] + '</span></button>'; }).join('') +
          '</div><p class="small">You can switch at any time in Settings.</p>');
        m.querySelector('.sh-pick').addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          K.setMode(b.getAttribute('data-v')); m.close();
        });
      }
    }
  };
  function oldChrome(main, title, home) {
    var h = K.el('header', { class: 'sh-top' });
    h.innerHTML = '<div class="sh-brand"><a class="sh-home" href="' + home + '">← All tools</a><h1><em>' + K.esc(title) + '</em></h1></div>';
    main.insertBefore(h, main.firstChild);
  }
  document.addEventListener('DOMContentLoaded', function () { if (document.body.hasAttribute('data-title')) K.chrome(); });

  /* Hints On/Off setting (hides the Show me / Hint buttons) */
  K.hints = function (key) {
    var c = document.querySelector('.controls'); if (!c) return;
    var l = K.el('label', null, 'Hints<div class="seg" id="hints"><button data-v="on">On</button><button data-v="off">Off</button></div>');
    c.appendChild(l);
    var st = K.store.get(key + '.hints', 'on');
    var seg = K.seg(l.querySelector('.seg'), function (v) { K.store.set(key + '.hints', v); document.body.classList.toggle('nohints', v === 'off'); });
    seg.set(st); document.body.classList.toggle('nohints', st === 'off');
  };
  /* Segmented control: <div class="seg" data-name="mode"><button data-v="learn">…</button>…</div> */
  K.seg = function (root, onChange) {
    var btns = root.querySelectorAll('button');
    function set(v) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); });
      root.value = v;
    }
    btns.forEach(function (b) {
      b.type = 'button';
      b.addEventListener('click', function () { set(b.getAttribute('data-v')); if (onChange) onChange(root.value); });
    });
    var start = root.querySelector('[aria-pressed=true]') || btns[0];
    set(start.getAttribute('data-v'));
    root.set = set;
    return root;
  };

  /* Daily activity for the progress page (progress/): answers per day and per tool. */
  K.today = function (d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  K.logActivity = function (ok) {
    var a = K.store.get('activity', { days: {}, tools: {} }), day = K.today();
    var seg = location.pathname.replace(/\/index\.html$/, '/').split('/').filter(Boolean), id = (seg.slice(-1)[0] || '').replace(/\.html$/, '');
    a.days[day] = (a.days[day] || 0) + 1;
    var t = a.tools[id] = a.tools[id] || { n: 0, ok: 0 };
    t.n++; if (ok) t.ok++; t.last = day;
    K.store.set('activity', a);
  };

  /* Stats bar: accuracy, time, streak, done */
  K.Stats = function (el) {
    var s = this;
    el.classList.add('stats');
    el.innerHTML = '<div><b data-k="acc">–</b><span>Accuracy</span></div><div><b data-k="time">0:00</b><span>Time</span></div>' +
      '<div><b data-k="streak">0</b><span>Streak</span></div><div><b data-k="done">0</b><span>Done</span></div>';
    s.reset = function (total) {
      s.right = 0; s.wrong = 0; s.half = 0; s.streak = 0; s.best = 0; s.done = 0; s.total = total || 0;
      s.t0 = 0; s.running = true; s.paint(); /* the clock starts at the first answer */
    };
    s.add = function (result) { /* 'right' | 'close' | 'wrong' */
      s.done++; if (!s.t0) s.t0 = Date.now() - 4000;
      if (result === 'right') { s.right++; s.streak++; }
      else if (result === 'close') { s.half++; s.streak++; }
      else { s.wrong++; s.streak = 0; }
      s.best = Math.max(s.best, s.streak);
      s.paint();
      K.logActivity(result !== 'wrong');
    };
    s.score = function () { return s.right + s.half / 2; };
    s.stop = function () { s.running = false; s.elapsed = s.t0 ? Date.now() - s.t0 : 0; };
    s.time = function () {
      var ms = s.running ? (s.t0 ? Date.now() - s.t0 : 0) : (s.elapsed || 0), sec = Math.floor(ms / 1000);
      return Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
    };
    s.paint = function () {
      var q = function (k) { return el.querySelector('[data-k=' + k + ']'); };
      q('acc').textContent = s.done ? Math.round(s.score() / s.done * 100) + '%' : '–';
      q('streak').textContent = s.streak + (s.best > s.streak ? ' (' + s.best + ')' : '');
      q('done').textContent = s.done + (s.total ? '/' + s.total : '');
      q('time').textContent = s.time();
    };
    setInterval(function () { if (s.running) el.querySelector('[data-k=time]').textContent = s.time(); }, 1000);
    s.reset();
  };

  /* Leitner boxes, saved per tool: box 0 = new/missed … 4 = mastered */
  K.Boxes = function (key) {
    var data = K.store.get(key + '.boxes', {});
    this.get = function (id) { return data[id] || 0; };
    this.mark = function (id, ok) { data[id] = ok ? Math.min(4, (data[id] || 0) + 1) : 0; K.store.set(key + '.boxes', data); };
    this.mastered = function (ids) { return ids.filter(function (i) { return (data[i] || 0) >= 3; }).length; };
    this.weighted = function (items, idOf, avoid) {
      var tot = 0, w = items.map(function (it) {
        var x = idOf(it) === avoid ? 0 : (5 - (data[idOf(it)] || 0)) * (data[idOf(it)] == null ? 0.8 : 1);
        tot += x; return x;
      });
      var r = Math.random() * tot;
      for (var i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0 && w[i] > 0) return items[i]; }
      return items[0];
    };
    this.clear = function () { data = {}; K.store.set(key + '.boxes', data); };
  };

  /* Generic question loop.
     opts: stage, stats, key, pool() -> items, id(item) -> string,
           ask(item, pool) -> {prompt, answer, choices?, accept?, type, explain?, after?(stageEl)},
           mode 'learn'|'test', count (number or 0=all), onEnd? */
  K.Quiz = function (opts) {
    var q = this, stage = opts.stage, boxes = new K.Boxes(opts.key);
    var order = [], idx = 0, misses = [], cur = null, answered = false, lastId = null, keyHandler = null;
    q.boxes = boxes;

    q.start = function (only) {
      var pool = only || opts.pool();
      misses = []; idx = 0; lastId = null;
      if (opts.mode() === 'test') {
        order = K.shuffle(pool);
        var n = opts.count();
        if (n && n < order.length) order = order.slice(0, n);
        opts.stats.reset(order.length);
      } else {
        order = pool;
        opts.stats.reset(0);
      }
      q.only = only || null;
      next();
    };

    function poolNow() { return q.only || opts.pool(); }

    function next() {
      answered = false;
      var item;
      if (opts.mode() === 'test') {
        if (idx >= order.length) return finish();
        item = order[idx++];
      } else {
        item = boxes.weighted(order, opts.id, lastId);
      }
      lastId = opts.id(item);
      cur = { item: item, q: opts.ask(item, poolNow()) };
      render();
    }

    function render() {
      var Q = cur.q, h = '';
      if (opts.mode() === 'test') h += '<div class="progress"><i style="width:' + ((idx - 1) / order.length * 100) + '%"></i></div>';
      h += '<div class="prompt">' + Q.prompt + '</div>';
      if (Q.type === 'type') {
        h += '<form class="answer" autocomplete="off"><input aria-label="Your answer" spellcheck="false" autocapitalize="off" placeholder="Type your answer">' +
          '<button class="btn primary">Check</button></form>';
      } else {
        h += '<div class="choices">' + Q.choices.map(function (c, i) {
          return '<button type="button" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + c + '</span></button>';
        }).join('') + '</div>';
      }
      h += '<div class="fbwrap"></div><div class="row act">' +
        (Q.type === 'type' ? '<button type="button" class="btn" data-a="give">Show answer</button>' : '') + '</div>';
      stage.innerHTML = h;
      if (Q.after) Q.after(stage);
      if (Q.type === 'type') {
        var inp = stage.querySelector('input');
        stage.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); if (!answered) check(inp.value); else next(); });
        stage.querySelector('[data-a=give]').addEventListener('click', function () { if (!answered) check(''); });
        if (!K.touch) inp.focus();
      } else {
        stage.querySelectorAll('.choices button').forEach(function (b) {
          b.addEventListener('click', function () { if (!answered) check(+b.getAttribute('data-i')); });
        });
      }
    }

    function check(given) {
      answered = true;
      var Q = cur.q, res;
      if (Q.type === 'type') res = K.grade(given, [Q.plain || Q.answer].concat(Q.accept || []), Q.strict);
      else {
        res = Q.choices[given] === Q.answer ? 'right' : 'wrong';
        stage.querySelectorAll('.choices button').forEach(function (b) {
          var c = Q.choices[+b.getAttribute('data-i')];
          if (c === Q.answer) b.classList.add('right');
          else if (+b.getAttribute('data-i') === given) b.classList.add('wrong');
          b.disabled = true;
        });
      }
      opts.stats.add(res);
      boxes.mark(opts.id(cur.item), res !== 'wrong');
      if (res !== 'right') misses.push({ item: cur.item, q: Q, given: given, res: res });
      if (opts.onAnswer) opts.onAnswer(cur.item, res);
      var cls = res === 'right' ? 'ok' : res === 'close' ? 'warn' : 'bad';
      var msg = res === 'right' ? 'Correct' : res === 'close' ? 'Almost — check the spelling: <b>' + Q.answer + '</b> (half point)' : 'The answer is <b>' + Q.answer + '</b>';
      stage.querySelector('.fbwrap').innerHTML = '<div class="fb ' + cls + '">' + msg +
        (Q.explain ? '<span class="more">' + Q.explain + '</span>' : '') + '</div>';
      var act = stage.querySelector('.act');
      act.innerHTML = '<button type="button" class="btn primary" data-a="next">Next ⏎</button>';
      act.querySelector('[data-a=next]').addEventListener('click', next);
      var inp = stage.querySelector('input'); if (inp) inp.readOnly = true;
      if (Q.type !== 'type') act.querySelector('button').focus();
      if (opts.onShowAnswer) opts.onShowAnswer(cur.item, res, stage);
      mastery();
    }

    function mastery() {
      var ids = poolNow().map(opts.id);
      var m = stage.querySelector('.mastery') || stage.appendChild(K.el('p', { class: 'mastery' }));
      m.textContent = 'Mastered ' + boxes.mastered(ids) + ' of ' + ids.length + ' (answered right 3 times in a row)';
    }

    function finish() {
      opts.stats.stop();
      var s = opts.stats, pct = Math.round(s.score() / Math.max(1, s.done) * 100);
      var best = K.store.get(opts.key + '.best', null);
      var newBest = best == null || pct > best;
      if (newBest) K.store.set(opts.key + '.best', pct);
      var h = '<div class="result"><h2>Finished</h2><div class="score">' + s.score() + ' / ' + s.done + '</div>' +
        '<p style="text-align:center;color:var(--mut);margin:0">' + pct + '% in ' + s.time() + (newBest ? ' · new personal best' : ' · best ' + best + '%') + '</p>' +
        '<div class="row"><button class="btn primary" data-a="again">Go again</button>' +
        (misses.length ? '<button class="btn" data-a="miss">Practise the ' + misses.length + ' miss' + (misses.length > 1 ? 'es' : '') + '</button>' : '') + '</div>';
      if (misses.length) {
        h += '<ul class="misslist">' + misses.map(function (m) {
          var g = m.q.type === 'type' ? (m.given ? K.esc(m.given) : '—') : (m.q.choices[m.given] || '—');
          return '<li><span>' + (m.q.label || m.q.prompt.replace(/<[^>]+>/g, ' ')) + '</span><span>' + m.q.answer + (m.res === 'close' ? ' (spelling)' : '') + '<br><small>you: ' + g + '</small></span></li>';
        }).join('') + '</ul>';
      }
      h += '</div>';
      stage.innerHTML = h;
      stage.querySelector('[data-a=again]').addEventListener('click', function () { q.start(); });
      var mb = stage.querySelector('[data-a=miss]');
      if (mb) mb.addEventListener('click', function () { q.start(misses.map(function (m) { return m.item; })); });
      if (opts.onEnd) opts.onEnd();
    }

    keyHandler = function (e) {
      if (!cur || !stage.isConnected || stage.offsetParent === null) return;
      var tag = e.target && e.target.tagName;
      if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
      if (!answered && cur.q.type !== 'type' && /^[1-9]$/.test(e.key)) {
        var b = stage.querySelector('.choices button[data-i="' + (+e.key - 1) + '"]');
        if (b) { e.preventDefault(); b.click(); }
      } else if (answered && e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault(); next();
      }
    };
    document.addEventListener('keydown', keyHandler);
  };

  /* Build multiple-choice options: answer + n-1 distinct distractors */
  K.options = function (answer, candidates, n) {
    var c = K.uniq(candidates.filter(function (x) { return x !== answer; }));
    return K.shuffle([answer].concat(K.sample(c, (n || 4) - 1)));
  };

  return K;
})();
