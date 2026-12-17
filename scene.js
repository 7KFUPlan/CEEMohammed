/* Animated subject scenes for the page header. Usage:
   <script src="scene.js" data-subj="statics|gps|geology" data-power="1"></script> */
(function () {
  var me = document.currentScript;
  var subj = me.getAttribute("data-subj") || "statics";
  var power = parseFloat(me.getAttribute("data-power") || "1");
  var head = document.querySelector(me.getAttribute("data-target") || "header");
  if (!head) return;
  var NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css = document.createElement("style");
  css.textContent =
    ".scn-host{position:relative;overflow:hidden;isolation:isolate}" +
    ".scn{position:absolute;inset:0 auto 0 0;width:min(60%,680px);height:100%;z-index:-1;pointer-events:none;opacity:" + Math.min(1, .95 * power) + ";" +
    "-webkit-mask-image:linear-gradient(to right,#000 55%,transparent);mask-image:linear-gradient(to right,#000 55%,transparent)}" +
    "@media (max-width:700px){.scn{width:100%;opacity:" + (.42 * power) + "}}" +
    ".scn .draw{stroke-dasharray:var(--l);stroke-dashoffset:var(--l);animation:scnDraw 1.6s cubic-bezier(.6,.1,.2,1) forwards}" +
    "@keyframes scnDraw{to{stroke-dashoffset:0}}" +
    ".scn .pop{transform-box:fill-box;transform-origin:center;transform:scale(0);animation:scnPop .5s cubic-bezier(.3,1.6,.5,1) forwards}" +
    "@keyframes scnPop{to{transform:scale(1)}}" +
    ".scn .bob{animation:scnBob 2.4s ease-in-out infinite}" +
    "@keyframes scnBob{50%{transform:translateY(7px)}}" +
    ".scn .flowC{stroke-dasharray:4 14;animation:scnFlow 1.2s linear infinite}.scn .flowT{stroke-dasharray:4 14;animation:scnFlow 1.2s linear infinite reverse}" +
    "@keyframes scnFlow{to{stroke-dashoffset:-36}}" +
    ".scn .spin{transform-box:fill-box;transform-origin:center;animation:scnSpin 14s linear infinite}" +
    "@keyframes scnSpin{to{transform:rotate(360deg)}}" +
    ".scn .ring{transform-box:fill-box;transform-origin:center;animation:scnRing 2.6s ease-out infinite}" +
    "@keyframes scnRing{0%{transform:scale(.2);opacity:.9}100%{transform:scale(2.4);opacity:0}}" +
    ".scn .mer{transform-box:fill-box;transform-origin:center;animation:scnMer 6s linear infinite}" +
    "@keyframes scnMer{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}" +
    ".scn .rise{animation:scnRise var(--d,6s) linear infinite;animation-delay:var(--dl,0s)}" +
    "@keyframes scnRise{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(-260px) rotate(200deg);opacity:0}}" +
    ".scn .wave{animation:scnWave var(--d,18s) linear infinite}" +
    "@keyframes scnWave{to{transform:translateX(-240px)}}" +
    ".scn .glowp{animation:scnGlow 2.8s ease-in-out infinite}@keyframes scnGlow{50%{opacity:.35}}" +
    ".scn .par{transition:transform .5s ease-out}" +
    (reduce ? ".scn *{animation:none!important;stroke-dashoffset:0!important;transform:none}" : "");
  document.head.appendChild(css);

  head.classList.add("scn-host");
  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "scn");
  svg.setAttribute("viewBox", "0 0 600 360");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.setAttribute("aria-hidden", "true");
  head.insertBefore(svg, head.firstChild);
  if (getComputedStyle(head).position === "static") head.style.position = "relative";
  function fit() { svg.setAttribute("preserveAspectRatio", head.offsetHeight > 330 && head.offsetWidth > 700 ? "xMidYMid meet" : "xMidYMid slice"); }
  fit(); addEventListener("resize", fit);

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }
  function line(x1, y1, x2, y2, a, p) {
    a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2;
    return el("line", a, p);
  }
  function drawIn(e, delay) {
    var l = e.getTotalLength ? Math.ceil(e.getTotalLength()) : 300;
    e.style.setProperty("--l", l);
    e.classList.add("draw");
    e.style.animationDelay = delay + "s";
  }
  var GOLD = "#F2C14E", WHITE = "#FFFFFF";

  /* pointer → -1..1 */
  var px = 0, py = 0, onMove = [];
  head.addEventListener("pointermove", function (ev) {
    var r = head.getBoundingClientRect();
    px = ((ev.clientX - r.left) / r.width) * 2 - 1;
    py = ((ev.clientY - r.top) / r.height) * 2 - 1;
    onMove.forEach(function (f) { f(px, py, ev); });
  });

  /* ================= STATICS: live truss ================= */
  if (subj === "statics") {
    var g = el("g", { transform: "translate(0,10)" });
    var bx0 = 70, bx1 = 530, by = 240, ty = 150, n = 6, dx = (bx1 - bx0) / n;
    var bottom = [], top = [];
    for (var i = 0; i <= n; i++) bottom.push([bx0 + i * dx, by]);
    for (i = 0; i < n; i++) top.push([bx0 + dx / 2 + i * dx, ty]);
    var t = 0.1;
    // bottom chord (tension) & top chord (compression)
    for (i = 0; i < n; i++) {
      var b = line(bottom[i][0], by, bottom[i + 1][0], by, { stroke: WHITE, "stroke-width": 4, "stroke-linecap": "round", opacity: .9 }, g); drawIn(b, t); t += .08;
    }
    for (i = 0; i < n - 1; i++) {
      var tp = line(top[i][0], ty, top[i + 1][0], ty, { stroke: WHITE, "stroke-width": 4, "stroke-linecap": "round", opacity: .9 }, g); drawIn(tp, t); t += .08;
    }
    for (i = 0; i < n; i++) {
      var d1 = line(bottom[i][0], by, top[i][0], ty, { stroke: GOLD, "stroke-width": 3, "stroke-linecap": "round" }, g); drawIn(d1, t); t += .06;
      var d2 = line(top[i][0], ty, bottom[i + 1][0], by, { stroke: GOLD, "stroke-width": 3, "stroke-linecap": "round" }, g); drawIn(d2, t); t += .06;
    }
    // force flow: compression on top (moving in), tension at bottom (moving out)
    line(top[0][0], ty, top[n - 1][0], ty, { stroke: "#FF8A7A", "stroke-width": 2.2, "class": "flowC", opacity: .9 }, g);
    line(bx0, by, bx1, by, { stroke: "#8FD3FF", "stroke-width": 2.2, "class": "flowT", opacity: .9 }, g);
    el("text", { x: (top[2][0] + top[3][0]) / 2, y: ty - 14, fill: "#FFB3A8", "font-size": 13, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" }, g).textContent = "C";
    el("text", { x: 300, y: by + 22, fill: "#BFE6FF", "font-size": 13, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" }, g).textContent = "T";
    // joints
    bottom.concat(top).forEach(function (p, k) {
      var c = el("circle", { cx: p[0], cy: p[1], r: 5.5, fill: "#2B0906", stroke: GOLD, "stroke-width": 2.5, "class": "pop" }, g);
      c.style.animationDelay = (1.2 + k * .05) + "s";
    });
    // supports: pin at A, roller at B
    el("path", { d: "M" + bx0 + " " + (by + 6) + " l-16 26 h32z", fill: "none", stroke: WHITE, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    el("circle", { cx: bx1, cy: by + 17, r: 10, fill: "none", stroke: WHITE, "stroke-width": 2.5 }, g);
    line(bx0 - 30, by + 32, bx0 + 30, by + 32, { stroke: WHITE, "stroke-width": 2, opacity: .6 }, g);
    line(bx1 - 30, by + 28, bx1 + 30, by + 28, { stroke: WHITE, "stroke-width": 2, opacity: .6 }, g);
    // static loads on top joints
    [1, 3].forEach(function (k, j) {
      var a = el("g", { "class": "bob" }, g); a.style.animationDelay = (-j * .8) + "s";
      line(top[k][0], ty - 62, top[k][0], ty - 12, { stroke: GOLD, "stroke-width": 3 }, a);
      el("path", { d: "M" + (top[k][0] - 7) + " " + (ty - 20) + " l7 12 l7 -12z", fill: GOLD }, a);
    });
    // movable load W following the pointer + live reactions
    var W = el("g", {}, g);
    line(0, -64, 0, -10, { stroke: "#FF8A7A", "stroke-width": 3.5 }, W);
    el("path", { d: "M-8 -18 l8 14 l8 -14z", fill: "#FF8A7A" }, W);
    var wl = el("text", { x: 0, y: -70, fill: "#FFD0C8", "font-size": 13, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" }, W);
    wl.textContent = "W = 10 kN";
    function react(name, x) {
      var r = el("g", {}, g);
      var ln = line(x, by + 108, x, by + 40, { stroke: "#8FD3FF", "stroke-width": 3 }, r);
      el("path", { d: "M" + (x - 7) + " " + (by + 50) + " l7 -12 l7 12z", fill: "#8FD3FF" }, r);
      var tx = el("text", { x: x, y: by + 124, fill: "#BFE6FF", "font-size": 13, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" }, r);
      return { ln: ln, tx: tx, x: x, name: name };
    }
    var RA = react("A", bx0), RB = react("B", bx1);
    var wx = 300, target = 300;
    function setW(x) {
      W.setAttribute("transform", "translate(" + x + "," + by + ")");
      var f = (x - bx0) / (bx1 - bx0), rb = 10 * f, ra = 10 - rb;
      RA.ln.setAttribute("y1", by + 40 + 16 + ra * 5.2); RB.ln.setAttribute("y1", by + 40 + 16 + rb * 5.2);
      RA.tx.setAttribute("y", by + 70 + ra * 5.2); RB.tx.setAttribute("y", by + 70 + rb * 5.2);
      RA.tx.textContent = "A = " + ra.toFixed(1); RB.tx.textContent = "B = " + rb.toFixed(1);
    }
    setW(wx);
    onMove.push(function (x) { target = bx0 + 20 + (bx1 - bx0 - 40) * Math.min(1, Math.max(0, (x + 1) / 1.3)); });
    var tt = 0;
    (function loop() {
      tt += .008;
      if (!reduce) {
        if (Math.abs(px) < 1e-6) target = 300 + Math.sin(tt) * 190;
        wx += (target - wx) * .08; setW(wx);
      }
      requestAnimationFrame(loop);
    })();
    var eq = el("text", { x: 300, y: 40, fill: "rgba(255,255,255,.55)", "font-size": 15, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" });
    eq.textContent = "ΣFy = 0  ·  ΣM = 0";
  }

  /* ================= GPS: globe + satellites ================= */
  if (subj === "gps") {
    var cx = 300, cy = 190, R = 108;
    var base = el("g", { "class": "par" });
    // contour rings in the corner
    var cr = el("g", { opacity: .55 }, base);
    for (var k = 1; k <= 6; k++) {
      var p = el("path", { d: "M" + (40) + " " + (330) + " m" + (-k * 22) + ",0 a" + k * 26 + "," + k * 18 + " 0 1,0 " + k * 44 + ",0 a" + k * 26 + "," + k * 18 + " 0 1,0 " + (-k * 44) + ",0", fill: "none", stroke: "#7CF0D6", "stroke-width": 1.2, "stroke-dasharray": "3 5" }, cr);
    }
    // globe
    el("circle", { cx: cx, cy: cy, r: R + 18, fill: "rgba(94,234,212,.08)" }, base);
    var globe = el("circle", { cx: cx, cy: cy, r: R, fill: "rgba(6,48,43,.55)", stroke: "#7CF0D6", "stroke-width": 2 }, base);
    drawIn(globe, .1);
    [-60, -30, 0, 30, 60].forEach(function (lat, j) {
      var yy = cy - R * Math.sin(lat * Math.PI / 180), rx = R * Math.cos(lat * Math.PI / 180);
      var e = el("ellipse", { cx: cx, cy: yy, rx: rx, ry: rx * .16, fill: "none", stroke: "#7CF0D6", "stroke-width": 1, opacity: .55 }, base);
      drawIn(e, .3 + j * .1);
    });
    [0, 1, 2].forEach(function (j) {
      var m = el("ellipse", { cx: cx, cy: cy, rx: R * (1 - j * .32), ry: R, fill: "none", stroke: "#7CF0D6", "stroke-width": 1, opacity: .5, "class": "mer" }, base);
      m.style.animationDelay = (-j * 2) + "s";
    });
    // land blobs
    el("path", { d: "M262 140c18-12 44-8 52 6s-6 26-22 30-38 2-42-12 0-18 12-24z", fill: "rgba(124,240,214,.25)" }, base);
    el("path", { d: "M318 210c14-6 34 2 36 16s-12 24-28 22-22-10-20-20 4-14 12-18z", fill: "rgba(124,240,214,.2)" }, base);
    // receiver pin + pulses
    var rcv = el("g", {}, base);
    for (k = 0; k < 3; k++) { var rg = el("circle", { cx: 0, cy: 0, r: 14, fill: "none", stroke: "#F2C14E", "stroke-width": 2, "class": "ring" }, rcv); rg.style.animationDelay = (k * .85) + "s"; }
    el("circle", { cx: 0, cy: 0, r: 5, fill: "#F2C14E" }, rcv);
    var coord = el("text", { x: 12, y: -10, fill: "#FFE6A8", "font-size": 12, "font-family": "IBM Plex Mono,monospace" }, rcv);
    // orbits + satellites (animateMotion)
    var sats = [];
    [[-18, 175, 58, 9], [24, 190, 64, 12], [70, 160, 52, 15]].forEach(function (o, j) {
      var id = "orb" + j + Math.random().toString(36).slice(2, 6);
      var og = el("g", { transform: "rotate(" + o[0] + " " + cx + " " + cy + ")" }, base);
      el("ellipse", { id: id, cx: cx, cy: cy, rx: o[1], ry: o[2], fill: "none", stroke: "rgba(255,255,255,.35)", "stroke-width": 1, "stroke-dasharray": "2 6" }, og);
      var s = el("g", {}, og);
      el("rect", { x: -11, y: -3, width: 8, height: 6, fill: "#8FD3FF" }, s);
      el("rect", { x: 3, y: -3, width: 8, height: 6, fill: "#8FD3FF" }, s);
      el("rect", { x: -3, y: -4.5, width: 6, height: 9, rx: 1.5, fill: "#FFFFFF" }, s);
      var am = el("animateMotion", { dur: o[3] + "s", repeatCount: "indefinite", path: "M" + (cx + o[1]) + " " + cy + " a" + o[1] + "," + o[2] + " 0 1,1 " + (-2 * o[1]) + ",0 a" + o[1] + "," + o[2] + " 0 1,1 " + (2 * o[1]) + ",0" }, s);
      s.setAttribute("transform", "translate(" + (-cx * 0) + ",0)");
      sats.push({ s: s, og: og });
    });
    // signal beams from satellites to the receiver
    var beams = [0, 1, 2].map(function () { return line(0, 0, 0, 0, { stroke: "#F2C14E", "stroke-width": 1.2, "stroke-dasharray": "4 6", opacity: .7 }); });
    var ang = 0.6, tgtA = 0.6, tgtB = 0.2, bb = 0.2;
    function rpos() {
      var x = cx + R * .78 * Math.sin(ang) * Math.cos(bb), y = cy - R * .78 * Math.sin(bb);
      return [x, y];
    }
    onMove.push(function (x, y) { tgtA = x * 1.2; tgtB = -y * .9; base.style.transform = "translate(" + (x * -8) + "px," + (y * -6) + "px)"; });
    var t0 = 0;
    (function loop() {
      t0 += .01;
      if (!reduce) { if (Math.abs(px) < 1e-6) { tgtA = Math.sin(t0) * .9; tgtB = Math.cos(t0 * .7) * .5; } ang += (tgtA - ang) * .06; bb += (tgtB - bb) * .06; }
      var p = rpos();
      rcv.setAttribute("transform", "translate(" + p[0] + "," + p[1] + ")");
      var lat = (bb * 57.3 * .9 + 24).toFixed(2), lon = (ang * 57.3 * .7 + 46).toFixed(2);
      coord.textContent = "N " + lat + "°  E " + lon + "°";
      sats.forEach(function (o, j) {
        var m = o.s.getCTM && o.s.getScreenCTM ? null : null;
        try {
          var bbx = o.s.getBBox(), mtx = o.s.getCTM(), sv = svg.getCTM();
          var pt = svg.createSVGPoint(); pt.x = bbx.x + bbx.width / 2; pt.y = bbx.y + bbx.height / 2;
          var q = pt.matrixTransform(sv.inverse().multiply(mtx));
          beams[j].setAttribute("x1", q.x); beams[j].setAttribute("y1", q.y);
          beams[j].setAttribute("x2", p[0]); beams[j].setAttribute("y2", p[1]);
        } catch (e) {}
      });
      requestAnimationFrame(loop);
    })();
    var lb = el("text", { x: 300, y: 32, fill: "rgba(255,255,255,.55)", "font-size": 14, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" });
    lb.textContent = "GNSS · Survey · Contours";
  }

  /* ================= GEOLOGY: strata + crystals ================= */
  if (subj === "geology") {
    var layers = [
      ["#F0C27B", "Sandstone"], ["#C98A4B", "Shale"], ["#9C5B2E", "Limestone"],
      ["#7A3E1E", "Basalt"], ["#4E2410", "Granite"]
    ];
    var wrap = el("g", {});
    layers.forEach(function (L, j) {
      var y0 = 170 + j * 38, amp = 10 + j * 2;
      var d = "M-20 " + y0;
      for (var x = -20; x <= 920; x += 60) d += " Q" + (x + 30) + " " + (y0 + (x / 60 % 2 ? amp : -amp)) + " " + (x + 60) + " " + y0;
      d += " V400 H-20Z";
      var pg = el("g", { "class": "par" }, wrap);
      var p = el("path", { d: d, fill: L[0], opacity: .92 - j * .04, "class": "wave" }, pg);
      p.style.setProperty("--d", (26 + j * 6) + "s");
      if (j % 2) p.style.animationDirection = "reverse";
      // speckles
      for (var k = 0; k < 10; k++) el("circle", { cx: 20 + Math.random() * 560, cy: y0 + 14 + Math.random() * 20, r: 1 + Math.random() * 1.6, fill: "rgba(0,0,0,.18)" }, pg);
      var tx = el("text", { x: 70, y: y0 + 26, fill: "rgba(255,255,255,.8)", "font-size": 12, "font-family": "IBM Plex Mono,monospace" }, pg);
      tx.textContent = L[1];
      pg._k = j;
    });
    // fault line
    var fault = el("path", { d: "M380 150 L340 380", stroke: "#FFE1B0", "stroke-width": 2.5, "stroke-dasharray": "8 6", fill: "none" });
    drawIn(fault, .6);
    el("path", { d: "M392 196 l-8 18 m0 0 l-6 -14", stroke: "#FFE1B0", "stroke-width": 2, fill: "none" });
    // magma glow under the fault
    el("ellipse", { cx: 345, cy: 372, rx: 60, ry: 18, fill: "#FF7A3D", "class": "glowp", opacity: .7 });
    // crystals rising
    for (var c = 0; c < 9; c++) {
      var gx = 60 + Math.random() * 480, sz = 6 + Math.random() * 9;
      var cg = el("g", { transform: "translate(" + gx + "," + (330 + Math.random() * 20) + ")" });
      var hx = "";
      for (var h = 0; h < 6; h++) hx += (h ? "L" : "M") + (sz * Math.cos(h * Math.PI / 3)).toFixed(1) + " " + (sz * Math.sin(h * Math.PI / 3)).toFixed(1);
      var pc = el("path", { d: hx + "Z", fill: c % 3 ? "rgba(255,225,176,.75)" : "rgba(143,211,255,.75)", stroke: "#fff", "stroke-width": 1, "class": "rise" }, cg);
      pc.style.setProperty("--d", (6 + Math.random() * 6) + "s");
      pc.style.setProperty("--dl", (-Math.random() * 10) + "s");
    }
    // sparks
    for (c = 0; c < 14; c++) {
      var sp = el("circle", { cx: 320 + Math.random() * 50, cy: 360, r: 1.5 + Math.random() * 1.5, fill: "#FFB070", "class": "rise" });
      sp.style.setProperty("--d", (3 + Math.random() * 3) + "s");
      sp.style.setProperty("--dl", (-Math.random() * 6) + "s");
    }
    // compass / hammer badge
    var cmp = el("g", { transform: "translate(470,70)" });
    el("circle", { cx: 0, cy: 0, r: 34, fill: "rgba(0,0,0,.25)", stroke: "#F2C14E", "stroke-width": 2 }, cmp);
    var needle = el("g", { "class": "spin" }, cmp);
    el("path", { d: "M0 -26 L6 0 L0 26 L-6 0Z", fill: "#F2C14E" }, needle);
    el("path", { d: "M0 -26 L6 0 L-6 0Z", fill: "#FF8A7A" }, needle);
    el("text", { x: 0, y: -40, fill: "rgba(255,255,255,.7)", "font-size": 11, "text-anchor": "middle", "font-family": "IBM Plex Mono,monospace" }, cmp).textContent = "N";
    var lb2 = el("text", { x: 300, y: 40, fill: "rgba(255,255,255,.55)", "font-size": 14, "font-family": "IBM Plex Mono,monospace", "text-anchor": "middle" });
    lb2.textContent = "Strata · Faults · Minerals";
    var pgs = wrap.querySelectorAll(".par");
    onMove.push(function (x, y) {
      for (var i = 0; i < pgs.length; i++) pgs[i].style.transform = "translate(" + (x * (4 + i * 4)) + "px," + (y * (2 + i)) + "px)";
    });
  }
})();
