// Rob's story. Everything he and his dates say is in this file. The machinery is in story.js.
// Facts marked f('robin', 0) come straight from cases.js. New ones say where they were checked.
const f = (id, k) => { const b = BIRDS.find(x => x.id === id); return { bird: id, text: b.cases.find(c => c.k === k).fact }; };
const FACTS = {
  patch: f('robin', 0), sing: f('robin', 1), nest: f('robin', 2), feed: f('robin', 3), speckles: f('robin', 4),
  vote: f('jackdaw', 4), grudge: f('jackdaw', 3), pellets: f('barnowl', 1), pelletHow: f('barnowl', 4), owlShare: f('barnowl', 3), noland: f('swift', 0), swiftNest: f('swift', 1), swiftFood: f('swift', 2), torpor: f('swift', 3), pressups: f('swift', 4), titNest: f('longtail', 0), titHelp: f('longtail', 2), grebeLift: f('grebe', 2), grebeFeather: f('grebe', 3), grebeDance: f('grebe', 0),
  fights: { bird: 'robin', text: 'Robins sing and show off their red chests first, and most rows end there. But if nobody backs down they really fight, and sometimes one is killed. In some places that may cause up to a tenth of adult robin deaths.', src: 'BTO; NHM' },
  mirror: { bird: 'robin', text: 'Birds that guard a patch often attack their own reflection in windows and wing mirrors. They think it’s a rival who won’t back down. Covering the mirror stops the fight.', src: 'Cornell Lab, All About Birds' },
  night: { bird: 'robin', text: 'City robins often sing at night. A study in Sheffield found they do it most where the days are noisy, probably so that they can be heard. Street lights mattered much less.', src: 'Fuller, Warren & Gaston 2007' },
  visitor: { bird: 'robin', text: 'Most British robins stay put all year. In winter they’re joined by robins from northern and eastern Europe, who go home again in spring.', src: 'BTO' },
  gardener: { bird: 'robin', text: 'Robins follow gardeners about because digging turns up worms. A patient person can even get one to eat from their hand.', src: 'RSPB' },
  postie: { bird: 'robin', text: 'British postmen once wore bright red, and people are said to have nicknamed them “robins”. That may be why robins turn up on so many Christmas cards, sometimes with a letter in their beak.', src: 'The Postal Museum' },
  otherkids: { bird: 'robin', text: 'Birds sometimes feed chicks that belong to a completely different species. In Britain, robins are one of the birds seen doing it most often. A begging chick is hard to ignore.', src: 'BTO, Cross-species feeding' },
  speed: { bird: 'swift', text: 'The fastest swift ever measured was doing about 111 km/h, flapping along on the level. That’s quicker than a car on most roads.', src: 'Henningsson and others 2010' },
  pigeonroad: { bird: 'pigeon', text: 'Homing pigeons often follow roads and railways to find their way.' },
  pigeonsmell: { bird: 'pigeon', text: 'Smell helps pigeons find their way. They seem to learn the scents carried on the wind.' },
  pigeonpair: { bird: 'pigeon', text: 'Pigeon pairs usually stay together, and share the nest and the chicks.' }
};

