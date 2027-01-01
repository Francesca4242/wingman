// The machinery for the story version: scenes, speech, swiping, messages, the flight, the book and the menu.
// What everybody says lives in rob.js.
{
const $ = (q, r = document) => r.querySelector(q), app = $('#app'), ui = $('#ui'), over = $('#over'), castEl = $('#cast');
const KEY = 'wingman-rob-test'; // kept apart from the live game's save
const FRESH = { scene: 0, st: {}, snaps: [], seen: {}, ends: {}, book: [], extras: [], hints: {}, gossip: -1, last: 0, mute: 0, over: 0 };
let D; try { D = { ...FRESH, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { D = { ...FRESH }; }
if (D.v !== 2) { // correct the Bird Books saved while some facts were mixed up
  D.book = [...new Set(D.book.flatMap(k => SHOWN_V1[k] ? [k, SHOWN_V1[k]] : [k]))].filter(k => FACTS[k]); D.v = 2; try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch {} };
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let run = 0, fast = false, sceneNo = -1;
// Leaving a scene bumps `run`, so anything still waiting from the old one never carries on.
const live = make => { const r = run; return new Promise(ok => make(v => { if (r === run) ok(v); })); };
const wait = ms => live(ok => setTimeout(ok, ms));
const arrow = d => `<svg viewBox="0 0 24 24"><path d="${d < 0 ? 'M15 5L8 12L15 19' : 'M9 5L16 12L9 19'}"/></svg>`;
const HEART = 'M50 88C10 60 4 34 18 18C32 4 46 14 50 28C54 14 68 4 82 18C96 34 90 60 50 88Z';
const heart = (c = '#ff4d7e') => `<svg viewBox="0 0 100 96"><path d="${HEART}" fill="${c}"/></svg>`;

/* ---------- sound ---------- */
let AC, bed, callA;
const ac = () => { if (D.mute) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch { return null; } };
const tone = (f, t = .1, o = {}) => { const a = ac(); if (!a) return; const s = a.currentTime + (o.at || 0), q = a.createOscillator(), v = a.createGain(); q.type = o.type || 'sine'; q.frequency.setValueAtTime(f, s); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, s + t); v.gain.setValueAtTime(o.v || .08, s); v.gain.exponentialRampToValueAtTime(.001, s + t); q.connect(v).connect(a.destination); q.start(s); q.stop(s + t); };
const noise = (t, f, vol = .1, type = 'bandpass', loop) => { const a = ac(); if (!a) return; const b = a.createBuffer(1, a.sampleRate * (loop ? 2 : t), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), fl = a.createBiquadFilter(), v = a.createGain(); s.buffer = b; s.loop = !!loop; fl.type = type; fl.frequency.value = f; v.gain.value = vol; if (!loop) v.gain.exponentialRampToValueAtTime(.001, a.currentTime + t); s.connect(fl).connect(v).connect(a.destination); s.start(); return { s, v, fl }; };
const hush = () => { try { bed && bed.s.stop(); } catch {} bed = null; };
const ambient = k => { hush(); const b = { rain: [1400, .05, 'highpass'], river: [500, .035, 'lowpass'], wind: [700, .05, 'bandpass'], frost: [320, .02, 'lowpass'] }[k]; if (b) bed = noise(2, ...b, true); };
const call = (id, max = 6) => { if (callA) callA.pause(); if (D.mute || !CALLING.includes(id)) return; callA = new Audio(`calls/${id}1.mp3`); callA.volume = .8; callA.play().catch(() => {}); const a = callA; setTimeout(() => a.pause(), max * 1000); };
const CALLING = ['robin', 'swift', 'jackdaw', 'barnowl', 'longtail', 'grebe'];
const SFX = {
  tap: () => tone(520, .06, { v: .04 }), up: () => [523, 659, 880].forEach((f, i) => tone(f, .16, { at: i * .07 })), down: () => tone(300, .35, { to: 120, type: 'triangle', v: .1 }),
  swish: () => noise(.18, 1800, .08), knock: () => [0, .16, .32].forEach(t => tone(150, .09, { at: t, type: 'square', v: .08 })), thunder: () => noise(1.6, 120, .5, 'lowpass'), rustle: () => [0, 180, 420].forEach(t => setTimeout(() => noise(.16, 3000, .12), t)),
  hrk: () => { tone(180, .3, { to: 70, type: 'sawtooth' }); tone(200, .5, { to: 50, type: 'sawtooth', at: .4 }); }, cat: () => tone(420, .7, { to: 300, type: 'sawtooth', v: .05 }), gasp: () => noise(.3, 1200, .12), splash: () => noise(.6, 900, .2), swift: () => call('swift', 3),
  magic: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .4, { at: i * .09, v: .07 })), flop: () => [392, 370, 349, 311].forEach((f, i) => tone(f, i > 2 ? .7 : .22, { at: i * .24, type: 'sawtooth', v: .05 })), gulp: () => tone(300, .12, { to: 620 })
};
const VOICE = { rob: 760, peg: 330, date: 900, extra: 480 };
const chirp = (who, n) => { const f = VOICE[who]; if (f) for (let i = 0; i < Math.min(5, 1 + n / 14); i++) tone(f * (.9 + Math.random() * .35), .07, { at: i * .09, to: f * (1 + Math.random() * .3), v: .035, type: 'triangle' }); };

/* ---------- faces, hats and who is who ---------- */
const face = (svg, mood) => {
  let n = 0; const eyes = (svg.match(/class="eye"/g) || []).length;
  return svg.replace(/(<circle [^>]*\/>)?<g class="eye"><circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"[^>]*\/><circle[^>]*\/><\/g>/g, (all, iris = '', X, Y, R) => {
    const x = +X, y = +Y, r = +R, k = eyes > 1 && !n++ ? -1 : 1, ring = iris && iris.includes(`cx="${X}"`), pre = iris && !ring ? iris : '', br = (a, b, c, d) => li(`M${x + a * k} ${y + b}L${x + c * k} ${y + d}`, '#2b1420', 5);
    if (mood === 'happy' && !ring) return pre + li(`M${x - 9} ${y + 3}Q${x} ${y - 10} ${x + 9} ${y + 3}`, '#17191f', 5) + el(x - 6, y + 15, 7, 4.500, '#ff8f9f99');
    if (mood === 'happy') return all + el(x - 4, y + 17, 7, 4.5, '#ff8f9fb0');
    if (mood === 'love') return pre + `<g transform="translate(${x - 13} ${y - 13}) scale(.27)"><path d="${HEART}" fill="#fff" stroke="#fff" stroke-width="16"/><path d="${HEART}" fill="#e0245e"/></g>`;
    if (mood === 'shock') return pre + el(x, y, 13, 14, '#fff') + el(x + 2 * k, y, 4.5, 5, '#17191f') + br(-9, -22, 7, -24);
    if (mood === 'angry') return all + br(-13, -15, 11, -6);
    if (mood === 'sad') return all + br(-13, -7, 9, -15) + `<path class="tear" d="M${x - 2} ${y + 9}q7 10 0 14q-7 -4 0 -14Z" fill="#7cc7ea"/>`;
    if (mood === 'side') return all + br(-12, -7, 12, -7);
    return all;
  });
};
const onRobin = x => `<g transform="translate(-7 12)">${x}</g>`;
const HATS2 = {
  bow: pa('M126 112L108 102V124ZM130 112L148 102V124Z', '#3b2bd0') + el(128, 113, 5, 5, '#1f1590'),
  phones: onRobin(HAT_ART.headphones), flower: onRobin(HAT_ART.flower), shades: onRobin(HAT_ART.shades), scarf: onRobin(HAT_ART.scarf) + pa('M100 58C104 26 134 20 152 60Z', '#d7353f') + li('M99 58Q124 48 154 60', '#fff', 10) + el(112, 24, 8, 8, '#fff'),
  cap: pa('M98 62C98 30 146 26 152 60Z', '#2f7d6b') + pa('M140 56L180 60L176 68L138 66Z', '#1e5c4e'), hard: pa('M94 62C94 22 150 20 158 62Z', '#ffc526') + li('M88 62H170', '#e79a0c', 7) + li('M124 30V58', '#e79a0c', 6),
  bobble: pa('M98 60C98 22 146 18 154 60Z', '#3578b8') + li('M97 60Q124 50 156 61', '#fff', 11) + li('M106 40l8 8l8 -8l8 8l8 -8', '#fff', 4) + el(124, 20, 11, 11, '#fff')
};
const wear = (svg, hat) => hat ? svg.replace('</svg>', HATS2[hat] + '</svg>') : svg;
const CAT = `<svg class="bird" viewBox="0 0 200 200">${li('M150 176C196 170 190 116 168 122', '#e88a3a', 14)}${pa('M56 184C44 130 66 104 100 104S156 130 146 184Z', '#f29a4a')}${pa('M50 40L46 8L78 24ZM150 40L154 8L122 24Z', '#e88a3a')}${el(100, 66, 52, 52, '#f29a4a')}${li('M84 18L88 38M100 14V36M116 18L112 38', '#c96a20', 7)}${el(80, 60, 11, 13, '#fff')}${el(120, 60, 11, 13, '#fff')}${el(82, 61, 4, 11, '#24222c')}${el(118, 61, 4, 11, '#24222c')}${pa('M92 76H108L100 86Z', '#8a3b2a')}${li('M48 84L20 90M48 76L18 74M152 84L180 90M152 76L182 74', '#fff', 3)}</svg>`;
const EYES = `<svg class="bird" viewBox="0 0 200 200">${el(76, 110, 17, 18, '#fff')}${el(124, 110, 17, 18, '#fff')}<g>${el(72, 112, 7, 8, '#17191f')}${el(120, 112, 7, 8, '#17191f')}<animateTransform attributeName="transform" type="translate" values="0 0;8 0;8 0;0 0" dur="2s" repeatCount="indefinite"/></g></svg>`;
const YOU = () => hero(['#c08a5a', '#8a5a38', '#f3dfc4'], 'bow');
const draw = (role, o) => { const w = o.who;
  if (role === 'you') return YOU(); if (role === 'peg') return face(bird('pigeon'), o.mood); if (role === 'rob') return face(wear(bird('robin'), o.hat), o.mood);
  if (w === 'cat') return CAT; if (w === 'hedge') return EYES; if (w === 'carol') return face(wear(bird('robin'), 'scarf'), o.mood);
  return DATES_ROB[w] ? face(wear(bird('robin'), DATES_ROB[w].hat), o.mood) : face(bird(w), o.mood); };
