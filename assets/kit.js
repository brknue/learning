/* Shared helpers for every Learning tool.
   All tools share the brknue.github.io origin with the other sites, so every
   localStorage key here starts with "learning." (theme uses "plain.theme" on
   purpose, so dark mode matches the Projects site). */
(function () {
  var t = null;
  try { t = localStorage.getItem('plain.theme'); } catch (e) {}
  if (t !== 'dark' && t !== 'light') t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', t);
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

  /* Page chrome: header with back link + theme toggle, injected into <main> */
  K.chrome = function () {
    var main = document.querySelector('main');
    var title = document.body.getAttribute('data-title') || document.title;
    var h = K.el('header', { class: 'top' });
    h.innerHTML = '<h1>' + K.esc(title) + '</h1><div class="right"><a class="navbtn" href="../">All tools</a>' +
      '<button class="iconbtn" id="themeBtn" type="button"></button></div>';
    if (window.LEARNING_HOME) h.querySelector('.navbtn').href = window.LEARNING_HOME;
    main.insertBefore(h, main.firstChild);
    var b = h.querySelector('#themeBtn');
    function paint() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      b.textContent = dark ? '☀' : '☾';
      b.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
    }
    b.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var t = dark ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('plain.theme', t); } catch (e) {}
      paint();
    });
    paint();
    var f = K.el('footer', null, 'Part of <a href="' + (window.LEARNING_HOME || '../') + '">Learning</a> by CRB. Progress is saved only in this browser.');
    main.appendChild(f);
  };
  document.addEventListener('DOMContentLoaded', function () { if (document.body.hasAttribute('data-title')) K.chrome(); });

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

  /* Stats bar: accuracy, time, streak, done */
  K.Stats = function (el) {
    var s = this;
    el.classList.add('stats');
    el.innerHTML = '<div><b data-k="acc">–</b><span>Accuracy</span></div><div><b data-k="time">0:00</b><span>Time</span></div>' +
      '<div><b data-k="streak">0</b><span>Streak</span></div><div><b data-k="done">0</b><span>Done</span></div>';
    s.reset = function (total) {
      s.right = 0; s.wrong = 0; s.half = 0; s.streak = 0; s.best = 0; s.done = 0; s.total = total || 0;
      s.t0 = Date.now(); s.running = true; s.paint();
    };
    s.add = function (result) { /* 'right' | 'close' | 'wrong' */
      s.done++;
      if (result === 'right') { s.right++; s.streak++; }
      else if (result === 'close') { s.half++; s.streak++; }
      else { s.wrong++; s.streak = 0; }
      s.best = Math.max(s.best, s.streak);
      s.paint();
    };
    s.score = function () { return s.right + s.half / 2; };
    s.stop = function () { s.running = false; s.elapsed = Date.now() - s.t0; };
    s.time = function () {
      var ms = s.running ? Date.now() - s.t0 : (s.elapsed || 0), sec = Math.floor(ms / 1000);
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