// The six profiles. likes: how a date with them tends to go. no: what they say if they don't match back.
const DATES_ROB = {
  ruby: { name: 'Ruby', tag: 'Loud and proud', hat: 'phones', sky: '#ff9d9a', bio: 'I sing at dawn. I sing at Christmas. I’ll sing at YOU.', good: 'Never boring', bad: 'Has fallen out with the whole road', fact: 'sing', yes: 'She’s louder than me. I hate it. Go on, then.', nope: 'Good. There’s only room for one of us.', no: 'I’ve heard him sing. No.',
    msg: ['Seen your hedge.', 'It’s all right.', 'I’d have it off you in a week x'], reply: 'She’s SEEN the HEDGE?' },
  frankie: { name: 'Frankie', tag: 'Loves gardens', hat: 'cap', sky: '#b7d7a0', bio: 'Long walks round your garden. How big is it? Which bits are you not using?', good: 'Really interested in your garden', bad: 'Hasn’t asked your name', fact: 'patch', yes: 'Finally. Somebody with taste.', nope: 'Shame. Lovely question about the garden.', no: '',
    msg: ['Hiya gorgeous', 'What time do you normally go out?', 'Out of the garden, I mean'], reply: 'So thoughtful. Nobody ever asks.' },
  hetty: { name: 'Hetty', tag: 'Handy', hat: 'hard', sky: '#ffd08a', bio: 'I’ve built in a welly, a plant pot and a coat pocket. Open to offers.', good: 'Does all the building herself', bad: 'You won’t get your welly back', fact: 'nest', yes: 'Practical. I like practical.', nope: 'I need my wellies.', no: 'Asked if he owned a kettle. He said “what for?” Goodbye.',
    msg: ['Do you own a kettle?', 'Do you NEED the kettle?'], reply: 'I’ve got two kettles. Should I say two?' },
  ingrid: { name: 'Ingrid', tag: 'Only here for winter', hat: 'bobble', sky: '#a9d8ee', bio: 'Over from Norway. It’s so warm here! I may take off my hat.', good: 'Has seen the world', bad: 'Goes home in March', fact: 'visitor', yes: 'Norway? Is that past the bins?', nope: 'She’ll only leave. They leave.', no: 'He said Norway was “past the bins”. I can’t.',
    msg: ['I have to fly home in March.', 'Or I don’t.', 'Depends who asks.'], reply: 'I’ve never asked anybody to stay. How do you ask?' },
  luna: { name: 'Luna', tag: 'Up all night', hat: 'shades', sky: '#8f8fc9', bio: 'I live by the main road, so I sing at 3 a.m. It’s the only time anybody can hear me.', good: 'Very romantic after dark', bad: 'Asleep by lunch', fact: 'night', yes: 'Mysterious. Or tired. Can’t tell.', nope: 'I’m in bed by four. In the afternoon.', no: 'He replied at 7 a.m. Who’s UP at 7 a.m.?',
    msg: ['you up', 'i can hear you being up', 'you’ve got a nice worried breathing'], reply: 'It’s three in the morning. My heart’s going like a sewing machine.' },
  marge: { name: 'Marge', tag: 'Comes with a human', hat: 'flower', sky: '#cbe39a', bio: 'I’ve got a human called Keith. He digs. I supervise.', good: 'Unlimited worms', bad: 'Talks about Keith a LOT', fact: 'gardener', yes: 'Her own human! That’s old money.', nope: 'I’m not competing with a Keith.', no: 'Keith didn’t like his photo.',
    msg: ['Keith’s turning the compost on Saturday.', 'I could get you in.'], reply: 'The COMPOST. I haven’t got a thing to wear.' }
};