const pic = (w, mood = 'happy') => `<div class="pic" style="--c:${(DATES_ROB[w] || {}).sky || '#ff9d9a'}">${draw(w === 'rob' ? 'rob' : 'x', { who: w, mood })}</div>`;

/* ---------- backdrops, 400 x 800, feet at 590 ---------- */
let gid = 0; const grad = (a, b, c) => { const i = 'g' + gid++; return [`<linearGradient id="${i}" x2="0" y2="1"><stop stop-color="${a}"/>${c ? `<stop offset=".6" stop-color="${b}"/>` : ''}<stop offset="1" stop-color="${c || b}"/></linearGradient>`, `url(#${i})`]; };
const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const TONE = {
  frost: { sky: ['#8cc8e8', '#d4ecf5', '#ffe9dc'], hill: '#c3dcea', town: ['#e9d3d6', '#a8627e'], far: '#a9cddd', hedge: ['#3f7a5c', '#2f6149', '#dff1f3'], lawn: ['#e8f5f6', '#b4d9de'], path: '#f7fcfc', shed: ['#a8694e', '#7d4a3c', '#eaf6f7'], sun: '#fff4d6' },
  rain: { sky: ['#5b7390', '#8ea6b9', '#b9c8cf'], hill: '#7f98a6', town: ['#a99aa8', '#6b4a66'], far: '#6f8c93', hedge: ['#2e5f4b', '#214a3b', '#4c7f68'], lawn: ['#6f9b84', '#4c7a69'], path: '#93aeb0', shed: ['#7d5146', '#5b3934', '#937064'], sun: 'none' },
  dusk: { sky: ['#2f2560', '#7a4386', '#ff9a86'], hill: '#5d3d7c', town: ['#5a3866', '#34204f'], far: '#4d3a70', hedge: ['#2c4a52', '#1f3542', '#5b7a88'], lawn: ['#5f6c98', '#3b4577'], path: '#8b8fb9', shed: ['#6a3f55', '#452a45', '#8d7fa6'], sun: '#fff3cf', night: 1 },
  spring: { sky: ['#5cc3ea', '#b8ecf3', '#fff3cf'], hill: '#a9dba0', town: ['#fff0e2', '#d1586f'], far: '#86c878', hedge: ['#3f9450', '#2f7842', '#8fd070'], lawn: ['#a6dc6c', '#66b04f'], path: '#ffe9bd', shed: ['#d07a54', '#9c5342', '#f0a57c'], sun: '#fff0a0', flowers: 1 }
};
const garden = (k, car) => { const c = TONE[k], [d1, f1] = grad(...c.sky), [d2, f2] = grad(...c.lawn), lit = c.night ? '#ffd76a' : '#fff6d8'; let s = `<defs>${d1}${d2}</defs>` + rect(0, 0, 400, 800, f1);
  if (c.night) s += [[40, 120], [90, 210], [150, 90], [230, 170], [330, 110], [370, 230], [280, 60], [190, 260]].map(p => el(...p, 2, 2, '#fff')).join('');
  s += c.sun === 'none' ? '' : c.night ? el(310, 210, 32, 32, c.sun) + el(322, 202, 27, 27, '#453069') : el(306, 230, 52, 52, c.sun + '66') + el(306, 230, 36, 36, c.sun);
  if (!c.night) s += cloud(84, 220, 1.5, k === 'rain' ? '#7288a0' : '#ffffffd9') + cloud(238, 150, 1.1, k === 'rain' ? '#6b8098' : '#ffffffb3');
  s += pa('M0 440Q80 380 190 424T400 390V640H0Z', c.hill);
  s += rect(168, 372, 26, 66, c.town[0]) + pa('M162 374L181 316L200 374Z', c.town[1]) + [[34, 416, 44], [90, 424, 36], [218, 414, 46], [282, 422, 38], [340, 408, 46]].map(([x, y, w]) => rect(x, y, w, 60, c.town[0]) + pa(`M${x - 5} ${y}L${x + w / 2} ${y - w * .55}L${x + w + 5} ${y}Z`, c.town[1]) + rect(x + 8, y + 12, 9, 12, lit) + rect(x + w - 17, y + 12, 9, 12, lit)).join('');
  s += pa('M0 470Q120 440 220 462T400 450V640H0Z', c.far);
  // shed on the left, hedge on the right
  s += rect(-24, 414, 126, 150, c.shed[0]) + [0, 26, 52, 78].map(x => rect(x, 414, 3, 150, c.shed[1])).join('') + pa('M-34 420L40 352L116 420Z', c.shed[1]) + li('M-30 414L40 350L112 414', c.shed[2], 9) + rect(26, 462, 46, 102, c.shed[1], 4) + el(64, 514, 3.5, 3.5, c.shed[2]) + rect(36, 474, 26, 22, lit, 3);
  s += pa('M196 580C188 500 196 470 224 468C230 444 268 440 282 456C300 436 338 440 346 458C370 446 410 456 420 480V600H196Z', c.hedge[1]) + pa('M208 566C200 504 210 482 236 480C246 460 270 458 286 470C304 454 330 456 346 472C370 462 404 470 412 490V560Z', c.hedge[0]) + [[226, 484], [268, 466], [320, 464], [368, 474]].map(p => el(...p, 24, 7, c.hedge[2])).join('') + li('M228 520q8 8 16 0M276 506q8 8 16 0M330 524q8 8 16 0M296 540q8 8 16 0M370 510q8 8 16 0M244 548q8 8 16 0', c.hedge[1], 4);
  s += pa('M0 556Q200 536 400 560V800H0Z', f2) + pa('M36 566C70 600 40 680 150 800H330C200 700 130 640 78 562Z', c.path);
  // welly, pots and the singing post
  s += pa('M126 520H148V556L166 562V574H126Z', '#d7353f') + rect(124, 516, 26, 7, '#8e1f2c', 3) + rect(172, 536, 28, 6, '#e08a5c', 2) + pa('M174 542H198L194 572H178Z', '#c46b45');
  if (c.flowers) s += [[24, 640], [60, 720], [300, 640], [352, 690], [330, 760], [250, 612], [376, 626], [20, 780], [190, 596]].map(([x, y], i) => li(`M${x} ${y}v16`, '#3f8a45', 3) + [0, 72, 144, 216, 288].map(r => `<g transform="rotate(${r} ${x} ${y})">${el(x, y - 7, 4.500, 6, ['#ff7fa0', '#fff', '#ffd23a'][i % 3])}</g>`).join('') + el(x, y, 4, 4, '#e79a0c')).join('');
  else if (k !== 'rain') s += [[40, 640], [300, 650], [350, 730], [250, 780], [24, 740]].map(([x, y]) => el(x, y, 26, 5, '#ffffff80')).join('');
  if (k === 'rain') s += [[70, 660], [310, 640], [260, 740]].map(([x, y]) => el(x, y, 44, 9, '#a9c8cc') + el(x - 6, y - 2, 26, 4, '#d6e6e6')).join('');
  if (car) s += pa('M236 800V470C236 420 262 408 300 402L420 392V800Z', '#d8344f') + pa('M258 470C262 440 280 430 306 426L420 416V560H258Z', '#9fd3e6') + pa('M258 530L360 422H396L286 560H258Z', '#c9e9f2') + rect(236, 566, 184, 8, '#a81f3b') + rect(326, 620, 54, 11, '#a81f3b', 5) + rect(222, 516, 30, 16, '#8f1a33', 4) + rect(154, 462, 82, 98, '#a81f3b', 26) + rect(163, 471, 64, 80, '#d6eef5', 19) + `<svg x="158" y="474" width="78" height="78" viewBox="30 40 150 130"><g transform="translate(200) scale(-1 1)">${face(ART.robin(''), 'angry')}</g></svg>` + li('M176 486L192 476', '#fff', 5);
  return s; };
