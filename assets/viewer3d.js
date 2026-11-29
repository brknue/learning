/* Small WebGL viewer for the 3D atlases (no libraries).
   new Viewer3D(container, model) where model = { parts: [{ name, group, side, nv, nt, color }], lo: [x,y,z], hi: [x,y,z], data: base64 }
   data = for each part: nv*3 Uint16 positions (quantised to lo..hi), then nt*3 Uint16 indices (padded to 4 bytes).
   Drag to turn, pinch or wheel to zoom, two fingers or right-drag to move. Tap a part: onPick(index).
   Per part: v.setColor(i, [r,g,b]), v.setHidden(i, bool); v.xray = true draws the others see-through. */
(function () {
  'use strict';
  function b64(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
  var VS = 'attribute vec3 p;attribute vec3 n;uniform mat4 mv,pr;uniform vec3 sc,of;varying vec3 vn;varying vec3 vp;' +
    'void main(){vec4 w=mv*vec4(p*sc+of,1.0);vp=w.xyz;vn=mat3(mv)*n;gl_Position=pr*w;}';
  var FS = 'precision mediump float;uniform vec3 col;uniform float al;uniform float pick;varying vec3 vn;varying vec3 vp;' +
    'void main(){if(pick>0.5){gl_FragColor=vec4(col,1.0);return;}vec3 N=normalize(vn);if(!gl_FrontFacing)N=-N;vec3 V=normalize(-vp);' +
    'float d=max(dot(N,normalize(vec3(0.3,0.5,0.8))),0.0);float h=0.5+0.5*N.y;float r=pow(1.0-max(dot(N,V),0.0),2.5);' +
    'vec3 c=col*(0.32+0.55*d+0.18*h)+vec3(0.10)*r+vec3(0.22)*pow(max(dot(reflect(-normalize(vec3(0.3,0.5,0.8)),N),V),0.0),24.0);' +
    'gl_FragColor=vec4(c,al);}';
  function mul(a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function persp(f, a, n, fa) { var t = 1 / Math.tan(f / 2), o = new Float32Array(16); o[0] = t / a; o[5] = t; o[10] = (fa + n) / (n - fa); o[11] = -1; o[14] = 2 * fa * n / (n - fa); return o; }
  function rotX(t) { var c = Math.cos(t), s = Math.sin(t); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function rotY(t) { var c = Math.cos(t), s = Math.sin(t); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function trans(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); }

  window.Viewer3D = function (el, model) {
    var v = this;
    var cv = document.createElement('canvas'); cv.className = 'v3d'; el.appendChild(cv);
    var gl = cv.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: false }) || cv.getContext('experimental-webgl');
    if (!gl) { el.innerHTML = '<p style="padding:20px">This browser cannot show 3D (WebGL is off).</p>'; v.ok = false; return; }
    v.ok = true;
    var ext = gl.getExtension('OES_element_index_uint');
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }
    var pg = gl.createProgram(); gl.attachShader(pg, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pg); gl.useProgram(pg);
    var L = {}; ['mv', 'pr', 'sc', 'of', 'col', 'al', 'pick'].forEach(function (k) { L[k] = gl.getUniformLocation(pg, k); });
    var aP = gl.getAttribLocation(pg, 'p'), aN = gl.getAttribLocation(pg, 'n');
    // ---- geometry ----
    var buf = b64(model.data), off = 0, lo = model.lo, hi = model.hi;
    var sc = [(hi[0] - lo[0]) / 65535, (hi[1] - lo[1]) / 65535, (hi[2] - lo[2]) / 65535];
    var parts = v.parts = model.parts.map(function (p, i) {
      var pos = new Uint16Array(buf, off, p.nv * 3); off += p.nv * 6; off = (off + 3) & ~3;
      var idx = new Uint16Array(buf, off, p.nt * 3); off += p.nt * 6; off = (off + 3) & ~3;
      // smooth normals in model space
      var nrm = new Float32Array(p.nv * 3), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], P = function (k, a) { return pos[k * 3 + a] * sc[a] + lo[a]; };
      for (var t = 0; t < p.nt; t++) {
        var a = idx[t * 3], b = idx[t * 3 + 1], c = idx[t * 3 + 2];
        var ux = P(b, 0) - P(a, 0), uy = P(b, 1) - P(a, 1), uz = P(b, 2) - P(a, 2), wx = P(c, 0) - P(a, 0), wy = P(c, 1) - P(a, 1), wz = P(c, 2) - P(a, 2);
        var nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
        [a, b, c].forEach(function (q) { nrm[q * 3] += nx; nrm[q * 3 + 1] += ny; nrm[q * 3 + 2] += nz; });
      }
      var cx = 0, cy = 0, cz = 0;
      for (var k = 0; k < p.nv; k++) { for (var ax = 0; ax < 3; ax++) { var val = P(k, ax); if (val < mn[ax]) mn[ax] = val; if (val > mx[ax]) mx[ax] = val; } cx += P(k, 0); cy += P(k, 1); cz += P(k, 2); }
      var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
      var nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, nb); gl.bufferData(gl.ARRAY_BUFFER, nrm, gl.STATIC_DRAW);
      var ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
      return { name: p.name, group: p.group, side: p.side, i: i, vb: vb, nb: nb, ib: ib, nt: p.nt, base: p.color || [0.9, 0.86, 0.78], color: null, hidden: false,
        lo: mn, hi: mx, c: [cx / p.nv, cy / p.nv, cz / p.nv] };
    });
    // ---- camera: model is z-up (BodyParts3D, mm). We view it y-up. ----
    var box = { lo: lo.slice(), hi: hi.slice() };
    var cam = { yaw: 0, pitch: 0.05, dist: 1, tx: 0, ty: 0, tz: 0 }, home = null, anim = null;
    function fit(lo2, hi2, keepAngle) {
      var c = [(lo2[0] + hi2[0]) / 2, (lo2[1] + hi2[1]) / 2, (lo2[2] + hi2[2]) / 2];
      /* model is z-up: its height is z, its width on screen is at most the larger of x and y */
      var h = (hi2[2] - lo2[2]) / 2, w = Math.max(hi2[0] - lo2[0], hi2[1] - lo2[1]) / 2, t = Math.tan(0.35);
      var aspect = cv.clientWidth / Math.max(1, cv.clientHeight);
      var dist = Math.max(h / t, w / (t * aspect)) * 1.12 + w;
      return { yaw: keepAngle ? cam.yaw : 0, pitch: keepAngle ? cam.pitch : 0.05, dist: Math.max(dist, 40), tx: c[0], ty: c[1], tz: c[2] };
    }
    var moved3d = false;
    function tween(to) {
      moved3d = true;
      var from = Object.assign({}, cam), t0 = performance.now();
      if (to.yaw - from.yaw > Math.PI) from.yaw += 2 * Math.PI; if (from.yaw - to.yaw > Math.PI) from.yaw -= 2 * Math.PI;
      anim = function (now) { var k = Math.min(1, (now - t0) / 450), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; for (var q in to) cam[q] = from[q] + (to[q] - from[q]) * e; if (k >= 1) anim = null; };
      var mine = anim;
      setTimeout(function () { if (anim && anim === mine) { for (var q in to) cam[q] = to[q]; anim = null; draw(); } }, 700);
      kick();
    }
    v.reset = function () { tween(home = fit(box.lo, box.hi)); };
    v.focus = function (list) { /* zoom to a set of part indexes */
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      list.forEach(function (i) { var p = parts[i]; for (var a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], p.lo[a]); mx[a] = Math.max(mx[a], p.hi[a]); } });
      if (mn[0] > mx[0]) return v.reset();
      var to = fit(mn, mx, true); to.dist = Math.max(to.dist * 1.9, 260); if (home) to.dist = Math.min(to.dist, home.dist); tween(to);
    };
    function view() {
      // model z-up -> world y-up: rotate -90deg around X
      var m = trans(-cam.tx, -cam.ty, -cam.tz);
      m = mul(rotX(-Math.PI / 2), m);
      m = mul(rotY(cam.yaw), m);
      m = mul(rotX(cam.pitch), m);
      return mul(trans(0, 0, -cam.dist), m);
    }
    // ---- drawing ----
    v.xray = false; v.sel = -1;
    var need = false; /* true while a frame is already requested */
    function kick() { if (!need) { need = true; requestAnimationFrame(frame); } }
    function frame(now) {
      need = false; if (anim) anim(now);
      if (spin) { /* momentum after a flick */
        cam.yaw += vel.x; cam.pitch = Math.max(-1.55, Math.min(1.55, cam.pitch + vel.y));
        vel.x *= 0.92; vel.y *= 0.92; if (Math.abs(vel.x) + Math.abs(vel.y) < 0.0006) spin = false;
      }
      draw(); if (anim || spin) { need = true; requestAnimationFrame(frame); }
    }
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(cv.clientWidth * dpr)), h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    }
    function mats() {
      var pr = persp(0.7, cv.clientWidth / Math.max(1, cv.clientHeight), Math.max(5, cam.dist / 50), cam.dist * 6);
      return { mv: view(), pr: pr };
    }
    function bindPart(p) {
      gl.bindBuffer(gl.ARRAY_BUFFER, p.vb); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(aP);
      gl.bindBuffer(gl.ARRAY_BUFFER, p.nb); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(aN);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib);
    }
    function draw() {
      size(); gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      var M = mats(); gl.uniformMatrix4fv(L.mv, false, M.mv); gl.uniformMatrix4fv(L.pr, false, M.pr);
      gl.uniform3fv(L.sc, sc); gl.uniform3fv(L.of, lo); gl.uniform1f(L.pick, 0);
      var solid = [], glass = [];
      parts.forEach(function (p) { if (p.hidden) return; var strong = !p.ghost && (p.color || !v.xray); (strong ? solid : glass).push(p); });
      gl.disable(gl.BLEND); gl.depthMask(true);
      solid.forEach(function (p) { bindPart(p); gl.uniform3fv(L.col, p.color || p.base); gl.uniform1f(L.al, 1); gl.drawElements(gl.TRIANGLES, p.nt * 3, gl.UNSIGNED_SHORT, 0); });
      if (glass.length) {
        gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
        glass.forEach(function (p) { bindPart(p); gl.uniform3fv(L.col, p.base); gl.uniform1f(L.al, p.ghost ? 0.07 : 0.14); gl.drawElements(gl.TRIANGLES, p.nt * 3, gl.UNSIGNED_SHORT, 0); });
        gl.depthMask(true); gl.disable(gl.BLEND);
      }
      if (v.onDraw) v.onDraw();
    }
    v.draw = kick;
    // ---- picking: draw ids into an offscreen buffer, read one pixel ----
    var fb = null, fbt = null, fbr = null, fbw = 0, fbh = 0;
    v.pick = function (cx, cy) {
      size();
      if (!fb || fbw !== cv.width || fbh !== cv.height) {
        fbw = cv.width; fbh = cv.height;
        fb = fb || gl.createFramebuffer(); fbt = fbt || gl.createTexture(); fbr = fbr || gl.createRenderbuffer();
        gl.bindTexture(gl.TEXTURE_2D, fbt); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fbw, fbh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.bindRenderbuffer(gl.RENDERBUFFER, fbr); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, fbw, fbh);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fbt, 0);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fbr);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, fbw, fbh);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
      var M = mats(); gl.uniformMatrix4fv(L.mv, false, M.mv); gl.uniformMatrix4fv(L.pr, false, M.pr); gl.uniform1f(L.pick, 1);
      parts.forEach(function (p) {
        if (p.hidden || p.ghost) return;
        var id = p.i + 1; bindPart(p); gl.uniform3f(L.col, (id & 255) / 255, ((id >> 8) & 255) / 255, 0); gl.drawElements(gl.TRIANGLES, p.nt * 3, gl.UNSIGNED_SHORT, 0);
      });
      var r = cv.getBoundingClientRect(), dpr = cv.width / r.width, px = new Uint8Array(4 * 9), best = -1;
      var x = Math.round((cx - r.left) * dpr), y = Math.round((r.bottom - cy) * dpr);
      // look in a small square so thin parts are easier to tap
      var rad = Math.round(6 * dpr), cnt = {};
      for (var dy = -rad; dy <= rad; dy += Math.max(1, Math.round(rad / 3))) for (var dx = -rad; dx <= rad; dx += Math.max(1, Math.round(rad / 3))) {
        var xx = Math.min(fbw - 1, Math.max(0, x + dx)), yy = Math.min(fbh - 1, Math.max(0, y + dy));
        gl.readPixels(xx, yy, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        var id = px[0] + px[1] * 256; if (!id) continue;
        var w = (dx === 0 && dy === 0) ? 100 : 1 / (1 + Math.abs(dx) + Math.abs(dy)); cnt[id] = (cnt[id] || 0) + w;
      }
      var bw = 0; for (var k in cnt) if (cnt[k] > bw) { bw = cnt[k]; best = +k - 1; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.uniform1f(L.pick, 0);
      kick();
      return best;
    };
    // screen position of a part's centre (for name cards)
    v.project = function (i) {
      var p = parts[i], M = mats(), m = mul(M.pr, M.mv), c = p.c;
      var x = m[0] * c[0] + m[4] * c[1] + m[8] * c[2] + m[12], y = m[1] * c[0] + m[5] * c[1] + m[9] * c[2] + m[13], w = m[3] * c[0] + m[7] * c[1] + m[11] * c[2] + m[15];
      return { x: (x / w * 0.5 + 0.5) * cv.clientWidth, y: (0.5 - y / w * 0.5) * cv.clientHeight, front: w > 0 };
    };
    v.setColor = function (i, c) { parts[i].color = c; kick(); };
    v.setHidden = function (i, h) { parts[i].hidden = h; kick(); };
    v.setGhost = function (i, g) { parts[i].ghost = g; kick(); };
    v.clearColors = function () { parts.forEach(function (p) { p.color = null; }); kick(); };
    // ---- input ----
    var pts = {}, down = null, moved = 0, spin = false, vel = { x: 0, y: 0 }, lastMove = 0, lastDist = 0, lastMid = null;
    cv.style.touchAction = 'none';
    cv.addEventListener('pointerdown', function (e) { spin = false; vel.x = vel.y = 0; try { cv.setPointerCapture(e.pointerId); } catch (er) {} pts[e.pointerId] = { x: e.clientX, y: e.clientY }; down = { x: e.clientX, y: e.clientY, b: e.button, t: Date.now() }; moved = 0; lastDist = 0; lastMid = null; });
    cv.addEventListener('pointermove', function (e) {
      var p = pts[e.pointerId]; if (!p) return;
      var dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      var ids = Object.keys(pts);
      moved += Math.abs(dx) + Math.abs(dy);
      if (ids.length >= 2) {
        var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y), mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        if (lastDist) cam.dist = Math.max(30, Math.min(home ? home.dist * 3 : 1e5, cam.dist * lastDist / d));
        if (lastMid) panBy(mid.x - lastMid.x, mid.y - lastMid.y);
        lastDist = d; lastMid = mid;
      } else if (down && (down.b === 2 || e.shiftKey)) panBy(dx, dy);
      else { var k = 0.009; cam.yaw += dx * k; cam.pitch = Math.max(-1.55, Math.min(1.55, cam.pitch + dy * k)); vel.x = dx * k; vel.y = dy * k; lastMove = performance.now(); }
      anim = null; kick();
    });
    function panBy(dx, dy) {
      var s = cam.dist * 0.0013, cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      // screen right = (cos yaw, sin yaw, 0) in model x/y; screen up = model z (roughly)
      cam.tx -= dx * s * cy; cam.ty -= dx * s * sy; cam.tz += dy * s;
    }
    function up(e) {
      var wasTap = down && moved < 8 && Object.keys(pts).length === 1 && Date.now() - down.t < 600 && down.b !== 2;
      delete pts[e.pointerId];
      if (wasTap && v.onPick) v.onPick(v.pick(e.clientX, e.clientY), e);
      else if (down && Object.keys(pts).length === 0 && moved > 8 && performance.now() - lastMove < 120 && Math.abs(vel.x) + Math.abs(vel.y) > 0.004) { spin = true; anim = null; kick(); }
      if (!Object.keys(pts).length) down = null;
      lastDist = 0; lastMid = null;
    }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function (e) { delete pts[e.pointerId]; });
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.tabIndex = 0; cv.setAttribute('aria-label', '3D model: drag to turn, arrow keys to turn, + and - to zoom');
    cv.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (d) { e.preventDefault(); cam.yaw += d[0]; cam.pitch = Math.max(-1.55, Math.min(1.55, cam.pitch + d[1])); anim = null; kick(); }
      else if (e.key === '+' || e.key === '=') { e.preventDefault(); v.zoom(0.75); }
      else if (e.key === '-') { e.preventDefault(); v.zoom(1.33); }
    });
    cv.addEventListener('wheel', function (e) { e.preventDefault(); cam.dist = Math.max(30, Math.min(home ? home.dist * 3 : 1e5, cam.dist * Math.exp(e.deltaY * 0.0012))); anim = null; kick(); }, { passive: false });
    v.zoom = function (f) { var to = Object.assign({}, cam); to.dist = Math.max(30, cam.dist * f); tween(to); };
    v.turn = function (yaw, pitch) { var to = Object.assign({}, cam); to.yaw = yaw; if (pitch != null) to.pitch = pitch; tween(to); };
    v.cam = cam;
    if (window.ResizeObserver) new ResizeObserver(function () { kick(); }).observe(cv);
    window.addEventListener('resize', kick);
    home = fit(box.lo, box.hi); Object.assign(cam, home);
    requestAnimationFrame(function () { home = fit(box.lo, box.hi); if (!moved3d) Object.assign(cam, home); kick(); });
  };
})();