// What makes each date different. win: which way goes well (0 left, 1 right).
const DATE_BITS = {
  ruby: { land: 'Nice post. Mine now.', shout: 1,
    a: { set: ['She’s on my singing post. My BEST post.'], q: 'Ruby has taken Rob’s post', o: ['Sing her off it', 'Offer to share it'], win: 0,
      r: [['narr|Rob sang. Ruby sang back. It went on for ages. A dog left.', 'date|That was the best argument of my LIFE.'], ['date|Share it? SHARE it? Are you ill?', 'narr|He’s not ill. He’s being polite. It doesn’t suit him.']], fact: 'sing' },
    bold: { label: 'Start a duet', hint: 'Ruby loves a fight. She may love this one too much.', odds: .65, magic: ['They sang the whole street quiet. Even the bins went quiet.', 'Same time tomorrow? I’ll bring the low notes.'], flop: ['Rob hit the high note. So did Ruby. So did the greenhouse.', 'That’s coming out of your half.'] },
    mirror: 'You’ve been fighting YOURSELF? And you’re not even winning?', soft: 'I shout because it’s quiet at mine. You could shout at me instead.', nest: ['She’s built it in my HEDGE. The exact middle!', 'Best spot on the road. I told you I’d have it off you.'] },
  hetty: { land: 'Is anybody using that welly?', shout: 0,
    a: { set: ['She keeps looking at the welly. Not at me. At the welly.'], q: 'Hetty wants the welly', o: ['“Not the welly”', '“Have both wellies”'], win: 1,
      r: [['date|Fine. It had a draught anyway.', 'rob|She measured the shed instead. She measured ME.'], ['date|BOTH? Nobody’s ever given me both.', 'rob|She’s crying into the left one. I think that’s good?']], fact: 'nest' },
    bold: { label: 'Show her the shed', hint: 'She’ll love it. She may also take it apart.', odds: .6, magic: ['She found eleven flower pots and a hat. She held Rob’s wing the whole time.', 'This is the most beautiful shed I’ve ever been in.'], flop: ['She moved one shelf. Just one. It was holding up the other shelves.', 'It’s open-plan now.'] },
    mirror: 'I can have that mirror off in two minutes. I’ve got a spanner.', soft: 'I always build for two. Nobody’s ever asked who the other one’s for.', nest: ['She’s built it in the KETTLE. I was going to use that kettle.', 'You haven’t made a cup of tea in your life, Robert.'] },
  ingrid: { land: 'So mild! I’m sweating.', shout: 0,
    a: { set: ['It’s minus two. She says it’s “beach weather”. I can’t feel my feet.'], q: 'Ingrid thinks this is warm', o: ['“Yeah. Boiling.”', '“I’m freezing”'], win: 1,
      r: [['narr|Rob fanned himself with a leaf. Then he went blue. Then he fell in the bird bath.', 'date|It’s frozen. He’s just lying on it.'], ['rob|She’s moved one centimetre closer.', 'narr|For a robin, that’s basically a wedding.']], fact: 'visitor' },
    bold: { label: 'Ask her to stay', hint: 'It’s early. But she did say it depends who asks.', odds: .55, magic: ['She didn’t say yes. She took off her hat.', 'It’s warm here. In one particular place. Next to you.'], flop: ['He said “Stay for ever.” It was the first date. A leaf fell. Nobody spoke.', 'Shall we start with pudding?'] },
    mirror: 'At home we call that a lake. We don’t punch it.', soft: 'I fly all that way each year. Nobody has ever asked what time I’ll be back.', nest: ['It’s March. The wind changed. And she didn’t GO.', 'I’ve built it in the plant pot. I’m told this is a commitment.'] },
  luna: { land: 'Sorry I’m late. It’s daytime.', shout: 0,
    a: { set: ['She’s fallen asleep. Standing up. In the middle of my story.'], q: 'Luna is fast asleep', o: ['Wake her up', 'Let her sleep'], win: 1,
      r: [['narr|Rob coughed. Rob coughed again. Rob dropped a flower pot.', 'date|I was dreaming about a nice quiet garden. Then I woke up here.'], ['narr|Rob stood guard for three hours and shouted at nobody.', 'date|I’ve never slept next to anyone before. You didn’t eat me. Lovely date.']], fact: 'night' },
    bold: { label: 'Sing in the dark', hint: 'Night-time is her world. Rob is usually asleep by now.', odds: .65, magic: ['One street lamp. Two robins. Nobody for miles.', 'That’s the first time anyone’s sung BACK.'], flop: ['He started beautifully. Then he yawned in the middle, fell off the branch and landed on a cat.', 'It wasn’t a big cat.'] },
    mirror: 'I sing to my reflection in the bus stop. We’re all doing our best.', soft: 'I thought it was only me who’s awake at three, hoping somebody’s listening.', nest: ['She’s built it in the lantern. In my own shed. I didn’t hear a THING.', 'I did it at night. I’m very considerate.'] },
  marge: { land: 'Keith dropped me off.', shout: 0,
    a: { set: ['There’s a HUMAN in my garden. It’s got a SPADE.'], q: 'It’s Keith. He’s digging', o: ['Chase Keith off', 'Follow the spade'], win: 1,
      r: [['narr|Rob flew at Keith’s hat. Keith said “Aww, look, he likes me.”', 'date|That’s KEITH, you lunatic. He’s got feelings.'], ['narr|Forty worms. FORTY. Rob had to have a sit down.', 'date|Told you. You don’t want a man. You want a Keith.']], fact: 'gardener' },
    bold: { label: 'Eat from Keith’s hand', hint: 'Rob hates being touched. But Marge would never forget it.', odds: .55, magic: ['He did it. One foot. One second. One mealworm.', 'He’s shaking. I’ve never been so proud of anyone who wasn’t Keith.'], flop: ['He missed the worm and bit the thumb. Keith said a word we can’t repeat.', 'He’s never said that word before. Not even at the slugs.'] },
    mirror: 'Keith does that. He says “Who’s THAT old man?” every morning.', soft: 'Keith goes in at five. It’s a long night after five.', nest: ['She’s built it in Keith’s COAT. In the pocket. He’s wearing a jumper now.', 'He says he’ll have the coat back in June.'] }
};

const EXTRAS_ROB = ['rain', 'carol', 'otis'];
const ENDINGS = {
  sweet: { t: 'Room for two', hint: 'Keep the spark high, and let Rob be brave.' },
  chaos: { t: 'The agency is shut', hint: 'What if it all goes a bit wrong?' },
  secret: { t: 'Everybody’s dad', hint: 'Tell Rob the truth, let him say the hard thing, and be kind to the wrong robin.' }
};

// One new message is waiting each time you come back.
const GOSSIP = [
  { who: 'jackdaw', t: 'Heard the row at Rob’s? We ALL did. We were trying to hold a vote.', fact: 'vote' },
  { who: 'barnowl', t: 'Don’t tell the wife I said this, but our bed is made of sick. She made it herself. It’s actually very soft.', fact: 'pellets' },
  { who: 'longtail', t: 'Our nest fell down, so we’re helping my brother with his. He hasn’t noticed yet that we’ve moved in.', fact: 'titHelp' },
  { who: 'swift', t: 'Can’t stop! Literally can’t! The kids are doing press-ups! Call you in ten months!', fact: 'pressups' },
  { who: 'grebe', t: 'Fed the baby a feather for breakfast. Health visitor went white. It’s NORMAL.', fact: 'grebeFeather' },
  { who: 'barnowl', t: 'The eldest gave her dinner to the little one. I had to go and stand outside. I’m not crying. It’s an owl thing.', fact: 'owlShare' }
];

