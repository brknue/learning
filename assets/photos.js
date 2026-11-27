/* Photo quiz page: Kit.photoQuiz({ key, lead, how, groupName, items: [{ name, img, group, info, credit, audio, alt }], prompt, audioFirst })
   Every item has a photo (img) from Wikimedia Commons with its credit; audio items (birds) can be asked by sound. */
Kit.photoQuiz = function (cfg) {
  'use strict';
  var $ = Kit.$, esc = Kit.esc;
  var BASE = window.LEARNING_MEDIA || '';
  var groups = Kit.uniq(cfg.items.map(function (i) { return i.group; }).filter(Boolean));
  var hasAudio = cfg.items.some(function (i) { return i.audio; });
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  wrap.innerHTML = '<p class="lead">' + cfg.lead + '</p><div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode"><button data-v="explore">Explore</button><button data-v="learn" aria-pressed="true">Learn</button><button data-v="test">Test</button></div></label>' +
    (hasAudio ? '<label>Ask by<select id="ask"><option value="sound">Sound only</option><option value="photo">Photo</option><option value="both">Sound and photo</option></select></label>' : '') +
    (groups.length > 1 ? '<label>' + esc(cfg.groupName || 'Group') + '<select id="group"><option value="">All</option>' + groups.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select></label>' : '') +
    '<label class="q-only">Answer by<select id="how"><option value="choice">Choosing</option><option value="type">Typing</option></select></label>' +
    '<label class="q-only">Options<select id="diff"><option value="easy">Easy (mixed)</option><option value="hard">Hard (look-alikes)</option></select></label>' +
    '<label class="t-only">Questions<select id="count"><option>10</option><option>25</option><option value="0">All</option></select></label>' +
    '</div><div class="stage" id="stage"></div>' +
    '<div class="how"><h2>How it works</h2><ul>' + (cfg.how || '') +
    '<li><b>Learn</b> brings back what you miss; <b>Test</b> asks each once, then lets you practise the misses. Keys: <kbd>1</kbd>–<kbd>4</kbd> and <kbd>Enter</kbd>.</li></ul>' +
    '<p class="credits">Photos' + (hasAudio ? ' and recordings' : '') + ' from Wikimedia Commons; each one is credited under it. Tap a credit to see the original and its licence.</p></div>';
  main.appendChild(wrap);
  var st = document.createElement('style');
  st.textContent = '.ph{width:100%;max-width:560px;aspect-ratio:4/3;object-fit:contain;background:#f2f2f2;border-radius:10px;display:block;margin:0 auto}' +
    '[data-theme=dark] .ph{background:#1b1b1b}.phc{font-size:11px;color:var(--mut);text-align:center;margin:4px 0 0}.phc a{color:inherit}' +
    '.pgal{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.pgal button{border:1px solid var(--line);border-radius:10px;background:var(--bg);padding:6px;cursor:pointer;text-align:center;font-size:14px}' +
    '.pgal img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:6px;display:block;margin-bottom:4px;background:#eee}' +
    '.play{font-size:44px;width:96px;height:96px;border-radius:50%;border:2px solid var(--line);background:var(--bg);cursor:pointer;display:block;margin:6px auto}';
  if (cfg.fit === 'contain') st.textContent += '.pgal img{object-fit:contain;padding:8px;background:#fff}.ph{background:#fff;padding:16px}';
  document.head.appendChild(st);
  var stats = new Kit.Stats($('#stats')), stage = $('#stage');
  var saved = Kit.store.get(cfg.key + '.settings', {});
  ['ask', 'group', 'how', 'diff', 'count'].forEach(function (id) { var e = $('#' + id); if (!e) return; if (saved[id] != null) e.value = saved[id]; e.addEventListener('change', changed); });
  var mode = Kit.seg($('#mode'), changed); if (saved.mode) mode.set(saved.mode);
  var audio = new Audio(); audio.preload = 'none';
  function play(it) { audio.pause(); audio.src = BASE + it.audio; audio.currentTime = 0; var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
  function credit(it) { return '<p class="phc">' + it.credit + '</p>'; }
  function photo(it, small) { return '<img class="ph" src="' + BASE + it.img + '" alt="' + (small ? esc(it.name) : 'Photo to identify') + '" loading="lazy">'; }
  function emblem(it) { /* show only part of the image (e.g. a logo without its lettering) */
    var c = it.crop, w = c[2] - c[0], h = c[3] - c[1];
    var px = w < 1 ? c[0] / (1 - w) * 100 : 0, py = h < 1 ? c[1] / (1 - h) * 100 : 0;
    return '<div role="img" aria-label="Logo to identify" style="width:min(280px,70vw);max-height:260px;aspect-ratio:' + c[4] + ';margin:6px auto;background:#fff url(' + BASE + it.img + ') no-repeat;background-size:' + (100 / w) + '% ' + (100 / h) + '%;background-position:' + px + '% ' + py + '%;border-radius:10px;border:16px solid #fff;box-sizing:content-box"></div>'; }
  function pool() { var g = $('#group') ? $('#group').value : ''; return cfg.items.filter(function (i) { return !g || i.group === g; }); }
  var quiz = new Kit.Quiz({
    stage: stage, stats: stats, key: cfg.key,
    pool: pool, id: function (i) { return i.name; },
    mode: function () { return mode.value; }, count: function () { return +$('#count').value; },
    ask: function (it, p) {
      var how = $('#ask') ? $('#ask').value : 'photo', snd = it.audio && how !== 'photo', pic = !it.audio || how !== 'sound';
      var same = p.filter(function (x) { return x !== it && x.group === it.group; });
      var cands = ($('#diff').value === 'hard' && same.length >= 3 ? same : p.filter(function (x) { return x !== it; })).map(function (x) { return esc(x.name); });
      var q = {
        type: $('#how').value,
        prompt: '<small>' + esc(cfg.prompt || 'What is this?') + '</small>' + (snd ? '<button class="play" type="button" aria-label="Play the sound">🔊</button>' : '') + (pic ? (it.crop ? emblem(it) : photo(it) + credit(it)) : ''),
        label: esc(it.name), answer: esc(it.name), plain: it.name, accept: it.alt || [],
        explain: (it.info ? esc(it.info) : '') + (!pic || it.crop ? photo(it, true) + credit(it) : ''),
        after: function (s) { if (snd) { var b = s.querySelector('.play'); b.onclick = function () { play(it); }; play(it); } }
      };
      if (q.type === 'choice') q.choices = Kit.options(esc(it.name), cands, 4);
      return q;
    }
  });
  function explore() {
    stats.reset();
    var p = pool();
    stage.innerHTML = '<div id="big"></div><div class="pgal">' + p.map(function (it, i) { return '<button type="button" data-i="' + i + '"><img src="' + BASE + it.img + '" alt="" loading="lazy">' + esc(it.name) + '</button>'; }).join('') + '</div>';
    stage.querySelectorAll('[data-i]').forEach(function (b) {
      b.onclick = function () {
        var it = p[+b.getAttribute('data-i')];
        $('#big').innerHTML = '<div style="margin-bottom:14px">' + photo(it, true) + credit(it) + '<h3 style="margin:8px 0 4px;text-align:center">' + esc(it.name) + '</h3>' +
          (it.info ? '<p style="text-align:center;margin:0">' + esc(it.info) + '</p>' : '') + (it.audio ? '<button class="play" type="button" id="bp" aria-label="Play">🔊</button>' : '') + '</div>';
        if (it.audio) { $('#bp').onclick = function () { play(it); }; play(it); }
        $('#big').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }
  function changed() {
    audio.pause();
    var s = { mode: mode.value }; ['ask', 'group', 'how', 'diff', 'count'].forEach(function (id) { var e = $('#' + id); if (e) s[id] = e.value; });
    Kit.store.set(cfg.key + '.settings', s);
    document.querySelectorAll('.q-only').forEach(function (e) { e.classList.toggle('hide', mode.value === 'explore'); });
    document.querySelectorAll('.t-only').forEach(function (e) { e.classList.toggle('hide', mode.value !== 'test'); });
    if (mode.value === 'explore') explore(); else quiz.start();
  }
  changed();
  return { pool: pool };
};
