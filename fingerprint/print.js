/* Fingerprint generator: ridge flow from an orientation field with cores and deltas
   (Sherlock & Monro "zero-pole" model), drawn as evenly spaced streamlines. Everything is made up; no real prints. */
var Print = (function () {
  'use strict';
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  var TYPES = ['Plain arch', 'Tented arch', 'Loop', 'Whorl', 'Double loop'];
  var INFO = {
    'Plain arch': 'Ridges enter on one side, rise gently in the middle and leave on the other side. No core, no delta. About 5% of fingers.',
    'Tented arch': 'Like an arch, but the ridges rise to a sharp peak or a spike in the middle. Rare.',
    'Loop': 'Ridges come in from one side, curve round a core and go back out the same side. One delta. The most common pattern, about 60–65% of fingers.',
    'Whorl': 'Ridges circle round the centre in rings or a spiral. Two deltas, one on each side. About 30% of fingers.',
    'Double loop': 'Two loops that wrap round each other in an S shape. Counted as a kind of whorl; it has two deltas.'
  };
  /* orientation (ridge direction) at x,y in [-1,1] box */
  function field(type, p) {
    return function (x, y) {
      if (type === 'Plain arch' || type === 'Tented arch') {
        var sharp = type === 'Tented arch', s = sharp ? 0.18 : 0.55, h = sharp ? 0.9 : 0.45;
        var yy = y + 0.2 - p.dx * 0.1, f = Math.exp(-((x - p.dx) * (x - p.dx)) / (s * s)) * h * Math.max(0, 1 - Math.abs(yy - 0.15) * 0.9);
        var dydx = -2 * (x - p.dx) / (s * s) * f;
        return -Math.atan(dydx * (yy < 0.5 ? 1 : 0.4));
      }
      var a = 0;
      p.cores.forEach(function (c) { a += Math.atan2(y - c[1], x - c[0]); });
      p.deltas.forEach(function (d) { a -= Math.atan2(y - d[1], x - d[0]); });
      return a / 2 + p.rot;
    };
  }
  function params(type, seed) {
    var r = rng(seed), j = function (v) { return (r() - 0.5) * v; };
    var p = { dx: j(0.3), rot: j(0.15) };
    if (type === 'Loop') { var side = r() < 0.5 ? 1 : -1; p.side = side; p.cores = [[j(0.2), -0.15 + j(0.15)]]; p.deltas = [[-0.55 * side + j(0.15), 0.45 + j(0.1)]]; p.rot = j(0.1); }
    if (type === 'Whorl') { p.cores = [[j(0.1) - 0.04, -0.05 + j(0.1)], [j(0.1) + 0.04, -0.03 + j(0.1)]]; p.deltas = [[-0.62 + j(0.1), 0.5 + j(0.1)], [0.62 + j(0.1), 0.5 + j(0.1)]]; }
    if (type === 'Double loop') { p.cores = [[-0.18 + j(0.08), -0.2 + j(0.08)], [0.18 + j(0.08), 0.12 + j(0.08)]]; p.deltas = [[-0.65 + j(0.1), 0.5 + j(0.1)], [0.65 + j(0.1), 0.5 + j(0.1)]]; }
    return p;
  }
  /* evenly spaced streamlines (simplified Jobard–Lefer) */
  function lines(type, seed, opts) {
    opts = opts || {};
    var p = params(type, seed), th = field(type, p), r = rng(seed * 7 + 3);
    var gap = opts.gap || 0.045, step = gap / 3, N = Math.ceil(2.4 / (gap / 2));
    var grid = new Map(), out = [];
    function key(x, y) { return Math.floor((x + 1.2) / (gap / 2)) + ',' + Math.floor((y + 1.2) / (gap / 2)); }
    function near(x, y, own, d) {
      var gx = Math.floor((x + 1.2) / (gap / 2)), gy = Math.floor((y + 1.2) / (gap / 2));
      for (var i = -2; i <= 2; i++) for (var k = -2; k <= 2; k++) {
        var c = grid.get((gx + i) + ',' + (gy + k)); if (!c) continue;
        for (var q = 0; q < c.length; q++) { var pt = c[q]; if (pt[2] === own) continue; if (Math.hypot(pt[0] - x, pt[1] - y) < d) return true; }
      }
      return false;
    }
    function inside(x, y) { return (x * x) / 0.81 + ((y + 0.05) * (y + 0.05)) / 1.21 < 1; }
    function trace(x0, y0, id) {
      var pts = [[x0, y0]];
      [1, -1].forEach(function (dir) {
        var x = x0, y = y0, px = null, py = null, seg = [];
        for (var i = 0; i < 400; i++) {
          var a = th(x, y), vx = Math.cos(a), vy = Math.sin(a);
          if (px === null) { vx *= dir; vy *= dir; } else if (vx * px + vy * py < 0) { vx = -vx; vy = -vy; }
          var nx = x + vx * step, ny = y + vy * step;
          if (!inside(nx, ny) || near(nx, ny, id, gap * 0.75)) break;
          var singular = (p.cores || []).concat(p.deltas || []).some(function (s) { return Math.hypot(s[0] - nx, s[1] - ny) < gap * 0.35; });
          if (singular) break;
          px = vx; py = vy; x = nx; y = ny; seg.push([x, y]);
        }
        if (dir === 1) pts = pts.concat(seg); else pts = seg.reverse().concat(pts);
      });
      return pts;
    }
    var seeds = [];
    for (var i = 0; i < N; i++) for (var k = 0; k < N; k++) seeds.push([-1.2 + (i + r()) * gap / 2, -1.2 + (k + r()) * gap / 2]);
    for (var s = seeds.length - 1; s > 0; s--) { var t = Math.floor(r() * (s + 1)); var tmp = seeds[s]; seeds[s] = seeds[t]; seeds[t] = tmp; }
    var id = 0;
    seeds.forEach(function (sd) {
      if (!inside(sd[0], sd[1]) || near(sd[0], sd[1], -1, gap)) return;
      id++;
      var pts = trace(sd[0], sd[1], id);
      if (pts.length < 4) return;
      pts.forEach(function (pt) { var kk = key(pt[0], pt[1]); if (!grid.has(kk)) grid.set(kk, []); grid.get(kk).push([pt[0], pt[1], id]); });
      out.push(pts);
    });
    return { lines: out, p: p };
  }
  /* SVG string; rot (deg) and crop zoom for "same finger" drills */
  function svg(type, seed, o) {
    o = o || {};
    var L = lines(type, seed), sz = o.size || 240, rot = o.rot || 0, z = o.zoom || 1, cx = o.cx || 0, cy = o.cy || 0;
    var d = L.lines.map(function (ln) {
      return 'M' + ln.map(function (pt, i) { return ((pt[0] - cx) * z * sz / 2.3 + sz / 2).toFixed(1) + ' ' + ((pt[1] - cy) * z * sz / 2.3 + sz / 2).toFixed(1); }).join('L');
    }).join('');
    var id = 'c' + Math.floor(Math.random() * 1e9);
    return '<svg viewBox="0 0 ' + sz + ' ' + sz + '" width="100%" style="max-width:' + sz + 'px;display:block;margin:auto;background:#fff;border-radius:12px" role="img" aria-label="Fingerprint">' +
      '<defs><clipPath id="' + id + '"><ellipse cx="' + sz / 2 + '" cy="' + sz / 2 + '" rx="' + sz * 0.43 + '" ry="' + sz * 0.48 + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')" transform="rotate(' + rot + ' ' + sz / 2 + ' ' + sz / 2 + ')"><path d="' + d + '" fill="none" stroke="#1d1d1d" stroke-width="' + (sz / 150).toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      (o.marks ? o.marks(L.p, sz) : '') + '</g></svg>';
  }
  /* ridge details: small patches of parallel ridges with one feature */
  var MINUTIAE = {
    'Ridge ending': 'A ridge simply stops.',
    'Bifurcation': 'One ridge splits into two, like a fork in the road.',
    'Dot': 'A ridge so short it is just a dot.',
    'Short ridge (island)': 'A short ridge on its own between two others.',
    'Enclosure (lake)': 'A ridge splits and joins up again, leaving an oval gap.',
    'Bridge': 'A short cross-piece joins two neighbouring ridges.'
  };
  function minutia(kind, seed) {
    var r = rng(seed), W = 220, H = 160, g = 16, amp = 6 + r() * 6, ph = r() * 6, n = Math.floor(H / g) + 1, mid = Math.floor(n / 2);
    var y = function (row, x) { return row * g + 8 + Math.sin(x / 40 + ph + row * 0.15) * amp; };
    var path = '', x0 = 70 + r() * 80, extra = '';
    function line(row, a, b) { var s = 'M' + a + ' ' + y(row, a).toFixed(1); for (var x = a + 4; x <= b; x += 4) s += 'L' + x + ' ' + y(row, x).toFixed(1); return s; }
    for (var row = 0; row < n; row++) {
      if (row !== mid) { path += line(row, -5, W + 5); continue; }
      if (kind === 'Ridge ending') path += line(row, -5, x0);
      else if (kind === 'Bifurcation') { path += line(row, -5, x0); var s = 'M' + x0 + ' ' + y(row, x0).toFixed(1); for (var x = x0 + 4; x <= W + 5; x += 4) s += 'L' + x + ' ' + (y(row, x) - Math.min(1, (x - x0) / 40) * g * 0.45).toFixed(1); s += 'M' + x0 + ' ' + y(row, x0).toFixed(1); for (x = x0 + 4; x <= W + 5; x += 4) s += 'L' + x + ' ' + (y(row, x) + Math.min(1, (x - x0) / 40) * g * 0.45).toFixed(1); path += s; }
      else if (kind === 'Dot') { path += line(row, -5, x0 - 14) + line(row, x0 + 14, W + 5); extra += '<circle cx="' + x0 + '" cy="' + y(row, x0).toFixed(1) + '" r="2.6" fill="#1d1d1d"/>'; }
      else if (kind === 'Short ridge (island)') { path += line(row, -5, x0 - 30) + line(row, x0 - 12, x0 + 12) + line(row, x0 + 30, W + 5); }
      else if (kind === 'Enclosure (lake)') { path += line(row, -5, x0 - 20) + line(row, x0 + 20, W + 5); var e = 'M' + (x0 - 20) + ' ' + y(row, x0 - 20).toFixed(1); for (x = x0 - 16; x <= x0 + 20; x += 4) e += 'L' + x + ' ' + (y(row, x) - Math.sin((x - x0 + 20) / 40 * Math.PI) * 5).toFixed(1); e += 'M' + (x0 - 20) + ' ' + y(row, x0 - 20).toFixed(1); for (x = x0 - 16; x <= x0 + 20; x += 4) e += 'L' + x + ' ' + (y(row, x) + Math.sin((x - x0 + 20) / 40 * Math.PI) * 5).toFixed(1); path += e; }
      else if (kind === 'Bridge') { path += line(row, -5, W + 5); extra += '<path d="M' + x0 + ' ' + y(row, x0).toFixed(1) + ' L' + (x0 + 10) + ' ' + y(row + 1, x0 + 10).toFixed(1) + '" stroke="#1d1d1d" stroke-width="2.4"/>'; }
    }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" style="max-width:330px;display:block;margin:auto;background:#fff;border-radius:10px"><path d="' + path + '" fill="none" stroke="#1d1d1d" stroke-width="2.4" stroke-linecap="round"/>' + extra +
      '<circle cx="' + (x0 + (kind === 'Bridge' ? 5 : 0)) + '" cy="' + (y(mid, x0) + (kind === 'Bridge' ? g / 2 : 0)).toFixed(1) + '" r="20" fill="none" stroke="#e5534b" stroke-width="2.5"/></svg>';
  }
  return { TYPES: TYPES, INFO: INFO, MINUTIAE: MINUTIAE, svg: svg, minutia: minutia, params: params };
})();