/* ---------- the four scenes ---------- */
// D is the partner's DATES_ROB entry, B is their DATE_BITS entry.
const ROB = [
  { id: 'match', title: 'Swipe and match', when: 'New Year’s Day. Pangbourne, by the Thames.', async run(g) {
    const { say, peg, rob, S } = g;
    g.set('roof', { peg: { x: 62, mood: 'plain' }, you: { x: 24 } });
    await peg('You’re the new wingman? You’re very small.', 'side');
    await peg('This is a dating agency. For birds. You find them love, I do the filing.', 'happy');
    await peg('I’d do the love part, but... my Percy went out to deliver a love letter. Three years ago.', 'sad');
    await peg('He never came back. And I never found out who it was FOR.', 'sad', 'pigeonpair');
    g.sfx('knock'); g.put('rob', { x: 92, mood: 'angry', in: 'right' });
    await peg('A customer! Look normal.', 'shock');
    await rob('There’s a SPARROW on my path. Is that your sparrow?', 'angry');
    await rob('I’m Rob. I’ve got a garden, a shed and a hedge. I’d like somebody to share them with.', 'plain');
    await rob('Nobody touches the hedge, though.', 'angry', 'patch');
    g.client(true); g.drop('peg'); g.put('rob', { x: 62 });
    await rob('And be quick. It’s very quiet at mine. I mean... GOOD quiet.', 'side');
    const liked = await g.swipe(Object.keys(DATES_ROB));
    S.liked = liked; S.matches = await g.whoMatches(liked); g.save();
    g.set('roof', { rob: { x: 66, mood: 'shock' }, you: { x: 24 } });
    await rob(S.matches.length > 1 ? `${['Two', 'Three', 'Four', 'Five', 'Six'][S.matches.length - 2]} of them said YES? To ME?` : 'Somebody said yes. Somebody SAW me and said YES.', 'love');
    S.date = await g.messages(S.matches); g.save();
    const D = DATES_ROB[S.date];
    g.set('roof', { rob: { x: 66, mood: 'happy' }, you: { x: 24 } });
    await rob(`${D.name}. Tomorrow. My garden. I’ll hide the good spade.`, 'happy');
    g.drop('rob'); g.put('peg', { x: 66, mood: 'shock', in: 'right' });
    await peg('Wait. Don’t go yet. I’ve found Percy’s delivery list.', 'shock');
    await peg('Look at the last stop. The very last place he went.', 'shock');
    await say('note', 'Percy’s list, in his best writing: “6. Rob’s garden.”');
    g.next('Ask Rob what he’s hiding');
  } },

  { id: 'date', title: 'The first date', when: 'The next morning...', async run(g) {
    const { say, rob, S } = g; let d = S.date, D = DATES_ROB[d], B = DATE_BITS[d]; S.spark = 40; S.kind = 0;
    g.client(true); g.meter(true);
    g.set('frost', { rob: { x: 34, mood: 'side', hat: 'bow' }, you: { x: 88, small: 1 } });
    await rob('Percy? Never heard of him. Who’s Percy? Is she here yet?', 'side');
    if (await g.pick('Rob is a terrible liar', '“You KNEW him”', 'Let it go for now') === 0) { g.spark(-4); await rob('I’ve swept the leaves! Look at the LEAVES!', 'shock'); S.asked = 1; } else { g.spark(4); await rob('Thank you. I’m sweating through my feathers here.', 'happy'); }
    if (d === 'frankie') {
      g.put('date', { x: 68, who: 'frankie', mood: 'happy', in: 'right' });
      await g.date('Lovely boundary. South-facing hedge. Who’s your surveyor?', 'happy');
      await rob('Ruddy cheeks. Deep voice. Tape measure. Hang on...', 'side');
      await rob('You’re a BLOKE.', 'shock');
      await g.date('I never said I wasn’t. You never asked. I’m in it for the garden.', 'side', 'patch');
      g.shake();
      if (await g.pick('Frankie’s own patch is a patio now', 'Throw him out', 'Give him a worm') === 0) { g.spark(6); await rob('OUT! And leave the tape measure!', 'angry'); } else { S.kind++; g.spark(-6); await rob('One worm. ONE. Then you go.', 'side'); await g.date('Nobody’s given me a worm since the patio.', 'sad'); }
      S.metFrankie = 1; g.drop('date');
      await rob('Right. That was a disaster. Who else have I got?', 'sad');
      const left = S.matches.filter(x => x !== 'frankie'); S.date = await g.messages(left.length ? left : g.spare(['frankie']), 'Rob’s other matches'); g.save();
      d = S.date; D = DATES_ROB[d]; B = DATE_BITS[d];
      g.set('frost', { rob: { x: 34, mood: 'side', hat: 'bow' }, you: { x: 88, small: 1 } }); await g.card('One hour later...');
    }
    for (let go = 0; go < 2; go++) {
      g.put('date', { x: 72, who: d, mood: 'plain', in: 'right' });
      await g.date(B.land, 'happy');
      if (!go) {
        await rob('THERE’S A ROBIN IN MY GARDEN!', 'angry', 'patch');
        const shout = await g.pick('It’s your date, Rob!', 'Shout at her anyway', 'Breathe. Let her in') === 0;
        if (shout && B.shout) { g.spark(16); await g.date('He SHOUTED at me. Ooh, he’s got lungs.', 'love'); }
        else if (shout) { g.spark(-10); g.shake(); await g.date('I’ve been here four seconds.', 'shock'); await rob('That was my friendly shout.', 'sad'); }
        else if (B.shout) { g.spark(3); await g.date('Not even a shout? I got dressed up for this.', 'side'); }
        else { g.spark(12); await rob('...Hello. You can stand on that bit.', 'happy'); await g.date('It’s a lovely bit.', 'happy'); }
      }
      for (const l of B.a.set) await rob(l, 'shock');
      let c = await g.pick(B.a.q, ...B.a.o), ok = c === B.a.win; g.spark(ok ? 15 : -12); if (!ok) g.shake();
      for (const [k, l] of B.a.r[c].entries()) { const [w, t] = l.split('|'); await say(w, t, ok ? 'love' : 'side', k ? null : B.a.fact); }
      if (S.spark > 8 || go) break;
      await g.date('I’ve left something in the oven. For ever.', 'angry'); g.drop('date'); await rob('We haven’t got ovens.', 'sad');
      const left = S.matches.filter(x => x !== d && x !== 'frankie'); S.date = await g.messages(left.length ? left : g.spare([d, 'frankie']), 'Rob’s other matches'); d = S.date; D = DATES_ROB[d]; B = DATE_BITS[d]; S.spark = 35; g.save();
      g.set('frost', { rob: { x: 34, mood: 'side', hat: 'bow' }, you: { x: 88, small: 1 } }); await g.card('Take two...');
    }
    g.put('extra', { x: 52, who: 'jackdaw', in: 'left', back: 1 });
    await say('extra', 'Afternoon. I’m Jack, from the chimney. Today’s special is a worm. The other special is half a worm.', 'plain', null, 'Jack, waiter');
    { const c = await g.pick('One and a half worms', 'Give her the big one', 'Eat it quickly'); if (c === 0) { g.spark(9); await g.date('Feeding me already? Bit keen. That’s normally for when I’m on eggs.', 'happy', 'feed'); } else { g.spark(-7); await rob('Mmf. What worm?', 'side'); await g.date('There’s a bit of worm on your chin.', 'side'); } }
    g.drop('extra');
    const x = S.extra = g.fresh(EXTRAS_ROB);
    if (x === 'rain') {
      g.set('rain', null); g.sfx('thunder'); await say('narr', 'It starts to pour. The bow tie shrinks.', 'shock');
      if (await g.pick('It’s chucking it down', 'Run for the shed', 'Stay and sing') === 0) { g.spark(6); await rob('It’s a small shed. We’re quite close. This is FINE.', 'shock'); } else { g.spark(d === 'ruby' || d === 'luna' ? 14 : 8); await g.date('You look like a wet sock. Keep singing.', 'love', 'sing'); }
    } else if (x === 'carol') {
      g.put('extra', { x: 52, who: 'carol', in: 'left', back: 1 }); await say('extra', 'Hello, ROB. Did you get my card? Everyone got my card. I’m ON the card.', 'happy', 'postie', 'Carol, Rob’s ex');
      if (await g.pick('It’s Rob’s ex', 'Introduce everyone', 'Hide in the hedge') === 0) { g.spark(10); await g.date('I had her on my mantelpiece. She was on a log. It didn’t look like her.', 'happy'); } else { g.spark(-8); await say('extra', 'Is he in the hedge? He used to do that with me.', 'side', null, 'Carol, Rob’s ex'); }
      g.drop('extra');
    } else {
      g.put('extra', { x: 52, who: 'barnowl', in: 'left', back: 1 }); await say('extra', 'Don’t mind me. Just passing. Hrk. HRRRK.', 'side', null, 'Otis, barn owl');
      g.sfx('hrk'); await say('narr', 'Otis coughs up a lump of fur and bones. It lands on the table.', 'shock', 'pelletHow');
      if (await g.pick('There’s a pellet on the table', '“How kind!”', 'Kick it away') === 0) { g.spark(9); await say('extra', 'The wife makes our bed out of those. You two will want one.', 'happy', 'pellets', 'Otis, barn owl'); } else { g.spark(5); await say('narr', 'It bounces. It bounces quite far. They both laugh for the first time.', 'happy'); }
      g.drop('extra');
    }
    g.set('dusk', null);
    await rob(S.spark > 55 ? 'It’s getting dark. She’s still here. Why is she still here?' : 'It’s getting dark. She hasn’t left. I’ve given her several chances.', 'side');
    const go = await g.luck({ safe: 'Say goodnight', bold: B.bold.label, hint: B.bold.hint, odds: Math.min(.92, B.bold.odds + (S.spark - 50) / 160) });
    if (go === 'safe') { g.spark(5); await rob('Goodnight. You can come back. If you want. I won’t shout.', 'happy'); await g.date('Shout a bit.', 'love'); }
    else { const w = B.bold[go]; g.spark(go === 'magic' ? 26 : -18); if (go === 'flop') g.shake(); await say('narr', w[0], go === 'magic' ? 'love' : 'shock'); await g.date(w[1], go === 'magic' ? 'love' : 'side'); if (go === 'flop') { S.flop = 1; await say('narr', 'She was still laughing when she got to the gate.', 'happy'); } }
    g.drop('date'); g.put('eyes', { x: 78, who: 'hedge', back: 1 }); g.sfx('rustle');
    await rob('She’s gone home. So who’s THAT in my hedge?', 'shock');
    g.next('See who’s in the hedge');
  } },

  { id: 'wrong', title: 'Something goes wrong', when: 'Four seconds later...', async run(g) {
    const { say, rob, S, peg } = g, d = S.date, D = DATES_ROB[d], B = DATE_BITS[d]; g.client(true); g.meter(true);
    g.set('dusk', { rob: { x: 30, mood: 'angry' }, you: { x: 90, small: 1 } }); g.put('extra', { x: 70, who: 'frankie', mood: 'happy', in: 'right' });
    const F = 'Frankie';
    if (S.metFrankie) await say('extra', 'Me again. It’s a very good hedge.', 'happy', null, F); else await say('extra', 'Frankie. We nearly matched. I’m not here for you, mate. I’m here for the hedge.', 'happy', null, F);
    await say('extra', 'They put a patio on mine. I’ve been sleeping in a bus shelter.', 'sad', null, F);
    await rob('This is MY hedge. I’ve got a red chest and I’m not afraid to use it!', 'angry', 'fights');
    if (await g.pick('Robins can really hurt each other', 'Fight him!', 'Sing at him instead') === 0) { g.shake(); g.spark(-6); await say('narr', 'There’s a lot of flapping. Rob loses a feather. Frankie loses an argument with a flower pot.', 'shock'); await rob('Ow. Not the face. I’ve got a girlfriend.', 'sad'); }
    else { S.kind++; g.spark(6); await say('narr', 'Rob sings his angriest song. Frankie sings back. It’s quite pretty, actually.', 'happy'); await say('extra', 'You’re good, you know. A bit flat.', 'side', null, F); }
    g.weather('snow');
    if (await g.pick('It’s starting to snow', 'Send him away', 'Let him have the shed') === 1) { S.kind++; g.spark(4); await rob('One night. In the shed. Touch NOTHING.', 'side'); await say('extra', 'Best night of my life, this.', 'happy', null, F); } else { await say('extra', 'Fair enough. Back to the bus shelter.', 'sad', null, F); }
    g.drop('extra'); g.set('frost', { rob: { x: 30, mood: 'happy' }, you: { x: 90, small: 1 } }); await g.card('In the morning...');
    g.put('date', { x: 72, who: d, mood: 'side', in: 'right' });
    await g.date('I came back. Rob... who’s the OTHER one?', 'side');
    await rob('What other one?', 'shock');
    g.set('car', { rob: { x: 21, mood: 'angry' }, date: { x: 84, who: d, mood: 'shock' } });
    await g.date('The one in the car. You were screaming at him when I got here.', 'shock');
    await rob('Oh, HIM. That’s Big Kev. He lives in the wing mirror. I’ve fought him every day for a year.', 'angry');
    await rob('He never sleeps. He never blinks first. And he copies EVERYTHING I do.', 'angry', 'mirror');
    if (await g.pick('Big Kev is a reflection', 'Tell him it’s a mirror', '“Kev sounds tough”') === 0) { S.truth = 1; g.spark(-3); await rob('...', 'shock'); await rob('So the time I nearly won...', 'sad'); await rob('That was also me?', 'sad'); await g.date(B.mirror, 'side'); }
    else { g.spark(4); await rob('He IS tough. He’s got my exact build.', 'happy'); await g.date('I’m not going to be the one to say it.', 'side'); }
    await rob('It’s just... he was always there. Every morning. Nobody else was.', 'sad');
    if (await g.pick(`${D.name} heard that`, '“Tell her that”', 'Quick! Do a joke') === 0) { S.brave = 1; g.spark(18); await rob('I don’t want a quiet garden. I just didn’t know how to stop shouting.', 'sad'); await g.date(B.soft, 'love'); }
    else { g.spark(-4); await rob('What do you call a robin with no garden? ...Me, probably.', 'sad'); await g.date('That wasn’t a joke, Rob.', 'sad'); }
    g.set('frost', { rob: { x: 32, mood: 'side' }, date: { x: 74, who: d, mood: 'plain' } });
    await rob('I’ve got to tell you something else. It’s about Percy.', 'side');
    await rob('I was tiny. All speckles, no red. Nobody notices you when you’re speckled.', 'sad', 'speckles');
    await rob('He landed right there. He said, “Lovely hedge.” Nobody’d ever said that before.', 'happy');
    await rob('And he dropped this. I kept it. I should’ve said.', 'sad');
    g.prop('scrap'); await say('note', 'A torn corner of an envelope. In Percy’s writing: “To my darling G...”');
    g.drop('date'); g.put('peg', { x: 74, mood: 'shock', in: 'top' }); g.sfx('gasp');
    await peg('G?', 'shock');
    await peg('My name doesn’t begin with G.', 'sad');
    g.next('Say something to Peg');
  } },

  { id: 'big', title: 'The big moment', when: 'The longest silence in the world, then...', async run(g) {
    const { say, rob, S, peg } = g, d = S.date, D = DATES_ROB[d], B = DATE_BITS[d]; g.client(false); g.meter(false);
    g.set('roof', { peg: { x: 64, mood: 'sad' }, you: { x: 24 } });
    if (await g.pick('Peg is staring at the letter G', '“He loved YOU”', '“Let’s find out”') === 0) await peg('You never met him. You don’t get to say that.', 'angry'); else await peg('What if I don’t WANT to find out?', 'angry');
    await peg('Three years I’ve kept half a chip warm for that bird.', 'sad');
    await peg('Take his picture down. We’ve got clients.', 'sad');
    await g.card('Eleven weeks later. Spring.');
    g.client(true); g.meter(true); g.set('spring', { rob: { x: 32, mood: 'shock' }, date: { x: 74, who: d, mood: 'happy' }, you: { x: 92, small: 1 } });
    await rob(B.nest[0], 'shock', 'nest'); await g.date(B.nest[1], 'happy'); 
    await g.date('Four eggs. I’m not moving. FEED ME.', 'angry');
    await rob('She’s flapping and squeaking like a baby. Is she broken?', 'shock', 'feed');
    if (await g.pick('She’s sitting on four eggs', 'Bring worms. Now', 'Say something lovely') === 0) { g.spark(12); await say('narr', 'Rob brings a worm. Then another. By teatime he’s brought sixty.', 'happy'); await g.date('That’s the most romantic thing I’ve ever swallowed.', 'love'); } else { g.spark(-8); await rob('Your eyes are like two little...', 'love'); await g.date('WORM.', 'angry'); }
    g.put('extra', { x: 54, who: 'cat', in: 'left', back: 1 }); g.sfx('cat'); g.drop('date'); 
    await say('narr', 'A cat. On the wall. Looking at the nest. And Frankie’s under it, fast asleep.', 'shock');
    if (await g.pick('Rob can only do one thing', 'Guard the nest', 'Wake Frankie') === 0) { g.spark(6); await rob('OI! WHISKERS! I’ve fought BIG KEV!', 'angry'); await say('narr', 'The cat has never been shouted at by something so small. It leaves.', 'happy'); }
    else { S.kind++; g.spark(4); await rob('FRANKIE! CAT! MOVE!', 'shock'); await say('narr', 'Now two robins are screaming at one cat. The cat remembers it’s got a thing.', 'happy'); }
    g.drop('extra'); g.put('date', { x: 74, who: d, mood: 'plain' });
    await g.date('Rob. All this. The hedge, the shed, the shouting. Is it still YOUR garden?', 'side');
    const odds = Math.min(.95, .3 + S.spark / 150 + (S.brave ? .15 : 0)), go = await g.luck({ safe: '“You can visit”', bold: '“It’s OUR garden”', hint: S.brave ? 'He’s said harder things than this.' : 'He’s never shared anything. His voice may go.', odds });
    if (go === 'safe') { g.spark(-6); await g.date('Visit. I LIVE here, Robert.', 'side'); } else if (go === 'magic') { g.spark(25); await rob('It’s our garden. Our hedge. You can even touch it.', 'love'); await g.date('I’ve been touching it for weeks.', 'love'); } else { g.spark(-16); g.shake(); await rob('It’s... our... gar... gargle.', 'shock'); await g.date('Did you just say “our gargle”?', 'happy'); }
    const end = S.end = S.kind >= 3 && S.truth && S.brave ? 'secret' : S.spark >= 70 && go !== 'safe' ? 'sweet' : 'chaos'; S.ends[end] = 1; g.save();
    await g.card(end === 'chaos' ? 'The next morning, at the agency...' : 'Three weeks later...');
    if (end === 'secret') { g.set('spring', { rob: { x: 30, mood: 'side' }, date: { x: 60, who: d, mood: 'happy' }, extra: { x: 84, who: 'frankie', mood: 'happy' } });
      await g.date('He’s got four of our own to feed. FOUR. And do you know what he’s done?', 'happy');
      await rob('Next door’s blackbird babies were crying. I couldn’t think with that noise.', 'side');
      await g.date('He’s been feeding them. For a WEEK. They’re bigger than he is.', 'love', 'otherkids');
      await say('extra', 'He’s doing mine as well. I’m not even a baby. I just opened my mouth.', 'happy', null, 'Frankie');
      await rob('It’s only till they’re settled. Shut up. I’m not crying. It’s a worm.', 'love'); }
    else if (end === 'sweet') { g.set('spring', { rob: { x: 34, mood: 'love' }, date: { x: 70, who: d, mood: 'love' } });
      await say('narr', 'Four chicks. Brown, speckled and furious about everything.', 'love', 'speckles');
      await g.date('They’ve got your voice.', 'happy'); await rob('They’ve got OUR garden.', 'love');
      await say('narr', S.truth ? 'Somebody’s put a sock over the wing mirror. Rob says Kev’s retired.' : 'He still waves at Big Kev every morning. Kev always waves back.', 'happy'); }
    else { g.set('roof', { peg: { x: 82, mood: 'shock' }, date: { x: 54, who: d, mood: 'happy' }, rob: { x: 26, mood: 'side' } });
      await peg('WHY is there a nest in my filing tray?', 'shock', 'nest');
      await g.date('We had a row about the hedge, so I moved out. It’s lovely and dry. There’s an egg in it already.', 'happy');
      await rob('I’ve moved in too. I’m not sleeping in a garden on my OWN.', 'side');
      await peg('We’re shut. We’re SHUT until they can fly. Under “E” for “Eggs”.', 'angry'); }
    g.burst(); g.client(false); g.meter(false); await g.ending(end);
    g.set(end === 'chaos' ? 'roof' : 'spring', { rob: { x: 62, mood: 'happy' }, you: { x: 26 } });
    await rob('I’m not good at thank you. So here’s a worm.', 'side'); S.gift = 1; g.save(); g.prop('worm');
    await say('note', 'Rob’s emergency worm. Use it once, to rescue somebody else’s awful date.');
    await rob('And that scrap of envelope? Turn it over. I never dared.', 'side'); g.prop('back');
    await say('note', 'It smells of pondweed. The postmark says COOKHAM. There’s a long chestnut feather stuck to it.');
    await g.card('One warm evening in May...');
    g.set('roof', { peg: { x: 64, mood: 'sad' }, you: { x: 24 } }); g.prop('back');
    if (await g.pick('Pondweed. Cookham. A feather. Where next?', 'The chip shop', 'Down the river') === 0) { await peg('I’ve checked the chip shop. Every day. For three years. For CLUES.', 'side'); await peg('Smell it again. That’s river, that is.', 'side', 'pigeonsmell'); }
    await peg('Cookham’s down the river. And I know who’s got hair that colour.', 'shock');
    await peg('Greta. Greta the GREBE. Begins with G.', 'angry');
    await peg('Go. Find out. Then come back and lie to me.', 'sad');
    g.put('extra', { x: 40, who: 'swift', in: 'fly', back: 1 }); g.sfx('swift');
    await say('extra', 'DID SOMEBODY SAY RIVER? GET ON! I DON’T STOP!', 'happy', null, 'Zip, swift');
    g.next('Jump on Zip’s back');
  } }
];