const BG = {
  frost: () => garden('frost'), rain: () => garden('rain'), dusk: () => garden('dusk'), spring: () => garden('spring'), car: () => garden('frost', 1),
  roof: () => { const [d, f] = grad('#ff8fa0', '#ffb79c', '#ffe6b8'), [d2, f2] = grad('#a8405f', '#6d2247');
    return `<defs>${d}${d2}</defs>` + rect(0, 0, 400, 800, f) + el(236, 330, 74, 74, '#fff3c466') + el(236, 330, 50, 50, '#fff3c4') + cloud(300, 262, 1.5, '#ffffffa6') +
      pa('M0 470Q110 410 220 452T400 420V640H0Z', '#f08d8d') + [[10, 450, 52], [80, 462, 40], [140, 448, 50], [212, 460, 42], [330, 446, 52]].map(([x, y, w]) => rect(x, y, w, 130, '#e2718a') + pa(`M${x - 6} ${y}L${x + w / 2} ${y - w * .6}L${x + w + 6} ${y}Z`, '#b44870') + rect(x + 9, y + 16, 10, 14, '#ffe08a') + rect(x + w - 19, y + 16, 10, 14, '#ffe08a')).join('') +
      rect(300, 380, 84, 210, '#c4556d') + [400, 424, 448, 472, 496, 520, 544].map((y, i) => li(`M302 ${y}H382M${i % 2 ? 326 : 342} ${y}v24`, '#9c3757', 3)).join('') + rect(292, 366, 100, 20, '#8a2a4d', 4) + rect(314, 340, 22, 28, '#e58a5c', 3) + rect(348, 332, 22, 36, '#e58a5c', 3) +
      rect(312, 424, 60, 66, '#ffd23a', 4) + rect(319, 431, 46, 52, '#fff6e0') + `<svg x="318" y="432" width="48" height="50" viewBox="70 26 110 110">${ART.pigeon('')}${HAT_ART.tophat}</svg>` +
      li('M36 590V400M190 590V400', '#6d2247', 8) + rect(18, 352, 190, 74, '#fffaf3', 12) + rect(24, 358, 178, 62, '#e0245e', 8) + `<text x="113" y="384" text-anchor="middle" font-family="DynaPuff,sans-serif" font-weight="700" font-size="20" fill="#fff">Peg’s</text><text x="113" y="408" text-anchor="middle" font-family="DynaPuff,sans-serif" font-weight="700" font-size="20" fill="#ffd23a">Dating Agency</text>` +
      pa('M0 572H400V800H0Z', f2) + li('M0 572H400', '#d9748b', 10) + [0, 1, 2, 3, 4].map(r => [...Array(9)].map((_, i) => li(`M${i * 52 - (r % 2 ? 26 : 0)} ${606 + r * 44}q26 26 52 0`, '#8c3155', 5)).join('')).join(''); },
  river: () => { const [d, f] = grad('#6a4a9c', '#f2849a', '#ffd9a0'), [d2, f2] = grad('#f2a58f', '#5a4a94');
    return `<defs>${d}${d2}</defs>` + rect(0, 0, 400, 800, f) + el(270, 400, 56, 56, '#fff0b8') + cloud(90, 200, 1.5, '#ffb7b0b3') + cloud(300, 130, 1.1, '#e59bb4b3') + pa('M0 450Q90 390 200 430T400 400V560H0Z', '#8a5a94') + rect(60, 398, 28, 56, '#6b4482') + pa('M56 398h36v-10h-6v6h-8v-6h-8v6h-8v-6h-6Z', '#6b4482') +
      pa('M0 476Q120 446 400 470V560H0Z', '#5b5a7c') + li('M0 500H150M250 500H400', '#fff6e8', 7) + li('M20 500V530M70 500V530M120 500V530M280 500V530M330 500V530M380 500V530', '#fff6e8', 6) +
      pa('M0 526Q200 510 400 526V800H0Z', f2) + li('M236 548h70M224 580h92M250 612h50M60 570h70M30 640h110M260 690h110M90 740h80', '#ffe0b8', 5) + pa('M-10 600C40 588 130 590 150 606C140 626 40 630 -10 626Z', '#5b7a4a') + reed(16, 640, 130) + reed(44, 650, 100) + reed(376, 660, 140) + reed(352, 666, 104) + reed(392, 670, 90); }
};

/* ---------- the stage ---------- */
let cast = {}, bgNow = '';
const fit = () => { const w = app.clientWidth, h = app.clientHeight, k = Math.max(w / 400, h / 800), bw = Math.min(w * .46, h * .27, 215); app.style.setProperty('--g', Math.round(208 * k) + 'px'); app.style.setProperty('--bw', bw + 'px'); app.style.setProperty('--bh', bw * .82 + 'px'); };
addEventListener('resize', fit);
const paint = r => { const o = cast[r], e = o.el; e.querySelector('.turn').innerHTML = draw(r, o); e.className = `act m-${o.mood || 'plain'}${o.small ? ' small' : ''}${o.back ? ' back' : ''}${o.x > 50 && r !== 'you' || r === 'you' && o.x > 60 ? ' flip' : ''}${o.in === 'fly' ? ' air' : ''}${o.who === 'hedge' ? ' nosh' : ''}`; e.style.setProperty('--x', o.x + '%'); };
const put = (r, o) => { const c = cast[r]; if (c && c.who === o.who) { Object.assign(c, o); paint(r); return; } if (c) c.el.remove();
  const e = document.createElement('div'); e.innerHTML = `<div class="${o.in && o.in !== 'fly' ? 'in-' + o.in : ''}"><div class="in"><div class="turn"></div></div></div>`; castEl.append(e); cast[r] = { ...o, el: e }; paint(r); };
