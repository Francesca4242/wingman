if (!APP.frame()) {
const $ = s => document.querySelector(s), view = $('#view');
const KEY = 'wingman-v1', GOAL = 9;
const BY = Object.fromEntries(BIRDS.map(b => [b.id, b]));
const CASES = BIRDS.flatMap(b => b.cases.map((c, i) => Object.assign(c, { id: b.id + '-' + c.k, bird: b, n: i })));
const CASE = Object.fromEntries(CASES.map(c => [c.id, c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const any = a => a[Math.random() * a.length | 0];
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
// "European robin" keeps its capital, "Barn owl" becomes "barn owl" in the middle of a sentence.
const low = t => /^(European|Eurasian|Atlantic|Laysan|Adélie|Arctic|Namaqua|African|Humboldt|Magellanic|Galápagos|Fiordland|Snares|Brandt|Cape|Japanese|Manx|Andean)/.test(t) ? t : t[0].toLowerCase() + t.slice(1);
const s = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const heart = (f = '#e0245e') => `<svg class="heart" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 35C4 24 0 16 2 9C5 0 16 0 20 8C24 0 35 0 38 9C40 16 36 24 20 35Z" fill="${f}"/></svg>`;
const SEED = '<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C22 12 24 22 19 28C15 32 9 32 5 28C0 22 2 12 12 1Z" fill="#ffd23a"/><path d="M12 7V25M7 14V24M17 14V24" stroke="#a86a00" stroke-width="2" stroke-linecap="round"/></svg>';

/* ---------- saved progress ---------- */
const FRESH = { solved: {}, gold: {}, streak: 0, best: 0, sound: true, self: '', name: '', seeds: 0, hats: [], hat: '', letters: 0, stamps: {}, seen: {}, day: '', days: 0, eggs: 0, cards: [], speed: 0, matches: 0, ears: 0, tops: {}, stars: {}, q: { help: 0, quiz: 0, swipe: 0, done: false }, at: 'village', club: {} };
let S = structuredClone(FRESH);
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
if (!S.club) S.club = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const count = o => CASES.filter(c => o[c.id]).length;
const got = b => b.cases.filter(c => S.solved[c.id]).length;
const next = b => b.cases.find(c => !S.solved[c.id]);
// Once you've been somewhere it stays open, even if the map changes later.
const isOpen = p => count(S.solved) >= p.need || !!S.seen[p.id];
BIRDS.forEach(b => { if (got(b)) S.seen[b.place] = 1; }); // some birds have moved to new places
const at = id => BIRDS.filter(b => b.place === id);
const met = () => BIRDS.filter(b => got(b) || isOpen(PLACES.find(p => p.id === b.place)));
const rank = () => { const n = count(S.solved); let i = RANKS.length - 1; while (RANKS[i][0] > n) i--; return i; };
const self = () => SELVES.find(x => x.id === S.self) || SELVES[0];
const you = (cls = '') => hero(self().c, S.hat, cls);
const plume = c => feather(...c.bird.c, c.n, S.gold[c.id]);
const unread = () => LETTERS[S.letters] && count(S.solved) >= LETTERS[S.letters][0];
// How a bird looks when it asks for help. Mandy is a female, and Muffin starts in his winter outfit.
const look = c => c.look || (c.bird.id === 'mandarin' ? 'f' : '');
const mateOf = b => ['harrier', 'bowerbird', 'kingfisher', 'manakin', 'lyrebird'].includes(b.id) ? 'f' : '';

const QUESTS = [['help', 3, 'Help 3 new clients'], ['quiz', 3, 'Remember 3 facts in the quiz'], ['swipe', 9, 'Make 9 matches']];
function newDay() {
  const d = new Date(), t = [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
  if (S.day === t) return;
  S.day = t; S.days++; S.eggs++; S.q = { help: 0, quiz: 0, swipe: 0, done: false }; save();
}
function quest(k, n) {
  S.q[k] = (S.q[k] || 0) + n;
  if (!S.q.done && QUESTS.every(q => S.q[q[0]] >= q[1])) { S.q.done = true; S.eggs++; S.seeds += 50; loot.push({ art: egg('#ffd0dc', '#e0245e', 5), h: 'Quests complete!', p: 'You did all of today’s quests. Here are 50 seeds and a bonus egg to hatch.' }); }
}

/* ---------- sound: little synthesised chirps ---------- */
let ac;
function chirp(notes, len = .09, type = 'sine') {
  if (!S.sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * len;
      o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.25, t + len);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
    });
  } catch (e) {}
}
// Real bird calls. Tap a play button to hear one, tap again to stop.
const player = new Audio(); player.preload = 'none';
const WAVE = '<svg viewBox="0 0 90 30" class="wave" aria-hidden="true"><path d="M4 12V18M13 7V23M22 10V20M31 3V27M40 9V21M49 1V29M58 8V22M67 5V25M76 11V19M85 13V17" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
const callBtn = (b, t, cls = '', n = 1) => CALLS[b] ? `<button class="call ${cls}" data-call="${b}${n}"><i class="tri"></i>${t}</button>` : '';
const hush = () => { player.pause(); document.querySelectorAll('.playing').forEach(x => x.classList.remove('playing')); };
function sing(f, el) {
  const same = el && el.classList.contains('playing'); hush(); if (same) return;
  player.src = `calls/${f}.mp3`; if (el) el.classList.add('playing');
  const p = player.play(); if (p) p.catch(x => { hush(); if (el && x.name !== 'AbortError' && x.name !== 'NotAllowedError') el.lastChild.textContent = ' No sound, check your connection'; });
}
player.onended = hush;
const good = (n = 0) => chirp([1200 + n * 90, 1600 + n * 90]), bad = () => chirp([320, 230], .15, 'triangle'), yay = () => chirp([1000, 1300, 1600, 2100, 1700, 2300]);
function burst(n = 16, x = innerWidth / 2, y = innerHeight * .3) {
  $('#fx').insertAdjacentHTML('beforeend', Array.from({ length: n }, () => heart(any(['#e0245e', '#ff6f91', '#ffd23a', '#fff'])).replace('class="heart"', `style="left:${x - 13}px;top:${y}px;--x:${Math.random() * 340 - 170}px;--y:${Math.random() * 300 - 190}px;--r:${Math.random() * 200 - 100}deg;--s:${.5 + Math.random()}"`)).join(''));
  setTimeout(() => { $('#fx').replaceChildren(); }, 1200);
}

// Big words that pop up and float away.
function pop(t) { $('#fx').insertAdjacentHTML('beforeend', `<div class="shout">${t}</div>`); chirp([800, 1000, 1200, 1600], .06); }

/* ---------- shell ---------- */
const TAB = {
  map: '<path d="M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21ZM9 3V18M15 6V21"/>',
  games: '<path d="M12 21C5 16 2 12 2 8C2 3 9 2 12 7C15 2 22 3 22 8C22 12 19 16 12 21Z"/>',
  book: '<path d="M12 6C9 4 6 4 3 5V19C6 18 9 18 12 20C15 18 18 18 21 19V5C18 4 15 4 12 6ZM12 6V20"/>',
  album: '<path d="M5 21C5 12 9 5 20 3C21 13 15 18 8 18M5 21L14 10"/>',
  you: '<path d="M4 15C4 9 8 5 13 5C16 5 18 7 18 9L22 11L18 12C18 17 14 20 10 20C6 20 4 18 4 15ZM14 9V9.1"/>'
};
let tab = '', timers = [], loot = [], goBack = null;
const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
const stop = () => { timers.forEach(clearTimeout); timers = []; };
const say = t => { $('#live').textContent = t; };
const mode = (inside, back) => { document.body.classList.toggle('in', !!inside); document.body.classList.toggle('bare', tab === 'start'); goBack = back || null; $('#back').hidden = !back; };
function show(html, t, inside, back) {
  stop(); hush(); view.onkeydown = null; tab = t; mode(inside, back); view.innerHTML = html; view.scrollTop = 0; view.focus({ preventScroll: true });
  view.querySelectorAll('.idle').forEach(b => { b.style.animationDelay = -Math.random() * 3.6 + 's'; b.querySelectorAll('.eye').forEach(e => { e.style.animationDelay = b.style.animationDelay; }); });
  shell();
}
let shown = {};
function shell() {
  const n = count(S.solved), v = [[heart('#ff6f91'), S.matches, 'Matches made'], [feather('#ff8a5c', '#ffd23a', 0), n, 'Feathers'], [SEED, S.seeds, 'Seeds']];
  $('#stats').innerHTML = S.self ? v.map(([i, x, l]) => `<span class="${shown[l] < x ? 'bump' : ''}" aria-label="${l}: ${x}">${i}${x}</span>`).join('') : '';
  v.forEach(([, x, l]) => { shown[l] = x; });
  $('#tabs').hidden = !S.self;
  const play = S.eggs, cards = unread() ? 1 : 0;
  $('#tabs').innerHTML = [['map', 'Map'], ['games', 'Games' + (play ? `</span><b>${play}</b><span>` : '')], ['book', 'Book'], ['album', 'Album' + (cards ? '</span><b>1</b><span>' : '')], ['you', 'You']].map(([k, l]) => `<button data-go="${k}"${tab === k || k === 'map' && tab === 'place' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${TAB[k]}</svg><span>${l}</span></button>`).join('');
}

/* ---------- start: what the game is, then choose who you are ---------- */
const appBtn = () => APP.can() ? '<button class="quiet" data-go="install">Install the app</button>' : '';
const appBar = () => APP.can() && count(S.solved) && !S.noapp ? '<div class="getapp"><img src="icons/icon-192.png" alt=""><span><b>Get the Wingman app</b>Free, and works offline</span><button class="get" data-go="install">Install</button><button class="shut" data-go="noapp" aria-label="Not now">✕</button></div>' : '';
const noapp = () => { S.noapp = 1; save(); map(); };
async function install(e) { const t = await APP.install(); if (t) { const o = document.createElement('div'); o.className = 'over fixed'; o.innerHTML = `<div class="sheet"><h2>Get the app</h2><p>${t}</p><p>Then open Wingman from its own icon. It fills the whole screen and works offline.</p><button class="main">Got it</button></div>`; document.body.append(o); o.onclick = () => o.remove(); } }
// The opening story: one picture and one idea per screen.
const TALE = [
  { at: 'village', art: () => `${bird('pigeon', '', 'big idle')}${heart()}${bird('pigeon', 'm', 'big mate')}`, h: 'Meet Peg and Percy', p: 'Two pigeons, madly in love. Everyone in the village was sick of hearing about it.' },
  { at: 'village', art: () => `${bird('pigeon', '', 'big sad')}<span class="away">${bird('pigeon', 'm')}${thing('letter')}</span>`, h: 'Then Percy got lost', p: 'He popped out to deliver one love letter. That was three years ago.' },
  { at: 'village', art: () => `${bird('barnowl', '', 'big idle')}<span class="broken">${heart('#45102f')}<i>?</i></span>${bird('robin', '', 'mate small')}`, h: 'So Peg became a matchmaker', p: 'If she can’t find her own love, she’ll find it for everyone else. Sadly, she’s terrible at it.' },
  { at: 'village', art: () => `${bird('pigeon', '', 'big idle')}<span class="reward-row">${feather('#e8702f', '#8a5a34', 0)}${feather('#262b38', '#f5812a', 1)}${feather('#1f8fd0', '#f5812a', 2)}</span>`, h: 'She needs you', p: 'Learn what real birds want and find them love. Every bird you help knows a bit more about where Percy went.' }
];
function intro(done = start) {
  let n = 0;
  const page = () => {
    const t = TALE[n];
    show(`<section class="tale" data-place="${t.at}"><div class="pic">${scene(t.at)}<div class="cast">${t.art()}</div></div><button class="skip" id="skip">Skip</button><div class="words"><div class="dots" aria-label="Screen ${n + 1} of 4">${TALE.map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div><h2>${t.h}</h2><p>${t.p}</p><button class="main" id="on">${n < 3 ? 'Next' : done === start ? 'I’ll help!' : 'The end'}</button></div></section>`, 'start', true);
    say(`${t.h}. ${t.p}`);
    view.querySelector('.tale').onclick = e => { if (e.target.closest('#skip')) return done(); good(n * 2); if (++n < 4) page(); else done(); };
  };
  page();
}
function howTo() {
  show(`<section class="loot intro"><div class="duo">${bird('robin', '', 'idle')}${heart()}${bird('robin', '', 'mate')}</div><h2>How to play</h2>
    <ol class="how"><li>${bird('jackdaw', '', 'idle')}<span><b>Meet a lonely bird</b>Everyone wants something different</span></li><li>${heart()}<span><b>Find them a match</b>Swipe, plan dates and crack mystery texts</span></li><li>${feather('#262b38', '#f5812a', 0)}<span><b>Follow Percy’s trail</b>Win feathers to reach the next stop</span></li></ol>
    <button class="main" id="on">Got it</button></section>`, 'start', true);
  $('#on').onclick = () => { good(); youPage(); };
}
function start() {
  let pick = '';
  show(`<section class="loot" style="justify-content:flex-start"><div class="art" style="margin:0">${bird('pigeon', '', 'idle').replace('<svg', '<svg style="width:min(92px,13vh)"')}</div><h2>You’re hired!</h2><p style="margin:2px 0 0">“So, who’s my new wingman?”</p>
    <div class="selves">${SELVES.map(x => `<button class="self" data-self="${x.id}" aria-pressed="false">${hero(x.c, '')}<span><b>${x.name}</b>${x.power}</span></button>`).join('')}</div>
    <label class="name" for="name">Your name <input id="name" maxlength="12" autocomplete="off" placeholder="Wingman"></label><button class="main" id="go" hidden>Let’s go!</button></section>`, 'start', true);
  view.querySelector('.selves').onclick = e => { const b = e.target.closest('.self'); if (!b) return; pick = b.dataset.self; good(); view.querySelectorAll('.self').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#go').hidden = false; $('#go').scrollIntoView({ block: 'nearest' }); };
  $('#go').onclick = () => { S.self = pick; S.name = $('#name').value.trim() || 'Wingman'; newDay(); S.seen.village = 1; save(); yay(); burst(); count(S.solved) ? map() : play(pathOf('village')[0].id); };
}

/* ---------- map ---------- */
function map() {
  if (!S.self) return intro();
  newDay();
  const n = count(S.solved), L = LETTERS[S.letters], from = S.letters ? LETTERS[S.letters - 1][0] : 0;
  const peg = unread() ? `<button class="peg new" data-go="letter">${thing('letter')}<div><b>A letter from Percy!</b>Tap to open it</div></button>`
    : L ? `<div class="peg">${bird('pigeon', '', 'idle')}<div><b>${n ? `${s(L[0] - n, 'more feather')} until we hear from Percy` : `Birds in the Village need you, ${esc(S.name)}!`}</b><div class="bar"><i style="width:${Math.max(3, (n - from) / (L[0] - from) * 100)}%"></i></div></div></div>`
      : `<div class="peg">${bird('pigeon', '', 'idle')}${bird('pigeon', 'm', 'idle')}<div><b>Percy’s home! ${count(S.gold)} of ${CASES.length} feathers are gold.</b>Can you turn them all?</div></div>`;
  const near = PLACES.filter((p, i) => !i || isOpen(p) || isOpen(PLACES[i - 1])), more = PLACES.length - near.length;
  show(`<section class="map">${peg}${appBar()}${near.map((p, i) => {
    const open = isOpen(p), bs = at(p.id), h = bs.reduce((a, b) => a + got(b), 0), all = bs.length * 5;
    return `<button class="land${open ? '' : ' shut'}" data-place="${p.id}" ${open ? `data-travel="${p.id}"` : 'aria-disabled="true"'}>${scene(p.id, 'YMid')}<span class="label"><em>${open ? `Stop ${i + 1}` : 'Next stop'}</em><h3>${p.name}</h3><small>${open ? h === all ? '<span class="stamp">Everyone’s in love!</span>' : `${h} of ${all} feathers` : `${s(p.need - n, 'more feather')} to go`}</small>${open ? `<span class="bar" style="display:block"><i style="width:${h / all * 100}%"></i></span>` : ''}</span><span class="crowd">${bs.slice(0, 3).map(b => bird(b.id, '', open ? 'idle' : '')).join('')}${S.at === p.id ? you('idle') : ''}</span>${!n && open ? '<span class="here">Start here</span>' : ''}</button>`;
  }).join('')}${more ? `<div class="fog"><b>${s(more, 'more stop')} on Percy’s trail</b>Where did he go next?</div>` : ''}</section>`, 'map');
  const here = view.querySelector(`[data-travel="${S.at}"]`); if (here && !unread()) view.scrollTop = here.offsetTop - view.clientHeight * .3;
}
function travel(id) {
  if (S.at === id && S.seen[id]) return place(id);
  S.at = id; save(); chirp([700, 900, 1100, 1300, 1500], .1);
  $('#fx').innerHTML = `<div class="fly" style="position:absolute">${you()}</div>`;
  mode(true); later(() => { $('#fx').replaceChildren(); place(id); }, 850);
}

/* ---------- a place: a winding path of levels, from the bottom up ---------- */
const pathOf = id => [0, 1, 2, 3, 4].flatMap(n => at(id).map(b => b.cases[n]));
// Every fifth level on a path has a present waiting.
const gifted = c => pathOf(c.bird.place).indexOf(c) % 5 === 4;
const nextOn = id => pathOf(id).find(c => !S.solved[c.id]);
function place(id) {
  const p = PLACES.find(x => x.id === id); S.seen[id] = 1; S.at = id; save();
  const l = pathOf(id), c = nextOn(id), GAP = 96, H = l.length * GAP + 190, X = i => 50 + Math.sin(i * 1.05) * 29, Y = i => H - 120 - i * GAP;
  const line = l.map((_, i) => i ? `C${X(i - 1)} ${Y(i - 1) - 48} ${X(i)} ${Y(i) + 48} ${X(i)} ${Y(i)}` : `M${X(0)} ${Y(0)}`).join('');
  show(`<section class="place" data-place="${id}"><div class="back">${scene(id)}</div><div class="sign"><h2>${p.name}</h2><p>${c ? p.hi : 'Everyone here is in love!'}</p></div>
    <div class="path" style="height:${H}px"><svg class="trail" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${line}"/><path class="dash" d="${line}"/></svg>${l.map((x, i) => {
      const ok = S.solved[x.id], now = x === c, b = x.bird;
      return `<div class="stop${ok ? ' ok' : now ? ' now' : ''}" style="left:${X(i)}%;top:${Y(i)}px">${ok || now ? `<button class="node" data-case="${x.id}" aria-label="Level ${i + 1}, ${b.name}: ${x.say}">` : '<span class="node">'}${bird(b.id, look(x), now ? 'idle' : '')}<b>${i + 1}</b>${ok || now ? '</button>' : '</span>'}${ok ? starRow(S.stars[x.id] || 0) : gifted(x) ? `<span class="box">${thing('gift')}</span>` : ''}${now ? `<span class="me-here">${you('idle')}</span>` : ''}</div>`;
    }).join('')}</div>${c ? `<div class="go"><button class="main" data-case="${c.id}">${l.indexOf(c) ? `Next client: ${c.bird.name}` : `Help ${c.bird.name} find love`}<small>${MODES[modeOf(c)]}</small></button></div>` : ''}</section>`, 'place', false, map);
  const n = view.querySelector('.stop.now'); if (n) view.scrollTop = n.offsetTop + n.parentNode.offsetTop - view.clientHeight * .55;
}

/* ---------- playing a chapter ---------- */
let cur, clean, slips, misses = 0;
const STAR = on => `<svg class="star5${on ? '' : ' off'}" viewBox="0 0 40 38" aria-hidden="true"><path d="M20 1L26 13L39 15L30 24L32 37L20 31L8 37L10 24L1 15L14 13Z" fill="#ffc526" stroke="#e09a00" stroke-width="2" stroke-linejoin="round"/></svg>`;
const starRow = n => `<span class="stars" role="img" aria-label="${n} of 3 stars">${[1, 2, 3].map(i => STAR(i <= n)).join('')}</span>`;
const starSum = () => CASES.reduce((a, c) => a + (S.stars[c.id] || 0), 0);
const NAMES = shuffle('Alex Billie Charlie Dani Eddie Frankie George Harley Indy Jamie Kit Lou Max Nicky Ollie Pip Quinn Robbie Sam Toni Val Wes Ziggy Bertie Ash Casey Drew Jules Kim Morgan Remy Sandy Teddy Vic Winnie Jo Lee Mo Ray Sky'.split(' '));
const KIN = ['', 'cousin', 'best friend', 'neighbour', 'old schoolmate'];
const an = t => (/^(?!eu)[aeiou]/i.test(t) ? 'an ' : 'a ') + t;
const line = x => x.replace('~', '');
const mateArt = (b, cls = '') => bird(b.id, b.id === 'mandarin' ? '' : mateOf(b), cls);
// Who turns up. Some have a photo, some are blind dates, and catfish have the right photo with somebody else's life story.
function dealFor(c, p, n) {
  const b = c.bird, own = shuffle(BIOS[b.id]), others = nearby(b);
  const bad = n || p ? 3 + (p > 1) + (n > 2) : 2, fakes = [0, 2, 0, 1, 2][n], blind = [0, 0, 1, .4, .5][n];
  const deck = own.slice(0, 3).map(t => ({ ok: true, art: b, from: b, t }));
  others.slice(0, bad).forEach((o, i) => { const fake = i < fakes, l = shuffle(BIOS[o.id].filter(t => t[0] !== '~')); deck.push({ ok: false, art: fake ? b : o, from: o, t: l[0], fake }); });
  deck.forEach(d => { d.blind = !d.fake && Math.random() < blind; });
  // Some blind dates send a voice note instead: two at most from other birds, and one from the right bird.
  if (blind) { const v = d => d.blind && CALLS[d.from.id]; [deck.find(d => d.ok && v(d)), ...deck.filter(d => !d.ok && v(d)).slice(0, 2)].forEach(d => { if (d && CALLS[b.id]) d.voice = d.from.id + (d.ok ? CALLS[b.id].by.length : 1); }); }
  let out = shuffle(deck); if (!count(S.solved)) out = [...out.filter(d => d.ok).slice(0, 1), ...out.filter(d => !d.ok).slice(0, 1), ...shuffle([...out.filter(d => d.ok).slice(1), ...out.filter(d => !d.ok).slice(1)])];
  return { deck: out, spare: own.slice(3).map(t => ({ ok: true, art: b, from: b, t })) };
}
/* ---------- the different ways to find a match ---------- */
const MODES = { swipe: 'Swipe', plan: 'Plan the date', texts: 'Mystery texts', couples: 'Party pairs', flip: 'Flip and match' };
const MIX = ['swipe', 'plan', 'couples', 'swipe', 'texts', 'flip'];
// Each level in a place is a different kind from the one before it.
const modeOf = c => MIX[pathOf(c.bird.place).indexOf(c) % MIX.length];
const styleOf = c => { const k = pathOf(c.bird.place).filter(x => modeOf(x) === 'swipe').indexOf(c); return k < 1 ? 0 : [2, 1, 3, 4][(k - 1) % 4]; };
// Birds you could have met by now, with neighbours first, so nobody from the other side of the world turns up early.
const nearby = b => { const p = PLACES.findIndex(x => x.id === b.place), l = shuffle(BIRDS.filter(x => x !== b && PLACES.findIndex(y => y.id === x.place) <= p)); return [...l.filter(x => x.place === b.place), ...l.filter(x => x.place !== b.place)]; };
const kindOf = b => { const w = low(b.species).split(' ').pop(); return (w === 'penguin' ? low(b.species) + 's' : w === 'booby' ? 'boobies' : w === 'albatross' ? 'albatrosses' : /kākāpō|grouse/.test(w) ? w : w === 'ostrich' ? 'ostriches' : w + 's'); };
const quote = b => line(any(BIOS[b.id].filter(t => t[0] !== '~')));
const toast = (t, ok) => { view.querySelector('.toast')?.remove(); const n = document.createElement('p'); n.className = 'toast' + (ok ? ' yes' : ''); n.textContent = t; view.querySelector('.swipe,.round')?.append(n); say(t); later(() => n.remove(), 1900); };
const ROUND = {
  // Three questions about one bird. The invitation fills in as you go.
  plan(b, near, ev) {
    const Q = ['Where shall we go?', 'What’s for dinner?', 'What’s the big romantic move?'], H = ['Where', 'Dinner', 'Big move']; let k = 0;
    ev.open(b, `Plan a date that ${an(low(b.species))} would love`, `<div class="invite"><h3>You’re invited!</h3>${H.map(h => `<p><b>${h}</b><span>…</span></p>`).join('')}</div><h2 id="ask"></h2><div class="opts" id="opts"></div>`);
    const ask = () => {
      const g = DATES[b.id][k][1].split(' '), used = new Set(), bad = [...near, ...shuffle(BIRDS)].filter(x => { const y = DATES[x.id][k][1].split(' '); if (x === b || y.some(z => g.includes(z) || used.has(z))) return false; y.forEach(z => used.add(z)); return true; }).slice(0, 2);
      $('#ask').textContent = Q[k]; $('#opts').innerHTML = shuffle([b, ...bad]).map(x => `<button class="opt" data-b="${x.id}">${DATES[x.id][k][0]}</button>`).join('');
      $('#opts').querySelectorAll('.opt').forEach(o => { o.ok = o.dataset.b === b.id; });
      let busy = false; $('#opts').onclick = e => {
        const o = e.target.closest('.opt'); if (!o || o.disabled || busy) return;
        if (!o.ok) { o.disabled = true; o.classList.add('why'); o.textContent = `No, that’s one for ${an(low(BY[o.dataset.b].species))}`; say(o.textContent); return ev.miss(); }
        busy = true; o.classList.add('right'); const p = view.querySelectorAll('.invite p')[k]; p.classList.add('on'); p.lastChild.textContent = DATES[b.id][k][0]; ev.hit(k); k++; later(k < 3 ? ask : ev.done, 750);
      };
    };
    ask();
  },
  // Texts from unknown numbers. Work out which bird sent each one.
  texts(b, near, ev) {
    const from = shuffle([b, ...near.slice(0, 2)]); let k = 0;
    ev.open(b, `${b.name} lost all the phone numbers. Who sent each text?`, `<div class="chatlog" id="log"></div><div class="faces" id="opts"></div>`);
    const ask = () => {
      const f = from[k], all = shuffle([f, ...shuffle([b, ...near].filter(x => x !== f)).slice(0, 3)]);
      $('#log').insertAdjacentHTML('beforeend', `<div class="txt"><i>?</i><p>${quote(f)}</p></div>`); $('#log').scrollTop = 9999; const row = $('#log').lastChild; say(row.textContent); if (k) good(k);
      $('#opts').innerHTML = all.map(x => `<button class="opt" data-b="${x.id}">${bird(x.id)}<span>${x.species}</span></button>`).join('');
      $('#opts').querySelectorAll('.opt').forEach(o => { o.ok = o.dataset.b === f.id; });
      let busy = false; $('#opts').onclick = e => {
        const o = e.target.closest('.opt'); if (!o || o.disabled || busy) return;
        if (!o.ok) { o.disabled = true; o.classList.add('nah'); toast(`Not ${an(low(BY[o.dataset.b].species))}. Try again!`); return ev.miss(); }
        busy = true; o.classList.add('right'); row.classList.add('on'); row.firstChild.outerHTML = bird(f.id); if (f === b) toast(`${an(low(b.species)).replace(/^a/, 'A')}! That’s the one for ${b.name}.`, true); ev.hit(k); k++; later(k < from.length ? ask : ev.done, f === b ? 1300 : 800);
      };
    };
    ask();
  },
  // Three birds and three muddled-up dates. One date may have sent a voice note.
  couples(b, near, ev) {
    const l = shuffle([b, ...near.slice(0, 2)]), v = S.sound && shuffle(l.filter(x => CALLS[x.id]))[0]; let on = null, left = 3;
    ev.open(b, 'The party guests are all muddled up. Tap a bird, then its perfect date', `<div class="pairs"><div>${l.map(x => `<button class="guest" data-b="${x.id}" aria-label="${x.species}">${bird(x.id)}<span>${x.species}</span></button>`).join('')}</div><div>${shuffle(l).map(x => `<button class="seat" data-s="${x.id}"${x === v ? ` data-call="${x.id}1" aria-label="Voice note"` : ''}>${x === v ? `<i class="tri"></i>${WAVE}` : `“${quote(x)}”`}</button>`).join('')}</div></div>`);
    const pick = g => { on = g; view.querySelectorAll('.guest').forEach(x => x.classList.toggle('on', x === g)); };
    $('#ring').onclick = e => {
      const g = e.target.closest('.guest'), t = e.target.closest('.seat'); if (g && !g.disabled) { good(); return pick(g); }
      if (!t || t.disabled) return; if (!on) return toast('Tap a bird first');
      if (on.dataset.b !== t.dataset.s) { t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); toast(`${an(low(BY[on.dataset.b].species)).replace(/^a/, 'A')} would never say that!`.replace('say that', t.dataset.call ? 'sound like that' : 'say that')); return ev.miss(); }
      t.disabled = on.disabled = true; t.classList.add('done'); on.classList.add('done'); t.insertAdjacentHTML('beforeend', bird(t.dataset.s, '', 'mini')); pick(null); ev.hit(3 - left); if (!--left) later(ev.done, 900);
    };
  },
  // Memory cards: find the picture and the name that go together. Name cards play the real call.
  flip(b, near, ev, pairs = 4) {
    const l = [b, ...near].slice(0, pairs), max = l.length * 2 + 1, cards = shuffle(l.flatMap(x => [[x, 0], [x, 1]])); let up = [], turns = 0, left = l.length, busy = false;
    ev.open(b, 'Turn over two cards. Match each bird to its name and call', `<p class="turns" id="turns"></p><div class="cards${l.length > 5 ? ' many' : ''}">${cards.map((c, i) => `<button class="flip" data-i="${i}" aria-label="Card ${i + 1}"><span class="bk">${heart('#ff9db3')}</span><span class="ft">${c[1] ? `<b>${c[0].species}</b>${CALLS[c[0].id] ? WAVE : ''}` : bird(c[0].id)}</span></button>`).join('')}</div>`);
    const tell = () => { $('#turns').textContent = turns ? `Turn ${turns}` : `Finish in ${max} turns for full marks`; }; tell();
    view.querySelectorAll('.flip').forEach((x, i) => { x.b = cards[i][0].id; });
    view.querySelector('.cards').onclick = e => {
      const x = e.target.closest('.flip'); if (!x || busy || x.classList.contains('up')) return; const c = cards[x.dataset.i]; x.classList.add('up'); x.setAttribute('aria-label', c[0].species + (c[1] ? ', name' : ', picture')); up.push(x);
      if (c[1] && S.sound && CALLS[c[0].id]) sing(c[0].id + 1, x); else good();
      if (up.length < 2) return; turns++; tell(); const [p, q] = up; up = [];
      if (p.b === q.b) { p.classList.add('done'); q.classList.add('done'); left--; ev.hit(l.length - 1 - left); if (!left) { busy = true; if (turns > max) ev.miss(true); later(() => ev.done(turns), 1300); } return; }
      busy = true; later(() => { p.classList.remove('up'); q.classList.remove('up'); busy = false; }, 1100);
    };
  }
};
const roundShell = (b, rule, html, who, tab, back) => show(`<section class="case round" data-place="${b.place}">${scene(b.place)}<div class="top">${bird(b.id, look({ bird: b }), 'star idle')}<div class="bubble"><strong>${who}</strong>${b.species}</div>${callBtn(b.id, '<span>Call</span>', 'round')}</div><p class="rule">${rule}</p><div class="ring" id="ring">${html}</div></section>`, tab, true, back);
const whoIs = c => c.n ? `${c.bird.name}’s ${KIN[c.n]}, ${NAMES[(CASES.indexOf(c) * 7) % NAMES.length]}` : c.bird.name;
function play(id) {
  cur = CASE[id]; misses = 0; const c = cur, b = c.bird, m = modeOf(c); if (m === 'swipe') return swiping(id);
  ROUND[m](b, nearby(b), {
    open: (x, rule, html) => roundShell(x, rule, html, whoIs(c), 'case', () => place(b.place)),
    hit(n) { S.matches++; good(n * 3); burst(10, innerWidth / 2, innerHeight * .4); act('rise'); quest('swipe', 1); save(); shell(); },
    miss(quiet) { misses++; if (quiet) return; S.streak = 0; save(); bad(); act('shake'); if (navigator.vibrate) navigator.vibrate(60); },
    done: () => matched({ plan: 'What a date!', texts: 'Found the one!', couples: 'All paired up!', flip: 'It’s a match!' }[m])
  });
}
function matched(title = 'It’s a match!') {
  const c = cur, b = c.bird, who = whoIs(c); if (!misses) S.seeds += 10; save();
  show(`<section class="loot itsa" data-place="${b.place}"><h2>${title}</h2><div class="duo">${bird(b.id, look({ bird: b }))}${heart()}${mateArt(b, 'mate')}</div><p>${c.n ? `${who.split(', ')[1]} is in love.` : `${b.name} has met someone special.`}${misses ? '' : ' No mistakes, so here are 10 seeds!'}</p>
    <button class="chat" id="on">${bird(b.id, look(c))}<span><b>New message from ${b.name}</b>${c.say}</span></button><button class="main" id="on2">Help ${b.name}</button></section>`, 'case', true, () => place(b.place));
  yay(); burst(36); say(title); $('#on').onclick = $('#on2').onclick = () => { good(); moment(c.id); };
}
// The same rounds from the Games tab, with any birds you've met.
const ARCADE = { plan: [3, 9], couples: [3, 9], texts: [3, 9], flip: [1, 0] };
function arcade(m) {
  const [rounds, total] = ARCADE[m], know = shuffle(met()); let r = 0, slipsHere = 0; loot = [];
  const next = () => {
    const b = know[r % know.length];
    ROUND[m](b, shuffle(know.filter(x => x !== b)), {
      open: (x, rule, html) => roundShell(x, rule, html, rounds > 1 ? `Round ${r + 1} of ${rounds}` : MODES[m], 'games', games),
      hit(n) { good(n * 3); act('rise'); }, miss(quiet) { if (!quiet) { slipsHere++; bad(); act('shake'); } },
      done(turns) {
        if (++r < rounds) return next();
        const score = m === 'flip' ? turns : Math.max(0, total - slipsHere), was = S.tops[m], best = !was || (m === 'flip' ? score < was : score > was), seeds = m === 'flip' ? Math.max(5, 30 - turns) : score * 2;
        if (best) S.tops = { ...S.tops, [m]: score }; S.seeds += seeds; save();
        show(`<section class="loot"><div class="art">${you()}</div><h2>${best ? 'New best score!' : 'Lovely work!'}</h2><p class="num">${m === 'flip' ? `${score} turns` : `${score} of ${total}`}</p><p>+${seeds} seeds.</p><button class="main" id="on">Play again</button><button class="quiet" data-go="games">Back to games</button></section>`, 'games', true, games);
        yay(); if (best) burst(30); $('#on').onclick = () => arcade(m);
      }
    }, m === 'flip' ? Math.min(6, know.length) : undefined);
  };
  next();
}
// Swipe through dating profiles to find three that suit.
function swiping(id) {
  const style = styleOf(cur), b = cur.bird, p = PLACES.findIndex(x => x.id === b.place), sp = low(b.species), { deck, spare } = dealFor(cur, p, style), GOAL3 = 3;
  const who = whoIs(cur), max = S.self === 'romantic' ? 4 : 3;
  let made = 0, lives = max, free = S.self === 'brain' ? 1 : 0, busy = false, card = null, drag = null, name = CASES.indexOf(cur) * 3;
  const rule = ['Swipe right on ' + kindOf(b) + ', left on everyone else', `Watch for catfish: right photo, wrong life story`, CALLS[b.id] ? `Blind dates! Listen and read. Who’s ${an(sp)}?` : `Blind dates! Who sounds like ${an(sp)}?`, `Real ${sp} or not? Read carefully`, `Blind dates and catfish. Trust nobody!`][style];
  show(`<section class="case swipe" data-place="${b.place}">${scene(b.place)}<div class="top">${bird(b.id, look({ bird: b }), 'star idle')}<div class="bubble"><strong>${who}</strong>${b.species}, single</div>${callBtn(b.id, '<span>Call</span>', 'round')}</div>
    <p class="rule">${rule}</p><div class="count"><span id="made"></span><span id="lives"></span></div>
    <div class="deck" id="deck" tabindex="0" role="group" aria-label="Dating profiles. Left arrow for no, right arrow for yes."></div>
    <div class="picks"><button id="file" class="mini">${thing('letter')}Bird file</button><button id="no" aria-label="No">✕</button><button id="yes" aria-label="Yes">${heart('#fff')}</button><button id="peg" class="mini">${bird('pigeon')}<span id="ask"></span></button></div></section>`, 'case', true, () => place(b.place));
  const box = $('#deck');
  const bar = () => { $('#made').innerHTML = [0, 1, 2].map(i => heart(i < made ? '#e0245e' : '#45102f33')).join('') + ` ${made} of ${GOAL3} matches`; $('#lives').innerHTML = Array.from({ length: max }, (_, i) => feather('#fff', '#ffd23a', 0).replace('class="', i < lives ? 'class="' : 'class="off ')).join(''); $('#lives').setAttribute('aria-label', `Mistakes left: ${lives}`); $('#ask').innerHTML = free ? 'Ask Peg<small>free</small>' : `Ask Peg<small>${SEED}15</small>`; $('#peg').disabled = !free && S.seeds < 15; };
  const face = (d, i) => `<div class="photo" data-place="${d.blind ? b.place : d.art.place}">${d.blind ? `${egg('#fff3c4', '#e0245e', 5)}<em>${d.voice ? 'Voice note' : 'Photo hidden'}</em>` : scene(d.art.place, 'YMid') + mateArt(d.art, i ? '' : 'idle')}<span class="yep">YES</span><span class="nope">NO</span></div><div class="info"><h3>${NAMES[(name + deck.length - i) % NAMES.length]}</h3>${d.voice ? `<button class="call note" data-call="${d.voice}" aria-label="Play voice note"><i class="tri"></i>${WAVE}</button>` : `<p>“${line(d.t)}”</p>`}</div>`;
  const deal = () => {
    if (!deck.length) deck.push(...(spare.length ? spare.splice(0) : BIOS[b.id].map(t => ({ ok: true, art: b, from: b, t }))));
    box.innerHTML = (deck[1] ? `<article class="dcard under">${face(deck[1], 1)}</article>` : '') + `<article class="dcard${made + misses || count(S.solved) ? '' : ' teach'}">${face(deck[0], 0)}</article>`;
    card = box.lastChild; busy = false; card.d = deck[0]; say(deck[0].voice ? 'Voice note. Who is calling?' : `${deck[0].blind ? 'Photo hidden' : deck[0].art.species}. ${line(deck[0].t)}`); const c = card, v = deck[0].voice; if (v && S.sound) later(() => { if (c === card && !busy && !$('.over')) sing(v, c.querySelector('.call')); }, 350);
  };
  const lean = (dx, dy = 0) => { card.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 16}deg)`; card.style.setProperty('--y', Math.max(0, Math.min(1, dx / 90))); card.style.setProperty('--n', Math.max(0, Math.min(1, -dx / 90))); };
  function swipe(yes) {
    if (busy) return; busy = true; hush(); const d = deck.shift(), species = low(d.from.species), right = yes === d.ok; card.classList.add('off'); card.classList.remove('teach'); lean((yes ? 1 : -1) * Math.max(500, view.clientWidth));
    if (right) {
      if (yes) { made++; S.matches++; good(made * 3); burst(12, innerWidth / 2, innerHeight * .45); act('rise'); pop(['', 'Match!', 'Another!', ''][made]); toast(`Yes! That was ${an(sp)}.`, true); quest('swipe', 1); save(); shell(); }
      else { good(); toast(d.fake ? `Catfish! That was ${an(species)}’s story.` : `Right! That was ${an(species)}.`, true); }
      bar(); return later(made === GOAL3 ? () => matched() : deal, made === GOAL3 ? 700 : 260);
    }
    misses++; lives--; S.streak = 0; save(); bad(); act('shake'); if (navigator.vibrate) navigator.vibrate(60); bar();
    later(() => sheet(`<div class="duo">${mateArt(d.from)}</div><h2>${d.ok ? 'That was a good one!' : d.fake ? 'Catfished!' : 'Not a match!'}</h2><p>${d.voice ? `That was the call of ${an(species)}. ${CALLS[d.from.id].say}.</p>${callBtn(d.from.id, 'Hear it again', '', d.voice.slice(-1))}<p>` : d.ok ? `“${line(d.t)}” is true of ${an(sp)}.` : `${d.fake ? `The photo was ${an(sp)}, but only ${an(species)}` : `That’s ${an(species)}. Who else`} would say “${line(d.t)}”${d.fake ? '' : '?'}`}</p><button class="main" id="more">${lives ? 'Got it' : 'Oh dear'}</button>`, () => {
      if (lives > 0) { if (d.ok) deck.splice(1 + Math.random() * deck.length | 0, 0, spare.pop() || d); return deal(); }
      sheet(`<div class="duo">${bird(b.id, look({ bird: b }), 'shake')}</div><h2>Everyone ${/penguin|Emu|Kākāpō|Flightless|ostrich|roadrunner/.test(b.species) ? 'wandered' : 'flew'} off!</h2><p>${made ? `Don’t worry, you keep your ${made === 1 ? 'match' : made + ' matches'}. ` : ''}New singles have just arrived.</p><button class="main" id="more">Keep going</button><button class="quiet" id="leave">Back to the path</button>`, () => { lives = max; const more = dealFor(cur, p, style); deck.splice(0, deck.length, ...more.deck); spare.splice(0, spare.length, ...more.spare); bar(); deal(); }); $('#leave').onclick = () => place(b.place);
    }), 260);
  }
  function sheet(html, done) { const o = document.createElement('div'); o.className = 'over'; o.innerHTML = `<div class="sheet">${html}</div>`; view.querySelector('.swipe').append(o); $('#more').onclick = () => { o.remove(); done(); }; $('#more').focus({ preventScroll: true }); }
  $('#yes').onclick = () => swipe(true); $('#no').onclick = () => swipe(false);
  $('#file').onclick = () => { if (busy) return; const l = b.cases.filter(c => S.solved[c.id]); sheet(`<h2>${b.species} file</h2>${CALLS[b.id] ? `${callBtn(b.id, 'Play its call')}<p>${CALLS[b.id].say}.</p>` : ''}${l.length ? `<ul class="facts">${l.map(c => `<li>${c.fact}</li>`).join('')}</ul>` : `<p>Lives in: ${b.home}.</p><p>Help ${b.name} and every fact you win is kept here. They’ll help you spot fakes.</p>`}<button class="main" id="more">Close</button>`, () => {}); };
  $('#peg').onclick = () => { if (busy || card.told) return; card.told = 1; if (free) free--; else { S.seeds -= 15; save(); shell(); } bar(); const d = deck[0]; toast(d.ok ? 'Peg says: “Ooh, yes. That’s the one.”' : `Peg says: “Hmm. That sounds more like ${an(low(d.from.species))}.”`, d.ok); };
  box.onpointerdown = q => { if (busy || q.target.closest('.call')) return; drag = q.clientX; card.classList.remove('teach'); card.classList.add('held'); try { box.setPointerCapture(q.pointerId); } catch (z) {} };
  box.onpointermove = q => { if (drag !== null && !busy) lean(q.clientX - drag, Math.abs(q.clientX - drag) * .06); };
  box.onpointerup = box.onpointercancel = q => { if (drag === null || busy) return; const dx = q.type === 'pointercancel' ? 0 : q.clientX - drag; drag = null; card.classList.remove('held'); if (Math.abs(dx) > Math.min(90, view.clientWidth * .2)) swipe(dx > 0); else lean(0); };
  view.onkeydown = q => { if ($('.over') || !box.isConnected) return; if (q.key === 'ArrowRight') swipe(true); if (q.key === 'ArrowLeft') swipe(false); };
  bar(); deal();
}
function moment(id) {
  cur = CASE[id]; clean = true; slips = 0; const b = cur.bird;
  show(`<section class="case" data-place="${b.place}"><div class="stage">${scene(b.place)}${bird(b.id, look(cur), 'star idle')}<div class="bubble"><span class="tag">${b.name}, ${low(b.species)}<span>${cur.n + 1} of 5</span></span><strong>${cur.say}</strong><p>${cur.setup}</p></div></div><div class="play" id="play"></div></section>`, 'case', true, () => place(b.place));
  PLAY[cur.type]($('#play'));
}
const slip = () => { clean = false; slips++; S.streak = 0; save(); shell(); bad(); act('shake'); };
const wrong = (box, text) => {
  slip(); let n = box.querySelector('.no'); if (!n) { n = document.createElement('p'); n.className = 'no'; box.append(n); }
  n.textContent = text; say(text); n.scrollIntoView({ block: 'nearest' });
};
function act(move) { const x = $('.star'); if (!x) return; x.classList.remove('idle', 'shake', 'dive', 'rise', 'spin', 'slide'); void x.getBoundingClientRect(); x.classList.add(move); }
const again = (box, text) => {
  stop(); slip(); box.onclick = box.onpointerdown = null;
  box.innerHTML = `<h2>So close!</h2><p class="claim">${text}</p><button class="main" id="retry">Try again</button>`;
  $('#retry').onclick = () => PLAY[cur.type](box); $('#retry').focus();
};
const maxLives = () => 3;
const lifeBar = n => Array.from({ length: maxLives() }, (_, i) => heart().replace('class="heart"', i < n ? '' : 'class="off"')).join('');

const PLAY = {
  pick(box) {
    const o = shuffle(cur.opts);
    box.innerHTML = `<h2>What’s your advice?</h2><div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}">${x.t}</button>`).join('')}</div>`;
    choose(box, o, true);
  },
  match(box) {
    const o = shuffle(cur.opts);
    box.innerHTML = `<h2>${cur.ask}</h2><div class="opts side">${o.map((x, i) => `<button class="opt" data-i="${i}" aria-label="Bird ${i + 1}">${bird(...x.art, 'idle')}</button>`).join('')}</div>`;
    choose(box, o);
  },
  myth(box) {
    box.innerHTML = `<h2>True, or total nonsense?</h2><p class="claim">${cur.claim}</p><div class="opts side yn"><button class="opt" data-i="1">True</button><button class="opt" data-i="0">Nonsense</button></div>`;
    box.onclick = e => { const b = e.target.closest('.opt'); if (!b) return; box.onclick = null; if (+b.dataset.i === cur.ans) win(); else { slip(); win(cur.ans ? 'Surprise, it’s true!' : 'Nope, that’s a myth!'); } };
  },
  // Slide to a number. Close enough counts, and wrong guesses get a hint.
  guess(box) {
    let left = 3; const c = cur, mid = Math.round((c.min + (c.max - c.min) * (Math.random() < .5 ? .15 : .85)) / c.step) * c.step;
    box.innerHTML = `<h2>${c.ask}</h2><p class="num"><span id="n">${mid}</span> <small>${c.unit}</small></p><input type="range" id="slide" aria-label="${c.ask}" min="${c.min}" max="${c.max}" step="${c.step}" value="${mid}"><div class="ends"><span>${c.min}</span><span>${c.max}</span></div><button class="main" id="lock">Lock it in</button>`;
    const r = $('#slide'); r.oninput = () => { $('#n').textContent = r.value; };
    $('#lock').onclick = () => {
      const d = r.value - c.ans;
      if (Math.abs(d) <= c.tol) return win(d ? any(['Close enough!', 'So close, I’ll allow it!']) : 'Spot on!');
      if (--left <= 0) { slip(); return win(`It’s ${c.ans} ${c.unit}!`); }
      wrong(box, `${Math.abs(d) > c.tol * 4 ? 'Much ' : 'A bit '}${d > 0 ? 'lower' : 'higher'} than that. ${s(left, 'guess').replace('guesss', 'guesses')} left.`);
    };
  },
  // Tap the steps in the right order.
  order(box) {
    const o = shuffle(cur.steps); let n = 0;
    box.innerHTML = `<h2>${cur.ask}</h2><div class="opts">${o.map((t, i) => `<button class="opt" data-i="${i}">${t}</button>`).join('')}</div>`;
    box.onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      if (o[b.dataset.i] !== cur.steps[n]) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return wrong(box, n ? 'Not yet. Something else comes before that.' : 'That’s not where it starts.'); }
      b.disabled = true; b.classList.add('good'); b.innerHTML = `<span class="n">${++n}</span>${o[b.dataset.i]}`; good(n * 2); act('rise');
      if (n === o.length) { box.onclick = null; later(() => win(), 550); }
    };
  },
  // Things pop up. Tap the useful ones before they vanish.
  catch(box) {
    let score = 0, lives = maxLives(), pace = 1200, last = '', over = false;
    box.innerHTML = `<h2>${cur.ask}</h2><div class="meter"><span id="score"></span><span id="lives"></span></div><div class="grid">${'<button class="cell" aria-label="Empty"></button>'.repeat(9)}</div>`;
    const cells = [...box.querySelectorAll('.cell')], meter = () => { $('#score').textContent = `${score} of ${GOAL}`; $('#lives').innerHTML = lifeBar(lives); $('#lives').setAttribute('aria-label', `Mistakes left: ${lives}`); };
    meter();
    const clear = c => { c.innerHTML = ''; c.dataset.k = ''; c.className = 'cell'; c.setAttribute('aria-label', 'Empty'); };
    const spawn = () => {
      const free = cells.filter(c => !c.dataset.k && c.className === 'cell'); if (free.length > 3) {
        const c = any(free); let k = any(Math.random() < .62 ? cur.good : cur.bad); if (k === last) k = any([...cur.good, ...cur.bad]); last = k;
        c.dataset.k = k; c.innerHTML = thing(k); c.setAttribute('aria-label', k);
        const token = c.token = {}; later(() => { if (c.token === token && c.dataset.k) clear(c); }, pace * 1.7);
      }
      later(spawn, pace * .5);
    };
    later(spawn, 400);
    box.onpointerdown = tap; box.onclick = e => { if (!e.detail) tap(e); };
    function tap(e) {
      const c = e.target.closest('.cell'), k = c && c.dataset.k; if (!k || over) return;
      const ok = cur.good.includes(k); c.dataset.k = ''; c.classList.add(ok ? 'hit' : 'miss'); later(() => clear(c), 260);
      if (ok) { score++; pace = Math.max(620, pace - 75); good(score); act('rise'); } else { lives--; bad(); act('shake'); }
      meter();
      if (score >= GOAL || lives <= 0) { over = true; later(() => score >= GOAL ? win() : again(box, 'A few wrong things got in. Look for what the bird really needs.'), 280); }
    }
  },
  // Watch the routine, then repeat it. It grows from three moves to five.
  dance(box) {
    let len = 3, lives = maxLives(), seq = [], i = 0, open = false;
    box.innerHTML = `<h2 id="cue"></h2><div class="meter"><span id="score"></span><span id="lives"></span></div><div class="moves">${cur.moves.map((m, i) => `<button class="opt" data-i="${i}">${m[0]}</button>`).join('')}</div>`;
    const b = [...box.querySelectorAll('.opt')];
    const flash = m => { b[m].classList.add('on'); act(cur.moves[m][1]); chirp([700 + m * 260]); say(cur.moves[m][0]); later(() => b[m].classList.remove('on'), 330); };
    const demo = () => {
      open = false; i = 0; $('#cue').textContent = 'Watch the dance'; $('#score').textContent = `Round ${len - 2} of 3`; $('#lives').innerHTML = lifeBar(lives);
      seq.forEach((m, j) => later(() => flash(m), 600 + j * 560));
      later(() => { open = true; $('#cue').textContent = 'Now you!'; }, 600 + seq.length * 560);
    };
    const round = () => { seq = Array.from({ length: len }, () => Math.random() * 4 | 0); demo(); };
    box.onclick = e => {
      const t = e.target.closest('.opt'); if (!t || !open) return; const m = +t.dataset.i;
      if (m !== seq[i]) { open = false; bad(); act('shake'); if (--lives <= 0) return again(box, 'Two left feet today. Watch the bird, it does each move too.'); $('#cue').textContent = 'Oops! Watch again'; return later(demo, 700); }
      flash(m);
      if (++i === seq.length) { open = false; later(() => { good(len); if (++len > 5) win(); else round(); }, 500); }
    };
    round();
  },
  // The cuckoo's egg is a little bigger. Each round it gets harder to tell.
  odd(box) {
    let r = 0;
    const round = () => {
      const o = Math.random() * 6 | 0, size = [.98, .93, .9][r], base = ['#d7d3a4', '#cbd3b4', '#c6d2ba'][r];
      box.innerHTML = `<h2>Tap the cuckoo’s egg</h2><div class="meter"><span>Nest ${r + 1} of 3</span></div><div class="grid">${Array.from({ length: 6 }, (_, i) => `<button class="cell" data-i="${i}" aria-label="${i === o ? 'Slightly bigger egg' : 'Egg'}">${i === o ? egg(base, '#8a7f4c', 7 + r, size) : egg('#c4d3be', '#6f7a4c', 20 + i * 13 + r, .76)}</button>`).join('')}</div>`;
      box.onclick = e => {
        const c = e.target.closest('.cell'); if (!c) return;
        if (+c.dataset.i !== o) { c.classList.add('miss'); return wrong(box, 'That one is Ruth’s own! Look for one that’s slightly bigger.'); }
        c.classList.add('hit'); good(r * 3); box.onclick = null; later(() => ++r > 2 ? win() : round(), 420);
      };
    };
    round();
  }
};
// A wrong answer turns into the reason it was wrong, right where you tapped.
function choose(box, o, inline) {
  box.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const x = o[b.dataset.i]; if (x.ok) { box.onclick = null; return win(); }
    b.disabled = true; if (inline) { slip(); b.classList.add('why'); b.textContent = x.why; say(x.why); } else wrong(box, x.why);
  };
}

