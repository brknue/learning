/* WorldMap: a globe or flat map on <canvas>, drag to turn/pan, pinch or wheel to zoom, tap to pick.
   Needs d3-array, d3-geo, topojson-client, WORLD50 (world50m.js), ISO (codes.js), COUNTRIES (capitals/data.js). */
var WorldMap = (function () {
  'use strict';
  var BYNUM = {}, NAMES = {};
  Object.keys(ISO).forEach(function (n) { BYNUM[ISO[n][1]] = n; });
  var EXTRA = { 'Tuvalu': [179.2, -8.5] }; /* too small for the 1:50m map */

  function build() {
    var fc = topojson.feature(WORLD50, WORLD50.objects.countries);
    var byName = {};
    fc.features.forEach(function (f) {
      var name = BYNUM[+f.id];
      if (!name) { f.properties.other = true; return; }
      f.properties.country = name;
      (byName[name] = byName[name] || []).push(f);
    });
    var list = Object.keys(byName).map(function (n) {
      var geo = byName[n].length === 1 ? byName[n][0] : { type: 'Feature', properties: { country: n }, geometry: { type: 'GeometryCollection', geometries: byName[n].map(function (f) { return f.geometry; }) } };
      var area = d3.geoArea(geo);
      return { name: n, geo: geo, area: area, c: d3.geoCentroid(geo), small: area < 0.00015 };
    });
    Object.keys(EXTRA).forEach(function (n) { list.push({ name: n, geo: null, area: 0, c: EXTRA[n], small: true }); });
    var others = fc.features.filter(function (f) { return f.properties.other; });
    return { list: list, others: others, land: fc };
  }
  var DATA = null;

  function WorldMap(canvas, opts) {
    opts = opts || {};
    DATA = DATA || build();
    var self = this, ctx = canvas.getContext('2d');
    var globe = opts.globe !== false, rot = [-10, -20], scaleK = 1, center = [0, 10];
    var marks = {}, focus = null, W = 0, H = 0, dpr = 1;
    self.countries = DATA.list;
    self.byName = {}; DATA.list.forEach(function (c) { self.byName[c.name] = c; });
    self.showNames = false;
    var proj, path;
    function makeProj() {
      var base = Math.min(W, H * (globe ? 1 : 1.9));
      if (globe) proj = d3.geoOrthographic().rotate(rot).scale(base * 0.47 * scaleK).translate([W / 2, H / 2]).clipAngle(90).precision(0.4);
      else proj = d3.geoEquirectangular().scale(W / 6.3 * scaleK).center(center).translate([W / 2, H / 2]).precision(0.4);
      path = d3.geoPath(proj, ctx);
    }
    function css(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#888'; }
    function visible(c) {
      if (!globe) return true;
      var r = proj.rotate(); return d3.geoDistance(c, [-r[0], -r[1]]) < Math.PI / 2 - 0.02;
    }
    self.draw = function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      var sea = dark ? '#0f2233' : '#cfe6f5', land = dark ? '#3a3f45' : '#f4f1ea', line = dark ? '#7a828c' : '#9a9a9a';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.beginPath(); path({ type: 'Sphere' }); ctx.fillStyle = sea; ctx.fill();
      if (globe) { ctx.beginPath(); path(d3.geoGraticule10()); ctx.strokeStyle = dark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)'; ctx.lineWidth = 1; ctx.stroke(); }
      DATA.others.forEach(function (f) { ctx.beginPath(); path(f); ctx.fillStyle = dark ? '#2c3034' : '#e6e2d8'; ctx.fill(); });
      DATA.list.forEach(function (c) {
        if (!c.geo) return;
        ctx.beginPath(); path(c.geo);
        ctx.fillStyle = marks[c.name] || land; ctx.fill();
        ctx.strokeStyle = line; ctx.lineWidth = 0.5; ctx.stroke();
      });
      /* small countries get a dot so you can tap them */
      DATA.list.forEach(function (c) {
        if (!c.small || !visible(c.c)) return;
        var p = proj(c.c); if (!p) return;
        ctx.beginPath(); ctx.arc(p[0], p[1], marks[c.name] ? 6 : 3.5, 0, 2 * Math.PI);
        ctx.fillStyle = marks[c.name] || (dark ? 'rgba(255,255,255,.55)' : 'rgba(0,0,0,.35)'); ctx.fill();
        if (marks[c.name]) { ctx.strokeStyle = dark ? '#fff' : '#000'; ctx.lineWidth = 1; ctx.stroke(); }
      });
      if (focus && visible(self.byName[focus].c)) {
        var p = proj(self.byName[focus].c);
        if (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 14, 0, 2 * Math.PI); ctx.strokeStyle = dark ? '#fff' : '#000'; ctx.lineWidth = 2; ctx.stroke(); }
      }
      if (self.showNames) {
        ctx.font = '11px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = dark ? '#ddd' : '#333';
        DATA.list.forEach(function (c) {
          if (!visible(c.c)) return;
          var p = proj(c.c); if (!p) return;
          if (c.area * proj.scale() * proj.scale() < 300 && !marks[c.name]) return;
          ctx.fillText(c.name, p[0], p[1] + 4);
        });
      }
    };
    function resize() {
      var r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      makeProj(); self.draw();
    }
    self.resize = resize;
    window.addEventListener('resize', resize);
    if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);

    self.mark = function (name, color) { if (color) marks[name] = color; else delete marks[name]; self.draw(); };
    self.clear = function () { marks = {}; focus = null; self.draw(); };
    self.setFocus = function (n) { focus = n; self.draw(); };
    self.setGlobe = function (g) { globe = g; scaleK = 1; makeProj(); self.draw(); };
    self.isGlobe = function () { return globe; };
    self.zoom = function (f) { scaleK = Math.max(0.8, Math.min(globe ? 25 : 30, scaleK * f)); makeProj(); self.draw(); };
    self.reset = function () { scaleK = 1; center = [0, 10]; makeProj(); self.draw(); };
    self.flyTo = function (name, zoomTo) {
      var c = self.byName[name]; if (!c) return;
      var target = c.small ? 5 : Math.max(1, Math.min(6, 0.08 / Math.sqrt(c.area + 1e-6)));
      if (zoomTo === false) target = scaleK;
      var r0 = rot.slice(), c0 = center.slice(), k0 = scaleK, t0 = performance.now(), dur = 700;
      var r1 = [-c.c[0], -c.c[1]], c1 = c.c;
      if (r1[0] - r0[0] > 180) r0[0] += 360; if (r0[0] - r1[0] > 180) r0[0] -= 360;
      var token = (self._fly = {});
      var step = function (now) {
        if (self._fly !== token) return;
        var t = Math.min(1, (now - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        rot = [r0[0] + (r1[0] - r0[0]) * e, r0[1] + (r1[1] - r0[1]) * e];
        center = [c0[0] + (c1[0] - c0[0]) * e, c0[1] + (c1[1] - c0[1]) * e];
        scaleK = k0 + (target - k0) * e;
        makeProj(); self.draw();
        if (t < 1) requestAnimationFrame(step); else self._fly = null;
      };
      setTimeout(function () { if (self._fly === token) step(t0 + dur); }, dur + 60); /* finish even if animation frames are paused */
      step(t0);
    };
    self.pick = function (x, y) {
      var best = null, bd = 18;
      DATA.list.forEach(function (c) { /* dots first, generous radius for fingers */
        if (!c.small || !visible(c.c)) return;
        var p = proj(c.c); if (!p) return;
        var d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = c; }
      });
      if (best) return best.name;
      var ll = proj.invert([x, y]);
      if (!ll || (globe && !visible(ll))) return null;
      for (var i = 0; i < DATA.list.length; i++) { var c = DATA.list[i]; if (c.geo && d3.geoContains(c.geo, ll)) return c.name; }
      return null;
    };

    /* ---- gestures: one finger drag, two finger pinch, wheel, tap ---- */
    var pts = {}, start = null, moved = false, pinch0 = 0, k0 = 1, queued = false;
    function queue() { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; self.draw(); }); } /* one redraw per frame while dragging */
    canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', function (e) {
      try { canvas.setPointerCapture(e.pointerId); } catch (er) {} self._fly = null;
      pts[e.pointerId] = [e.offsetX, e.offsetY];
      var ids = Object.keys(pts);
      if (ids.length === 1) { start = { x: e.offsetX, y: e.offsetY, rot: rot.slice(), center: center.slice() }; moved = false; }
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch0 = Math.hypot(a[0] - b[0], a[1] - b[1]); k0 = scaleK; moved = true; }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = [e.offsetX, e.offsetY];
      var ids = Object.keys(pts);
      if (ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        scaleK = Math.max(0.8, Math.min(30, k0 * d / pinch0)); makeProj(); queue(); return;
      }
      if (!start) return;
      var dx = e.offsetX - start.x, dy = e.offsetY - start.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      var s = 180 / (Math.PI * proj.scale());
      if (globe) rot = [start.rot[0] + dx * s * 1.0, Math.max(-85, Math.min(85, start.rot[1] - dy * s))];
      else center = [start.center[0] - dx * s, Math.max(-80, Math.min(85, start.center[1] + dy * s))];
      makeProj(); queue();
    });
    function up(e) {
      var wasTap = start && !moved && Object.keys(pts).length === 1;
      delete pts[e.pointerId];
      if (wasTap && opts.onTap) { var n = self.pick(e.offsetX, e.offsetY); opts.onTap(n); }
      if (!Object.keys(pts).length) start = null;
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', function (e) { delete pts[e.pointerId]; start = null; });
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); self.zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
    new MutationObserver(function () { self.draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    resize();
  }
  WorldMap.region = function (name) { var c = COUNTRIES.filter(function (x) { return x.country === name; })[0]; return c ? c.region : ''; };
  return WorldMap;
})();