const dropA = r => { const c = cast[r]; if (!c) return; delete cast[r]; c.el.animate([{}, { transform: `translate(${c.x > 50 ? 320 : -320}px,-90px)` }], { duration: calm ? 1 : 380, easing: 'ease-in' }).onfinish = () => c.el.remove(); };
const weather = k => { const w = $('#weather'); if (!k || calm) { w.innerHTML = ''; return; } const n = k === 'rain' ? 60 : 34; w.innerHTML = `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" width="100%" height="100%">${[...Array(n)].map(() => { const x = Math.random() * 440, t = k === 'rain' ? .5 + Math.random() * .4 : 5 + Math.random() * 5; return `<g>${k === 'rain' ? li(`M${x} -40l-8 30`, '#dcebf3b0', 2.5) : el(x, -10, 4, 4, '#fff')}<animateTransform attributeName="transform" type="translate" from="0 0" to="${k === 'rain' ? -160 : 30} 860" dur="${t}s" begin="-${Math.random() * t}s" repeatCount="indefinite"/></g>`; }).join('')}</svg>`; };
const set = (id, actors) => { if (id !== bgNow) { bgNow = id; $('#bg').innerHTML = `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">${BG[id]()}</svg>`; weather(id === 'rain' ? 'rain' : ''); ambient({ rain: 'rain', river: 'river', frost: 'frost', car: 'frost', dusk: 'frost' }[id]); if (id === 'spring') call('robin', 4); }
  if (actors) { for (const r in cast) if (!actors[r]) { cast[r].el.remove(); delete cast[r]; } for (const r in actors) put(r, actors[r]); } $('.prop')?.remove(); };
const emote = (r, svg, n = 4) => { const e = cast[r]?.el; if (e && !calm) for (let i = 0; i < n; i++) { const m = document.createElement('div'); m.className = 'emo'; m.style.cssText = `--d:${(Math.random() - .5) * 130}px;animation-delay:${i * .09}s`; m.innerHTML = svg; e.append(m); setTimeout(() => m.remove(), 1600); } };
const PUFF = `<svg viewBox="0 0 60 60">${li('M14 16L24 26M46 16L36 26M30 8V20', '#36102a', 6)}</svg>`;
const shake = () => { app.classList.remove('shake'); void app.offsetWidth; app.classList.add('shake'); if (navigator.vibrate && !D.mute) try { navigator.vibrate(60); } catch {} };

/* ---------- facts ---------- */
const NAME = { robin: 'Robin', swift: 'Swift', jackdaw: 'Jackdaw', barnowl: 'Barn owl', longtail: 'Long-tailed tit', grebe: 'Great crested grebe', pigeon: 'Pigeon' };
const toast = t => { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; over.append(e); setTimeout(() => e.remove(), 1800); };
const meet = k => { if (k && !D.book.includes(k)) { D.book.push(k); save(); return true; } };
const why = (k, done) => { const x = FACTS[k]; if (meet(k)) toast('Saved in your Bird Book'); const e = document.createElement('div'); e.className = 'fact';
  e.innerHTML = `<div role="dialog" aria-label="Bird fact"><div class="art">${face(bird(x.bird), 'happy')}</div><h2>Yes, really</h2><p>${x.text}</p>${x.src ? `<p class="src">Checked with: ${x.src}</p>` : ''}<div class="acts">${CALLING.includes(x.bird) ? `<button class="quiet">Hear a ${NAME[x.bird].toLowerCase()}</button>` : ''}<button class="big">Back to the gossip</button></div></div>`;
  over.append(e); const q = $('.quiet', e); if (q) q.onclick = () => call(x.bird); const shut = () => { callA && callA.pause(); e.remove(); done && done(); }; $('.big', e).onclick = shut; e.onclick = v => { if (v.target === e) shut(); }; $('.big', e).focus({ preventScroll: true }); SFX.up(); };

/* ---------- drag helper, shared by every swipe ---------- */
const drag = (e, move, end) => { let x0 = null, dx = 0, id;
  e.onpointerdown = v => { if (v.target.closest('.why')) return; x0 = v.clientX; dx = 0; id = v.pointerId; };
  e.onpointermove = v => { if (x0 === null || v.pointerId !== id) return; dx = v.clientX - x0; if (Math.abs(dx) > 6 && !e.hasPointerCapture(id)) e.setPointerCapture(id); move(dx); };
  e.onpointerup = e.onpointercancel = v => { if (x0 === null || v.pointerId !== id) return; x0 = null; if (v.type === 'pointercancel') dx = 0; end(dx); };
};
const FINGER = `<svg class="fing" viewBox="0 0 60 70">${pa('M22 8C22 0 34 0 34 8V30L52 36C58 38 57 46 55 52L50 68H24L8 46C4 40 12 34 17 39L22 44Z', '#fff')}${li('M22 44V8C22 0 34 0 34 8V30L52 36C58 38 57 46 55 52L50 68H24L8 46C4 40 12 34 17 39L22 44', '#36102a', 3)}</svg>`;

const PROPS = {
      scrap: `<svg viewBox="0 0 200 130">${pa('M8 10H192L170 34L186 58L160 84L172 104L140 122H8Z', '#fff')}${li('M8 10H192L170 34L186 58L160 84L172 104L140 122H8Z', '#36102a', 3)}${pa('M8 10L100 78L192 10Z', '#ffe3e4')}${li('M8 10L100 78L190 12', '#e0245e', 4)}<text x="22" y="110" font-family="DynaPuff" font-size="15.5" fill="#36102a">To my darling G...</text></svg>`,
      back: `<svg viewBox="0 0 200 130">${pa('M8 10H192L170 34L186 58L160 84L172 104L140 122H8Z', '#fff')}${li('M8 10H192L170 34L186 58L160 84L172 104L140 122H8Z', '#36102a', 3)}<circle cx="62" cy="62" r="38" fill="none" stroke="#36102a" stroke-width="4"/><circle cx="62" cy="62" r="29" fill="none" stroke="#36102a" stroke-width="2"/><text x="62" y="68" text-anchor="middle" font-family="DynaPuff" font-size="10" fill="#36102a">COOKHAM</text>${pa('M178 20C140 26 112 60 108 112C146 100 176 66 178 20Z', '#c8571e')}${li('M176 24L104 118', '#6d2a10', 3)}${li('M12 104q14 -14 26 0t26 0', '#5c8f4a', 6)}</svg>`, worm: thing('worm'),
  gift: thing('gift'), pot: `<svg viewBox="0 0 120 120">${rect(18, 22, 84, 22, '#e08a5c', 5)}${pa('M26 44H94L84 108H36Z', '#c46b45')}${pa('M74 44H94L84 108H70Z', '#a85636')}</svg>` };

