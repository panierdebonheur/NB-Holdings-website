/* NB Holdings Partnership: 3D logo intro
 *
 * Gold particles drift into a loose swirl, fall to the ground and stack up
 * into the NB mark, which traces its edges, materializes
 * behind a scan line, turns to the viewer, then glides into the header and
 * becomes the real logo, with an optional voice-over (muted until "Sound on"
 * is tapped) and on-screen captions. Plays once per visit. Skipped entirely for visitors
 * who prefer reduced motion, when WebGL or three.js is unavailable, or on any
 * tap, scroll or key press (which jumps to the landing).
 *
 * <head> decides whether to play by adding class "intro" to <html>.
 */
(function () {
  "use strict";

  var NAVY_D = "M114.61 251.50C111.42 251.42 111.12 251.39 110.90 251.09C110.77 250.92 110.67 250.62 110.66 250.43C110.66 250.24 110.64 231.75 110.62 209.33C110.59 174.19 110.55 168.49 110.34 167.92C110.10 167.24 108.87 165.93 104.67 161.88C103.61 160.87 99.98 157.20 96.58 153.74C89.34 146.34 86.06 143.04 83.66 140.75C82.70 139.83 80.63 137.73 79.07 136.08C77.50 134.43 75.95 132.94 75.63 132.77C74.91 132.38 74.30 132.50 74.03 133.09C73.88 133.42 73.83 146.14 73.83 186.93C73.83 239.94 73.82 240.34 73.50 240.67C73.10 241.06 72.97 241.07 59.75 241.01C49.85 240.96 50.26 241.02 50.09 239.79C50.03 239.40 50.01 207.04 50.04 167.89L50.08 96.69L50.58 96.16C50.86 95.87 51.42 95.44 51.83 95.20C52.25 94.96 54.42 93.60 56.67 92.19C61.62 89.08 63.83 87.74 64.26 87.61C64.45 87.55 64.79 87.64 65.08 87.83C65.63 88.19 75.88 98.17 78.67 101.06C79.63 102.06 84.95 107.39 90.50 112.92C96.05 118.45 101.36 123.78 102.32 124.77C103.27 125.77 105.33 127.82 106.89 129.33C108.45 130.85 111.88 134.22 114.51 136.83C117.13 139.45 121.89 144.13 125.07 147.25C128.26 150.37 131.47 153.55 132.21 154.33C134.03 156.25 138.87 161.00 140.92 162.88C143.64 165.37 144.62 166.54 144.82 167.55C145.08 168.82 145.12 178.98 144.87 179.44C144.76 179.64 144.13 180.20 143.46 180.68C136.36 185.82 133.35 190.63 132.34 198.42C132.23 199.27 132.15 208.91 132.12 225.18C132.08 249.15 132.06 250.63 131.79 251.05C131.49 251.50 131.49 251.50 125.70 251.53C122.52 251.55 119.50 251.57 119.00 251.58C118.50 251.58 116.52 251.55 114.61 251.50ZM189.42 251.50C188.57 251.43 188.39 251.36 188.21 251.00C188.05 250.67 188.00 245.22 188.00 225.00C187.99 198.13 188.01 198.61 187.27 195.25C186.41 191.30 184.23 187.39 181.24 184.42C180.23 183.41 179.05 182.32 178.62 182.00C178.19 181.68 177.71 181.15 177.55 180.83C177.26 180.28 177.25 177.80 177.24 128.25C177.24 99.65 177.29 76.08 177.36 75.87C177.63 75.10 178.07 75.18 184.33 77.17C187.42 78.15 189.42 78.76 193.33 79.91C194.48 80.25 195.94 80.71 196.58 80.92C197.22 81.14 198.58 81.55 199.60 81.82C200.62 82.10 202.91 82.84 204.69 83.47C206.46 84.11 208.59 84.80 209.42 85.01C210.24 85.22 212.53 85.95 214.50 86.63C216.47 87.31 218.68 88.01 219.42 88.19C220.15 88.36 221.20 88.65 221.75 88.83C222.30 89.01 223.61 89.41 224.67 89.73C229.50 91.18 230.43 91.47 233.25 92.44C239.80 94.68 243.73 96.39 246.16 98.05C250.20 100.80 254.50 105.23 256.00 108.17C257.50 111.10 258.65 114.40 259.20 117.29C259.77 120.31 259.76 128.49 259.19 130.92C257.78 136.95 256.62 139.16 252.94 142.89C250.31 145.55 248.12 147.06 245.25 148.20C244.00 148.69 243.33 149.26 243.33 149.83C243.33 150.52 243.95 150.92 245.90 151.51C250.65 152.94 254.60 154.53 256.74 155.87C263.48 160.08 266.28 162.76 269.72 168.35C271.62 171.43 273.16 175.76 273.88 180.08C274.23 182.20 274.24 182.64 274.27 200.67C274.30 222.46 274.34 221.76 272.84 227.00C272.38 228.60 271.36 230.92 270.41 232.55C268.64 235.57 262.98 240.49 260.70 240.98C259.86 241.16 228.75 241.08 227.53 240.90C226.47 240.74 226.93 240.47 230.37 239.25C232.83 238.38 234.68 237.15 237.13 234.77C240.01 231.96 242.01 228.86 242.90 225.83C243.04 225.33 243.32 224.39 243.50 223.76C244.18 221.45 244.22 220.09 244.24 198.92C244.25 176.65 244.26 176.85 243.25 173.42C241.91 168.86 240.34 165.78 238.02 163.17C231.99 156.39 228.22 154.05 217.96 150.76C215.49 149.97 214.50 149.43 214.50 148.86C214.50 148.25 215.01 147.84 216.22 147.49C219.99 146.42 221.08 146.04 222.74 145.24C227.81 142.81 230.52 140.20 232.82 135.55C234.88 131.39 235.57 128.03 235.56 122.17C235.54 111.72 233.02 105.09 226.88 99.36C223.07 95.80 220.29 94.18 214.97 92.43C213.47 91.93 211.15 91.15 209.80 90.68C206.73 89.61 206.19 89.66 205.82 91.06C205.61 91.84 205.56 209.23 205.77 234.93C205.83 243.09 205.83 250.05 205.77 250.39C205.56 251.49 205.72 251.47 197.67 251.53C193.68 251.56 189.97 251.55 189.42 251.50ZM142.23 131.62C141.14 130.59 139.05 128.61 137.58 127.23C136.12 125.84 132.02 121.83 128.47 118.31C124.93 114.79 121.29 111.20 120.39 110.33C119.49 109.46 116.01 106.08 112.67 102.81C109.32 99.55 105.91 96.25 105.08 95.48C104.25 94.71 103.13 93.60 102.59 93.00C102.05 92.40 100.06 90.42 98.18 88.60C93.18 83.76 90.57 81.06 90.29 80.45C90.08 80.00 90.03 77.96 89.96 67.16C89.86 53.16 89.84 53.62 90.86 52.55C91.45 51.93 93.44 50.54 94.21 50.20C95.19 49.78 99.42 47.29 102.05 45.60C104.83 43.80 105.36 43.59 105.66 44.16C105.77 44.36 105.84 46.95 105.84 51.36C105.84 55.15 105.91 58.58 105.99 58.99C106.15 59.84 106.65 60.33 107.32 60.33C107.88 60.33 110.77 58.94 112.37 57.90C113.01 57.49 114.44 56.66 115.54 56.07C117.69 54.91 118.95 54.16 121.98 52.25C123.05 51.57 124.24 50.82 124.64 50.57C125.06 50.31 125.46 49.90 125.58 49.60C125.74 49.21 125.82 46.26 125.91 37.83C126.04 25.23 125.95 26.07 127.28 25.09C128.40 24.26 133.80 20.77 135.33 19.88C136.11 19.43 137.76 18.47 139.00 17.76C140.24 17.04 141.89 16.05 142.67 15.56C144.28 14.55 144.76 14.46 145.01 15.10C145.11 15.38 145.15 36.16 145.13 74.24C145.08 135.99 145.11 133.50 144.41 133.50C144.30 133.50 143.31 132.66 142.23 131.62ZM229.25 81.74C228.52 81.51 227.47 81.19 226.92 81.02C226.37 80.85 225.35 80.52 224.67 80.29C223.98 80.06 222.25 79.55 220.83 79.16C219.41 78.77 217.09 78.06 215.67 77.57C214.25 77.08 212.03 76.39 210.75 76.03C209.47 75.67 206.62 74.77 204.42 74.03C202.22 73.29 198.99 72.27 197.25 71.75C195.51 71.24 193.52 70.64 192.83 70.42C192.15 70.20 190.50 69.71 189.17 69.33C187.84 68.95 186.08 68.43 185.25 68.17C184.42 67.91 182.52 67.35 181.03 66.92C177.92 66.04 177.57 65.86 177.34 65.02C177.06 63.98 177.20 15.28 177.48 14.94C177.83 14.52 177.96 14.57 180.52 16.11C181.84 16.91 184.44 18.44 186.29 19.52C188.15 20.60 189.91 21.67 190.21 21.88C190.51 22.10 191.54 22.75 192.50 23.34C195.03 24.87 195.46 25.23 195.68 26.05C195.90 26.86 195.94 30.69 195.84 40.83C195.81 44.73 195.83 48.31 195.91 48.80C196.07 49.93 196.62 50.48 198.62 51.52C200.31 52.39 205.87 55.53 208.50 57.09C211.67 58.97 213.97 59.96 214.74 59.77C215.73 59.52 215.73 59.48 215.80 51.43C215.87 43.88 215.92 43.32 216.54 43.20C216.84 43.14 219.09 44.39 229.21 50.28C232.26 52.05 231.90 50.55 232.04 61.97C232.10 67.35 232.11 73.92 232.06 76.57C231.96 81.33 231.95 81.40 231.57 81.78C231.09 82.26 230.92 82.25 229.25 81.74Z";
  var GOLD_D = "M20.25 252.00C16.95 251.95 14.12 251.85 13.96 251.77C13.64 251.62 13.58 251.08 13.82 250.45C14.03 249.90 15.05 249.55 16.80 249.42C17.72 249.36 18.48 249.19 19.09 248.92C19.59 248.70 20.00 248.55 20.00 248.59C20.00 248.63 20.51 248.47 21.12 248.24C21.74 248.01 23.60 247.55 25.25 247.24C26.90 246.92 28.78 246.54 29.42 246.40C33.81 245.44 41.55 245.26 74.59 245.39C101.71 245.49 99.74 245.41 101.05 246.44C101.89 247.11 102.06 249.95 101.30 250.72C100.70 251.33 99.97 251.78 99.33 251.92C98.69 252.06 29.74 252.13 20.25 252.00ZM144.63 252.00C141.74 251.87 142.09 255.27 142.03 226.70C142.00 209.90 142.04 201.69 142.16 200.45C142.37 198.37 142.99 196.23 143.59 195.52C143.82 195.25 144.16 194.66 144.36 194.22C144.76 193.29 145.46 192.38 146.99 190.78C149.29 188.38 151.91 186.90 155.48 186.01C159.82 184.93 164.91 185.46 168.75 187.38C172.05 189.04 172.95 189.85 175.72 193.65C177.92 196.65 178.38 199.03 178.33 207.08C178.31 209.38 178.31 218.54 178.32 227.44C178.34 239.46 178.30 243.83 178.15 244.42C177.99 245.03 178.00 245.56 178.17 246.82C178.50 249.39 178.11 250.64 176.64 251.69C176.08 252.08 176.08 252.08 161.25 252.08C153.09 252.08 145.61 252.05 144.63 252.00ZM219.42 251.99C217.06 251.91 216.66 251.86 216.00 251.51C214.67 250.83 214.67 250.83 214.67 248.82C214.67 246.74 214.85 246.40 216.19 245.89C217.26 245.49 218.87 245.47 253.58 245.47L284.75 245.47L288.58 246.26C290.69 246.69 292.72 247.10 293.08 247.16C293.45 247.23 294.28 247.45 294.92 247.65C297.35 248.42 297.67 248.50 298.40 248.50C298.82 248.50 299.48 248.57 299.87 248.66C300.87 248.88 304.46 249.51 305.17 249.58C306.85 249.76 307.50 250.04 307.50 250.58C307.49 251.14 307.27 251.32 306.35 251.50C305.87 251.59 305.42 251.70 305.36 251.74C305.29 251.78 304.45 251.85 303.49 251.91C301.25 252.03 222.95 252.11 219.42 251.99ZM166.08 176.52C165.01 176.10 159.77 175.96 155.79 176.24C154.81 176.32 154.33 175.98 153.73 174.79C153.30 173.94 153.30 173.94 153.31 91.72C153.33 9.51 153.33 9.51 153.73 8.80C154.13 8.06 154.73 7.60 156.85 6.38C157.53 5.99 158.52 5.40 159.05 5.06C160.00 4.45 160.04 4.44 160.80 4.64C161.23 4.75 161.88 5.07 162.25 5.34C162.62 5.61 163.18 5.95 163.50 6.11C167.24 7.90 168.28 8.55 168.60 9.31C168.83 9.85 168.85 18.60 168.87 91.75C168.88 136.76 168.82 173.77 168.75 174.00C168.15 175.98 167.14 176.93 166.08 176.52Z";

  var root = document.documentElement;
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || location.href;
  var VOICE_SRC = new URL("../audio/nb-intro-voice.mp3", SCRIPT_SRC).href;
  var VOICE_AT = 4700; /* ms into the intro: as the points stack up into the mark */
  var CAPTIONS = [
    [0, 1.85, "NB Holdings Partnership,"],
    [2.1, 5.3, "your trusted partner while investing into your future"],
    [5.45, 7.35, "through alternative investments."]
  ];
  var running = false;

  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function seg(t, a, b) { return ease(clamp((t - a) / (b - a), 0, 1)); }

  function finish() {
    root.classList.remove("intro", "intro-running", "intro-reveal", "intro-landed");
    try { sessionStorage.setItem("nbIntro", "1"); } catch (e) {}
    running = false;
  }

  function play() {
    if (running) return;
    var T = window.THREE;
    var mark = document.querySelector(".site-header .brand-mark");
    if (!T || !mark) { finish(); return; }
    running = true;
    root.classList.add("intro", "intro-running");
    root.classList.remove("intro-reveal", "intro-landed");

    /* overlay */
    var overlay = document.createElement("div");
    overlay.className = "intro-overlay";
    overlay.setAttribute("aria-hidden", "true");
    var canvas = document.createElement("canvas");
    var skip = document.createElement("button");
    skip.type = "button";
    skip.className = "intro-skip";
    skip.textContent = "Skip intro";
    overlay.appendChild(canvas);
    overlay.appendChild(skip);
    var sound = document.createElement("button");
    sound.type = "button";
    sound.className = "intro-sound";
    sound.setAttribute("aria-pressed", "false");
    sound.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M16.5 9.5a3.5 3.5 0 0 1 0 5"/><path class="w2" d="M19 7a7 7 0 0 1 0 10"/><path class="x" d="M17 10l4 4m0-4l-4 4"/></svg><span>Sound on</span>';
    overlay.appendChild(sound);
    var caption = document.createElement("p");
    caption.className = "intro-caption";
    overlay.appendChild(caption);
    document.body.appendChild(overlay);

    var renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) { overlay.remove(); finish(); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.localClippingEnabled = true;
    renderer.setClearColor(0x000000, 0);

    var C = function (h) { return new T.Color(h).convertSRGBToLinear(); };
    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(30, 1, .1, 100);
    cam.position.set(0, 0, 14);

    /* studio environment for the metals */
    var pm = new T.PMREMGenerator(renderer);
    var envS = new T.Scene();
    envS.add(new T.Mesh(new T.BoxGeometry(40, 40, 40), new T.MeshBasicMaterial({ color: "#0b1b2b", side: T.BackSide })));
    [["#fff2d6", [0, 14, 8], [22, 4]], ["#d4b47e", [-16, 4, 6], [6, 18]], ["#f6f2ea", [16, 6, -4], [6, 14]], ["#ffffff", [0, -10, 12], [16, 3]]].forEach(function (d) {
      var m = new T.Mesh(new T.PlaneGeometry(d[2][0], d[2][1]), new T.MeshBasicMaterial({ color: d[0], side: T.DoubleSide }));
      m.position.set(d[1][0], d[1][1], d[1][2]); m.lookAt(0, 0, 0); envS.add(m);
    });
    var env = pm.fromScene(envS, .04).texture;

    scene.add(new T.HemisphereLight("#8fa3ba", "#07131F", .35));
    var key = new T.DirectionalLight("#fff4e0", 1.5); key.position.set(3, 6, 10); scene.add(key);
    var rim = new T.DirectionalLight("#d4b47e", .9); rim.position.set(-6, 3, -4); scene.add(rim);
    var glint = new T.PointLight("#fff1cf", 0, 12); scene.add(glint);

    /* geometry from the traced logo paths (viewBox 316 x 258, centred) */
    function shapesFrom(d) {
      var sp = new T.ShapePath(), tk = d.match(/[MLCZ]|-?[\d.]+/g), i = 0;
      function n() { return parseFloat(tk[i++]); }
      function X(v) { return (v - 158) / 60; }
      function Y(v) { return -(v - 129) / 60; }
      while (i < tk.length) {
        var c = tk[i++];
        if (c === "M") sp.moveTo(X(n()), Y(n()));
        else if (c === "L") sp.lineTo(X(n()), Y(n()));
        else if (c === "C") { var a = [n(), n(), n(), n(), n(), n()]; sp.bezierCurveTo(X(a[0]), Y(a[1]), X(a[2]), Y(a[3]), X(a[4]), Y(a[5])); }
      }
      return sp.toShapes(true);
    }
    var ex = { depth: .3, bevelEnabled: true, bevelThickness: .05, bevelSize: .022, bevelSegments: 3, curveSegments: 10 };
    var gIvory = new T.ExtrudeGeometry(shapesFrom(NAVY_D), ex); gIvory.translate(0, 0, -.15);
    var gGold = new T.ExtrudeGeometry(shapesFrom(GOLD_D), ex); gGold.translate(0, 0, -.15);

    var clip = new T.Plane(new T.Vector3(0, -1, 0), -3);
    var mIvory = new T.MeshStandardMaterial({ color: C("#f6f0e4"), metalness: .05, roughness: .38, envMap: env, envMapIntensity: .9, clippingPlanes: [clip] });
    var mGold = new T.MeshStandardMaterial({ color: C("#e0ad5c"), metalness: .9, roughness: .24, envMap: env, envMapIntensity: 2.4, clippingPlanes: [clip] });
    var emblem = new T.Group();
    emblem.add(new T.Mesh(gIvory, mIvory));
    emblem.add(new T.Mesh(gGold, mGold));
    scene.add(emblem);

    /* edge tracing */
    var lineM = new T.LineBasicMaterial({ color: C("#e6c07c"), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false });
    var edges = [gIvory, gGold].map(function (g) {
      var e = new T.EdgesGeometry(g, 28);
      var l = new T.LineSegments(e, lineM);
      l.userData.n = e.attributes.position.count;
      e.setDrawRange(0, 0);
      emblem.add(l);
      return l;
    });

    /* particles sampled on the logo's front face */
    var small = window.innerWidth < 700;
    var COUNT = small ? 4200 : 7500;
    function frontTris(g) {
      var p = g.attributes.position.array, out = [], total = 0;
      var a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), u = new T.Vector3(), v = new T.Vector3();
      for (var i = 0; i < p.length; i += 9) {
        a.fromArray(p, i); b.fromArray(p, i + 3); c.fromArray(p, i + 6);
        if (a.z < 0 || b.z < 0 || c.z < 0) continue;
        u.subVectors(b, a); v.subVectors(c, a); u.cross(v);
        var area = u.length() / 2;
        if (area <= 0 || Math.abs(u.z) / (area * 2) < .9) continue;
        total += area; out.push([i, total]);
      }
      return { p: p, tris: out, total: total };
    }
    var fI = frontTris(gIvory), fG = frontTris(gGold);
    var nG = Math.round(COUNT * fG.total / (fI.total + fG.total)), nI = COUNT - nG;
    var aEnd = new Float32Array(COUNT * 3), aStart = new Float32Array(COUNT * 3), aCol = new Float32Array(COUNT * 3), aDelay = new Float32Array(COUNT);
    var aTheta = new Float32Array(COUNT), aR = new Float32Array(COUNT), aSpd = new Float32Array(COUNT), aSettle = new Float32Array(COUNT);
    var aYoff = new Float32Array(COUNT), aFall = new Float32Array(COUNT), aJit = new Float32Array(COUNT * 3), aGround = new Float32Array(COUNT * 3);
    var seed = 11;
    function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    function fill(f, n, off, col) {
      for (var k = 0; k < n; k++) {
        var r = rnd() * f.total, lo = 0, hi = f.tris.length - 1;
        while (lo < hi) { var mid = (lo + hi) >> 1; if (f.tris[mid][1] < r) lo = mid + 1; else hi = mid; }
        var i = f.tris[lo][0], s = rnd(), t = rnd();
        if (s + t > 1) { s = 1 - s; t = 1 - t; }
        var j = (off + k) * 3;
        for (var d = 0; d < 3; d++) aEnd[j + d] = f.p[i + d] + s * (f.p[i + 3 + d] - f.p[i + d]) + t * (f.p[i + 6 + d] - f.p[i + d]);
        var th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1), R = 7 + rnd() * 9;
        aStart[j] = R * Math.sin(ph) * Math.cos(th); aStart[j + 1] = R * Math.cos(ph) * .7; aStart[j + 2] = R * Math.sin(ph) * Math.sin(th) - 4;
        aCol[j] = col.r; aCol[j + 1] = col.g; aCol[j + 2] = col.b;
        aDelay[off + k] = rnd() * 800;
        aTheta[off + k] = rnd() * Math.PI * 2;
        aR[off + k] = 1.3 + Math.pow(rnd(), .8) * 3.6;
        aSpd[off + k] = .0036 + rnd() * .0022;
        aYoff[off + k] = (rnd() - .5) * 2.2;
        aJit[j] = rnd() - .5; aJit[j + 1] = rnd() - .5; aJit[j + 2] = rnd() - .5;
        aFall[off + k] = 3800 + rnd() * 700;
        aGround[j] = Math.max(-2.9, Math.min(2.9, aEnd[j] + (rnd() - .5) * 1.6));
        aGround[j + 1] = -2.08 + rnd() * .06;
        aGround[j + 2] = (rnd() - .5) * .9;
        var hn = (aEnd[j + 1] + 2.1) / 4.2;
        aSettle[off + k] = 5000 + hn * 1500 + rnd() * 250;
      }
    }
    fill(fI, nI, 0, C("#f3e6cc"));
    fill(fG, nG, nI, C("#e0ad5c"));
    var pg = new T.BufferGeometry();
    pg.setAttribute("position", new T.BufferAttribute(aEnd, 3));
    pg.setAttribute("aStart", new T.BufferAttribute(aStart, 3));
    pg.setAttribute("aCol", new T.BufferAttribute(aCol, 3));
    pg.setAttribute("aDelay", new T.BufferAttribute(aDelay, 1));
    pg.setAttribute("aTheta", new T.BufferAttribute(aTheta, 1));
    pg.setAttribute("aR", new T.BufferAttribute(aR, 1));
    pg.setAttribute("aSpd", new T.BufferAttribute(aSpd, 1));
    pg.setAttribute("aSettle", new T.BufferAttribute(aSettle, 1));
    pg.setAttribute("aYoff", new T.BufferAttribute(aYoff, 1));
    pg.setAttribute("aFall", new T.BufferAttribute(aFall, 1));
    pg.setAttribute("aJit", new T.BufferAttribute(aJit, 3));
    pg.setAttribute("aGround", new T.BufferAttribute(aGround, 3));
    var pU = { uT: { value: 0 }, uFade: { value: 1 }, uPR: { value: renderer.getPixelRatio() }, uScale: { value: 1 } };
    var points = new T.Points(pg, new T.ShaderMaterial({
      uniforms: pU, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader:
        "uniform float uT,uPR,uScale; attribute vec3 aStart,aCol,aJit,aGround; attribute float aDelay,aTheta,aR,aSpd,aSettle,aYoff,aFall; varying vec3 vC; varying float vA;" +
        "vec3 swirl(float t){ float sw=clamp((t-1000.)/3400.,0.,1.); float r=aR*mix(1.,.72,sw);" +
        " float th=aTheta+t*aSpd; vec3 j=aJit*(.9+.5*sin(t*.0011+aTheta*3.));" +
        " return vec3(r*cos(th), r*sin(th)*.38+aYoff+sin(th*1.7+aTheta)*.35, r*sin(th)*.45-.3)+j; }" +
        "void main(){" +
        " float g=clamp((uT-aDelay)/1500.,0.,1.); float ge=1.-pow(1.-g,3.);" +
        " vec3 p=mix(aStart,swirl(min(uT,aFall)),ge);" +
        " float f=clamp((uT-aFall)/750.,0.,1.);" +
        " vec3 sf=swirl(aFall); vec3 fallP=vec3(mix(sf.x,aGround.x,1.-pow(1.-f,2.)), mix(sf.y,aGround.y,f*f), mix(sf.z,aGround.z,1.-pow(1.-f,2.)));" +
        " p=mix(p,fallP,step(.0001,f));" +
        " float s=clamp((uT-aSettle)/650.,0.,1.); float se=1.-pow(1.-s,3.);" +
        " vec3 up=vec3(mix(aGround.x,position.x,min(1.,se*1.6)), mix(aGround.y,position.y,se), mix(aGround.z,position.z,min(1.,se*1.6)));" +
        " p=mix(p,up,step(.0001,s));" +
        " vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;" +
        " float land=f*(1.-s);" +
        " gl_PointSize=uPR*uScale*(2.2+(1.-se)*1.2+(1.-ge)*2.)*(14./-mv.z); vC=aCol; vA=(.25+.75*ge)*(1.-land*.6); }",
      fragmentShader:
        "uniform float uFade; varying vec3 vC; varying float vA;" +
        "void main(){ vec2 d=gl_PointCoord-.5; float a=smoothstep(.5,0.,length(d)); gl_FragColor=vec4(vC*1.6,a*vA*uFade); }"
    }));
    emblem.add(points);

    /* scan line */
    var sc = document.createElement("canvas"); sc.width = 256; sc.height = 32;
    var sx = sc.getContext("2d");
    var lg = sx.createLinearGradient(0, 0, 256, 0);
    lg.addColorStop(0, "rgba(230,192,124,0)"); lg.addColorStop(.5, "rgba(255,236,200,1)"); lg.addColorStop(1, "rgba(230,192,124,0)");
    sx.fillStyle = lg; sx.fillRect(0, 0, 256, 32);
    var vg = sx.getImageData(0, 0, 256, 32);
    for (var y = 0; y < 32; y++) for (var x = 0; x < 256; x++) vg.data[(y * 256 + x) * 4 + 3] *= Math.pow(1 - Math.abs(y - 15.5) / 16, 2);
    sx.putImageData(vg, 0, 0);
    var scan = new T.Mesh(new T.PlaneGeometry(7.2, .55), new T.MeshBasicMaterial({ map: new T.CanvasTexture(sc), transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false }));
    scene.add(scan);

    /* sizing: fit the emblem, and work out where the header logo is */
    var W = 1, H = 1, base = 1, perPx = 1;
    function size() {
      W = window.innerWidth; H = window.innerHeight;
      renderer.setSize(W, H, false);
      cam.aspect = W / H; cam.updateProjectionMatrix();
      var visH = 2 * 14 * Math.tan(15 * Math.PI / 180), visW = visH * cam.aspect;
      perPx = visH / H;
      base = Math.min(visH * .5 / (258 / 60), visW * .78 / (316 / 60));
      pU.uScale.value = Math.min(1.25, H / 800 * 1.1);
    }
    size();
    window.addEventListener("resize", size);

    var YMIN = -2.25, YMAX = 2.25;
    var t0 = performance.now(), skipTo = 0, raf = 0;
    var skipped = false;
    function doSkip() {
      var t = performance.now() - t0 + skipTo;
      if (t < 11100) skipTo += 11100 - t;
      skipped = true; caption.classList.remove("on"); stopVoice(.35);
    }
    function onSkipEvent(e) {
      if (e && e.target && e.target.closest && e.target.closest(".intro-sound")) return;
      doSkip();
    }
    skip.addEventListener("click", doSkip);
    var SKIP_EVENTS = ["wheel", "touchmove", "keydown"];
    SKIP_EVENTS.forEach(function (ev) { window.addEventListener(ev, onSkipEvent, { passive: true }); });

    /* voice-over: muted by default; "Sound on" unlocks Web Audio inside the tap
       (required by iOS) and schedules the line to start at VOICE_AT */
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null, gain = null, src = null, voiceBuf = null;
    var voiceData = AC && window.fetch ? fetch(VOICE_SRC).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(function () { return null; }) : Promise.resolve(null);
    function stopVoice(fade) {
      if (!actx || !gain) return;
      var now = actx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + (fade || .2));
      if (src) { try { src.stop(now + (fade || .2) + .05); } catch (e) {} src = null; }
    }
    function startVoice() {
      if (!actx || !voiceBuf || skipped) return;
      var t = performance.now() - t0 + skipTo;
      var offset = Math.max(0, (t - VOICE_AT) / 1000);
      if (offset > voiceBuf.duration - .3) return;
      var delay = Math.max(0, (VOICE_AT - t) / 1000);
      src = actx.createBufferSource();
      src.buffer = voiceBuf;
      src.connect(gain);
      gain.gain.cancelScheduledValues(actx.currentTime);
      gain.gain.setValueAtTime(1, actx.currentTime);
      src.start(actx.currentTime + delay, offset);
    }
    sound.addEventListener("click", function () {
      var on = sound.getAttribute("aria-pressed") !== "true";
      sound.setAttribute("aria-pressed", String(on));
      sound.querySelector("span").textContent = on ? "Sound off" : "Sound on";
      if (!on) { stopVoice(.25); return; }
      if (!AC) return;
      if (!actx) { actx = new AC(); gain = actx.createGain(); gain.connect(actx.destination); }
      if (actx.resume) actx.resume();
      /* a silent blip inside the tap fully unlocks audio on older iOS */
      var blip = actx.createBufferSource(); blip.buffer = actx.createBuffer(1, 1, 22050); blip.connect(actx.destination); blip.start(0);
      if (voiceBuf) { startVoice(); return; }
      voiceData.then(function (ab) {
        if (!ab || !actx) return;
        return new Promise(function (res, rej) { actx.decodeAudioData(ab.slice(0), res, rej); });
      }).then(function (buf) {
        if (!buf) return;
        voiceBuf = buf;
        if (sound.getAttribute("aria-pressed") === "true") startVoice();
      }).catch(function () {});
    });

    var landed = false, revealed = false;
    function frame(now) {
      var t = now - t0 + skipTo;
      if (!skipped) {
        var vt = (t - VOICE_AT) / 1000, line = "";
        for (var ci = 0; ci < CAPTIONS.length; ci++) if (vt >= CAPTIONS[ci][0] && vt < CAPTIONS[ci][1]) line = CAPTIONS[ci][2];
        if (line && caption.textContent !== line) caption.textContent = line;
        caption.classList.toggle("on", !!line);
      }

      /* 1 assemble */
      pU.uT.value = t;
      pU.uFade.value = 1 - seg(t, 9000, 10000);
      points.visible = pU.uFade.value > .002;

      /* 2 trace */
      var tr = seg(t, 7000, 8400);
      edges.forEach(function (l) { l.geometry.setDrawRange(0, Math.floor(l.userData.n * tr / 2) * 2); });
      lineM.opacity = .95 * seg(t, 7000, 7300) * (1 - seg(t, 9600, 10400));

      /* 3 materialize */
      var sc3 = seg(t, 8100, 9700);
      var h = YMIN - .2 + (YMAX - YMIN + .4) * sc3;
      clip.constant = h * emblem.scale.y + emblem.position.y;
      scan.position.set(emblem.position.x, clip.constant, .35);
      scan.scale.set(emblem.scale.x, 1, 1);
      scan.material.opacity = Math.sin(Math.PI * clamp((t - 8100) / 1600, 0, 1)) * .95;

      /* 4 polish */
      var turn = seg(t, 8700, 10800);
      emblem.rotation.y = -.6 * (1 - turn) + Math.sin(t * .0016) * .04 * (1 - turn);
      emblem.rotation.x = .14 * (1 - turn);
      var gl = clamp((t - 9900) / 1100, 0, 1);
      glint.position.set(-7 + 14 * gl, 2.5, 4);
      glint.intensity = Math.sin(Math.PI * gl) * 6;

      /* 5 settle into the header logo */
      var st = seg(t, 11200, 12400);
      var r = mark.getBoundingClientRect();
      var tx = (r.left + r.width / 2 - W / 2) * perPx, ty = -(r.top + r.height / 2 - H / 2) * perPx;
      var ts = r.width * perPx / (316 / 60);
      var s = base + (ts - base) * st;
      emblem.scale.setScalar(s);
      emblem.position.set(tx * st, ty * st, 0);
      overlay.style.setProperty("--bg-a", (1 - seg(t, 11100, 12200)).toFixed(3));

      if (!revealed && t > 12150) { revealed = true; root.classList.add("intro-reveal"); }
      if (!landed && t > 12350) { landed = true; root.classList.add("intro-landed"); skip.hidden = true; sound.hidden = true; }
      canvas.style.opacity = (1 - seg(t, 12350, 12650)).toFixed(3);

      renderer.render(scene, cam);
      if (t < 12750) raf = requestAnimationFrame(frame);
      else end();
    }
    function end() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      SKIP_EVENTS.forEach(function (ev) { window.removeEventListener(ev, onSkipEvent); });
      overlay.remove();
      if (actx) { var c = actx; setTimeout(function () { try { c.close(); } catch (e) {} }, 1500); }
      renderer.dispose(); pm.dispose(); env.dispose();
      finish();
    }
    raf = requestAnimationFrame(frame);
  }

  window.NBIntro = { play: play };

  function go() { if (root.classList.contains("intro")) play(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
