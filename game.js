{
const $ = s => document.querySelector(s), view = $('#view');
const KEY = 'wingman-v1', FIRST = 3, GOAL = 8, LIVES = 3;
const BY = Object.fromEntries(BIRDS.map(b => [b.id, b]));
const CASES = BIRDS.flatMap(b => b.cases.map((c, i) => Object.assign(c, { id: b.id + '-' + i, bird: b, n: i })));
const CASE = Object.fromEntries(CASES.map(c => [c.id, c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const any = a => a[Math.random() * a.length | 0];
const HEART = '<svg class="heart" viewBox="0 0 40 36" aria-hidden="true"><path d="M20 35C4 24 0 16 2 9C5 0 16 0 20 8C24 0 35 0 38 9C40 16 36 24 20 35Z" fill="#c81e55"/></svg>';
const HEART2 = HEART.replace('#c81e55', '#ff6f91');

/* ---------- saved progress ---------- */
let S = { solved: {}, gold: {}, streak: 0, best: 0, queue: [], sound: true };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const count = o => CASES.filter(c => o[c.id]).length;
const openBirds = () => BIRDS.slice(0, FIRST + (count(S.solved) >> 1));
const got = b => b.cases.filter(c => S.solved[c.id]).length;
const rank = () => { const n = count(S.solved); let i = RANKS.length - 1; while (RANKS[i][0] > n) i--; return i; };
// How the bird looks when it asks for help: Mandy is a female, and Muffin starts in his winter outfit.
const look = c => c.look || (c.bird.id === 'mandarin' ? 'f' : '');
const plume = c => feather(...c.bird.c, c.n, S.gold[c.id]);

// Keep three different birds waiting. Birds you have helped least come first.
function fillQueue() {
  S.queue = S.queue.filter(id => CASE[id] && !S.solved[id]);
  while (S.queue.length < 3) {
    const busy = S.queue.map(id => CASE[id].bird);
    const free = shuffle(openBirds().filter(b => got(b) < 3 && !busy.includes(b))).sort((a, b) => got(a) - got(b));
    if (!free.length) break;
    S.queue.push(free[0].cases.find(c => !S.solved[c.id]).id);
  }
  save();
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
const good = () => chirp([1300, 1700]), bad = () => chirp([320, 230], .15, 'triangle'), yay = () => chirp([1000, 1300, 1600, 2100, 1700, 2300]);

/* ---------- shell ---------- */
let tab = 'home', timers = [];
const later = (f, ms) => timers.push(setTimeout(f, ms));
const say = t => { $('#live').textContent = t; };
function show(html, t) {
  timers.forEach(clearTimeout); timers = [];
  tab = t; view.innerHTML = html; view.scrollTop = 0; view.focus({ preventScroll: true }); shell();
}
function shell() {
  $('#stats').innerHTML = `<span aria-label="First-try streak: ${S.streak}">${HEART2}${S.streak}</span><span aria-label="Feathers: ${count(S.solved)} of ${CASES.length}">${feather('#ff8a5c', '#ffd23a', 0)}${count(S.solved)}/${CASES.length}</span>`;
  $('#sound').textContent = S.sound ? 'Sound on' : 'Sound off'; $('#sound').setAttribute('aria-pressed', S.sound);
  const q = CASES.filter(c => S.solved[c.id] && !S.gold[c.id]).length;
  $('#tabs').innerHTML = [['home', 'Birds'], ['feathers', 'Feathers'], ['presents', 'Presents'], ['quiz', 'Quiz' + (q ? `<b>${q}</b>` : '')]]
    .map(([k, n]) => `<button data-go="${k}"${tab === k ? ' aria-current="page"' : ''}>${n}</button>`).join('');
}

/* ---------- home ---------- */
function home() {
  fillQueue();
  const r = rank(), n = count(S.solved), next = RANKS[r + 1];
  const pct = next ? (n - RANKS[r][0]) / (next[0] - RANKS[r][0]) * 100 : 100;
  show(`<section class="home"><div class="sun"></div>
    <svg class="land" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170Q180 60 380 160T760 120T1000 170V400H0Z" fill="#f58a80"/><path d="M0 260Q220 150 480 250T1000 210V400H0Z" fill="#dc6474"/><path d="M0 340Q260 260 560 330T1000 300V400H0Z" fill="#a83d62"/></svg>
    <div class="intro"><h2>${n ? 'Who needs you now?' : 'Birds need dating advice'}</h2>
      <div class="rank">${RANKS[r][1]}${next ? `, ${next[0] - n} more feather${next[0] - n > 1 ? 's' : ''} to ${next[1]}` : '. You helped every bird!'}<div class="bar"><i style="width:${pct}%"></i></div></div></div>
    ${S.queue.length ? `<div class="perches">${S.queue.map(id => { const c = CASE[id]; return `<button class="perch" data-case="${id}">${bird(c.bird.id, look(c))}<span class="bubble"><span class="tag">${c.stage}</span><strong>${c.say}</strong><span class="who">${c.bird.name}, ${c.bird.species.toLowerCase()}</span></span></button>`; }).join('')}</div>`
      : `<div class="done bubble">Every bird is sorted. Try turning all your feathers gold in the quiz.</div>`}
  </section>`, 'home');
}

/* ---------- playing a case ---------- */
let cur, clean;
function play(id) {
  cur = CASE[id]; clean = true;
  const b = cur.bird;
  show(`<section class="case"><div class="stage">${bird(b.id, look(cur), 'star')}<div class="bubble"><span class="tag">${cur.stage}</span><strong>${cur.say}</strong><p>${cur.setup}</p></div></div><div class="play" id="play"></div></section>`, 'case');
  PLAY[cur.type]($('#play'));
}
const wrong = (box, text) => {
  clean = false; S.streak = 0; save(); shell(); bad(); act('shake');
  let n = box.querySelector('.no'); if (!n) { n = document.createElement('p'); n.className = 'no'; box.append(n); }
  n.textContent = text; say(text); n.scrollIntoView({ block: 'nearest' });
};
function act(move) { const s = $('.star'); if (!s) return; s.classList.remove('shake', 'dive', 'rise', 'spin', 'slide'); void s.getBoundingClientRect(); s.classList.add(move); }
const again = (box, text) => {
  clean = false; S.streak = 0; save(); shell(); bad();
  box.innerHTML = `<h2>So close!</h2><p class="claim">${text}</p><button class="main" id="retry">Try again</button><button class="quiet" data-go="home">Help someone else</button>`;
  $('#retry').onclick = () => PLAY[cur.type](box); $('#retry').focus();
};

const PLAY = {
  pick(box) {
    const o = shuffle(cur.opts);
    box.innerHTML = `<h2>What’s your advice?</h2><div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}">${x.t}</button>`).join('')}</div>`;
    choose(box, o);
  },
  match(box) {
    const o = shuffle(cur.opts);
    box.innerHTML = `<h2>${cur.ask}</h2><div class="opts two">${o.map((x, i) => `<button class="opt" data-i="${i}" aria-label="Bird ${i + 1}">${bird(...x.art)}</button>`).join('')}</div>`;
    choose(box, o);
  },
  myth(box) {
    box.innerHTML = `<h2>True, or total nonsense?</h2><p class="claim">${cur.claim}</p><div class="opts two"><button class="opt" data-i="1">True</button><button class="opt" data-i="0">Nonsense</button></div>`;
    box.onclick = e => { const b = e.target.closest('.opt'); if (!b) return; box.onclick = null; if (+b.dataset.i === cur.ans) win(); else { clean = false; S.streak = 0; bad(); win(cur.ans ? 'Surprise, it’s true!' : 'Nope, that’s a myth!'); } };
  },
  // Things pop up in nine nest cups. Tap the useful ones before they vanish.
  catch(box) {
    let score = 0, lives = LIVES, pace = 1300, last = '';
    box.innerHTML = `<h2>${cur.ask}</h2><div class="meter"><span id="score"></span><span id="lives"></span></div><div class="grid">${'<button class="cell" aria-label="Empty"></button>'.repeat(9)}</div>`;
    const cells = [...box.querySelectorAll('.cell')], meter = () => { $('#score').textContent = `Collected ${score} of ${GOAL}`; $('#lives').textContent = `Mistakes left: ${lives}`; };
    meter();
    const clear = c => { c.innerHTML = ''; c.dataset.k = ''; c.className = 'cell'; c.setAttribute('aria-label', 'Empty'); };
    const spawn = () => {
      const free = cells.filter(c => !c.dataset.k && c.className === 'cell'); if (free.length > 3) {
        const c = any(free); let k = any(Math.random() < .6 ? cur.good : cur.bad); if (k === last) k = any([...cur.good, ...cur.bad]); last = k;
        c.dataset.k = k; c.innerHTML = thing(k); c.setAttribute('aria-label', k);
        const token = c.token = {}; later(() => { if (c.token === token && c.dataset.k) clear(c); }, pace * 1.7);
      }
      later(spawn, pace * .55);
    };
    later(spawn, 500);
    box.onpointerdown = tap; box.onclick = e => { if (!e.detail) tap(e); };
    function tap(e) {
      const c = e.target.closest('.cell'), k = c && c.dataset.k; if (!k) return;
      const ok = cur.good.includes(k); c.dataset.k = ''; c.classList.add(ok ? 'hit' : 'miss'); later(() => clear(c), 260);
      if (ok) { score++; pace = Math.max(750, pace - 70); good(); } else { lives--; bad(); act('shake'); }
      meter();
      if (score >= GOAL || lives <= 0) { timers.forEach(clearTimeout); timers = []; box.onpointerdown = box.onclick = null; setTimeout(() => { if (tab !== 'case' || !box.isConnected) return; score >= GOAL ? win() : again(box, 'A few wrong things got in. Watch for what the bird really needs.'); }, 320); }
    }
  },
  // Watch the routine, then repeat it. It grows from three moves to five.
  dance(box) {
    let len = 3, lives = LIVES, seq = [], at = 0, open = false;
    box.innerHTML = `<h2 id="cue"></h2><div class="meter"><span id="score"></span><span id="lives"></span></div><div class="moves">${cur.moves.map((m, i) => `<button class="opt" data-i="${i}">${m[0]}</button>`).join('')}</div>`;
    const b = [...box.querySelectorAll('.opt')];
    const flash = i => { b[i].classList.add('on'); act(cur.moves[i][1]); chirp([700 + i * 260]); say(cur.moves[i][0]); later(() => b[i].classList.remove('on'), 380); };
    const demo = () => {
      open = false; at = 0; $('#cue').textContent = 'Watch the dance'; $('#score').textContent = `Round ${len - 2} of 3`; $('#lives').textContent = `Mistakes left: ${lives}`;
      seq.forEach((m, i) => later(() => flash(m), 700 + i * 680));
      later(() => { open = true; $('#cue').textContent = 'Now you!'; }, 700 + seq.length * 680);
    };
    const round = () => { seq = Array.from({ length: len }, () => Math.random() * 4 | 0); demo(); };
    box.onclick = e => {
      const t = e.target.closest('.opt'); if (!t || !open) return; const i = +t.dataset.i;
      if (i !== seq[at]) { open = false; bad(); act('shake'); if (--lives <= 0) return again(box, 'Two left feet today. Watch the bird, it does each move too.'); $('#cue').textContent = 'Oops! Watch again'; return later(demo, 900); }
      flash(i);
      if (++at === seq.length) { open = false; later(() => { good(); if (++len > 5) win(); else round(); }, 600); }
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
        if (+c.dataset.i !== o) { c.classList.add('miss'); return wrong(box, 'That one is Ruth’s own! Look for an egg that is slightly bigger.'); }
        c.classList.add('hit'); good(); box.onclick = null; later(() => ++r > 2 ? win() : round(), 500);
      };
    };
    round();
  }
};
function choose(box, o) {
  box.onclick = e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const x = o[b.dataset.i]; if (x.ok) { box.onclick = null; return win(); }
    b.disabled = true; wrong(box, x.why);
  };
}

/* ---------- success ---------- */
function win(title) {
  const b = cur.bird, before = openBirds().length, r0 = rank();
  S.solved[cur.id] = 1; if (clean) { S.streak++; S.best = Math.max(S.best, S.streak); }
  fillQueue(); yay();
  const fresh = openBirds().slice(before), up = rank() > r0, full = got(b) === 3;
  const solo = /Parent|chicks|Eggs|Trouble|Heart/.test(cur.stage) && !['grebe', 'jackdaw'].includes(b.id);
  const mate = ['bowerbird', 'mandarin', 'kingfisher', 'manakin'].includes(b.id) ? 'f' : '';
  title ||= any(clean ? ['Nailed it, wingman!', 'Love is in the air!', 'Smooth work!', 'You’re good at this!'] : ['Got there in the end!', 'All’s well that ends well!']);
  const me = solo && b.id === 'mandarin' ? 'f' : '';
  show(`<section class="case win"><div class="stage">${bird(b.id, me)}${cur.art ? bird(...cur.art, 'mate') : solo ? '' : bird(b.id, mate, 'mate')}${[38, 50, 60].map((x, i) => HEART.replace('class="heart"', `class="love" style="left:${x}%;animation-delay:${i * .5}s"`)).join('')}</div>
    <div class="play"><h2>${title}</h2><p class="fact">${cur.fact}</p>
    <div class="reward">${plume(cur)}<p><b>You got a ${b.species.toLowerCase()} feather</b>${got(b)} of 3 from ${b.name}. ${clean && S.streak > 1 ? `That’s ${S.streak} right first time in a row!` : ''}</p></div>
    ${full ? `<div class="reward">${thing(b.present[0])}<p><b>${b.name} brought you a present: ${b.present[1].toLowerCase()}</b>${b.present[2]}</p></div>` : ''}
    ${fresh.map(f => `<div class="reward">${bird(f.id)}<p><b>${f.name} has landed</b>A ${f.species.toLowerCase()} has heard you’re good at this.</p></div>`).join('')}
    ${up ? `<div class="reward">${HEART}<p><b>New rank: ${RANKS[rank()][1]}</b></p></div>` : ''}
    <button class="main" data-go="home">Who’s next?</button></div></section>`, 'case');
  say(title + ' ' + cur.fact);
}

/* ---------- collections ---------- */
function feathers() {
  const open = openBirds();
  show(`<section class="page"><h2>Your feathers</h2><p>Tap a feather to read its fact again. Feathers turn gold when you remember them in the quiz.</p><div class="birds">${BIRDS.map((b, i) => open.includes(b)
    ? `<article class="card">${bird(b.id)}<div><h3>${b.name}, ${b.species.toLowerCase()}</h3><p>${b.home}</p><div class="row">${b.cases.map(c => S.solved[c.id] ? `<button data-fact="${c.id}" aria-label="${c.stage} feather${S.gold[c.id] ? ', gold' : ''}">${plume(c)}</button>` : `<span>${plume(c)}</span>`).join('')}</div></div></article>`
    : `<article class="card locked">${bird(b.id)}<div><h3>Not here yet</h3><p>Arrives when you have ${(i - FIRST + 1) * 2} feathers</p></div></article>`).join('')}</div>
    <button class="quiet" id="reset">Start again from the beginning</button></section>`, 'feathers');
  let sure; $('#reset').onclick = e => { if (!sure) { sure = true; e.target.textContent = 'Really lose everything? Tap again to confirm'; return; } S = { solved: {}, gold: {}, streak: 0, best: 0, queue: [], sound: S.sound }; save(); home(); };
}
function presents() {
  show(`<section class="page"><h2>Presents from birds</h2><p>Solve all three of a bird’s problems and it will bring you something. Most of them are even useful.</p><div class="gifts">${BIRDS.map(b => got(b) === 3
    ? `<article class="gift">${thing(b.present[0])}<b>${b.present[1]}</b><p>From ${b.name}. ${b.present[2]}</p></article>`
    : `<article class="gift locked">${thing(b.present[0])}<b>${openBirds().includes(b) ? `From ${b.name}, one day` : 'From someone new'}</b><p>${got(b)} of 3 problems solved</p></article>`).join('')}</div></section>`, 'presents');
}

/* ---------- golden quiz: remember a fact, turn its feather gold ---------- */
function quiz() {
  const have = CASES.filter(c => S.solved[c.id]), todo = have.filter(c => !S.gold[c.id]);
  if (have.length < 3) return show(`<section class="page quiz"><h2>Golden quiz</h2><p class="claim">Collect ${3 - have.length} more feather${have.length === 2 ? '' : 's'}, then come back. Remember a fact and its feather turns gold.</p>${feather('', '', 0, 1)}<button class="main" data-go="home">Find some birds</button></section>`, 'quiz');
  const list = shuffle(todo.length ? todo : have).slice(0, 5); let i = 0, right = 0;
  const ask = () => {
    if (i === list.length) { if (right) yay(); return show(`<section class="page quiz"><h2>You remembered ${right} of ${list.length}</h2>${feather('', '', 2, 1)}<p class="claim">${count(S.gold)} of ${CASES.length} feathers are gold.</p><button class="main" data-go="quiz">Another round</button><button class="quiet" data-go="home">Back to the birds</button></section>`, 'quiz'); }
    const c = list[i], pool = openBirds().filter(b => b !== c.bird), o = shuffle([c.bird, ...shuffle(pool).slice(0, 3)]);
    show(`<section class="page quiz"><h2>Golden quiz</h2><p>Question ${i + 1} of ${list.length}</p><p class="claim">${c.clue}</p><div class="opts">${o.map(b => `<button class="opt" data-b="${b.id}">${bird(b.id)}${b.species}</button>`).join('')}</div><div id="after"></div></section>`, 'quiz');
    view.querySelector('.opts').onclick = e => {
      const t = e.target.closest('.opt'); if (!t || t.disabled) return; const ok = t.dataset.b === c.bird.id;
      if (ok) { right++; S.gold[c.id] = 1; good(); } else bad(); save(); shell();
      view.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.b === c.bird.id) x.classList.add('right'); });
      const msg = ok ? 'Yes! That feather is now gold.' : `It’s the ${c.bird.species.toLowerCase()}. ${c.fact}`;
      $('#after').innerHTML = `<p class="no">${msg}</p><button class="main" id="next">${i + 1 < list.length ? 'Next question' : 'See how you did'}</button>`; say(msg);
      $('#next').onclick = () => { i++; ask(); }; $('#next').focus({ preventScroll: true }); $('#next').scrollIntoView({ block: 'nearest' });
    };
  };
  ask();
}

/* ---------- wiring ---------- */
const GO = { home, feathers, presents, quiz };
$('#home').onclick = home;
$('#sound').onclick = () => { S.sound = !S.sound; save(); shell(); good(); };
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'), c = e.target.closest('[data-case]'), f = e.target.closest('[data-fact]');
  if (g) GO[g.dataset.go](); else if (c) { good(); play(c.dataset.case); }
  else if (f) { const card = f.closest('.card'); let n = card.querySelector('.note'); if (!n) { n = document.createElement('p'); n.className = 'note'; card.append(n); } n.textContent = CASE[f.dataset.fact].fact; say(n.textContent); }
});
home();
}