/* ---------- what the script in rob.js can ask for ---------- */
let S = null;
const LOW = 25, gauge = () => { const m = $('.meter'); if (!m) return; const low = S.spark <= LOW, near = S.spark <= 42; $('span', m).textContent = low ? 'About to leave!' : near ? S.warned ? 'No more chances' : 'Getting shaky' : 'Spark'; $('#client').classList.toggle('low', low); $('#client').classList.toggle('near', near && !low); };
const ORDER = { rob: 'Rob', peg: 'Peg' };
const g = {
  get S() { return S; }, save, set, put, drop: dropA, shake, weather, sfx: k => SFX[k] && SFX[k](),
  client(on) { const c = $('#client'); c.hidden = !on; c.classList.remove('low', 'near'); if (on) c.innerHTML = pic('rob', 'plain') + '<p>Rob wants to share his garden</p>'; },
  meter(on) { const c = $('#client'); $('.meter', c)?.remove(); if (on && !c.hidden) c.insertAdjacentHTML('beforeend', `<div class="meter"><span></span><i><b style="width:${S.spark}%"></b></i></div>`); gauge(); },
  spark(n) { S.spark = Math.max(0, Math.min(100, S.spark + n)); const m = $('.meter'); if (m) { $('b', m).style.width = S.spark + '%'; m.classList.remove('up', 'down'); void m.offsetWidth; m.classList.add(n > 0 ? 'up' : 'down'); } gauge(); if (n < -8) shake(); emote(cast.date ? 'date' : 'rob', n > 0 ? heart() : PUFF, n > 0 ? Math.ceil(n / 4) : 3); SFX[n > 0 ? 'up' : 'down'](); },
  // Call after anything that can go badly. If the spark is nearly out there's one chance to save it. False means they've walked out.
  async check() { if (!cast.date || S.spark > LOW) return true; const v = DATE_BITS[S.date].save, name = DATES_ROB[S.date].name;
    if (!S.warned) { S.warned = 1; gauge(); SFX.gasp(); await g.date(v.say, 'angry'); if (await g.pick(`${name}’s about to leave!`, ...v.o, { tip: 'You’ve got one chance to save this.', risk: 2 }) === v.win) { g.spark(46 - S.spark); await g.date(v.yes, 'happy'); return true; } }
    shake(); await g.date(v.no, 'angry'); (S.gone = S.gone || []).push(S.date); S.notice = 0; g.drop('date'); g.meter(false); $('#client').classList.remove('low', 'near'); SFX.flop(); ui.innerHTML = '<div class="shout bad name"></div>'; $('.shout', ui).textContent = `${name}’s gone!`; await wait(1200); ui.innerHTML = ''; await g.rob(v.rob, 'sad'); return false; },
  prop(k) { $('.prop')?.remove(); ui.insertAdjacentHTML('beforebegin', `<div class="prop ${k}">${PROPS[k]}</div>`); SFX.up(); },
  // An object you move with your own finger: swipe it (or tap) and `to` is underneath.
  async lift(from, label, to) { fast = false; $('.prop')?.remove(); ui.innerHTML = `<button class="lift"><span class="prop ${from}">${PROPS[from]}</span><span class="hint"><span></span></span></button>`; const e = $('.lift'), o = $('.prop', e); $('.hint span', e).textContent = label;
    await live(ok => { let done = 0; const go = d => { if (done++) return; SFX.rustle(); o.animate([{ transform: o.style.transform || 'none' }, { transform: `translateX(${d * 420}px) rotate(${d * 50}deg)` }], { duration: calm ? 1 : 340, fill: 'forwards', easing: 'ease-in' }).onfinish = () => ok(); }; drag(e, dx => { o.style.animation = 'none'; o.style.transform = `translateX(${dx}px) rotate(${dx / 9}deg)`; }, dx => { if (Math.abs(dx) > 50) go(Math.sign(dx)); else o.style.transform = ''; }); e.onclick = () => go(1); });
    ui.innerHTML = ''; if (to) g.prop(to); },
  async say(who, text, mood, fact, name) {
    const c = cast[who]; if (c) { c.mood = mood || c.mood; paint(who); }
    if (fact) meet(fact); if (fast) return; if (who !== 'narr' && who !== 'note') chirp(who, text.length); if (c && !/angry|shock|sad|love/.test(mood)) c.el.classList.add('talk');
    if (mood === 'love') emote(c ? who : 'rob', heart(), 3); if (mood === 'shock' && !c) for (const r of ['rob', 'date', 'peg']) if (cast[r]) { cast[r].mood = 'shock'; paint(r); }
    const title = who === 'narr' || who === 'note' ? '' : name || ORDER[who] || (c && DATES_ROB[c.who] || {}).name || '';
    ui.innerHTML = `<div class="bub ${who}${c || who === 'narr' || who === 'note' ? '' : ' off'}" style="--tx:${c ? c.x : 50}%">${title ? `<h3>${title}</h3>` : ''}<p></p><div class="row">${fact ? '<button class="why">Wait, really?</button>' : ''}<button class="go" aria-label="Carry on">${arrow(1)}</button></div></div>` + (D.hints.tap ? '' : '<div class="hint"><span>Tap anywhere to carry on</span></div>') + (D.seen[sceneNo] ? '<button class="skip">Skip to the next choice</button>' : '');
    $('.bub p').textContent = text; if ($('.why', ui)) $('.why', ui).onclick = v => { v.stopPropagation(); why(fact); }; let t0 = Date.now(); if ($('.skip')) $('.skip').onclick = () => { fast = true; t0 = 0; };
    await live(ok => { const f = v => { if (v.type === 'keydown' && !/^( |Enter|ArrowRight)$/.test(v.key)) return; if (over.children.length && $('.fact')) return; if (v.target.closest?.('.why,#top,.fact,.sheet') || v.type === 'keydown' && v.target.closest?.('button')) return; if (Date.now() - t0 < 180) return; if (!document.contains(b)) return stop(); stop(); ok(); }; const b = $('.bub'), stop = () => { app.removeEventListener('click', f); removeEventListener('keydown', f); }; app.addEventListener('click', f); addEventListener('keydown', f); });
    D.hints.tap = 1; SFX.tap(); ui.innerHTML = '';
  },
  peg: (t, m, fact) => g.say('peg', t, m, fact), rob: (t, m, fact) => g.say('rob', t, m, fact), date: (t, m, fact) => g.say('date', t, m, fact),
  // The one control for every choice: swipe the card, or tap a side.
  async pick(q, l, r, o = {}) { fast = false;
    ui.innerHTML = `<div class="pick ${o.risk === 2 ? 'warn' : ''}"><h2></h2>${o.tip ? `<p class="tip">${o.tip}</p>` : ''}<div class="two"><button>${arrow(-1)}<span></span></button><button class="${o.risk === 1 ? 'risk' : ''}"><span></span>${arrow(1)}</button></div>${D.hints.pick ? '' : FINGER}</div>`;
    const e = $('.pick'), b = [...e.querySelectorAll('.two button')]; $('h2', e).textContent = q; b[0].children[1].textContent = l; b[1].children[0].textContent = r;
    const i = await live(ok => { let done = 0; const go = i => { if (done++) return; b[i].classList.add('lit'); e.animate([{ transform: e.style.transform || 'none' }, { transform: `translateX(${i ? 120 : -120}%) rotate(${i ? 14 : -14}deg)` }], { duration: calm ? 1 : 260, fill: 'forwards', easing: 'ease-in' }).onfinish = () => ok(i); SFX.swish(); };
      drag(e, dx => { $('.fing', e)?.remove(); e.style.transform = `translateX(${dx * .8}px) rotate(${dx / 26}deg)`; b[0].classList.toggle('lit', dx < -34); b[1].classList.toggle('lit', dx > 34); }, dx => { if (Math.abs(dx) > 56) go(+(dx > 0)); else { e.style.transform = ''; b.forEach(x => x.classList.remove('lit')); } });
      b.forEach((x, i) => { x.onclick = () => go(i); }); const key = v => { if (!document.contains(e)) return removeEventListener('keydown', key); if (v.key === 'ArrowLeft') go(0); if (v.key === 'ArrowRight') go(1); }; addEventListener('keydown', key); });
    D.hints.pick = 1; ui.innerHTML = ''; return i; },
  async luck({ safe, bold, hint, odds }) { const mood = odds > .75 ? 'It’s going well. ' : odds < .5 ? 'It’s been a bumpy one. ' : '';
    if (await g.pick('Play it safe, or push your luck?', safe, bold, { risk: 1, tip: mood + hint }) === 0) return 'safe';
    ui.innerHTML = `<div class="hold">${heart()}</div>`; [0, .45, .9, 1.35].forEach(t => { tone(70, .12, { at: t, v: .25 }); tone(60, .12, { at: t + .15, v: .2 }); }); await wait(1700);
    const won = Math.random() < odds; ui.innerHTML = `<div class="shout ${won ? '' : 'bad'}">${won ? 'MAGIC!' : 'Oh no.'}</div>`; SFX[won ? 'magic' : 'flop'](); if (won) g.burst(); await wait(1200); ui.innerHTML = ''; return won ? 'magic' : 'flop'; },
  burst() { for (const r in cast) emote(r, heart(['#ff4d7e', '#fff', '#ffd23a'][Math.floor(Math.random() * 3)]), 9); },
  async card(t, sub) { if (fast) return; ui.innerHTML = '<div class="card"><h2></h2><p></p></div>'; $('.card h2').textContent = t; $('.card p').textContent = sub || ''; const r = await Promise.race([wait(sub ? 2300 : 1500), live(ok => { $('.card').onclick = ok; })]); ui.innerHTML = ''; return r; },
  fresh(list) { const x = list.find(i => !D.extras.includes(i)) || list[Math.floor(Math.random() * list.length)]; D.extras.push(x); save(); return x; },
  spare: not => Object.keys(DATES_ROB).filter(x => !not.includes(x)).sort(() => Math.random() - .5).slice(0, 2),
  async swipe(ids) { fast = false; const liked = [], all = [...ids].sort(() => Math.random() - .5);
    ui.innerHTML = `<div class="deck"><div class="pile"></div><div class="said">${pic('rob', 'side')}<p></p></div><div class="yn"><button>Not for Rob</button><button>Ooh, maybe</button></div></div>`;
    const deck = $('.deck'), pile = $('.pile'), said = $('.said p'); const card = (id, u) => { const x = DATES_ROB[id]; return `<div class="prof ${u ? 'under' : ''}" style="--c:${x.sky}"><b class="stamp y">Ooh, maybe</b><b class="stamp n">Nope</b><div class="sky"><div class="hill"></div>${draw('x', { who: id, mood: 'plain' })}</div><div class="txt"><h2>${x.name}<small>${x.tag}</small></h2><p class="bio">${x.bio}</p><p class="flag"><svg viewBox="0 0 20 20">${li('M4 2V19', '#36102a', 2.5)}${pa('M5 2H18L14 6.500L18 11H5Z', '#12806f')}</svg>${x.good}</p><p class="flag"><svg viewBox="0 0 20 20">${li('M4 2V19', '#36102a', 2.5)}${pa('M5 2H18L14 6.500L18 11H5Z', '#e0245e')}</svg>${x.bad}</p><button class="why">Wait, really?</button></div></div>`; };
    for (let i = 0; i < all.length; i++) { const id = all[i], x = DATES_ROB[id]; meet(x.fact);
      pile.innerHTML = (all[i + 1] ? card(all[i + 1], 1) : '') + card(id) + (i || D.hints.swipe ? '' : FINGER); const e = $('.prof:not(.under)'), y = $('.y', e), n = $('.n', e), fing = $(':scope>.fing', pile); if (fing) fing.style.top = '40%'; $('.why', e).onclick = () => why(x.fact);
      if (!i) said.textContent = D.hints.swipe ? 'Right then. Who’ve we got?' : 'Swipe right if you think I’d like them. Left if you don’t.';
      const yes = await live(ok => { let done = 0; const go = v => { if (done++) return; (v ? y : n).style.opacity = 1; said.textContent = v ? x.yes : x.nope; chirp('rob', 20); SFX.swish(); e.animate([{ transform: e.style.transform || 'none' }, { transform: `translateX(${v ? 140 : -140}%) rotate(${v ? 24 : -24}deg)` }], { duration: calm ? 1 : 340, fill: 'forwards', easing: 'ease-in' }).onfinish = () => ok(v); };
        drag(deck, dx => { fing?.remove(); e.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; y.style.opacity = Math.max(0, dx / 80); n.style.opacity = Math.max(0, -dx / 80); }, dx => { if (Math.abs(dx) > 70) go(dx > 0); else { e.style.transform = ''; y.style.opacity = n.style.opacity = 0; } });
        const [a, b] = deck.querySelectorAll('.yn button'); a.onclick = () => go(false); b.onclick = () => go(true); });
      D.hints.swipe = 1; if (yes) liked.push(id); }
    await wait(900); ui.innerHTML = ''; return liked; },
  // Frankie always says yes, for his own reasons. The others mostly do. Nobody ever goes home with nothing.
  async whoMatches(liked) { let extra = ''; if (!liked.length) { liked = g.spare(['frankie']); extra = 'You said no to everybody. Luckily, two of them liked Rob first.'; }
    let m = liked.filter(x => !DATES_ROB[x].no || Math.random() < .68); const need = Math.min(2, liked.length); for (const x of liked) if (m.length < need && !m.includes(x)) m.push(x); if (extra) m = liked; m = liked.filter(x => m.includes(x));
    ui.innerHTML = `<div class="sheet"><div class="body"><h2>Who liked Rob back?</h2>${extra ? `<p style="margin-bottom:12px">${extra}</p>` : ''}${liked.map((x, i) => `<div class="res ${m.includes(x) ? 'yes' : ''}" style="animation-delay:${i * .45}s">${pic(x, m.includes(x) ? 'love' : 'side')}<div><b>${DATES_ROB[x].name} ${m.includes(x) ? 'said yes!' : 'said no'}</b>${m.includes(x) ? DATES_ROB[x].tag : DATES_ROB[x].no}</div></div>`).join('')}</div><div class="foot"><button class="big">Tell Rob</button></div></div>`;
    liked.forEach((x, i) => setTimeout(() => SFX[m.includes(x) ? 'up' : 'down'](), i * 450)); await live(ok => { $('.big', ui).onclick = ok; }); ui.innerHTML = ''; return m; },
  async messages(ids, title) { fast = false; ids = ids.slice(0, 4); let at = ids[0]; const seen = {};
    return live(ok => { const show = () => { const x = DATES_ROB[at], q = seen[at]; seen[at] = 1; ui.innerHTML = `<div class="sheet"><div class="body"><h2>${title || (ids.length > 1 ? 'Rob’s got messages' : 'Rob’s got a message')}</h2><div class="faces">${ids.map(i => `<button data-i="${i}" aria-pressed="${i === at}">${pic(i, 'plain')}${DATES_ROB[i].name}</button>`).join('')}</div>${x.msg.map((t, i) => `<div class="msg" style="animation-delay:${q ? 0 : .2 + i * .6}s">${t}</div>`).join('')}<div class="msg me" style="animation-delay:${q ? 0 : .3 + x.msg.length * .6}s"><small>Rob, to you</small>${x.reply}</div></div><div class="foot"><button class="big">Set up a date with ${x.name}</button></div></div>`;
        if (!q) x.msg.forEach((_, i) => setTimeout(() => ui.contains($('.faces')) && tone(880, .08, { v: .04 }), 200 + i * 600)); ui.querySelectorAll('.faces button').forEach(b => { b.onclick = () => { at = b.dataset.i; show(); }; }); $('.big', ui).onclick = () => { ui.innerHTML = ''; SFX.up(); ok(at); }; }; show(); }); },
  async ending(end, line) { fast = false; D.ends[end] = 1; save(); SFX.magic(); const d = DATES_ROB[S.date];
    ui.innerHTML = `<div class="ending"><div class="duo"><div>${draw('rob', { mood: 'love' })}</div><div>${draw('x', { who: S.date, mood: 'love' })}</div></div><p>Rob and ${d.name}</p><h2>${ENDINGS[end].t}</h2><p class="quote">${line}</p>${endList(end)}<button class="big">See Rob’s present</button></div>`; await live(ok => { $('.big', ui).onclick = ok; }); ui.innerHTML = ''; },
  next(label) { fast = false; $('.prop')?.remove(); D.seen[sceneNo] = 1; D.scene = sceneNo + 1; D.st = S; D.snaps[sceneNo + 1] = JSON.parse(JSON.stringify(S)); save();
    ui.innerHTML = '<div class="end"><button class="big"></button></div>'; $('.big', ui).textContent = label; $('.big', ui).onclick = () => play(sceneNo + 1); }
};
const endList = now => `<div class="ends">${Object.entries(ENDINGS).map(([k, e]) => k === now ? '' : `<div class="e ${D.ends[k] ? 'got' : 'no'}"><b>${D.ends[k] ? e.t : 'An ending you haven’t seen'}</b>${D.ends[k] ? 'Found' : e.hint}</div>`).join('')}</div>`;