// Said by Zip during the flight: [seconds in, line, fact]
const FLIGHT = [
  [1.5, 'Hold on to my neck! Not THAT tight!'],
  [6, 'I haven’t landed since last summer!', 'noland'],
  [12, 'Ooh, midges! Steer me into them! That’s my dinner!'],
  [18, 'I roll them into a ball in my throat. For the kids!', 'swiftFood'],
  [24, 'That’s rain. Go round it! I’m not waterproof, I’m FAST!'],
  [31, 'My cousin did 111 kilometres an hour. Flapping!', 'speed'],
  [38, 'My nest’s all feathers and spit. My wife says it’s homely.', 'swiftNest'],
  [44, 'See that bend in the river? That’s Cookham!']
];
const FLYBY = [[3, 'Pangbourne'], [14, 'Reading'], [26, 'Henley'], [36, 'Marlow'], [45, 'Cookham']];

// The hello at the other end, which is where the test stops.
const ARRIVE = async g => {
  g.client(false); g.meter(false);
  g.set('river', { you: { x: 20, small: 1 } }); g.put('extra', { x: 52, who: 'swift', in: 'fly', back: 1 });
  await g.card('Cookham. The river, at sunset.');
  await g.say('extra', 'This is you! I’m not stopping! I’ve got four hundred flies in my mouth!', 'happy', null, 'Zip, swift');
  g.drop('extra'); g.sfx('splash'); g.put('extra', { x: 66, who: 'grebe', in: 'up', mood: 'happy' });
  await g.say('extra', 'You’re in my dancing spot. We do it chest to chest, with weed. You need a partner. And weed.', 'happy', 'grebeDance', 'Greta');
  await g.say('extra', 'Hang on. Little bow tie. Big worried face. You’re from the agency.', 'shock', null, 'Greta');
  await g.say('extra', 'Oh no. Did PEG send you?', 'shock', null, 'Greta');
};