/* ---------- success ---------- */
function win(title) {
  const b = cur.bird, p = PLACES.find(x => x.id === b.place), r0 = rank(), open0 = PLACES.filter(isOpen).length, letter0 = unread(), old = S.solved[cur.id], stars = 1 + !misses + clean;
  S.solved[cur.id] = 1; let earn = old ? 3 : 10; const better = stars > (S.stars[cur.id] || 0); S.stars[cur.id] = Math.max(stars, S.stars[cur.id] || 0); if (clean) { S.streak++; S.best = Math.max(S.best, S.streak); if (!old || better) earn += 5 + Math.min(S.streak, 10); } if (S.self === 'joker') earn += 5; S.seeds += earn;
  loot = [];
  if (!old && gifted(cur)) { const n = CASES.filter(x => S.solved[x.id] && gifted(x)).length, e = n % 2 === 0; if (e) S.eggs++; else S.seeds += 40; loot.push({ art: thing('gift'), h: e ? 'A present: a mystery egg!' : 'A present: 40 seeds!', p: `${e ? 'Hatch it in the Games tab. ' : ''}There’s a joke from Peg inside too.</p><p class="joke">“${JOKES[(n - 1) % JOKES.length]}”` }); }
  if (!old && got(b) === 3) loot.push({ art: thing(b.present[0]), h: `${b.name} brought you a present`, p: `<b>${b.present[1]}.</b> ${b.present[2]}` });
  if (!old && got(b) === 5) { S.seeds += 25; loot.push({ art: bird(b.id, b.id === 'mandarin' ? '' : ''), h: `${b.name} is in love!`, p: `That’s all five chapters. The happy couple are moving into your love tree, and here are 25 seeds to say thanks.`, love: b }); }
  if (at(b.place).every(x => got(x) === 5) && !S.stamps[p.id]) { S.stamps[p.id] = 1; S.seeds += 100; S.eggs++; loot.push({ art: scene(p.id).replace('class="scene"', 'style="border-radius:24px"'), h: `${p.name}: complete!`, p: 'Everybody here is in love. You get 100 seeds and an egg to hatch.' }); }
  PLACES.filter(isOpen).slice(open0).forEach(x => loot.push({ art: scene(x.id).replace('class="scene"', 'style="border-radius:24px"'), h: `Percy’s trail: ${x.name}`, p: x.hi, go: x.id }));
  if (rank() > r0) loot.push({ art: you(), h: `New rank: ${RANKS[rank()][1]}`, p: `Word is spreading about you, ${esc(S.name)}.` });
  if (!old) quest('help', 1);
  if (unread() && !letter0) loot.push({ letter: true });
  save(); yay();
  const solo = /Parent|chicks|Eggs|Trouble|Heart|Growing|Single|Leaving|Family|history|Emergency|Dinner|Snack|Getting ready|improve|Winter|journey|Looking|Hunting|Packing|Long distance|Are we|Runny|Work|Lifestyle|Self-esteem|Dry spell|Running late|Morning/.test(cur.stage), male = b.id === 'mandarin' && solo ? 'f' : '';
  title ||= any(clean ? ['Nailed it!', 'Love is in the air!', 'Smooth work!', 'You’re a natural!', 'What a pro!'] : ['Got there in the end!', 'All’s well that ends well!']);
  const c = nextOn(b.place);
  show(`<section class="case win" data-place="${b.place}"><div class="stage">${scene(b.place)}${bird(b.id, male)}${cur.art ? bird(...cur.art, 'mate') : solo ? '' : bird(b.id, b.id === 'mandarin' ? 'f' : mateOf(b), 'mate')}${callBtn(b.id, '<span>Call</span>', 'round')}</div>
    <div class="play"><h2>${title}</h2>${starRow(stars)}${stars < 3 ? `<p class="tip">${[misses && 'find the match without a mistake', !clean && 'get the answer first time'].filter(Boolean).join(' and ').replace(/^./, x => x.toUpperCase())} for more stars</p>` : ''}<p class="fact">${cur.fact}</p>
    <div class="reward">${plume(cur)}<p><b>${old ? '' : '+1 feather, '}+${earn} seeds</b>${clean && S.streak > 1 ? `${S.streak} right first time in a row!` : `“${any(self().win)}”`}</p></div>
    <div class="foot"><button class="main" id="on">${loot.length ? 'Open your reward' : c ? 'Next client' : 'Keep going'}</button><button class="quiet" id="off">${loot.length ? '&nbsp;' : `Back to the path`}</button></div></div></section>`, 'case', true, () => place(b.place));
  burst(18); say(title + ' ' + cur.fact); if (clean && S.streak > 2) pop(`${S.streak} in a row!`);
  $('#on').onclick = () => { if (loot.length) nextLoot(() => place(b.place)); else c ? play(c.id) : place(b.place); };
  if (loot.length) $('#off').hidden = true; else $('#off').onclick = () => place(b.place);
}
function nextLoot(done) {
  const l = loot.shift(); if (!l) return done();
  if (l.letter) return letter(() => nextLoot(done));
  const art = l.love ? `<div style="display:flex;justify-content:center">${bird(l.love.id, '').replace('<svg', '<svg style="width:min(36vw,20vh)"')}${bird(l.love.id, l.love.id === 'mandarin' ? 'f' : mateOf(l.love), 'mate').replace('<svg', '<svg style="width:min(36vw,20vh)"')}</div>` : l.art;
  show(`<section class="loot"><div class="art">${art}</div><h2>${l.h}</h2><p>${l.p}</p><button class="main" id="on">${l.go ? 'Travel there' : loot.length ? 'What else?' : 'Lovely!'}</button></section>`, 'loot', true);
  yay(); burst(22); say(l.h);
  $('#on').onclick = () => { if (l.go) { done = () => travel(l.go); } nextLoot(done); };
}
function letter(done = map) {
  const L = LETTERS[S.letters]; if (!L || count(S.solved) < L[0]) return done();
  S.letters++; save();
  if (S.letters === LETTERS.length) S.seeds += 500;
  show(`<section class="loot">${S.letters === LETTERS.length ? `<div class="art" style="display:flex">${bird('pigeon', 'm')}${bird('pigeon', '', 'mate')}</div>` : ''}<div class="letter"><h2>${L[1]},</h2>${L[2]}<br>Your Percy<em>${L[3]}</em></div><button class="main" id="on">${unread() ? 'Read the next one' : 'Keep looking for him'}</button></section>`, 'letter', true);
  if (S.letters === LETTERS.length) { $('#on').textContent = 'Welcome home, Percy'; burst(40); }
  chirp([900, 1100, 900]); say(L[2]); $('#on').onclick = () => unread() ? letter(done) : done();
}

