/* Photo quiz page: Kit.photoQuiz({ key, lead, how, groupName, items: [{ name, img, group, info, credit, audio, alt }], prompt, audioFirst })
   Every item has a photo (img) from Wikimedia Commons with its credit; audio items (birds) can be asked by sound. */
Kit.photoQuiz = function (cfg) {
  'use strict';
  var $ = Kit.$, esc = Kit.esc;
  var BASE = window.LEARNING_MEDIA || '';
  var groups = Kit.uniq(cfg.items.map(function (i) { return i.group; }).filter(Boolean));
  var hasAudio = cfg.items.some(function (i) { return i.audio; });
  var hasSci = cfg.items.some(function (i) { return i.sci; }), hasPop = cfg.items.some(function (i) { return i.pop; });
  var nPop = cfg.items.filter(function (i) { return i.pop; }).length;
  var partNames = []; cfg.items.forEach(function (i) { Object.keys(i.parts || {}).forEach(function (k) { if (partNames.indexOf(k) < 0) partNames.push(k); }); });
  var ORDER = ['leaf', 'bark', 'flower', 'fruit']; partNames.sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); });
  var whole = cfg.whole || 'whole';
  var main = document.querySelector('main');
  var wrap = Kit.el('div');
  wrap.innerHTML = '<p class="lead">' + cfg.lead + '</p><div id="stats"></div>' +
    '<div class="controls">' +
    '<label>Mode<div class="seg" id="mode"><button data-v="explore">Explore</button><button data-v="learn" aria-pressed="true">Learn</button><button data-v="test">Test</button></div></label>' +
    (hasAudio ? '<label>Ask by<select id="ask"><option value="sound">Sound only</option><option value="photo">Photo</option><option value="both">Sound and photo</option></select></label>' : '') +
    (hasPop ? '<label>' + esc(cfg.setName || 'Which') + '<select id="which"><option value="pop">Popular (' + nPop + ')</option><option value="">All (' + cfg.items.length + ')</option></select></label>' : '') +
    (groups.length > 1 ? '<label>' + esc(cfg.groupName || 'Group') + '<select id="group"><option value="">All ' + esc((cfg.groupName || 'groups').toLowerCase()) + '</option>' + groups.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select></label>' : '') +
    (partNames.length ? '<label>Parts<select id="part"><option value="">All</option>' + partNames.concat([whole]).map(function (k) { return '<option value="' + k + '">' + k.charAt(0).toUpperCase() + k.slice(1) + '</option>'; }).join('') + '</select></label>' : '') +
    (hasSci ? '<label>Names<select id="names"><option value="common">Common</option><option value="sci">Scientific</option></select></label>' : '') +
    '<label class="q-only">Answer by<select id="how"><option value="choice">Picking</option><option value="type">Typing</option></select></label>' +
    '<label class="q-only">Options<select id="diff"><option value="easy">Easy (mixed)</option><option value="hard">Hard (look-alikes)</option></select></label>' +
    '<label class="t-only">Questions<select id="count"><option>10</option><option>25</option><option>50</option><option value="0">All</option></select></label>' +
    '</div><div class="stage" id="stage"></div>' +
    '<div class="how"><h2>How it works</h2><ul>' + (cfg.how || '') +
    '<li><b>Learn</b> brings back what you miss; <b>Test</b> asks each once, then lets you practise the misses. Keys: <kbd>1</kbd>–<kbd>4</kbd> and <kbd>Enter</kbd>.</li></ul>' +
    '<p class="credits">Photos' + (hasAudio ? ' and recordings' : '') + ' from Wikimedia Commons; each one is credited under it. Tap a credit to see the original and its licence.</p></div>';
  main.appendChild(wrap);
  var st = document.createElement('style');
  st.textContent = '.ph{width:100%;max-width:560px;aspect-ratio:4/3;object-fit:contain;background:#f2f2f2;border-radius:10px;display:block;margin:0 auto}' +
    '[data-theme=dark] .ph{background:#0e161d}.phc{font-size:11px;color:var(--mut);text-align:center;margin:4px 0 0}.phc a{color:inherit}' +
    '.pgal{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}@media (max-width:520px){.pgal{grid-template-columns:1fr 1fr}}.pgal button{border:1px solid var(--line2);border-radius:10px;background:var(--seg);padding:0 0 8px;cursor:pointer;text-align:start;font-size:13.5px;overflow:hidden}.pgal button b{display:block;padding:0 10px}.pgal button small{display:block;padding:0 10px;color:var(--mut);font-family:var(--mono);font-size:11px}' +
    '.pgal img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;margin-bottom:8px;background:#0e161d}' +
    '.pgh{font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--acc);margin:18px 0 8px}.pgh:first-of-type{margin-top:0}' +
    '.pstrip{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}.pstrip figure{margin:0}.pstrip img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:6px;display:block}.pstrip figcaption{font-size:10.5px;color:var(--mut);margin-top:2px}.pstrip figcaption a{color:inherit}' +
    '.play{font-size:44px;width:96px;height:96px;border-radius:50%;border:2px solid var(--line);background:var(--bg);cursor:pointer;display:block;margin:6px auto}';
  if (cfg.fit === 'contain') st.textContent += '.pgal img{object-fit:contain;padding:8px;background:#fff}.ph{background:#fff;padding:16px}';
  document.head.appendChild(st);
  var stats = new Kit.Stats($('#stats')), stage = $('#stage');
  var saved = Kit.store.get(cfg.key + '.settings', {});
  ['ask', 'which', 'part', 'group', 'names', 'how', 'diff', 'count'].forEach(function (id) { var e = $('#' + id); if (!e) return; if (saved[id] != null) e.value = saved[id]; if (e.selectedIndex < 0) e.selectedIndex = 0; e.addEventListener('change', changed); });
  function nm(it) { return $('#names') && $('#names').value === 'sci' && it.sci ? it.sci : it.name; }
  var mode = Kit.seg($('#mode'), changed); if (saved.mode) mode.set(saved.mode);
  var audio = new Audio(); audio.preload = 'none';
  function play(it) { audio.pause(); audio.src = BASE + it.audio; audio.currentTime = 0; var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
  function credit(it) { return '<p class="phc">' + it.credit + '</p>'; }
  function photo(it, small) { return '<img class="ph" src="' + BASE + it.img + '" alt="' + (small ? esc(it.name) : 'Photo to identify') + '" loading="lazy">'; }
  function emblem(it) { /* show only part of the image (e.g. a logo without its lettering) */
    var c = it.crop, w = c[2] - c[0], h = c[3] - c[1];
    var px = w < 1 ? c[0] / (1 - w) * 100 : 0, py = h < 1 ? c[1] / (1 - h) * 100 : 0;
    return '<div role="img" aria-label="Logo to identify" style="width:min(280px,70vw);max-height:260px;aspect-ratio:' + c[4] + ';margin:6px auto;background:#fff url(' + BASE + it.img + ') no-repeat;background-size:' + (100 / w) + '% ' + (100 / h) + '%;background-position:' + px + '% ' + py + '%;border-radius:10px;border:16px solid #fff;box-sizing:content-box"></div>'; }
  function partSel() { return $('#part') ? $('#part').value : ''; }
  function bySet() { var w = $('#which') ? $('#which').value : '', pt = partSel(); return cfg.items.filter(function (i) { return (!w || i.pop) && (!pt || pt === whole || (i.parts && i.parts[pt])); }); }
  function photos(it) { var l = [{ img: it.img, credit: it.credit, part: whole }]; Object.keys(it.parts || {}).forEach(function (k) { l.push({ img: it.parts[k].img, credit: it.parts[k].credit, part: k }); }); return l; }
  function pickPhoto(it) { var pt = partSel(), l = photos(it).filter(function (x) { return !pt || x.part === pt; }); return l[Math.floor(Math.random() * l.length)] || photos(it)[0]; }
  function pool() { var g = $('#group') ? $('#group').value : ''; return bySet().filter(function (i) { return !g || i.group === g; }); }
  function counts() { /* learned / total per group, shown in the list on the left */
    var gs = $('#group'); if (!gs || !quiz) return;
    [].forEach.call(gs.options, function (o) {
      var its = bySet().filter(function (i) { return !o.value || i.group === o.value; });
      o.setAttribute('data-n', its.filter(function (i) { return quiz.boxes.get(i.name) >= 3; }).length + '/' + its.length);
    });
    if (Kit.refreshList) Kit.refreshList();
  }
  var quiz = new Kit.Quiz({
    stage: stage, stats: stats, key: cfg.key,
    pool: pool, id: function (i) { return i.name; }, onAnswer: function () { counts(); },
    mode: function () { return mode.value; }, count: function () { return +$('#count').value; },
    ask: function (it, p) {
      var how = $('#ask') ? $('#ask').value : 'photo', snd = it.audio && how !== 'photo', pic = !it.audio || how !== 'sound';
      var ph = pickPhoto(it), shown = Object.assign({}, it, { img: ph.img, credit: ph.credit });
      var same = p.filter(function (x) { return x !== it && x.group === it.group; });
      var cands = ($('#diff').value === 'hard' && same.length >= 3 ? same : p.filter(function (x) { return x !== it; })).map(function (x) { return esc(nm(x)); });
      var q = {
        type: $('#how').value,
        prompt: '<small>' + esc(cfg.prompt || 'What is this?') + (partNames.length ? ' · ' + esc(ph.part) : '') + '</small>' + (snd ? '<button class="play" type="button" aria-label="Play the sound">🔊</button>' : '') + (pic ? (it.crop ? emblem(it) : photo(shown) + credit(shown)) : ''),
        label: esc(nm(it)), answer: esc(nm(it)), plain: nm(it), accept: nm(it) === it.name ? it.alt || [] : [],
        explain: (nm(it) !== it.name ? esc(it.name) + '. ' : it.sci ? '<i>' + esc(it.sci) + '</i>. ' : '') + (it.info ? esc(it.info) : '') + (!pic || it.crop ? photo(it, true) + credit(it) : ''),
        after: function (s) { if (snd) { var b = s.querySelector('.play'); b.onclick = function () { play(it); }; play(it); } }
      };
      if (q.type === 'choice') q.choices = Kit.options(esc(nm(it)), cands, 4);
      return q;
    }
  });
  function explore() {
    stats.reset();
    var p = pool();
    var card = function (it) { var i = p.indexOf(it), im = partSel() ? pickPhoto(it).img : it.img; return '<button type="button" data-i="' + i + '"><img src="' + BASE + im + '" alt="" loading="lazy"><b>' + esc(nm(it)) + '</b>' + (it.sci && nm(it) === it.name ? '<small><i>' + esc(it.sci) + '</i></small>' : nm(it) !== it.name ? '<small>' + esc(it.name) + '</small>' : '') + '</button>'; };
    var gs = Kit.uniq(p.map(function (i) { return i.group || ''; }));
    stage.innerHTML = '<div id="big"></div>' + gs.map(function (g) { var its = p.filter(function (i) { return (i.group || '') === g; }); return (g ? '<p class="pgh">' + esc(g) + ' · ' + its.length + '</p>' : '') + '<div class="pgal">' + its.map(card).join('') + '</div>'; }).join('');
    stage.querySelectorAll('[data-i]').forEach(function (b) {
      b.onclick = function () {
        var it = p[+b.getAttribute('data-i')];
        $('#big').innerHTML = '<div style="margin-bottom:14px">' + photo(it, true) + credit(it) + '<h3 style="margin:8px 0 4px;text-align:center">' + esc(it.name) + '</h3>' +
          (it.info ? '<p style="text-align:center;margin:0">' + esc(it.info) + '</p>' : '') + (it.parts ? '<div class="pstrip">' + photos(it).slice(1).map(function (x) { return '<figure><img src="' + BASE + x.img + '" alt="' + esc(it.name + ', ' + x.part) + '" loading="lazy"><figcaption>' + esc(x.part) + ' · ' + x.credit.replace(/^Photo: /, '') + '</figcaption></figure>'; }).join('') + '</div>' : '') + (it.audio ? '<button class="play" type="button" id="bp" aria-label="Play">🔊</button>' : '') + '</div>';
        if (it.audio) { $('#bp').onclick = function () { play(it); }; play(it); }
        $('#big').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }
  function changed() {
    audio.pause();
    counts();
    var s = { mode: mode.value }; ['ask', 'which', 'part', 'group', 'names', 'how', 'diff', 'count'].forEach(function (id) { var e = $('#' + id); if (e) s[id] = e.value; });
    Kit.store.set(cfg.key + '.settings', s);
    document.querySelectorAll('.q-only').forEach(function (e) { e.classList.toggle('hide', mode.value === 'explore'); });
    document.querySelectorAll('.t-only').forEach(function (e) { e.classList.toggle('hide', mode.value !== 'test'); });
    if (mode.value === 'explore') explore(); else quiz.start();
  }
  changed();
  return { pool: pool };
};