/* ---------- moving between scenes ---------- */
const clear = () => { run++; fast = false; hush(); ui.innerHTML = ''; over.innerHTML = ''; $('.prop')?.remove(); $('#client').hidden = true; bgNow = ''; for (const r in cast) cast[r].el.remove(); cast = {}; weather(''); };
const play = async i => { clear(); D.last = Date.now(); if (i >= ROB.length) return flight();
  sceneNo = i; S = i ? JSON.parse(JSON.stringify(D.snaps[i] || D.st)) : { spark: 45, notice: 0, gone: [] }; S.ends = D.ends; const sc = ROB[i]; set({ match: 'roof', date: 'frost', wrong: 'dusk', big: 'roof' }[sc.id], {}); await g.card(sc.when, sc.title); await sc.run(g); };

/* ---------- the flight ---------- */
const img = svg => { const i = new Image(); i.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" ')); return i; };
const mix = (a, b, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t))})`; };
const LEN = 50;
const flight = async () => { clear(); sceneNo = 4; S = D.st || {}; await g.card('Pangbourne to Cookham', 'Down the Thames, on a swift'); const r = run;
  ui.innerHTML = '<canvas id="sky" aria-label="Zip flying down the river. Drag to steer."></canvas><div class="hint"><span>Drag Zip up and down</span></div><button class="skip" hidden style="bottom:auto;top:60px">Land now</button>'; const cv = $('#sky'), x = cv.getContext('2d'); let W, H; const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = app.clientWidth; H = app.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }; size();
  ambient('wind'); call('swift', 4); const zip = img(face(bird('swift'), 'plain')), you = img(YOU()); let t = 0, last = 0, y = H * .4, ty = y, vy = 0, fed = 0, wet = 0, pause = 0, line = 0, stop = 0; const bugs = [], rain = [], pops = [], drops = []; let nb = 3, nr = 16;
  cv.onpointerdown = cv.onpointermove = v => { if (v.type === 'pointerdown' || v.buttons || v.pointerType === 'mouse') { ty = v.clientY - app.getBoundingClientRect().top - 40; $('.hint', ui)?.remove(); } }; const key = v => { if (v.key === 'ArrowUp') ty -= 60; if (v.key === 'ArrowDown') ty += 60; }; addEventListener('keydown', key); addEventListener('resize', size);
  const talk = (s, fact) => { $('.flyline')?.remove(); ui.insertAdjacentHTML('beforeend', `<div class="flyline"><span></span>${fact ? '<button class="why">Wait, really?</button>' : ''}</div>`); const e = $('.flyline'); $('span', e).textContent = s; chirp('date', s.length); if (fact) { meet(fact); $('.why', e).onclick = () => { pause = 1; why(fact, () => { pause = 0; }); }; } };
  const band = (base, amp, sp, col, f) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W + 12; i += 12) x.lineTo(i, H * base + Math.sin((i + t * sp) / f) * amp + Math.sin((i + t * sp) / f * 2.3) * amp * .4); x.lineTo(W, H); x.fill(); };
  const end = () => { if (stop++) return; removeEventListener('keydown', key); removeEventListener('resize', size); hush(); D.over = 1; save(); arrive(); };
  if (D.over) { const b = $('.skip', ui); b.hidden = false; b.onclick = end; }
  const tick = now => { if (r !== run || stop) { removeEventListener('keydown', key); return; } const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!pause && !document.hidden) t += dt; const k = pause ? 0 : dt, p = t / LEN; if (p >= 1) return end();
    const s = x.createLinearGradient(0, 0, 0, H * .7), q = Math.min(1, p * 1.05); s.addColorStop(0, mix('#58b7e6', '#5a3f94', q)); s.addColorStop(1, mix('#fff0c4', '#ff9a86', q)); x.fillStyle = s; x.fillRect(0, 0, W, H);
    x.fillStyle = mix('#fff8d0', '#ffe39a', q); x.beginPath(); x.arc(W * .74, H * (.16 + .34 * p), 34, 0, 7); x.fill();
    x.fillStyle = mix('#ffffff', '#f2a7b4', q); for (let i = 0; i < 5; i++) { const cx = W + 90 - ((t * (18 + i * 5) + i * 137) % (W + 200)), cy = H * (.1 + (i * 37 % 26) / 100); [[0, 0, 40, 13], [-13, -10, 18, 15], [14, -8, 16, 12]].forEach(e => { x.beginPath(); x.ellipse(cx + e[0], cy + e[1], e[2], e[3], 0, 0, 7); x.fill(); }); }
    band(.6, 24, 26, mix('#a9d59a', '#7a5a94', q), 120); band(.67, 14, 50, mix('#8cc474', '#5f5a86', q), 90);
    // villages along the bank
    for (let i = 0; i < 40; i++) { const hx = i * 130 + (i * 71 % 60) - t * 90 + 20; if (hx < -60 || hx > W + 60) continue; const hy = H * .725 + (i * 13 % 9), w = 26 + i * 17 % 14; x.fillStyle = mix('#fff0e2', '#8a5a80', q); x.fillRect(hx, hy - 24, w, 30); x.fillStyle = mix('#c94f68', '#4b2a5c', q); x.beginPath(); x.moveTo(hx - 5, hy - 24); x.lineTo(hx + w / 2, hy - 44); x.lineTo(hx + w + 5, hy - 24); x.fill(); x.fillStyle = q > .55 ? '#ffd76a' : '#9fd3e6'; x.fillRect(hx + 6, hy - 17, 6, 8); }
    band(.73, 5, 90, mix('#6fae55', '#4a4a72', q), 70); band(.8, 6, 130, mix('#4aa9c4', '#e08a9a', q), 100); x.strokeStyle = '#ffffff80'; x.lineWidth = 3; x.lineCap = 'round'; for (let i = 0; i < 9; i++) { const lx = W + 40 - ((t * 150 + i * 97) % (W + 120)); x.beginPath(); x.moveTo(lx, H * (.835 + i * 29 % 11 / 100)); x.lineTo(lx + 34, H * (.835 + i * 29 % 11 / 100)); x.stroke(); }
    band(.955, 7, 190, mix('#4f9a4a', '#33335e', q), 60);
    for (const [at, n] of FLYBY) { const sx = W * .5 + (at - t) * 90; if (sx < -100 || sx > W + 100) continue; x.font = '700 17px DynaPuff,sans-serif'; const w = x.measureText(n).width + 26; x.fillStyle = '#6b4632'; x.fillRect(sx - 3, H * .64, 6, H * .09); x.fillStyle = '#fffaf3'; x.beginPath(); x.roundRect(sx - w / 2, H * .6, w, 32, 9); x.fill(); x.fillStyle = '#36102a'; x.textAlign = 'center'; x.fillText(n, sx, H * .6 + 22); }
    if (t > nb && t < LEN - 5) { nb = t + 1.7; bugs.push({ x: W + 40, y: H * (.16 + Math.random() * .42) }); } if (t > nr && t < LEN - 9) { nr = t + 4.2; rain.push({ x: W + 90, y: H * (.12 + Math.random() * .3) }); }
    vy += ((ty - y) * 9 - vy * 6) * k; y = Math.max(70, Math.min(H * .7, y + vy * k)); ty = Math.max(50, Math.min(H * .7, ty)); const zx = W * .32;
    for (const c of rain) { c.x -= 150 * k; x.strokeStyle = '#cfe4f2'; x.lineWidth = 2.5; for (let i = 0; i < 9; i++) { const ry = (t * 330 + i * 47) % 150; x.beginPath(); x.moveTo(c.x - 40 + i * 10, c.y + 14 + ry); x.lineTo(c.x - 44 + i * 10, c.y + 28 + ry); x.stroke(); } x.fillStyle = mix('#6f83a0', '#4b3f70', q); [[0, 0, 56, 20], [-20, -16, 26, 22], [20, -13, 24, 20]].forEach(e => { x.beginPath(); x.ellipse(c.x + e[0], c.y + e[1], e[2], e[3], 0, 0, 7); x.fill(); }); if (Math.abs(c.x - zx) < 60 && y > c.y - 40 && y < c.y + 170 && wet <= 0) { wet = 1.5; tone(500, .3, { to: 200 }); if (!c.said) { c.said = 1; talk(['WET! WET! WET!', 'I’m a bird, not a DUCK!', 'My hair! I’d just done it!'][rain.indexOf(c) % 3]); } } }
    for (const b of bugs) { b.x -= 170 * k; if (b.gone) continue; x.fillStyle = '#36102a'; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(b.x + Math.sin(t * 7 + i * 2.1) * (8 + i % 4 * 5), b.y + Math.cos(t * 6 + i * 1.7) * (7 + i % 3 * 5), 2.3, 0, 7); x.fill(); } if (Math.hypot(b.x - zx - 40, b.y - y) < 48) { b.gone = 1; fed++; SFX.gulp(); pops.push({ x: b.x, y: b.y, t: 1, s: ['Gulp!', 'Yum!', 'Crunchy!', 'Mmf!'][fed % 4] }); } }
    wet -= k; if (wet > 0 && Math.random() < .5) drops.push({ x: zx - 20 + Math.random() * 60, y: y + 20, v: 60 }); x.fillStyle = '#7cc7ea'; for (const d of drops) { d.v += 700 * k; d.y += d.v * k; d.x -= 60 * k; x.beginPath(); x.ellipse(d.x, d.y, 3, 5, 0, 0, 7); x.fill(); }
    const Z = Math.min(150, W * .38); x.save(); x.translate(zx, y); x.rotate(Math.max(-.4, Math.min(.4, vy / 700)) + (wet > 0 ? Math.sin(t * 40) * .12 : 0)); const flap = 1 - .1 * (Math.sin(t * 22) > 0 ? 1 : 0); if (fed) { x.fillStyle = '#e5dcd3'; x.beginPath(); x.arc(Z * .22, Z * .13, Math.min(18, 5 + fed * .9), 0, 7); x.fill(); } x.save(); x.scale(1, flap); x.drawImage(zip, -Z / 2, -Z / 2, Z, Z); x.restore(); x.drawImage(you, -Z * .2, -Z * .44, Z * .46, Z * .46); x.restore();
    x.font = '700 22px DynaPuff,sans-serif'; x.textAlign = 'center'; for (const o of pops) { o.t -= k; if (o.t > 0) { x.globalAlpha = Math.min(1, o.t * 2); x.lineWidth = 6; x.strokeStyle = '#36102a'; x.fillStyle = '#fff'; x.strokeText(o.s, o.x, o.y - (1 - o.t) * 50); x.fillText(o.s, o.x, o.y - (1 - o.t) * 50); x.globalAlpha = 1; } }
    if (line < FLIGHT.length && t > FLIGHT[line][0]) { talk(FLIGHT[line][1], FLIGHT[line][2]); if (line > 0) $('.hint', ui)?.remove(); line++; }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
const arrive = async () => { clear(); sceneNo = 5; await ARRIVE(g); fast = false; D.scene = 5; save(); ui.innerHTML = '<div class="sheet"><div class="body"></div></div>'; const missing = Object.keys(ENDINGS).filter(k => !D.ends[k]).length;
  $('.body', ui).innerHTML = `<h2>To be continued...</h2><p>That’s the end of the test. Greta’s story comes next, if you like this one.</p><h3>Rob’s endings</h3>${endList()}<div style="margin-top:18px"><button class="big" id="again">${missing ? 'Find another ending for Rob' : 'Play Rob’s story again'}</button></div><h3>Your Bird Book</h3><p style="margin-bottom:12px">You’ve picked up ${D.book.length} true facts along the way.</p><button class="big" id="bk">Open the Bird Book</button>`; $('#again').onclick = scenes; $('#bk').onclick = book; };

/* ---------- menu, book, messages ---------- */
const sheet = html => { over.innerHTML = `<div class="sheet"><div class="body">${html}</div><div class="foot"><button class="big">Close</button></div></div>`; $('.foot .big', over).onclick = () => { callA && callA.pause(); over.innerHTML = ''; }; };
const book = () => { const by = {}; D.book.forEach(k => (by[FACTS[k].bird] = by[FACTS[k].bird] || []).push(FACTS[k])); sheet(`<h2>Bird Book</h2>${D.book.length ? '' : '<p>It’s empty for now. Every true fact you hear will be saved here.</p>'}${Object.keys(by).map(b => `<section class="bk"><header>${bird(b)}<h3>${NAME[b]}</h3>${CALLING.includes(b) ? `<button class="quiet" data-c="${b}">Hear it</button>` : ''}</header>${by[b].map(f => `<p>${f.text}</p>`).join('')}</section>`).join('')}`); over.querySelectorAll('[data-c]').forEach(b => { b.onclick = () => call(b.dataset.c); }); };
const scenes = () => { sheet(`<h2>Rob’s story</h2><p style="margin-bottom:12px">Start from any scene you’ve seen. Different choices lead to different endings.</p><div class="scn">${ROB.map((s, i) => `<button data-n="${i}" ${i && !D.snaps[i] ? 'disabled' : ''}>${s.title}<small>${D.seen[i] ? 'Play again' : i && !D.snaps[i] ? 'Not yet' : 'Play'}</small></button>`).join('')}<button data-n="4" ${D.snaps[4] ? '' : 'disabled'}>The flight to Cookham<small>${D.over ? 'Play again' : D.snaps[4] ? 'Play' : 'Not yet'}</small></button></div><h3>Endings</h3>${endList()}`); over.querySelectorAll('[data-n]').forEach(b => { b.onclick = () => { const n = +b.dataset.n; if (n === 4) D.st = D.snaps[4]; play(n); }; }); };
const home = () => { clear(); set('roof', { peg: { x: 70, mood: 'happy' }, you: { x: 28 } }); const on = D.scene > 0 || D.snaps.length > 1, n = D.scene, label = !on ? 'Meet your first client' : n < 4 ? ['Meet Rob', 'Go to Rob’s date', 'See who’s in the hedge', 'Say something to Peg'][n] : n === 4 ? 'Jump on Zip’s back' : 'Find another ending for Rob';
  const g0 = GOSSIP[D.gossip % GOSSIP.length]; ui.innerHTML = `<div class="home"><div><h1>Wingman</h1><p class="tag">You find love for birds.<br>It rarely goes well.</p>${on && D.ping && g0 ? `<button class="ping">${pic(g0.who)}<span><b>${NAME[g0.who]} sent you gossip</b>${g0.t}</span></button>` : ''}</div><div class="foot"><button class="big">${label}</button><div class="links"><button id="hb">Bird Book</button><button id="hs">Scenes</button></div></div></div>`;
  $('.home .foot .big').onclick = () => { ac(); n > 4 ? scenes() : play(n); }; $('#hb').onclick = book; $('#hs').onclick = scenes; if ($('.ping')) $('.ping').onclick = () => why(g0.fact); };
const muteIcon = () => { $('#mute').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.500V14.500H8L13 19V5L8 9.500Z"/>${D.mute ? '<path d="M17 9.500L22 14.500M22 9.500L17 14.500"/>' : '<path d="M17 9Q19.500 12 17 15M19.500 6.500Q24 12 19.500 17.500"/>'}</svg>`; $('#mute').setAttribute('aria-label', D.mute ? 'Turn sound on' : 'Turn sound off'); };
$('#mute').onclick = () => { D.mute = D.mute ? 0 : 1; save(); muteIcon(); if (D.mute) { hush(); callA && callA.pause(); AC && AC.suspend(); } else ac(); };
$('#menu').onclick = home;
document.addEventListener('visibilitychange', () => { if (document.hidden) { callA && callA.pause(); AC && AC.suspend(); } else if (!D.mute && AC) AC.resume(); });
// A new bit of gossip each time you come back after a break.
if (D.last && Date.now() - D.last > 20 * 60e3) { D.gossip++; D.ping = 1; D.last = Date.now(); save(); }
new ResizeObserver(() => app.style.setProperty('--top', $('#top').offsetHeight + 16 + 'px')).observe($('#top')); fit(); muteIcon(); home();
}