/* ---------- games ---------- */
function games() {
  newDay(); const n = count(S.solved), todo = CASES.filter(c => S.solved[c.id] && !S.gold[c.id]).length;
  const tile = (go, art, h, t, off) => `<button class="tile${off ? ' locked' : ''}" ${go}${off ? ' disabled' : ''}><span class="pic2">${art}</span><h3>${h}</h3>${t}</button>`, top = (m, t) => S.tops[m] ? `Best: <b>${S.tops[m]}${m === 'flip' ? ' turns' : ` of ${ARCADE[m][1]}`}</b>` : t;
  show(`<section class="page"><h2>Games</h2><h3 class="sub">Bird clubs</h3><p>Meet a whole family, one bird at a time.</p><div class="tiles">
    ${CLUBS.map(k => { const h = joined(k); return tile(`data-club="${k.id}"`, k.m.slice(k.id === 'cormorants' ? 7 : 6, k.id === 'cormorants' ? 9 : 8).map(m => bird(m[0])).join(''), k.name, `${h === k.m.length ? 'Everyone’s here!' : `<b>${h} of ${k.m.length}</b> ${k.noun}`}<span class="bar"><i style="width:${h / k.m.length * 100}%"></i></span>`); }).join('')}</div><h3 class="sub">Quick games</h3><div class="tiles">
    ${tile('data-go="hatch"', egg('#ffd0dc', '#e0245e', 5), S.eggs ? `Hatch ${S.eggs > 1 ? `${S.eggs} eggs` : 'today’s egg'}` : 'No eggs left', S.eggs ? 'Who’s inside?' : 'New one tomorrow', !S.eggs)}
    ${tile('data-go="ears"', `<span class="earart">${WAVE}</span>`, 'Who’s calling?', S.ears ? `Best: <b>${S.ears} of 8</b>` : 'Name that bird call')}
    ${tile('data-arcade="plan"', bird('robin') + thing('letter'), 'Date planner', top('plan', 'Plan three perfect dates'))}
    ${tile('data-arcade="flip"', `<span class="mincards"><i>${heart('#ff9db3')}</i><i>${bird('jackdaw')}</i></span>`, 'Flip and match', top('flip', 'Find the pairs'))}
    ${tile('data-arcade="couples"', bird('longtail') + heart() + bird('longtail', '', 'mate'), 'Party pairs', top('couples', 'Untangle the guests'))}
    ${tile('data-arcade="texts"', '<span class="txt"><i>?</i><p>Hey you</p></span>', 'Mystery texts', top('texts', 'Who sent that?'))}
    ${tile('data-go="rush"', bird('barnowl'), 'Speed dating', n < 5 ? `Opens at 5 feathers` : S.speed ? `Best: <b>${S.speed}</b>` : '60 seconds. Go!', n < 5)}
    ${tile('data-go="quiz"', feather('', '', 0, 1), 'Golden quiz', n < 3 ? `Opens at 3 feathers` : todo ? `${todo} feathers to turn gold` : 'All gold!', n < 3)}</div>
    <h3 style="font-size:26px;margin:18px auto 8px">Today’s quests</h3><p>${S.q.done ? 'All done! New quests tomorrow.' : 'Finish them all for 50 seeds and an extra egg.'}</p>
    ${QUESTS.map(([k, m, t]) => { const v = Math.min(S.q[k] || 0, m); return `<div class="quest${v >= m ? ' ok' : ''}">${t}: ${v} of ${m}<div class="bar"><i style="width:${v / m * 100}%"></i></div></div>`; }).join('')}</section>`, 'games');
}
function hatch() {
  if (S.eggs < 1) return games();
  let taps = 0;
  show(`<section class="loot"><h2>Tap to hatch it</h2><p id="tip">Tap, tap, tap…</p><button class="crack" id="egg" aria-label="Egg">${egg('#ffd0dc', '#e0245e', S.cards.length + 3)}</button></section>`, 'games', false, games);
  $('#egg').onclick = () => {
    const e = $('#egg').firstChild; e.classList.remove('shake'); void e.getBoundingClientRect(); e.classList.add('shake'); chirp([400 + taps * 200], .06, 'square');
    if (++taps < 4) return void ($('#tip').textContent = ['', 'It moved!', 'There’s a crack!', 'Nearly…'][taps]);
    const left = EGGS.map((_, i) => i).filter(i => !S.cards.includes(i)); S.eggs--;
    if (left.length) { const i = any(left); S.cards.push(i); save(); reveal(EGGS[i], `Card ${S.cards.length} of ${EGGS.length}`); } else { S.seeds += 60; save(); reveal(any(EGGS), 'You have every card, so here are 60 seeds.'); }
  };
  const reveal = (E, note) => {
    show(`<section class="loot"><div class="art">${egg('#fff3c4', '#ffb52e', 9)}</div><h2>${E[0]}</h2><p>${E[1]}</p><p>${note}</p><button class="main" id="on">${S.eggs ? 'Hatch another' : 'Lovely!'}</button></section>`, 'games', false, games);
    yay(); burst(26); say(E[0] + '. ' + E[1]); $('#on').onclick = () => S.eggs ? hatch() : games();
  };
}
// Eight real calls. It starts with two birds to choose from and builds up to four.
function ears() {
  const know = met().filter(b => CALLS[b.id]), pool = shuffle(know), list = Array.from({ length: 8 }, (_, i) => pool[i % pool.length]); let i = 0, right = 0; loot = [];
  const ask = () => {
    if (i === list.length) {
      const best = right > S.ears; S.ears = Math.max(S.ears, right); S.seeds += right * 3; save();
      show(`<section class="loot"><div class="art">${you()}</div><h2>${right === 8 ? 'Perfect ears!' : best ? 'New best score!' : 'Good listening!'}</h2><p class="num">${right} of 8</p><p>+${right * 3} seeds.</p><button class="main" id="on">Play again</button><button class="quiet" data-go="games">Back to games</button></section>`, 'games', true, games);
      yay(); if (best) burst(30); $('#on').onclick = ears; return;
    }
    const b = list[i], n = 1 + (Math.random() * CALLS[b.id].by.length | 0), o = shuffle([b, ...shuffle(know.filter(x => x !== b)).slice(0, i < 2 ? 1 : 3)]);
    show(`<section class="page quizz"><div class="bar"><i style="width:${i / 8 * 100}%"></i></div><p class="claim">Who’s calling?</p><button class="call note big" data-call="${b.id}${n}" aria-label="Play the call"><i class="tri"></i>${WAVE}</button><div class="opts">${o.map(x => `<button class="opt" data-b="${x.id}">${bird(x.id)}${x.species}</button>`).join('')}</div></section>`, 'games', true, games);
    if (S.sound) sing(b.id + n, $('.call'));
    view.querySelector('.opts').onclick = e => {
      const t = e.target.closest('.opt'); if (!t) return; const ok = t.dataset.b === b.id; i++;
      if (ok) right++;
      show(`<section class="loot"><div class="art">${bird(b.id)}</div><h2>${ok ? 'Yes!' : 'It was'} ${an(low(b.species)).replace(/^a/, ok ? 'A' : 'a')}</h2><p>${CALLS[b.id].say}.</p>${callBtn(b.id, 'Hear it again', '', n)}<button class="main" id="on">${i < 8 ? 'Next call' : 'See how you did'}</button></section>`, 'games', true, games);
      if (ok) { good(right); burst(14); } else bad(); say(b.species); $('#on').onclick = ask;
    };
  };
  ask();
}
function credits() {
  const L = { cc0: 'Public domain (CC0)', 'cc-by': 'CC BY 4.0', 'cc-by-sa': 'CC BY-SA 4.0', 'cc-by-nc': 'CC BY-NC 4.0' };
  show(`<section class="page"><h2>Bird call credits</h2><p>Thank you to the people who recorded these birds and shared them on iNaturalist. Each one has been trimmed, filtered and evened out in volume.</p><div class="list">${BIRDS.filter(b => CALLS[b.id]).map(b => `<article class="card">${bird(b.id)}<div><h3>${b.species}</h3>${CALLS[b.id].by.map(([n, l, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>, ${L[l]}`).join('<br>')}</div></article>`).join('')}</div></section>`, 'you', false, youPage);
}
// Sixty seconds, two birds, one clue. Wrong answers cost three seconds.
function rush() {
  if (count(S.solved) < 5) return games();
  const pool = CASES.filter(c => S.solved[c.id]), birds = [...new Set([...met(), ...pool.map(c => c.bird)])]; let score = 0, combo = 0, end = 0, deck = [], lock = false;
  const total = 60000;
  show(`<section class="page rush"><div class="bar rushbar"><i id="time" style="width:100%;transition:none"></i></div><p class="num" id="pts">0</p><div id="q"></div></section>`, 'games', true, games);
  end = Date.now() + total;
  const ask = () => {
    lock = false; deck = deck.length ? deck : shuffle(pool); const c = deck.pop(), o = shuffle([c.bird, any(birds.filter(b => b !== c.bird))]);
    $('#q').innerHTML = `<p class="claim">${c.clue}</p><div class="opts side">${o.map(b => `<button class="opt" data-b="${b.id}">${bird(b.id)}${b.name}<br>${b.species}</button>`).join('')}</div>`;
    $('#q').onclick = e => {
      const t = e.target.closest('.opt'); if (!t || lock) return; lock = true; const ok = t.dataset.b === c.bird.id;
      if (ok) { score++; combo++; good(combo); t.classList.add('right'); $('#pts').textContent = score; if (combo % 5 === 0) { burst(14); pop(`${combo} in a row!`); } later(ask, 240); }
      else { combo = 0; end -= 3000; bad(); t.classList.add('why'); $(`[data-b=${c.bird.id}]`).classList.add('right'); later(ask, 1000); }
    };
  };
  const tick = () => { const left = end - Date.now(); if (left <= 0) return finish(); $('#time').style.width = left / total * 100 + '%'; later(tick, 100); };
  const finish = () => {
    const best = score > S.speed; S.speed = Math.max(S.speed, score); S.seeds += score * 2; loot = []; save();
    show(`<section class="loot"><div class="art">${you()}</div><h2>${best ? 'New best score!' : 'Time’s up!'}</h2><p class="num">${score}</p><p>+${score * 2} seeds. ${best ? '' : `Your best is ${S.speed}.`}</p><button class="main" id="on">${loot.length ? 'Open your reward' : 'Play again'}</button><button class="quiet" data-go="games">Back to games</button></section>`, 'games', true, games);
    yay(); if (best) burst(30); $('#on').onclick = () => loot.length ? nextLoot(games) : rush();
  };
  ask(); tick();
}
function quiz() {
  const have = CASES.filter(c => S.solved[c.id]), todo = have.filter(c => !S.gold[c.id]); if (have.length < 3) return games();
  const list = shuffle(todo.length ? todo : have).slice(0, 5); let i = 0, right = 0; loot = [];
  const ask = () => {
    if (i === list.length) {
      const all = right === list.length && list.length === 5; if (all) S.seeds += 20; save(); if (right) { yay(); burst(24); }
      show(`<section class="loot"><div class="art">${feather('', '', 2, 1)}</div><h2>You remembered ${right} of ${list.length}</h2><p>${all ? 'Perfect round! 20 bonus seeds. ' : ''}${count(S.gold)} of ${CASES.length} feathers are gold.</p><button class="main" id="on">${loot.length ? 'Open your reward' : 'Another round'}</button><button class="quiet" data-go="games">Back to games</button></section>`, 'games', true, games);
      $('#on').onclick = () => loot.length ? nextLoot(games) : quiz(); return;
    }
    const c = list[i], o = shuffle([c.bird, ...shuffle(BIRDS.filter(b => b !== c.bird && (got(b) || met().includes(b)))).slice(0, 3)]);
    show(`<section class="page quizz"><div class="bar"><i style="width:${i / list.length * 100}%"></i></div><p class="claim">${c.clue}</p><div class="opts">${o.map(b => `<button class="opt" data-b="${b.id}">${bird(b.id)}${b.species}</button>`).join('')}</div></section>`, 'games', true, games);
    view.querySelector('.opts').onclick = e => {
      const t = e.target.closest('.opt'); if (!t) return; const ok = t.dataset.b === c.bird.id;
      if (ok) { right++; if (!S.gold[c.id]) S.seeds += 5; S.gold[c.id] = 1; quest('quiz', 1); good(right * 2); } else bad(); save(); i++;
      show(`<section class="loot"><div class="art">${ok ? plume(c) : bird(c.bird.id)}</div><h2>${ok ? 'That feather’s gold now!' : `It’s the ${low(c.bird.species)}`}</h2><p>${c.fact}</p><button class="main" id="on">${i < list.length ? 'Next question' : 'See how you did'}</button></section>`, 'games', true, games);
      if (ok) burst(16); say(c.fact); $('#on').onclick = ask;
    };
  };
  ask();
}

/* ---------- bird clubs: meet a whole family in rounds of six ---------- */
const CLUB = Object.fromEntries(CLUBS.map(k => [k.id, k]));
const joined = k => k.m.filter(m => S.club[m[0]]).length;
// Two homes in the same part of the world would both look right, so they never appear together.
const AREA = [/Antarc|Southern/, /Chile|South America|Amazon|Andes|Ecuador|Central America|Brazil|Argentina|Texas/, /New Zealand|Australia|Macquarie|Snares|Bounty/, /Africa|Namibia/, /Galápagos/, /Japan|Alaska|North Pacific|Korea|around the Pacific/, /Europe|North Atlantic|Britain/, /North America|Mexico|Alaska/, /Asia|India|Japan/, /Arctic|Tristan|tropical/];
const areas = h => AREA.map((x, i) => x.test(h) ? i : -1).filter(i => i >= 0);
function club(id) {
  const k = CLUB[id], h = joined(k), full = h === k.m.length;
  show(`<section class="page"><h2>${k.name}</h2><p>${full ? `You’ve met all ${h} ${k.noun}! Play again to see how many you remember.` : `${k.hi} You’ve met ${h} of ${k.m.length}.`}</p><div class="bar"><i style="width:${h / k.m.length * 100}%"></i></div>
    <button class="main" data-meet="${id}">${full ? 'Test yourself' : h ? 'Meet some more' : `Meet the ${k.noun}`}</button>
    <div class="faces crew">${k.m.map(m => S.club[m[0]] ? `<button class="opt" data-page="${m[0]}">${bird(m[0])}<span>${m[1]}</span></button>` : `<div class="opt locked">${bird(m[0])}<span>Not met yet</span></div>`).join('')}</div></section>`, 'games', false, games);
}
// Three kinds of question. A wrong guess tells you who you picked, and that bird comes round again.
function meet(id) {
  const k = CLUB[id], fresh = shuffle(k.m.filter(m => !S.club[m[0]])), list = [...fresh, ...shuffle(k.m.filter(m => S.club[m[0]]))].slice(0, 6), total = list.length, before = joined(k); let i = 0, right = 0; loot = [];
  const ask = () => {
    if (!list.length) return end();
    const m = list[0], pool = shuffle(k.m.filter(x => x !== m)), here = new Set(areas(m[2])), far = pool.filter(x => !areas(x[2]).some(a => here.has(a)) && areas(x[2]).forEach(a => here.add(a)) === undefined).slice(0, 2); let kind = ['clue', 'look', 'home'][i++ % 3]; if (kind === 'home' && far.length < 2) kind = 'clue';
    let o, q, opts;
    if (kind === 'home') { o = shuffle([m, ...far]); q = `<div class="big1">${bird(m[0], '', 'idle')}</div><p class="claim">Where does the ${low(m[1])} live?</p>`; }
    else if (kind === 'look') { const used = new Set([m[5]]); o = shuffle([m, ...pool.filter(x => !used.has(x[5]) && used.add(x[5])).slice(0, 3)]); q = `<p class="claim">Which one is the ${low(m[1])}?</p><p class="tip">“${m[3]}”</p>`; }
    else { o = shuffle([m, ...pool.slice(0, 3)]); q = `<p class="tip">Who said this?</p><p class="claim">“${m[3]}”</p>`; }
    opts = kind === 'home' ? `<div class="opts">${o.map((x, j) => `<button class="opt" data-i="${j}">${x[2]}</button>`).join('')}</div>` : `<div class="faces">${o.map((x, j) => `<button class="opt" data-i="${j}" aria-label="${kind === 'look' ? `Bird ${j + 1}` : x[1]}">${bird(x[0])}${kind === 'look' ? '' : `<span>${x[1]}</span>`}</button>`).join('')}</div>`;
    show(`<section class="page quizz clubq"><div class="bar"><i style="width:${(total - list.length) / total * 100}%"></i></div>${q}${opts}</section>`, 'games', true, () => club(id));
    let slip = false;
    view.querySelector('.opts,.faces').onclick = e => {
      const t = e.target.closest('.opt'); if (!t || t.disabled) return; const x = o[t.dataset.i];
      if (x !== m) { bad(); slip = true; t.disabled = true; t.classList.add('why'); if (kind === 'home') t.textContent = `No, the ${low(x[1])} lives there`; else { let s = t.querySelector('span'); if (!s) { s = document.createElement('span'); t.append(s); } s.textContent = `That’s the ${low(x[1])}`; } return say(t.textContent); }
      list.shift(); if (slip) list.push(m); else right++;
      const isNew = !slip && !S.club[m[0]]; if (isNew) { S.club[m[0]] = 1; S.seeds += 5; } save();
      show(`<section class="loot" ><div class="art">${bird(m[0])}</div><h2>${m[1]}</h2><p class="tip">${m[2]}</p><p>${m[4]}</p>${callBtn(m[0], 'Hear its call')}<p class="tip">${isNew ? 'Joined the club! +5 seeds' : slip ? 'We’ll ask you again in a minute.' : 'You remembered!'}</p><button class="main" id="on">${list.length ? 'Next bird' : 'See the club'}</button></section>`, 'games', true, () => club(id));
      if (slip) good(); else { yay(); burst(16); } say(`${m[1]}. ${m[4]}`); $('#on').onclick = ask;
    };
  };
  const end = () => {
    const h = joined(k), full = h === k.m.length && before < h; S.seeds += right * 2; if (full) { S.seeds += 100; S.eggs++; } save();
    show(`<section class="loot"><div class="duo">${bird(k.m[0][0])}${bird(k.m[k.m.length - 1][0], '', 'mate')}</div><h2>${full ? `${k.name}: complete!` : `${h} of ${k.m.length} ${k.noun}`}</h2><p>${full ? 'You’ve met the whole family. Here are 100 seeds and an egg to hatch.' : h < k.m.length ? `${k.m.length - h} still to meet.` : `You got ${right} of ${total} right first time.`} They’re all in your Bird Book.</p><button class="main" id="on">${h < k.m.length ? 'Meet some more' : 'Play again'}</button><button class="quiet" data-club="${id}">See the club</button></section>`, 'games', true, () => club(id));
    yay(); if (full) burst(40); $('#on').onclick = () => meet(id);
  };
  ask();
}

/* ---------- the bird book: everything you've learned, to look up any time ---------- */
let shelf = 'all', seek = '';
function entries() {
  const l = [{ id: 'pigeon', name: 'City pigeon', home: 'Station roofs, everywhere', facts: LETTERS.slice(0, Math.min(S.letters, LETTERS.length - 1)).map(x => x[3]), all: LETTERS.length - 1, how: 'Percy’s letters are full of pigeon facts.', known: true, tags: [] }];
  const by = {};
  BIRDS.forEach(b => { const p = PLACES.find(x => x.id === b.place); l.push(by[b.species] = { id: b.id, name: b.species, home: b.home, facts: b.cases.filter(c => S.solved[c.id]).map(c => c.fact), all: 5, known: got(b) > 0, how: `Help ${b.name} in ${p.name.replace(/^The/, 'the')}.`, go: isOpen(p) && `data-travel="${p.id}"`, goT: `Go to ${p.name.replace(/^The/, 'the')}`, b, tags: [] }); });
  CLUBS.forEach(k => k.m.forEach(m => { const e = by[m[1]] || l.find(x => x.id === m[0]) || (l.push(by[m[1]] = { id: m[0], name: m[1], home: m[2], facts: [], all: 0, known: false, how: `Meet it in ${k.name}.`, go: `data-club="${k.id}"`, goT: `Open ${k.name}`, tags: [] }), by[m[1]]); e.tags.push(k.id); e.all++; if (S.club[m[0]]) { e.known = true; e.facts.push(m[4]); } else if (e.b) e.more = `There’s another fact in ${k.name}.`; }));
  EGGS.forEach(([n, f], i) => { const e = by[n] || (n === 'Ostrich' && by['Common ostrich']) || (l.push(by[n] = { id: 'egg' + i, name: n, egg: i, facts: [], all: 0, known: false, how: 'Hatch eggs in the Games tab to find it.', go: S.eggs ? 'data-go="hatch"' : '', goT: 'Hatch an egg', tags: ['eggs'] }), by[n]); e.all++; if (S.cards.includes(i)) { e.known = true; e.facts.push(f); } });
  return l;
}
const mug = e => e.egg === undefined ? bird(e.id) : egg('#fff3c4', '#ffb52e', e.egg + 2);
const SHELF = [['all', 'All'], ['clients', 'Your clients'], ...CLUBS.map(k => [k.id, k.noun[0].toUpperCase() + k.noun.slice(1)]), ['eggs', 'Egg birds']];
function book() {
  const l = entries(), sum = f => l.reduce((a, e) => a + f(e), 0), known = l.filter(e => e.known).length;
  show(`<section class="page"><h2>Bird Book</h2><p>You know <b>${sum(e => e.facts.length)} of ${sum(e => e.all)}</b> facts about ${known} birds.</p>
    <div class="basics"><button class="quest" data-go="wonders">${feather('#ff8a5c', '#ffd23a', 0)}<span><b>How birds work</b>${WONDERS.reduce((a, w) => a + w[1].length, 0)} facts to read right now</span></button><button class="quest" data-go="lucky">${egg('#ffd0dc', '#e0245e', 5)}<span><b>Surprise me</b>Show me any fact</span></button></div>
    <label class="find"><span>Find a bird or fact</span><input id="seek" type="search" autocomplete="off" placeholder="Try “penguin” or “nest”" value="${esc(seek)}"></label>
    <div class="chips">${SHELF.map(([k, t]) => `<button data-shelf="${k}" aria-pressed="${shelf === k}">${t}</button>`).join('')}</div><div class="faces crew" id="shelf"></div></section>`, 'book');
  const fill = () => {
    const q = seek.trim().toLowerCase(), m = l.filter(e => (shelf === 'all' || (shelf === 'clients' ? e.b : e.tags.includes(shelf))) && (!q || (e.known ? [e.name, e.home, ...e.facts] : [e.name]).join(' ').toLowerCase().includes(q))).sort((a, b) => b.known - a.known);
    $('#shelf').innerHTML = m.map(e => `<button class="opt${e.known ? '' : ' locked'}" data-page="${e.id}">${mug(e)}<span>${e.known || q ? e.name : 'Not met yet'}</span>${e.known ? `<small>${e.facts.length} of ${e.all}</small>` : ''}</button>`).join('') || '<p class="none">Nothing in the book yet. Try another word.</p>';
  };
  fill(); $('#seek').oninput = e => { seek = e.target.value; fill(); };
}
function page(id) {
  const back = tab === 'games' ? (k => () => club(k.id))(CLUBS.find(k => k.m.some(m => m[0] === id))) : book, l = entries(), e = l.find(x => x.id === id), from = back === book ? 'book' : 'games', see = l.filter(x => x.known), j = see.indexOf(e);
  show(`<section class="page leaf"><div class="plate" data-place="${e.b ? e.b.place : 'village'}">${e.b ? scene(e.b.place) : ''}<span class="${e.known ? '' : 'locked'}">${mug(e)}</span></div><h2>${e.name}</h2>${e.home ? `<p class="tip">${e.home}</p>` : ''}
    ${e.known ? `${CALLS[e.id] ? `<p>${callBtn(e.id, 'Hear its call')}<br>${CALLS[e.id].say}.</p>` : ''}${e.facts.length ? `<ul class="known">${e.facts.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}${e.facts.length < e.all ? `<p class="note">${s(e.all - e.facts.length, 'more fact')} to find. ${e.b && e.b.cases.every(c => S.solved[c.id]) ? e.more || 'There’s one hiding in an egg.' : e.how}</p>` : '<p class="note">You know everything we know!</p>'}` : `<p class="note">You haven’t met this bird yet. ${e.how}</p>`}
    ${e.go && e.facts.length < e.all ? `<button class="main" ${e.go}>${e.goT}</button>` : ''}${j >= 0 && see.length > 1 && from === 'book' ? `<button class="quiet" data-page="${see[(j + 1) % see.length].id}">Next bird: ${see[(j + 1) % see.length].name}</button>` : ''}</section>`, from, false, back);
}
function wonders() {
  show(`<section class="page leaf"><h2>How birds work</h2>${WONDERS.map(([h, f]) => `<h3 class="sub">${h}</h3><ul class="known">${f.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}</section>`, 'book', false, book);
}
function lucky() {
  const e = any(entries().filter(x => x.facts.length)), w = any(WONDERS), mine = e && Math.random() < .6, f = any(mine ? e.facts : w[1]);
  show(`<section class="loot"><div class="art">${mine ? mug(e) : feather('#ff8a5c', '#ffd23a', 0)}</div><h2>${mine ? e.name : w[0]}</h2><p>${f}</p><button class="main" data-go="lucky">Another one!</button><button class="quiet" data-go="book">Back to the book</button></section>`, 'book', false, book);
  good(); say(f);
}

/* ---------- album ---------- */
let part = 'feathers';
function album() {
  const n = count(S.solved), PART = {
    feathers: () => `<p>${n} of ${CASES.length}. Tap a feather to read its fact or replay it for more stars. You have ${starSum()} of ${CASES.length * 3} stars.</p><div class="list">${BIRDS.map(b => met().includes(b)
      ? `<article class="card">${bird(b.id)}<div><h3>${b.name}</h3>${b.species}. ${b.home}${CALLS[b.id] ? `<br>${callBtn(b.id, 'Call')} ${CALLS[b.id].say}.` : ''}<div class="row">${b.cases.map(c => S.solved[c.id] ? `<button data-fact="${c.id}" aria-label="${c.stage} feather${S.gold[c.id] ? ', gold' : ''}">${plume(c)}</button>` : `<span>${plume(c)}</span>`).join('')}</div></div></article>`
      : `<article class="card locked">${bird(b.id)}<div><h3>Who’s this?</h3>Find them at: ${PLACES.find(p => p.id === b.place).name}</div></article>`).join('')}</div>`,
    love: () => `<p>Finish all five chapters and the couple moves in. ${BIRDS.filter(b => got(b) === 5).length} of ${BIRDS.length} so far.</p><div class="tree"><svg class="crown" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true"><path d="M180 400Q196 300 184 200H220Q208 300 226 400Z" fill="#7a3b3f"/><path d="M200 380C40 270 -20 150 30 70C70 0 170 10 200 80C230 10 330 0 370 70C420 150 360 270 200 380Z" fill="#e0245e" opacity=".55"/></svg><div class="couples">${BIRDS.map(b => { const ok = got(b) === 5; return `<div class="couple${ok ? '' : ' locked'}"><div>${bird(b.id, '', ok ? 'idle' : '')}${bird(b.id, b.id === 'mandarin' ? 'f' : mateOf(b), 'mate')}</div>${ok ? b.name : `${got(b)} of 5`}</div>`; }).join('')}</div></div>`,
    presents: () => `<p>A bird brings you something after three chapters.</p><div class="gifts">${BIRDS.map(b => got(b) >= 3 ? `<article class="gift">${thing(b.present[0])}<b>${b.present[1]}</b>From ${b.name}. ${b.present[2]}</article>` : `<article class="gift locked">${thing(b.present[0])}<b>A mystery</b>${got(b)} of 3 chapters</article>`).join('')}</div>`,
    eggs: () => `<p>${S.cards.length} of ${EGGS.length}. You get a new egg every day you visit.</p><div class="list">${S.cards.map(i => `<article class="card">${egg('#fff3c4', '#ffb52e', i + 2)}<div><h3>${EGGS[i][0]}</h3>${EGGS[i][1]}</div></article>`).join('') || '<article class="card locked">' + egg('#ccc', '#999') + '<div><h3>None yet</h3>Hatch your first egg in Games.</div></article>'}</div>`,
    letters: () => `<p>Everything Percy has sent so far.</p>${unread() ? '<button class="main" data-go="letter">Open a new letter</button><br>' : ''}<div class="list">${LETTERS.map((L, i) => i < S.letters ? `<article class="letter" style="rotate:0deg"><h2>${L[1]},</h2>${L[2]}<em>${L[3]}</em></article>` : i === S.letters && !unread() ? `<article class="card locked">${thing('letter')}<div><h3>Next letter</h3>Arrives at ${L[0]} feathers</div></article>` : '').join('')}</div>`
  };
  show(`<section class="page"><h2>Your album</h2><div class="chips">${[['feathers', 'Feathers'], ['love', 'Love tree'], ['presents', 'Presents'], ['eggs', 'Egg cards'], ['letters', 'Letters']].map(([k, l]) => `<button data-part="${k}" aria-pressed="${part === k}">${l}</button>`).join('')}</div>${PART[part]()}</section>`, 'album');
}

/* ---------- you ---------- */
function youPage() {
  const r = rank(), n = count(S.solved), up = RANKS[r + 1];
  show(`<section class="page"><div class="me">${you('idle')}<div style="flex:1"><h2>${esc(S.name)}</h2><b>${RANKS[r][1]}</b>${up ? `<div class="bar"><i style="width:${(n - RANKS[r][0]) / (up[0] - RANKS[r][0]) * 100}%"></i></div>${s(up[0] - n, 'feather')} to ${up[1]}` : ''}</div></div>
    <p>Best streak ${S.best}. ${starSum()} of ${CASES.length * 3} stars. ${s(S.matches, 'match').replace('matchs', 'matches')} made. Speed dating best ${S.speed}. ${s(S.days, 'day')} visited.</p>
    <h3 style="font-size:26px;margin-bottom:8px">Wardrobe</h3><div class="gifts">${HATS.map(([id, t, cost]) => { const own = S.hats.includes(id), on = S.hat === id; return `<article class="gift${on ? ' on' : ''}">${hatIcon(id)}<b>${t}</b><button class="main" data-hat="${id}"${!own && S.seeds < cost ? ' disabled style="opacity:.45"' : ''}>${on ? 'Take off' : own ? 'Wear it' : `${cost} seeds`}</button></article>`; }).join('')}</div>
    <h3 style="font-size:26px;margin:20px auto 0">Personality</h3><div class="selves" style="max-width:1100px">${SELVES.map(x => `<button class="self" data-self="${x.id}" aria-pressed="${x.id === S.self}">${hero(x.c, '')}<span><b>${x.name}</b>${x.power}</span></button>`).join('')}</div>
    ${appBtn().replace('quiet', 'main')}<button class="main" id="sound">${S.sound ? 'Turn sound off' : 'Turn sound on'}</button><button class="quiet" id="how">How to play</button><button class="quiet" id="tale">Watch the story again</button><button class="quiet" data-go="credits">Bird call credits</button><button class="quiet" id="reset">Start again from the beginning</button></section>`, 'you');
  view.onclick = null;
  $('#sound').onclick = e => { S.sound = !S.sound; save(); e.target.textContent = S.sound ? 'Turn sound off' : 'Turn sound on'; good(); };
  let sure; $('#reset').onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Really lose everything? Tap again to confirm'; return; } S = structuredClone(FRESH); save(); intro(); };
  $('#how').onclick = howTo; $('#tale').onclick = () => intro(youPage);
}

/* ---------- wiring ---------- */
const GO = { book, wonders, lucky, install, noapp, ears, credits, map, games, album, you: youPage, quiz, rush, hatch, letter: () => letter() };
$('#home').onclick = () => map(); $('#back').onclick = () => goBack && goBack();
document.addEventListener('click', e => {
  const t = k => { const x = e.target.closest(`[data-${k}]`); return x && !x.disabled && x.dataset[k]; }; let v; if ((v = t('arcade'))) return good(), arcade(v);
  if (v = t('club')) return good(), club(v);
  if (v = t('meet')) return good(), meet(v);
  if (v = t('page')) return good(), page(v);
  if (v = t('shelf')) { shelf = v; return book(); }
  if (v = t('call')) sing(v, e.target.closest('.call'));
  else if (v = t('go')) GO[v]();
  else if (v = t('travel')) travel(v);
  else if (v = t('case')) { good(); play(v); }
  else if (v = t('part')) { part = v; album(); }
  else if (v = t('hat')) { const h = HATS.find(x => x[0] === v); if (!S.hats.includes(v)) { if (S.seeds < h[2]) return; S.seeds -= h[2]; S.hats.push(v); S.hat = v; yay(); burst(20); } else { S.hat = S.hat === v ? '' : v; good(); } save(); const y = view.scrollTop; youPage(); view.scrollTop = y; }
  else if (tab === 'you' && (v = t('self'))) { S.self = v; save(); good(); const y = view.scrollTop; youPage(); view.scrollTop = y; }
  else if (v = t('fact')) { const card = e.target.closest('.card'); let n = card.querySelector('.note'); if (!n) { n = document.createElement('p'); n.className = 'note'; card.append(n); } n.innerHTML = `${starRow(S.stars[v] || 0)}${CASE[v].fact}<button class="quiet" data-case="${v}">Play this again</button>`; say(CASE[v].fact); good(); }
});
map();
}
