const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const store = {
  get(k, d) {
    try {
      return JSON.parse(localStorage.getItem("unknot." + k)) ?? d;
    } catch {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("unknot." + k, JSON.stringify(v));
    } catch {}
  },
};
let log = store.get("log", []),
  voice = store.get("voice", true);
let S = {
  view: "work",
  phase: "pick",
  spot: "top",
  side: "right",
  tool: "ball",
  before: null,
  after: null,
};

/* ---------- drawings ---------- */
const HALF =
  "M200 92L222 94C223 116 228 127 246 135C270 145 296 147 314 160C336 176 342 204 344 240C347 290 348 340 344 470L312 470C314 380 312 320 304 270C300 250 296 240 292 232C290 280 276 320 272 360C270 390 276 430 282 470L200 470Z";
const BLADE =
  "M238 176C258 166 288 164 308 168C300 184 290 194 288 206C280 232 266 256 254 272C244 262 238 214 238 176Z";
function fibres() {
  let d = "";
  for (let i = 0; i < 9; i++)
    d += `M${206 + i * 0.4} ${104 + i * 6}C${218 + i * 2} ${132 + i * 4} ${250 + i} ${142 + i * 3.4} ${306 - i * 2} ${157 + i * 2.2}`;
  for (let i = 0; i < 8; i++)
    d += `M209 ${166 + i * 10}Q222 ${172 + i * 10} 238 ${186 + i * 9.5}`;
  for (let i = 0; i < 8; i++)
    d += `M209 ${262 + i * 14}Q236 ${252 + i * 11} ${256 + i * 3.4} ${276 + i * 4}`;
  for (let i = 0; i < 7; i++)
    d += `M${262 + i * 2} ${312 + i * 17}Q${280 - i} ${290 + i * 8} 291 ${246 + i * 9}`;
  return d;
}
const FB = fibres();
function half() {
  return `<path d="${HALF}" fill="var(--skin)"/><path d="${FB}" fill="none" stroke="var(--thread)" stroke-width="1.8" opacity=".62"/><path d="${BLADE}" fill="#fff" fill-opacity=".62" stroke="var(--ink)" stroke-opacity=".45" stroke-width="1.5"/>`;
}
function body() {
  let v = "";
  for (let y = 108; y < 460; y += 17)
    v += `<rect x="194" y="${y}" width="12" height="11" rx="3"/>`;
  return `<g>${half()}</g><g transform="translate(400 0) scale(-1 1)">${half()}</g><path d="M200 14C230 14 239 38 237 62C235 84 224 106 200 106C176 106 165 84 163 62C161 38 170 14 200 14Z" fill="var(--ink)"/><g fill="#fff" stroke="var(--ink)" stroke-opacity=".45">${v}</g>`;
}
const flip = (s) =>
  s === "left" ? 'transform="translate(400 0) scale(-1 1)"' : "";
const HATCH =
  '<defs><pattern id="h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#fff" fill-opacity=".55"/><line y1="0" y2="8" x1="2" x2="2" stroke="#8f1f46" stroke-width="3"/></pattern></defs>';

function pickSVG() {
  let o = "";
  for (const side of ["left", "right"])
    for (const k in SPOTS) {
      const p = SPOTS[k],
        x = side === "left" ? 400 - p.x : p.x,
        on = S.spot === k && S.side === side;
      o += `<g class="spot" tabindex="0" role="button" aria-pressed="${on}" aria-label="${p.name}, ${side} side" data-s="${k}" data-side="${side}"><circle cx="${x}" cy="${p.y}" r="24" fill="transparent"/><circle class="ring" cx="${x}" cy="${p.y}" r="${on ? 19 : 12}" fill="${on ? "var(--thread)" : "#fff"}" stroke="${on ? "#fff" : "var(--thread)"}" stroke-width="3"/>${on ? `<circle cx="${x}" cy="${p.y}" r="6" fill="#fff"/>` : ""}</g>`;
    }
  return `<svg viewBox="40 6 320 454" role="group" aria-label="Your back, seen from behind. Choose a sore spot.">${body()}${o}</svg>`;
}

function overlay(spot, tool) {
  if (tool === "hand") {
    const f = (a, w = 15) =>
      `<path d="${a}" fill="none" stroke="var(--ink)" stroke-width="${w + 4}" stroke-linecap="round"/><path d="${a}" fill="none" stroke="var(--tool)" stroke-width="${w}" stroke-linecap="round"/>`;
    if (spot === "top")
      return `<g data-a="squeeze">${[240, 257, 274, 291].map((x, i) => f(`M${x} ${127 + i * 4}Q${x + 3} ${140 + i * 3} ${x - 1} ${157 + i * 2}`)).join("")}</g>`;
    if (spot === "between")
      return `<g data-a="squeeze">${[222, 239, 256].map((x, i) => f(`M${x + 10} ${124 + i * 7}Q${x + 6} 150 ${x} ${[190, 194, 180][i]}`)).join("")}</g>`;
    return `<g data-a="squeezeX">${[250, 267, 284, 301].map((y, i) => f(`M${302 - i * 4} ${y - 6}Q286 ${y - 2} ${264 - i * 2} ${y + 2}`)).join("")}</g>`;
  }
  if (tool === "gun") {
    const P = {
      top: "M258 146L298 160",
      between: "M223 180L223 250",
      under: "M254 290L276 326",
    }[spot];
    return `<path id="gp" d="${P}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><g data-a="glide"><g stroke-linecap="round" fill="none"><path d="M0 0L26 -20" stroke="var(--ink)" stroke-width="7"/><path d="M34 -26L70 -53" stroke="var(--ink)" stroke-width="28"/><path d="M58 -44L84 -4" stroke="var(--ink)" stroke-width="17"/></g><circle r="11" fill="var(--tool)" stroke="var(--ink)" stroke-width="3"/></g>`;
  }
  return `<g data-a="squeeze"><path d="M322 60L322 110C322 92 268 78 262 118L262 146" fill="none" stroke="var(--ink)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="262" cy="148" r="9" fill="var(--tool)" stroke="var(--ink)" stroke-width="3"/></g>`;
}

function howSVG() {
  const { spot, tool, side } = S;
  if (tool === "ball" || (tool === "house" && spot !== "top"))
    return `<svg viewBox="0 20 330 430" role="img" aria-label="Side view: leaning back on a ball against a wall, knees bending slowly"><rect y="20" width="60" height="430" fill="var(--line)"/><path d="M0 432H330" stroke="var(--ink)" stroke-width="4"/><g id="side"></g></svg>`;
  const vb = side === "right" ? "150 40 250 330" : "0 40 250 330";
  return `<svg viewBox="${vb}" role="img" aria-label="Back view showing where to put the ${TOOLS[tool][0].toLowerCase()}">${HATCH}${body()}<g ${flip(side)}><rect x="189" y="94" width="22" height="370" fill="url(#h)"/><path d="M200 92L222 94C223 112 226 122 234 129L200 129Z" fill="url(#h)"/><circle cx="${SPOTS[spot].x}" cy="${SPOTS[spot].y}" r="26" fill="none" stroke="var(--thread)" stroke-width="4"/>${overlay(spot, tool)}</g></svg>`;
}

function drawSide(t) {
  const g = $("#side");
  if (!g) return;
  const d = calm ? 0 : Math.sin(t / 1100) * 9,
    by = { top: 140, between: 182, under: 222 }[S.spot];
  const hip = [120, 272 + d],
    an = [172, 418],
    dx = an[0] - hip[0],
    dy = an[1] - hip[1],
    D = Math.hypot(dx, dy),
    L = 84,
    h = Math.sqrt(Math.max(0, L * L - (D * D) / 4)),
    k = [
      (hip[0] + an[0]) / 2 + (dy / D) * h,
      (hip[1] + an[1]) / 2 - (dx / D) * h,
    ];
  const b = by + d / 2,
    rot = d * 4;
  const sock =
    S.tool === "house"
      ? `<path d="M73 ${b}C72 ${118 + d} 100 ${112 + d} 124 ${122 + d}S150 ${170 + d} 156 ${196 + d}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`
      : "";
  const leg = (c, o) =>
    `<path d="M${hip[0] + o} ${hip[1]}L${k[0] + o} ${k[1]}L${an[0] + o} ${an[1]}L${an[0] + o + 24} ${an[1] + 4}" fill="none" stroke="${c}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/>`;
  let bumps = "";
  for (let i = 0; i < 8; i++) {
    const a = ((i * 45 + rot) * Math.PI) / 180;
    bumps += `<circle cx="${73 + Math.cos(a) * 13}" cy="${b + Math.sin(a) * 13}" r="3"/>`;
  }
  g.innerHTML = `${leg("#5d5068", 10)}${leg("var(--ink)", 0)}
 <g transform="translate(0 ${d})"><path d="M108 116L112 96" stroke="var(--skin)" stroke-width="26" stroke-linecap="round"/><path d="M96 124C112 114 136 122 142 146C148 186 140 240 138 280L92 280C87 250 84 216 85 176C85 150 86 132 96 124Z" fill="var(--thread)"/><ellipse cx="121" cy="70" rx="27" ry="33" fill="var(--skin)"/><path d="M94 74C90 40 112 30 130 36C142 40 146 48 146 54C126 52 112 60 110 88C100 90 95 84 94 74Z" fill="var(--ink)"/></g>
 ${sock}<g transform="translate(0 ${d})"><path d="M116 146L132 200L${S.tool === "house" ? "156 196" : "158 160"}" fill="none" stroke="#8f1f46" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${S.tool === "house" ? 156 : 158}" cy="${S.tool === "house" ? 196 : 160}" r="12" fill="var(--skin)"/></g>
 <circle cx="73" cy="${b}" r="13" fill="var(--tool)" stroke="var(--ink)" stroke-width="2.5"/><g fill="var(--ink)">${S.tool === "ball" ? bumps : ""}</g>
 <path d="M205 ${222}V286M196 232L205 220L214 232M196 276L205 288L214 276" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function animate(t) {
  drawSide(t);
  const s = calm ? 0 : Math.sin(t / 900);
  $$("[data-a]").forEach((e) => {
    const a = e.dataset.a;
    if (a === "squeeze") e.setAttribute("transform", `translate(0 ${s * 3})`);
    if (a === "squeezeX") e.setAttribute("transform", `translate(${-s * 3} 0)`);
    if (a === "glide") {
      const p = $("#gp"),
        q = p.getPointAtLength(
          p.getTotalLength() * (0.5 + Math.sin(calm ? 0 : t / 1500) / 2),
        );
      e.setAttribute("transform", `translate(${q.x} ${q.y})`);
    }
  });
  if ($("#fib")) drawFib(t);
  requestAnimationFrame(animate);
}

/* threads: bunched at the knot, loosening as the session goes on */
let tension = 1,
  shown = 1;
function threads(ten, phase = 0, w = 600, h = 260, n = 17) {
  let o = "";
  for (let i = 0; i < n; i++) {
    const y0 = (h * (i + 0.5)) / n,
      off = y0 - h / 2;
    let d = "";
    for (let x = 0; x <= w; x += 12) {
      const g = Math.exp(-(((x - w / 2) / 80) ** 2));
      const y =
        h / 2 +
        off * (1 - 0.86 * ten * g) +
        Math.sin(x / 38 + i * 1.7 + phase) * 7 * ten * g;
      d += (x ? "L" : "M") + x + " " + y.toFixed(1);
    }
    o += `<path d="${d}"/>`;
  }
  return o;
}
function drawFib(t) {
  shown += (tension - shown) * 0.03;
  const g = $("#fib g");
  g.innerHTML = threads(shown, calm ? 0 : t / 1600);
  g.setAttribute("stroke", shown > 0.55 ? "var(--thread)" : "var(--ease)");
}

/* ---------- video links ---------- */
function videoLink() {
  const v = VIDEOS[S.spot + "-" + S.tool];
  const url = v
    ? "https://www.youtube.com/watch?v=" + v[1]
    : "https://www.youtube.com/results?search_query=" +
      encodeURIComponent(
        "self massage " +
          SPOTS[S.spot].muscle +
          " " +
          (S.tool === "house"
            ? S.spot === "top"
              ? "massage cane"
              : "tennis ball in sock"
            : TOOLS[S.tool][0]),
      );
  return `<p><b>Watch it done:</b> <a href="${url}" target="_blank" rel="noopener">${v ? v[0] : "search YouTube for this one"}</a></p>`;
}

/* ---------- voice and sound ---------- */
let ac;
function beep(f = 520) {
  try {
    ac ??= new AudioContext();
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(0.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.4);
    o.connect(g).connect(ac.destination);
    o.start();
    o.stop(ac.currentTime + 0.4);
  } catch {}
}
function say(x) {
  if (!voice || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(x);
  u.lang = "en-GB";
  u.rate = 0.92;
  const v = speechSynthesis.getVoices().find((v) => v.lang === "en-GB");
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const hush = () => window.speechSynthesis && speechSynthesis.cancel();

/* ---------- session ---------- */
let run = null,
  tick = null;
function plan() {
  const m = T[S.spot][S.tool].move;
  if (S.tool === "gun")
    return [
      [
        10,
        "Get into position",
        "Get into position. Soft head, lowest speed.",
        1,
      ],
      [30, "Glide slowly", m, 0.85],
      [
        15,
        "Stay beside the sore spot",
        "Hold just beside the sorest point. Rest it there, no pushing.",
        0.6,
      ],
      [
        10,
        "Lift off and breathe",
        "Lift the gun off. Breathe out slowly.",
        0.55,
      ],
      [30, "Glide again", m, 0.3],
      [
        20,
        "Roll your shoulders",
        "Switch the gun off. Roll your shoulders slowly backwards.",
        0.12,
      ],
    ];
  return [
    [10, "Get into position", "Get into position. Keep the pressure light.", 1],
    [
      25,
      "Find the sore spot",
      "Move slowly until you find a tender, firm spot. Then stop there.",
      1,
    ],
    [
      30,
      "Hold still",
      "Hold still on it. Aim for five out of ten, and breathe out slowly.",
      0.75,
    ],
    [10, "Ease off", "Ease off. Let it rest.", 0.7],
    [
      30,
      "Hold again",
      "Back on the same spot. Same pressure, or a little less.",
      0.45,
    ],
    [10, "Ease off", "Ease off. Let your shoulder drop.", 0.42],
    [
      30,
      "Last hold",
      "Last hold. Notice whether it feels softer or less tender.",
      0.25,
    ],
    [30, "Now move slowly", m, 0.15],
    [
      20,
      "Roll your shoulders",
      "Step away. Roll your shoulders slowly backwards.",
      0.1,
    ],
  ];
}
function start() {
  run = { p: plan(), i: 0, left: 0, paused: false };
  tension = shown = 1;
  S.phase = "run";
  enter();
  render();
  tick = setInterval(() => {
    if (run.paused) return;
    run.left--;
    if (run.left <= 0) {
      run.i++;
      if (run.i >= run.p.length) return finish(false);
      enter();
      render();
      return;
    }
    if (run.left <= 3) beep(420);
    paint();
  }, 1000);
  keepAwake(true);
}
function enter() {
  const s = run.p[run.i];
  run.left = s[0];
  tension = s[3];
  beep(640);
  say(s[2]);
}
function paint() {
  $("#clk").textContent = run.left;
}
function halt() {
  clearInterval(tick);
  tick = null;
  keepAwake(false);
  hush();
}
function finish(stopped) {
  halt();
  S.after = null;
  S.phase = stopped ? "stopped" : "after";
  if (!stopped) say("Done. How sore is it now, out of ten?");
  if (stopped) save(null, true);
  render();
}
function save(after, stopped = false) {
  log.unshift({
    t: Date.now(),
    spot: S.spot,
    side: S.side,
    tool: S.tool,
    before: S.before,
    after,
    stopped,
  });
  store.set("log", log);
}

/* ---------- views ---------- */
const scale = (id, v) =>
  `<div class="scale" id="${id}" role="group" aria-label="Soreness from 0 to 10">${Array.from({ length: 11 }, (_, i) => `<button data-n="${i}" aria-pressed="${v === i}">${i}</button>`).join("")}</div>`;
const DANGER = `<div class="warn stack" style="gap:10px"><h3>Call 999</h3><p>Pain in your chest or upper back that comes with chest tightness, trouble breathing, sweating, feeling sick or light-headed, or that spreads to your arm, neck or jaw. That is not a knot.</p></div>`;
const V = {
  intro() {
    return introView();
  },
  work() {
    if (S.phase === "run") return runView();
    if (S.phase === "after") return afterView();
    if (S.phase === "stopped") return stopView();
    if (S.phase === "how") return howView();
    const p = SPOTS[S.spot];
    return `<div class="split"><div class="stage">${pickSVG()}</div><div class="stack"><h1>Where is it sore?</h1><p>This is your back seen from behind, so your left is on the left. Pick the spot closest to the knot.</p>
  <div class="row">${["left", "right"].map((x) => `<button class="opt" data-side="${x}" aria-pressed="${S.side === x}">${x === "left" ? "Left" : "Right"} side</button>`).join("")}</div>
  <div class="row">${Object.keys(SPOTS)
    .map(
      (k) =>
        `<button class="opt" data-spot="${k}" aria-pressed="${S.spot === k}">${SPOTS[k].name}</button>`,
    )
    .join("")}</div>
  <div class="note"><h3>${p.muscle}</h3><p>${p.find}</p></div>
  <div><button class="opt" data-v="notes">Show where it hurts<small>mark a photo, film it, or say it</small></button></div><h2>What will you use?</h2>${setup?.when ? `<p class="muted">Your plan: ${WHEN[setup.when].toLowerCase()}.</p>` : ""}<div class="row">${Object.keys(
    TOOLS,
  )
    .map(
      (k) =>
        `<button class="opt" data-tool="${k}" aria-pressed="${S.tool === k}">${TOOLS[k][0]}<small>${TOOLS[k][1]}</small></button>`,
    )
    .join("")}</div>
  <div><button class="go" data-do="how">Show me how</button></div><p class="muted">Recent injury, numbness, or feeling unwell with it? <button class="plain" data-v="safe">Read this first</button></p></div></div>`;
  },
  learn() {
    return learnView();
  },
  log() {
    return logView();
  },
  safe() {
    return safeView();
  },
};
function howView() {
  const t = T[S.spot][S.tool],
    back = !(S.tool === "ball" || (S.tool === "house" && S.spot !== "top"));
  return `<div class="split"><div class="stage">${howSVG()}<p class="muted">${back ? "Hatched areas are the neck and spine. Keep off them." : "The arrows show the slow knee bend that rolls the ball."}</p></div><div class="stack"><button class="plain" style="justify-self:start" data-do="pick">Change spot or tool</button><h1>${SPOTS[S.spot].name}, ${S.side}</h1>
 <ol>${t.set.map((x) => `<li>${x}</li>`).join("")}</ol><p><b>When it’s time to move:</b> ${t.move}</p><div class="note"><p>${t.tip}</p></div>${videoLink()}
 <h3>How sore is it right now?</h3>${scale("before", S.before)}<p class="muted">0 is no pain, 10 is the worst you can imagine.</p>
 <label class="row" style="align-items:center"><input type="checkbox" id="vo" ${voice ? "checked" : ""} style="width:22px;height:22px;accent-color:var(--thread)"> Talk me through it out loud, so I don’t need to see the screen</label>
 <div><button class="go" data-do="start">Start, about ${Math.round(plan().reduce((a, s) => a + s[0], 0) / 30) / 2} minutes</button></div><p id="need" role="status" class="muted"></p></div></div>`;
}
function runView() {
  const s = run.p[run.i];
  return `<div class="split run"><div class="stage"><svg id="fib" viewBox="0 0 600 260" role="img" aria-label="Muscle threads loosening"><g fill="none" stroke="var(--thread)" stroke-width="5" stroke-linecap="round"></g></svg><p class="muted">A picture to breathe along to. It follows the timer, not your actual muscle.</p>${howSVG().replace("<svg", '<svg style="max-height:42vh"')}</div>
 <div class="stack"><div class="steps" aria-label="Step ${run.i + 1} of ${run.p.length}">${run.p.map((_, i) => `<i class="${i < run.i ? "d" : i === run.i ? "n" : ""}"></i>`).join("")}</div><h1 aria-live="polite">${s[1]}</h1><div class="clock" id="clk">${run.left}</div><p style="font-size:23px">${s[2]}</p>
 <div class="row"><button class="opt" data-do="pause">${run.paused ? "Carry on" : "Pause"}</button><button class="opt" data-do="more">15 more seconds</button><button class="opt" data-do="skip">Next step</button></div>
 <div><button class="stop" data-do="stop">Sharp, tingling or numb? Stop</button></div><p class="muted">Space bar pauses too.</p></div></div>`;
}
function afterView() {
  return `<div class="stack" style="max-width:720px"><h1>How sore is it now?</h1><p>Press the same spot with the same pressure, then rate it.</p>${scale("after", S.after)}${S.after === null ? "" : result()}</div>`;
}
function result() {
  const d = S.before - S.after;
  return `<div class="note stack" style="gap:8px"><h2>${S.before} before, ${S.after} after</h2><p>${d > 0 ? "That is what a release feels like: less tender, sometimes softer. Leave this spot alone for the rest of the day." : d === 0 ? "No change yet, and that is common. Don’t press harder. Try again tomorrow, or try a different tool." : "It’s more sore than before, so that was too much. Rest it, and use about half the pressure next time."}</p><p>Some tenderness is normal and should settle in about a day. A warm shower can help.</p></div><div class="row"><button class="go" data-do="save">Save to my log</button><button class="plain" data-do="pick">Don’t save</button></div>`;
}
function stopView() {
  return `<div class="stack" style="max-width:760px"><h1>Good call. Leave it there.</h1><p>Sharp, electric, tingling or numb feelings can mean you’re pressing on a nerve rather than muscle. Move the arm gently and let it settle.</p><p>If numbness, tingling or weakness doesn’t go away, speak to your GP or NHS 111 and don’t massage the area until you have.</p>${DANGER}<div><button class="go" data-do="pick">Back to the start</button></div></div>`;
}

let q = { i: 0, pick: null };
const ANS = {
  press: "Hold it",
  ease: "Ease off",
  move: "Move off it",
  stop: "Stop",
};
function quiz() {
  const c = QUIZ[q.i];
  return `<p style="font-size:24px;line-height:1.35">${c[0]}</p><div class="row">${Object.keys(
    ANS,
  )
    .map(
      (k) =>
        `<button class="opt" data-q="${k}" aria-pressed="${q.pick === k}">${ANS[k]}</button>`,
    )
    .join(
      "",
    )}</div><div role="status">${q.pick ? `<div class="${q.pick === c[1] ? "note" : "warn"}"><p><b>${q.pick === c[1] ? "Yes." : `Not this time: ${ANS[c[1]].toLowerCase()}.`}</b> ${c[2]}</p></div>` : ""}</div>${q.pick ? `<div><button class="opt" data-do="nextq">${q.i < QUIZ.length - 1 ? "Next feeling" : "Start again"}</button></div>` : ""}<p class="muted">${q.i + 1} of ${QUIZ.length}</p>`;
}
function pmsg(n) {
  return n <= 3
    ? [
        "Too light to do much",
        "Fine for warming up. Lean in a little more once the muscle settles.",
      ]
    : n <= 6
      ? [
          "Just right",
          "A “good hurt”. You can breathe slowly and your face is relaxed.",
        ]
      : n <= 8
        ? [
            "Too hard",
            "You’ll tense up against it, which works against you. Back off.",
          ]
        : ["Stop", "Pain at this level isn’t helping. Come off the spot."];
}
function learnView() {
  const sv = (c) =>
    `<svg viewBox="0 0 600 260" aria-hidden="true"><g fill="none" stroke-width="5">${c}</g></svg>`;
  return `<section class="stack"><h1>What your fingers are looking for</h1><p>Practise on the top of your shoulder first, where your hand reaches easily. Slide your fingertips slowly <b>across</b> the muscle, like feeling for a string under a blanket.</p><div class="feel">
 <div>${sv(`<g stroke="var(--ease)">${threads(0)}</g>`)}<h3>Relaxed muscle</h3><p>Soft and springy, the same all the way along. Pressing it doesn’t hurt.</p></div>
 <div>${sv(`<g stroke="var(--thread)">${threads(1)}</g>`)}<h3>A knot</h3><p>A firm, tender spot, often in a tight cord. Pressing it gives a dull ache, and the ache may spread.</p></div>
 <div>${sv(`<g stroke="var(--thread)" opacity=".4">${threads(0)}</g><path d="M190 260C200 120 250 40 330 40L420 40C400 140 380 200 370 260Z" fill="#fff" stroke="var(--ink)"/>`)}<h3>Bone</h3><p>Hard, with a definite edge, and it doesn’t give. This is the blade, a rib or the spine. Don’t press on it.</p></div></div></section>
 <section class="stack"><h2>How hard should you press?</h2><p>Slide to how it feels, not how strong you’re being.</p><input type="range" id="pr" min="0" max="10" value="5" aria-label="How it feels out of ten"><div id="pm" class="note" role="status"></div></section>
 <section class="stack"><h2>What would you do?</h2><div id="qz" class="stack">${quiz()}</div></section>
 <section class="stack"><h2>What tends to bring them back</h2><ul><li>Sitting in one position for a long time. Get up and move often.</li><li>Shoulders creeping up while you work or drive. Drop them each time you breathe out.</li><li>Working the same spot too much. Once a day is plenty to begin with.</li></ul><p class="muted">Scientists still debate what a knot actually is. Easing pain and stiffness is a fair goal; “breaking up” tissue isn’t what’s happening, so there’s no reason to go hard.</p></section>`;
}
function logView() {
  const done = log.filter((e) => !e.stopped);
  const old = log.length && Date.now() - log[log.length - 1].t > 12096e5;
  if (!log.length)
    return `<div class="stack"><h1>Nothing logged yet</h1><p>Finish a session and rate the spot before and after. You’ll see here which tool works best for you.</p><div class="row"><button class="go" data-v="work">Work on a knot</button><button class="opt" data-v="notes">My photos, videos and voice notes</button></div></div>`;
  const by = Object.keys(TOOLS)
    .map((k) => {
      const a = done.filter((e) => e.tool === k);
      return (
        a.length && [
          k,
          a.length,
          a.reduce((s, e) => s + e.before - e.after, 0) / a.length,
        ]
      );
    })
    .filter(Boolean)
    .sort((a, b) => b[2] - a[2]);
  return `<div class="stack"><h1>What’s working</h1><div><button class="opt" data-v="notes">My photos, videos and voice notes</button></div>${old ? `<div class="warn"><p>You’ve been logging for over two weeks. If the pain is getting worse or hasn’t improved in that time, the NHS advice is to see a GP. You may also be able to refer yourself to a physio.</p></div>` : ""}
 ${by.map(([k, n, d]) => `<p style="font-size:24px"><b>${TOOLS[k][0]}</b>: ${d > 0 ? `${d.toFixed(1)} points less sore` : d < 0 ? `${(-d).toFixed(1)} points more sore` : "no change"} on average, over ${n} session${n > 1 ? "s" : ""}</p>`).join("")}
 <div class="scroll"><table><thead><tr><th>When</th><th>Spot</th><th>Used</th><th>Before</th><th>After</th></tr></thead><tbody>${log.map((e) => `<tr><td>${new Date(e.t).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</td><td>${SPOTS[e.spot].name}, ${e.side}</td><td>${TOOLS[e.tool][0]}</td><td>${e.before}</td><td>${e.stopped ? "Stopped early" : e.after}</td></tr>`).join("")}</tbody></table></div>
 <p class="muted">Kept only in this browser on this computer.</p><div><button class="plain" data-do="clear">Delete all entries</button></div></div>`;
}
function safeView() {
  return `<div class="stack" style="max-width:820px"><h1>When not to massage it</h1>${DANGER}
 <div class="warn"><h3>Contact NHS 111 or ask for an urgent GP appointment</h3><ul><li>The pain is sudden or very bad</li><li>It followed a fall or an accident</li><li>You can’t move your arm, or the shoulder is badly swollen or has changed shape</li><li>You feel hot, shivery or generally unwell with it</li><li>You have new numbness, tingling or weakness</li></ul></div>
 <div class="note"><h3>Check with a GP or pharmacist before you start if you</h3><ul><li>take blood thinners, bruise easily, or have had a blood clot</li><li>have osteoporosis, cancer, or a healing fracture</li><li>have a pacemaker or other implant and want to use the massage gun</li></ul></div>
 <h2>Always keep off</h2><ul><li>The spine, ribs, shoulder blade and any other bone</li><li>The front and sides of your neck, with any tool</li><li>Broken skin, bruises, swelling or a fresh strain</li></ul>
 <h2>Give it two weeks</h2><p>If it’s getting worse, or no better after two weeks, see a GP. This app teaches self-massage. It can’t tell you what is causing the pain.</p>
 <div><button class="plain" data-do="introAgain">See the intro again</button></div><h3>Where this comes from</h3><ul><li><a href="https://www.nhs.uk/conditions/shoulder-pain/">NHS: shoulder pain</a></li><li><a href="https://safety.unimelb.edu.au/__data/assets/pdf_file/0003/4812555/Targetting-trigger-points.pdf">University of Melbourne: targeting trigger points</a></li><li><a href="https://www.sports-injury-physio.com/post/how-to-use-a-massage-gun-avoid-these-mistakes">Sports Injury Physio: using a massage gun</a></li><li><a href="https://www.painscience.com/articles/self-massage.php">PainScience: self-massage for trigger points</a></li></ul></div>`;
}

/* ---------- first-time intro ---------- */
// A taste of the app first (two slow breaths), then only questions that change something.
const STEPS = ["breathe", "spot", "tools", "when", "check", "ready"];
const WHEN = {
  shower: "After a shower",
  work: "After work or driving",
  bed: "Before bed",
  sore: "Only when it’s sore",
};
// Which tool suits each spot, best first, and why.
const BEST = {
  top: ["hand", "ball", "gun", "house"],
  between: ["ball", "house", "gun", "hand"],
  under: ["ball", "house", "hand", "gun"],
};
const WHY_TOOL = {
  hand: "You can feel exactly how firm it is.",
  ball: "You can lean in without tiring your hands.",
  gun: "It needs very little effort. Let it rest there, no pushing.",
  house: "It reaches places your hands can’t.",
  "between-hand":
    "Your fingers reach the top of this spot. A ball in a sock gets lower.",
  "under-gun": "Keep it very light here, as your ribs are close.",
};
const bestTools = () => BEST[S.spot].filter((k) => intro.tools.includes(k));
let setup = store.get("setup", null); // null until the intro is finished or skipped
let intro = { step: 0, tools: ["ball"], when: null, breath: null };
let breathTimer = null;
if (setup) {
  S.spot = setup.spot;
  S.side = setup.side;
  S.tool = setup.tools[0];
} else S.view = "intro";

function introView() {
  const name = STEPS[intro.step];
  // The main button always sits at the bottom, in easy reach of a thumb.
  const actions = (html) => `<div class="introActions">${html}</div>`;
  const next = (label = "Next", off = false) =>
    actions(
      `<button class="go" data-do="introNext" ${off ? "disabled" : ""}>${label}</button>`,
    );
  const threadsSVG = `<svg id="fib" viewBox="0 0 600 260" aria-hidden="true"><g fill="none" stroke="var(--thread)" stroke-width="5" stroke-linecap="round"></g></svg>`;
  const choice = (action, k, on, label, hint = "") =>
    `<button class="opt" data-do="${action}" data-id="${k}" aria-pressed="${on}">${label}${hint && `<small>${hint}</small>`}</button>`;
  const pages = {
    breathe: () => {
      const b = intro.breath;
      if (!b)
        return `${threadsSVG}<h1 tabindex="-1">Work out your own knots</h1><p>Let’s start by dropping your shoulders. Two slow breaths, about 20 seconds.</p>
          ${actions(`<button class="go" data-do="introBreathe">Begin</button><button class="plain" data-do="introNext">Not now</button>`)}`;
      if (b.done)
        return `${threadsSVG}<h1 tabindex="-1">Feel any different?</h1><p>That slow breath out is what you’ll do each time you hold a knot. Next, three quick questions to plan your first session.</p>${next()}`;
      return `${threadsSVG}<h1 tabindex="-1" aria-live="polite">${b.word}</h1><div class="clock" id="breathClock">${b.left}</div>`;
    },
    spot: () => `<h1 tabindex="-1">Where is it sore?</h1><p>This is your back from behind, so your left is on the left. Tap the closest spot.</p>
      <div class="introBody">${pickSVG()}</div><p role="status"><b>${SPOTS[S.spot].name}, ${S.side} side</b></p>${next()}`,
    tools:
      () => `<h1 tabindex="-1">What do you have?</h1><p>Pick everything you can use. Your hands are enough.</p>
      <div class="choices">${Object.keys(TOOLS)
        .map((k) =>
          choice("introTool", k, intro.tools.includes(k), ...TOOLS[k]),
        )
        .join("")}</div>${next("Next", !intro.tools.length)}`,
    when: () => `<h1 tabindex="-1">When will you do it?</h1><p>It’s easier to keep up when it follows something you already do.</p>
      <div class="choices">${Object.keys(WHEN)
        .map((k) => choice("introWhen", k, intro.when === k, WHEN[k]))
        .join("")}</div>${next("Next", !intro.when)}`,
    check: () => `<h1 tabindex="-1">Do any of these apply?</h1>
      <ul><li>Chest tightness or trouble breathing with the pain</li><li>A recent fall, accident or injury</li><li>New numbness, tingling or weakness</li><li>Feeling hot, shivery or unwell</li><li>Blood thinners, a past blood clot, osteoporosis, cancer or a healing fracture</li><li>A pacemaker or other implant, if you’ll use the massage gun</li></ul>
      ${actions(`<button class="go" data-do="introNext">None of these</button><button class="opt" data-do="introUnsure">Yes, or I’m not sure</button>`)}`,
    ready: () => {
      const tool = bestTools()[0] || "hand";
      return `<h1 tabindex="-1">Your first session</h1>
        <dl class="planList">
          <div><dt>${SPOTS[S.spot].name}, ${S.side} side</dt><dd>${SPOTS[S.spot].muscle}</dd></div>
          <div><dt>${TOOLS[tool][0]}, ${TOOLS[tool][1]}</dt><dd>${WHY_TOOL[S.spot + "-" + tool] || WHY_TOOL[tool]}</dd></div>
          ${intro.when ? `<div><dt>${WHEN[intro.when]}</dt><dd>${intro.when === "sore" ? "Once a day is plenty to begin with." : "It follows something you already do."}</dd></div>` : ""}
        </dl>
        <p>Aim for a “good hurt”, about 5 out of 10. Stop if it’s sharp, tingling or numb.</p>
        ${actions(`<button class="go" data-do="introFinish">Show me how</button>`)}`;
    },
  };
  return `<div class="introPage">
    <div class="introTop">${intro.step ? `<button class="plain" data-do="introBack">Back</button>` : "<span></span>"}
    ${intro.step < STEPS.indexOf("check") ? `<button class="plain" data-do="introSkip">Skip intro</button>` : ""}</div>
    ${
      intro.step
        ? `<div class="steps" role="img" aria-label="Step ${intro.step} of ${STEPS.length - 1}">${STEPS.slice(
            1,
          )
            .map(
              (_, i) =>
                `<i class="${i + 1 < intro.step ? "d" : i + 1 === intro.step ? "n" : ""}"></i>`,
            )
            .join("")}</div>`
        : ""
    }
    ${pages[name]()}</div>`;
}
function introGo(step) {
  clearInterval(breathTimer);
  hush();
  intro.step = step;
  intro.breath = null;
  tension = shown = 1;
  render();
  $("main h1").focus({ preventScroll: true });
}
function introSave() {
  setup = {
    spot: S.spot,
    side: S.side,
    tools: intro.tools.length ? bestTools() : ["hand"],
    when: intro.when,
  };
  store.set("setup", setup);
  S.tool = setup.tools[0];
}
function breathe() {
  // word, seconds, how tight the threads look at the end
  const parts = [
    ["Breathe in", 4, 1],
    ["Breathe out", 6, 0.5],
    ["Breathe in", 4, 0.65],
    ["Breathe out", 6, 0.05],
  ];
  let i = 0;
  const begin = () => {
    intro.breath = { word: parts[i][0], left: parts[i][1] };
    tension = parts[i][2];
    say(parts[i][0]);
    render(1);
  };
  begin();
  breathTimer = setInterval(() => {
    if (--intro.breath.left > 0)
      return ($("#breathClock").textContent = intro.breath.left);
    if (++i < parts.length) return begin();
    clearInterval(breathTimer);
    intro.breath = { done: true };
    render(1);
  }, 1000);
}
const INTRO_DO = {
  introNext: () => introGo(intro.step + 1),
  introBack: () => introGo(intro.step - 1),
  introBreathe: breathe,
  introTool(b) {
    const k = b.dataset.id;
    intro.tools = intro.tools.includes(k)
      ? intro.tools.filter((t) => t !== k)
      : [...intro.tools, k];
    render(1);
  },
  introWhen(b) {
    intro.when = b.dataset.id;
    render(1);
  },
  // Skipping still shows the safety check.
  introSkip: () => introGo(STEPS.indexOf("check")),
  introUnsure() {
    introSave();
    S.view = "safe";
    render();
  },
  introFinish() {
    introSave();
    S.view = "work";
    DO.how();
  },
  introAgain() {
    intro = { step: 0, tools: setup.tools, when: setup.when, breath: null };
    S.view = "intro";
    introGo(0);
  },
};

function render(keep) {
  const f = document.activeElement,
    key =
      f &&
      f.dataset &&
      Object.keys(f.dataset)
        .map((k) => `[data-${k}="${f.dataset[k]}"]`)
        .join("");
  const tag =
    f && f.closest && f.closest("main") ? f.tagName.toLowerCase() : "";
  document.body.classList.toggle("intro", S.view === "intro");
  // The breathing screen fills with colour, and cools as the threads loosen.
  const breathing = S.view === "intro" && STEPS[intro.step] === "breathe";
  document.body.classList.toggle("tense", breathing && tension > 0.5);
  document.body.classList.toggle("eased", breathing && tension <= 0.5);
  $("#m").innerHTML = V[S.view]();
  $$("nav button").forEach((b) =>
    b.dataset.v === S.view
      ? b.setAttribute("aria-current", "page")
      : b.removeAttribute("aria-current"),
  );
  if ($("#pr")) press();
  if (keep && tag && key) {
    const e = $("main " + tag + key);
    e && e.focus({ preventScroll: true });
  } else if (!keep) scrollTo(0, 0);
}
function press() {
  const n = +$("#pr").value,
    m = pmsg(n);
  $("#pm").innerHTML =
    `<h3>${n} out of 10: ${m[0].toLowerCase()}</h3><p>${m[1]}</p>`;
}
const DO = {
  how() {
    S.phase = "how";
    S.before = null;
    render();
  },
  pick() {
    S.phase = "pick";
    render();
  },
  start() {
    if (S.before === null) {
      $("#need").textContent =
        "Rate how sore it is first, so you can compare afterwards.";
      return;
    }
    start();
  },
  pause() {
    run.paused = !run.paused;
    run.paused ? hush() : 0;
    render(1);
  },
  more() {
    run.left += 15;
    paint();
  },
  skip() {
    run.i++;
    run.i >= run.p.length ? finish(false) : (enter(), render(1));
  },
  stop() {
    finish(true);
  },
  save() {
    save(S.after);
    S.phase = "pick";
    S.view = "log";
    render();
  },
  clear() {
    if (confirm("Delete every entry in your log? This can’t be undone.")) {
      log = [];
      store.set("log", log);
      render();
    }
  },
  nextq() {
    q = { i: (q.i + 1) % QUIZ.length, pick: null };
    $("#qz").innerHTML = quiz();
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,.spot");
  if (!b) return;
  const d = b.dataset;
  if (d.v) {
    if (run && tick) {
      halt();
      S.phase = "pick";
    }
    S.view = d.v;
    return render();
  }
  if (d.do) return DO[d.do](b);
  if (d.s) {
    S.spot = d.s;
    S.side = d.side;
    return render(1);
  }
  if (d.side) {
    S.side = d.side;
    return render(1);
  }
  if (d.spot) {
    S.spot = d.spot;
    return render(1);
  }
  if (d.tool) {
    S.tool = d.tool;
    return render(1);
  }
  if (d.q) {
    q.pick = d.q;
    $("#qz").innerHTML = quiz();
    return;
  }
  if (d.n) {
    S[b.parentNode.id] = +d.n;
    render(1);
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "pr") press();
  if (e.target.id === "vo") {
    voice = e.target.checked;
    store.set("voice", voice);
  }
});
document.addEventListener("keydown", (e) => {
  const s = e.target.closest && e.target.closest(".spot");
  if (s && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    s.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    return;
  }
  if (
    e.key === " " &&
    S.phase === "run" &&
    S.view === "work" &&
    e.target.tagName !== "BUTTON"
  ) {
    e.preventDefault();
    DO.pause();
  }
});
Object.assign(DO, INTRO_DO);
render();
requestAnimationFrame(animate);
