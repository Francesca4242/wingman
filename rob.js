// Rob's story. Everything he and his dates say is in this file. The machinery is in story.js.
// Facts marked f('robin', 0) come straight from cases.js. New ones say where they were checked.
// The number is the chapter's own `k`, not its place in the list. The last word is a check: the fact must contain it.
const f = (id, k, word) => { const text = BIRDS.find(x => x.id === id).cases.find(c => c.k === k).fact; if (!text.includes(word)) console.error(`Wrong fact: ${id} ${k} should mention “${word}”`); return { bird: id, text }; };
const FACTS = {
  patch: f('robin', 0, 'guard their own patch'), speckles: f('robin', 1, 'speckled'), sing: f('robin', 2, 'sing through the winter'), nest: f('robin', 3, 'wellies'), feed: f('robin', 4, 'feeds his partner'),
  grudge: f('jackdaw', 3, 'scolding'), vote: f('jackdaw', 4, 'vote'),
  pellets: f('barnowl', 1, 'layer of old pellets'), pelletHow: f('barnowl', 2, 'come back up'), owlShare: f('barnowl', 3, 'give food'), owlHatch: f('barnowl', 4, 'hatches'),
  noland: f('swift', 0, 'never landed'), swiftNest: f('swift', 1, 'spit'), pressups: f('swift', 2, 'exercise their wings'), torpor: f('swift', 3, 'low-power'), swiftFood: f('swift', 4, 'one ball in the throat'),
  titNest: f('longtail', 0, 'lichen'), titHelp: f('longtail', 1, 'help to feed'), titHuddle: f('longtail', 2, 'squeeze up'),
  grebeDance: f('grebe', 0, 'weed dance'), grebeLift: f('grebe', 1, 'backs'), grebeFeather: f('grebe', 2, 'Feathers'), grebeHide: f('grebe', 3, 'pull weed over'),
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
// tell: something they say about themselves. It comes true twice, in `event` and in `cat`. Spot it both times for the secret ending.
// The kind-sounding answer to those two is always the wrong one. save: the one chance to stop them leaving.
const DATE_BITS = {
  ruby: { land: 'Nice post. Mine now.', shout: 1,
    a: { set: ['She’s on my singing post. My BEST post.'], q: 'Ruby has taken Rob’s post', o: ['Sing her off it', 'Offer to share it'], win: 0,
      r: [['narr|Rob sang. Ruby sang back. It went on for ages. A dog left.', 'date|That was the best argument of my LIFE.'], ['date|Share it? SHARE it? Are you ill?', 'narr|He’s not ill. He’s being polite. It doesn’t suit him.']], fact: 'sing' },
    bold: { label: 'Start a duet', hint: 'Ruby loves a fight. She may love this one too much.', odds: .65, magic: ['They sang the whole street quiet. Even the bins went quiet.', 'Same time tomorrow? I’ll bring the low notes.'], flop: ['Rob hit the high note. So did Ruby. So did the greenhouse.', 'That’s coming out of your half.'] },
    tell: 'If I’m screaming, I’m happy. It’s when I go QUIET. I went quiet once and a gutter fell off.',
    save: { say: 'I’ve had better rows with a BIN.', o: ['“Sorry, Ruby”', '“SIT DOWN!”'], win: 1, yes: 'THERE he is. Ten more minutes.', no: 'Sorry? SORRY? I’m going home to shout at somebody interesting.', rob: 'She didn’t even slam the gate. That’s how bad it was.' },
    event: { when: 'At teatime...', fact: 'sing', set: ['narr|Ruby’s having a sing-off with the whole street. So far she’s beaten two wrens and a car alarm.', 'date|ROB! YOUR HEDGE IS TOO GREEN! YOUR FACE IS TOO ORANGE!'], q: 'Ruby is screaming at Rob', o: ['Say sorry to her', 'Scream back'], win: 1,
      r: [['date|What are you sorry FOR? I was having a NICE TIME.', 'rob|I said sorry for the hedge. I love that hedge.'], ['rob|YOUR FACE IS TOO ORANGE AS WELL!', 'date|Finally. Somebody who LISTENS.']] },
    cat: { set: 'narr|Ruby opens her beak. Nothing comes out. She’s never been this quiet.', q: 'Ruby’s gone silent', o: ['Stand well back', '“It’s all right, Ruby”'], win: 0,
      r: [['narr|She sings one note. The gutter comes off the wall. It lands on the cat.', 'date|That’s two gutters. I’m not proud. I am, actually.'], ['date|Shh! You’ve put me off! I had a gutter lined up!']] },
    mirror: 'You’ve been fighting YOURSELF? And you’re not even winning?', soft: 'I shout because it’s quiet at mine. You could shout at me instead.', nest: ['She’s built it in my HEDGE. The exact middle!', 'Best spot on the road. I told you I’d have it off you.'] },
  hetty: { land: 'Is anybody using that welly?', shout: 0,
    a: { set: ['She keeps looking at the welly. Not at me. At the welly.'], q: 'Hetty wants the welly', o: ['“Not the welly”', '“Have both wellies”'], win: 1,
      r: [['date|Fine. It had a draught anyway.', 'rob|She measured the shed instead. She measured ME.'], ['date|BOTH? Nobody’s ever given me both.', 'rob|She’s crying into the left one. I think that’s good?']], fact: 'nest' },
    bold: { label: 'Show her the shed', hint: 'She’ll love it. She may also take it apart.', odds: .6, magic: ['She found eleven flower pots and a hat. She held Rob’s wing the whole time.', 'This is the most beautiful shed I’ve ever been in.'], flop: ['She moved one shelf. Just one. It was holding up the other shelves.', 'It’s open-plan now.'] },
    tell: 'I only mend things when I’m nervous. When I’m happy I just stand there. It’s very boring. You’ll love it.',
    save: { say: 'I’ve got a wheelbarrow to get back to.', o: ['“My gate’s fallen off”', '“You look lovely”'], win: 0, yes: 'Fallen off HOW? Don’t touch it. Don’t BREATHE on it.', no: 'Lovely’s no good to me. Has it got hinges?', rob: 'I haven’t got hinges. Nobody said there’d be hinges.' },
    event: { when: 'By lunchtime...', set: ['narr|Hetty’s mended the gate, the tap and next door’s tap. Now she’s taking the roof off the shed.', 'date|It’s fine! I’m fine! Has anybody got a smaller screw?'], q: 'Hetty can’t stop mending', o: ['“Thank you, Hetty!”', 'Hide her spanner'], win: 1,
      r: [['date|You’re welcome! I’ll do the chimney next!', 'rob|We haven’t GOT a chimney. Oh. We have now.'], ['date|...I’ve never stayed anywhere long enough to see if the roof holds.', 'rob|It’s holding. Look. We’re both just standing here.']] },
    cat: { set: 'narr|Hetty isn’t building anything. She’s just standing there, smiling at the cat.', q: 'Hetty’s doing nothing', o: ['Tell her to hide', 'Do nothing as well'], win: 1,
      r: [['date|Rob, MOVE! You’re standing on the string!'], ['narr|A welly drops out of the hedge. It fits the cat perfectly.', 'date|I put that up on Tuesday. See? You did get your welly back.']] },
    mirror: 'I can have that mirror off in two minutes. I’ve got a spanner.', soft: 'I always build for two. Nobody’s ever asked who the other one’s for.', nest: ['She’s built it in the KETTLE. I was going to use that kettle.', 'You haven’t made a cup of tea in your life, Robert.'] },
  ingrid: { land: 'So mild! I’m sweating.', shout: 0,
    a: { set: ['It’s minus two. She says it’s “beach weather”. I can’t feel my feet.'], q: 'Ingrid thinks this is warm', o: ['“Yeah. Boiling.”', '“I’m freezing”'], win: 1,
      r: [['narr|Rob fanned himself with a leaf. Then he went blue. Then he fell in the bird bath.', 'date|It’s frozen. He’s just lying on it.'], ['rob|She’s moved one centimetre closer.', 'narr|For a robin, that’s basically a wedding.']], fact: 'visitor', fact2: 'patch' },
    bold: { label: 'Ask her to stay', hint: 'It’s early. But she did say it depends who asks.', odds: .55, magic: ['She didn’t say yes. She took off her hat.', 'It’s warm here. In one particular place. Next to you.'], flop: ['He said “Stay for ever.” It was the first date. A leaf fell. Nobody spoke.', 'Shall we start with pudding?'] },
    tell: 'At home, “not bad” is the nicest thing you can say. My parents said it at their wedding. People wept.',
    save: { say: 'It’s very good weather for flying home.', o: ['“I’m asking you to stay”', '“Safe journey!”'], win: 0, yes: 'You asked. In WORDS. I need to sit down.', no: 'Thank you. I’ll send a postcard. It’ll be of a rock.', rob: 'I was being POLITE. Why does that never work?' },
    event: { when: 'After lunch...', fact: 'visitor', set: ['narr|Ingrid’s cousin Bjørn has come to fetch her home. He’s brought a timetable.', 'date|Look at it, Bjørn. The hedge. The shed. Rob. It’s... not bad.'], q: 'Rob looks crushed', o: ['“She LOVES it, Rob!”', '“I think it’s nice, Rob”'], win: 0,
      r: [['rob|She does? Is that why Bjørn’s crying?', 'date|Don’t look at me. I’ve never been so emotional. I may blink.'], ['rob|Not BAD? I’ve swept that path TWICE.', 'date|He’s gone to sit in the shed. I gave him the best words I’ve got.']] },
    cat: { set: 'date|Oh. That’s quite a big cat.', q: 'Ingrid says it’s “quite” big', o: ['Calm. Give her space', 'That’s her SCREAMING!'], win: 1,
      r: [['date|It’s now quite close. I’d call this a slight worry.'], ['rob|She’s TERRIFIED! Right. Both of us. Chests out.', 'date|At home we have lynx. You are a small orange lynx. Shoo. It worked!']] },
    mirror: 'At home we call that a lake. We don’t punch it.', soft: 'I fly all that way each year. Nobody has ever asked what time I’ll be back.', nest: ['It’s March. The wind changed. And she didn’t GO.', 'I’ve built it in the plant pot. I’m told this is a commitment.'] },
  luna: { land: 'Sorry I’m late. It’s daytime.', shout: 0,
    a: { set: ['She’s fallen asleep. Standing up. In the middle of my story.'], q: 'Luna is fast asleep', o: ['Wake her up', 'Let her sleep'], win: 1,
      r: [['narr|Rob coughed. Rob coughed again. Rob dropped a flower pot.', 'date|I was dreaming about a nice quiet garden. Then I woke up here.'], ['narr|Rob stood guard for three hours and shouted at nobody.', 'date|I’ve never slept next to anyone before. You didn’t eat me. Lovely date.']], fact: 'night' },
    bold: { label: 'Sing in the dark', hint: 'Night-time is her world. Rob is usually asleep by now.', odds: .65, magic: ['One street lamp. Two robins. Nobody for miles.', 'That’s the first time anyone’s sung BACK.'], flop: ['He started beautifully. Then he yawned in the middle, fell off the branch and landed on a cat.', 'It wasn’t a big cat.'] },
    tell: 'Falling asleep’s a compliment. I only YAWN when I’m frightened. I yawned all through my first flight.',
    save: { say: 'I might go. It’s nearly noon. I’ve got things to sleep through.', o: ['“Have a coffee!”', '“It’s dark in the shed”'], win: 1, yes: 'Dark? PROPERLY dark? Why didn’t you say?', no: 'Coffee. In the daytime. We’re from different worlds, Rob.', rob: 'What’s wrong with coffee? What IS coffee?' },
    event: { when: 'Three in the morning...', bg: 'dusk', fact: 'night', set: ['narr|They’ve shut the main road. There isn’t a sound. Luna’s never heard nothing before.', 'date|Lovely. Peaceful. Yaaaawn. Ever so nice.'], q: 'Luna can’t stop yawning', o: ['Tuck her in', 'Keep her up'], win: 1,
      r: [['date|Goodnight. I’ll just lie here. With my eyes open. In the silence.', 'rob|I can HEAR her blinking.'], ['rob|It was quiet at mine for ages. You get through it. You shout a bit.', 'date|...Could I hear a bit of shouting?']] },
    cat: { set: 'narr|Luna looks the cat right in the eye and does an enormous yawn.', q: 'Luna’s yawning at a cat', o: ['Sing! Quick!', 'Let her rest'], win: 0,
      r: [['narr|Rob sings the three-in-the-morning song. Luna stops yawning. The cat starts.', 'date|It’s asleep. I’ve never sent anybody else to sleep before.'], ['date|I’m not TIRED, Rob, there’s a CAT!']] },
    mirror: 'I sing to my reflection in the bus stop. We’re all doing our best.', soft: 'I thought it was only me who’s awake at three, hoping somebody’s listening.', nest: ['She’s built it in the lantern. In my own shed. I didn’t hear a THING.', 'I did it at night. I’m very considerate.'] },
  marge: { land: 'Keith dropped me off.', shout: 0,
    a: { set: ['There’s a HUMAN in my garden. It’s got a SPADE.'], q: 'It’s Keith. He’s digging', o: ['Chase Keith off', 'Follow the spade'], win: 1,
      r: [['narr|Rob flew at Keith’s hat. Keith said “Aww, look, he likes me.”', 'date|That’s KEITH, you lunatic. He’s got feelings.'], ['narr|Forty worms. FORTY. Rob had to have a sit down.', 'date|Told you. You don’t want a man. You want a Keith.']], fact: 'gardener' },
    bold: { label: 'Eat from Keith’s hand', hint: 'Rob hates being touched. But Marge would never forget it.', odds: .55, magic: ['He did it. One foot. One second. One mealworm.', 'He’s shaking. I’ve never been so proud of anyone who wasn’t Keith.'], flop: ['He missed the worm and bit the thumb. Keith said a word we can’t repeat.', 'He’s never said that word before. Not even at the slugs.'] },
    tell: 'Keith gets lonely. Keith cries at adverts. Some of that might be me. I don’t like to make a fuss.',
    save: { say: 'Keith’ll be wondering where I am.', o: ['“Who’s Keith?”', '“Bring Keith!”'], win: 1, yes: 'You’d have us BOTH? He’ll want a deckchair.', no: 'Keith’s left something in the oven. For ever.', rob: 'We haven’t GOT ovens.' },
    event: { when: 'After lunch...', set: ['narr|Keith’s bought a plastic robin for his lawn. It’s very shiny. It’s got lovely posture.', 'date|Keith’s worried it’s prettier than him. He’s not said anything. He’s just a bit upset.'], q: 'Marge says Keith’s upset', o: ['“Poor Keith!”', '“This isn’t about Keith”'], win: 1,
      r: [['date|I’ll tell him you said so. He’ll be very... yes. Poor Keith.', 'rob|I took Keith a worm. He screamed.'], ['date|...It never moults, Rob. It’s never had a bad feather in its life.', 'rob|It’s never told me off, either. I’d miss that by teatime.']] },
    cat: { set: 'date|Somebody help KEITH! Keith’s ever so frightened!', q: 'Keith’s indoors, doing a jigsaw', o: ['Go and check on Keith', 'Get in front of Marge'], win: 1,
      r: [['narr|Keith’s fine. He’s found a corner piece. Rob flies back very fast.'], ['date|KEEEEEEITH!', 'narr|Keith runs out in one slipper, with a hosepipe. The cat’s never coming back.']] },
    mirror: 'Keith does that. He says “Who’s THAT old man?” every morning.', soft: 'Keith goes in at five. It’s a long night after five.', nest: ['She’s built it in Keith’s COAT. In the pocket. He’s wearing a jumper now.', 'He says he’ll have the coat back in June.'] }
};

const EXTRAS_ROB = ['rain', 'carol', 'otis'];
const ENDINGS = {
  sweet: { t: 'Room for two', hint: 'Somebody has to say the word “our”.' },
  chaos: { t: 'The agency is shut', hint: 'What if it all goes a bit wrong?' },
  secret: { t: 'Everybody’s dad', hint: 'It’s said once and you laugh. Then it happens twice. What did you miss?' }
};

// One new message is waiting each time you come back.
// Test version 1 mixed up some of the facts. For each label: the fact people were really shown.
const SHOWN_V1 = { sing: 'speckles', nest: 'sing', feed: 'nest', speckles: 'feed', pelletHow: 'owlHatch', swiftFood: 'pressups', pressups: 'swiftFood', titHelp: 'titHuddle', grebeFeather: 'grebeHide', grebeLift: 'grebeFeather' };

const GOSSIP = [
  { who: 'jackdaw', t: 'Heard the row at Rob’s? We ALL did. We were trying to hold a vote.', fact: 'vote' },
  { who: 'barnowl', t: 'Don’t tell the wife I said this, but our bed is made of sick. She made it herself. It’s actually very soft.', fact: 'pellets' },
  { who: 'longtail', t: 'Our nest fell down, so we’re helping my brother with his. He hasn’t noticed yet that we’ve moved in.', fact: 'titHelp' },
  { who: 'swift', t: 'Can’t stop! Literally can’t! The kids are doing press-ups! Call you in ten months!', fact: 'pressups' },
  { who: 'grebe', t: 'Fed the baby a feather for breakfast. Health visitor went white. It’s NORMAL.', fact: 'grebeFeather' },
  { who: 'barnowl', t: 'The eldest gave her dinner to the little one. I had to go and stand outside. I’m not crying. It’s an owl thing.', fact: 'owlShare' }
];

/* ---------- the four scenes ---------- */
// The pace rule: the first swipe within four taps, and never more than five speech bubbles in a row without something to do.
// Lines written 'who|words' go through `tell`. g.check() comes after anything that can drain the spark.
const tell = async (g, line, mood, fact) => { const [w, t] = line.split('|'); await g.say(w, t, mood, fact); };
const outcome = async (g, x, c) => { const ok = c === x.win; for (const [k, l] of x.r[c].entries()) await tell(g, l, ok ? 'love' : l.startsWith('rob') ? 'sad' : 'side', k ? null : x.fact2); return ok; };
const SOLO = { rob: { x: 34, mood: 'side', hat: 'bow' }, you: { x: 88, small: 1 } };
// Who's left to ask. If everybody has walked out, everybody but the last one gets asked again.
const another = async (g, title) => { const S = g.S, no = ['frankie', ...(S.gone || [])], left = S.matches.filter(x => !no.includes(x)), more = left.length ? left : g.spare(no); S.date = await g.messages(more.length ? more : g.spare(['frankie', S.date]), title); S.notice = 0; S.warned = 0; S.spark = 45; g.save(); };

const ROB = [
  { id: 'match', title: 'Swipe and match', when: 'New Year’s Day. Pangbourne, by the Thames.', async run(g) {
    const { say, peg, rob, S } = g;
    g.set('roof', { peg: { x: 62, mood: 'plain' }, you: { x: 24 } });
    await peg('You’re the new wingman? You’re very small. You find birds love, I do the filing. Look normal, here’s one now.', 'side');
    g.sfx('knock'); g.drop('peg'); g.put('rob', { x: 62, mood: 'angry', in: 'right' }); g.client(true);
    await rob('I’m Rob. I’ve got a garden, a shed and a hedge. I’d like somebody to share them with. Nobody touches the hedge.', 'angry', 'patch');
    await rob('And be quick. It’s very quiet at mine. I mean... GOOD quiet.', 'side');
    const liked = await g.swipe(Object.keys(DATES_ROB));
    S.liked = liked; S.matches = await g.whoMatches(liked); g.save();
    g.set('roof', { rob: { x: 66, mood: 'shock' }, you: { x: 24 } });
    await rob(S.matches.length > 1 ? `${['Two', 'Three', 'Four', 'Five', 'Six'][S.matches.length - 2]} of them said YES? To ME?` : 'Somebody said yes. Somebody SAW me and said YES.', 'love');
    S.date = await g.messages(S.matches); g.save();
    g.set('roof', { rob: { x: 66, mood: 'happy' }, you: { x: 24 } });
    await rob(`${DATES_ROB[S.date].name}. Tomorrow. My garden. I’ll hide the good spade.`, 'happy');
    g.client(false); g.drop('rob'); g.put('peg', { x: 66, mood: 'sad', in: 'right' });
    await peg('I’d do the love part, but... my Percy went out to deliver a love letter. Three years ago. He never came back.', 'sad', 'pigeonpair');
    await peg('I never found out who it was FOR. But look. I’ve just found his delivery list.', 'shock');
    await say('note', 'The last stop, in Percy’s best writing: “6. Rob’s garden.”');
    g.next('Ask Rob what he’s hiding');
  } },

  { id: 'date', title: 'The first date', when: 'The next morning...', async run(g) {
    const { say, rob, S } = g; let shouted = 0, waiter = 0, surprise = 0; S.spark = 45; S.notice = 0; S.warned = 0; S.gone = [];
    g.client(true); g.meter(true); g.set('frost', SOLO);
    await rob('Percy? Never heard of him. Who’s Percy? Is she here yet?', 'side');
    if (await g.pick('Rob is a terrible liar', '“You KNEW him”', 'Let it go for now') === 0) { S.asked = 1; await rob('I’ve swept the leaves! Look at the LEAVES!', 'shock'); } else await rob('Thank you. I’m sweating through my feathers here.', 'happy');
    if (S.date === 'frankie') {
      g.put('date', { x: 68, who: 'frankie', mood: 'happy', in: 'right' });
      await g.date('Lovely boundary. South-facing hedge. Who’s your surveyor?', 'happy');
      await rob('Deep voice. Tape measure. Hang on... You’re a BLOKE.', 'shock');
      await g.date('I never said I wasn’t. You never asked. I’m in it for the garden.', 'side', 'patch');
      if (await g.pick('Frankie’s own patch is a patio now', 'Throw him out', 'Give him a worm') === 0) await rob('OUT! And leave the tape measure!', 'angry'); else { await rob('One worm. ONE. Then you go.', 'side'); await g.date('Nobody’s given me a worm since the patio.', 'sad'); }
      S.metFrankie = 1; g.drop('date'); await rob('Right. That was a disaster. Who else have I got?', 'sad');
      await another(g, 'Rob’s other matches'); g.meter(true); g.set('frost', SOLO); await g.card('One hour later...');
    }
    // One try at a date. False means they walked out, and somebody else gets asked.
    const date = async () => {
      const d = S.date, B = DATE_BITS[d]; g.put('date', { x: 72, who: d, mood: 'plain', in: 'right' });
      await g.date(B.land, 'happy');
      if (!shouted++) {
        await rob('THERE’S A ROBIN IN MY GARDEN!', 'angry', 'patch');
        const shout = await g.pick('It’s your date, Rob!', 'Shout at her anyway', 'Breathe. Let her in') === 0;
        if (shout && B.shout) { g.spark(14); await g.date('He SHOUTED at me. Ooh, he’s got lungs.', 'love'); }
        else if (shout) { g.spark(-14); await g.date('I’ve been here four SECONDS.', 'shock'); await rob('That was my friendly shout.', 'sad'); }
        else if (B.shout) { g.spark(-6); await g.date('Not even a shout? I got dressed up for this.', 'side'); }
        else { g.spark(12); await rob('...Hello. You can stand on that bit.', 'happy'); await g.date('It’s a lovely bit.', 'happy'); }
        if (!await g.check()) return false;
      }
      for (const l of B.a.set) await rob(l, 'shock', B.a.fact);
      const c = await g.pick(B.a.q, ...B.a.o); g.spark(c === B.a.win ? 13 : -17); await outcome(g, B.a, c);
      if (!await g.check()) return false;
      await g.date(B.tell, 'side');
      if (!waiter++) {
        g.put('extra', { x: 52, who: 'jackdaw', in: 'left', back: 1 });
        await say('extra', 'I’m Jack, from the chimney. Today’s special is a worm. The other special is half a worm.', 'plain', null, 'Jack, waiter');
        const w = await g.pick('One and a half worms', 'Give her the big one', 'Eat it quickly'); g.drop('extra');
        if (w === 0) { g.spark(8); await g.date('Feeding me already? Bit keen. That’s normally for when I’m on eggs.', 'happy', 'feed'); } else { g.spark(-15); await rob('Mmf. What worm?', 'side'); await g.date('There’s a bit of worm on your chin.', 'side'); }
        if (!await g.check()) return false;
      }
      if (!surprise++) {
        const x = S.extra = g.fresh(EXTRAS_ROB);
        if (x === 'rain') {
          g.set('rain', null); g.sfx('thunder'); await say('narr', 'It starts to pour. The bow tie shrinks.', 'shock');
          if (await g.pick('It’s chucking it down', 'Run for the shed', 'Stay and sing') === 0) { g.spark(4); await rob('It’s a small shed. We’re quite close. This is FINE.', 'shock'); } else { g.spark(d === 'ruby' || d === 'luna' ? 13 : 7); await g.date('You look like a wet sock. Keep singing.', 'love', 'sing'); }
        } else if (x === 'carol') {
          g.put('extra', { x: 52, who: 'carol', in: 'left', back: 1 }); await say('extra', 'Hello, ROB. Did you get my card? Everyone got my card. I’m ON the card.', 'happy', 'postie', 'Carol, Rob’s ex');
          if (await g.pick('It’s Rob’s ex', 'Introduce everyone', 'Hide in the hedge') === 0) { g.spark(9); await g.date('I had her on my mantelpiece. She was on a log. It didn’t look like her.', 'happy'); } else { g.spark(-15); await say('extra', 'Is he in the hedge? He used to do that with me.', 'side', null, 'Carol, Rob’s ex'); }
        } else {
          g.put('extra', { x: 52, who: 'barnowl', in: 'left', back: 1 }); g.sfx('hrk'); await say('extra', 'Don’t mind me. Just passing. Hrk. HRRRK. Oh. That’s landed on your table.', 'side', 'pelletHow', 'Otis, barn owl');
          if (await g.pick('It’s a lump of fur and bones', '“How kind!”', 'Kick it away') === 0) { g.spark(8); await say('extra', 'The wife makes our bed out of those. You two will want one.', 'happy', 'pellets', 'Otis, barn owl'); } else { g.spark(5); await say('narr', 'It bounces. It bounces quite far. They both laugh for the first time.', 'happy'); }
        }
        g.drop('extra'); if (!await g.check()) return false;
      }
      g.set('dusk', null);
      await rob(S.spark > 55 ? 'It’s getting dark. She’s still here. Why is she still here?' : 'It’s getting dark. She hasn’t left. I’ve given her several chances.', 'side');
      const go = await g.luck({ safe: 'Say goodnight', bold: B.bold.label, hint: B.bold.hint, odds: Math.min(.92, B.bold.odds + (S.spark - 50) / 160) });
      if (go === 'safe') { g.spark(4); await rob('Goodnight. You can come back. If you want. I won’t shout.', 'happy'); await g.date('Shout a bit.', 'love'); return true; }
      const w = B.bold[go]; g.spark(go === 'magic' ? 24 : -18); await say('narr', w[0], go === 'magic' ? 'love' : 'shock'); await g.date(w[1], go === 'magic' ? 'love' : 'side');
      return go === 'magic' || await g.check();
    };
    while (!await date()) { await another(g, 'Rob’s other matches'); g.meter(true); g.set('frost', SOLO); await g.card('Take two...'.replace('two', ['two', 'three', 'four', 'five'][S.gone.length - 1] || 'a hundred')); }
    g.set('dusk', null); g.drop('date'); g.put('eyes', { x: 78, who: 'hedge', back: 1 }); g.sfx('rustle');
    await rob('She’s gone home. So who’s THAT in my hedge?', 'shock');
    g.next('See who’s in the hedge');
  } },

  { id: 'wrong', title: 'Something goes wrong', when: 'Four seconds later...', async run(g) {
    const { say, rob, S, peg } = g, d = S.date, D = DATES_ROB[d], B = DATE_BITS[d], E = B.event, F = 'Frankie';
    S.spark = Math.max(42, Math.min(70, S.spark)); S.warned = 0; S.notice = 0; S.left = 0; g.client(true); g.meter(true);
    g.set('dusk', { rob: { x: 30, mood: 'angry' }, you: { x: 90, small: 1 } }); g.put('extra', { x: 70, who: 'frankie', mood: 'happy', in: 'right' });
    await say('extra', (S.metFrankie ? 'Me again. It’s a very good hedge.' : 'Frankie. I’m here for the hedge, mate, not you.') + ' They put a patio on mine. I’ve been sleeping in a bus shelter.', 'sad', null, F);
    await rob('This is MY hedge. I’ve got a red chest and I’m not afraid to use it!', 'angry', 'fights');
    if (await g.pick('Robins can really hurt each other', 'Fight him!', 'Sing at him instead') === 0) { g.shake(); await say('narr', 'Rob loses a feather. Frankie loses an argument with a flower pot.', 'shock'); await rob('Ow. Not the face. I’ve got a girlfriend.', 'sad'); }
    else { await say('narr', 'Rob sings his angriest song. Frankie sings back. It’s quite pretty, actually.', 'happy'); await say('extra', 'You’re good, you know. A bit flat.', 'side', null, F); }
    g.weather('snow');
    if (await g.pick('It’s starting to snow', 'Send him away', 'Let him have the shed') === 1) await rob('One night. In the shed. Touch NOTHING.', 'side'); else await say('extra', 'Fair enough. Back to the bus shelter.', 'sad', null, F);
    g.drop('extra'); g.set('frost', { rob: { x: 30, mood: 'happy' }, you: { x: 90, small: 1 } }); await g.card('In the morning...');
    g.set('car', { rob: { x: 21, mood: 'angry' }, date: { x: 84, who: d, mood: 'shock', in: 'right' } });
    await g.date('I came back. Rob... who’s the OTHER one? In the car. You were screaming at him.', 'shock');
    await rob('Oh, HIM. That’s Big Kev. He lives in the wing mirror. I’ve fought him every day for a year.', 'angry');
    await rob('He never sleeps. He never blinks first. And he copies EVERYTHING I do.', 'angry', 'mirror');
    if (await g.pick('Big Kev is a reflection', 'Tell him it’s a mirror', '“Kev sounds tough”') === 0) { S.truth = 1; await rob('...So the time I nearly won. That was also me?', 'sad'); await g.date(B.mirror, 'side'); }
    else { S.truth = 0; await rob('He IS tough. He’s got my exact build.', 'happy'); await g.date('I’m not going to be the one to say it.', 'side'); }
    await rob('It’s just... he was always there. Every morning. Nobody else was.', 'sad');
    if (await g.pick(`${D.name} heard that`, '“Tell her that”', 'Quick! Do a joke') === 0) { S.brave = 1; g.spark(14); await rob('I don’t want a quiet garden. I just didn’t know how to stop shouting.', 'sad'); await g.date(B.soft, 'love'); }
    else { S.brave = 0; g.spark(-17); await rob('What do you call a robin with no garden? ...Me, probably.', 'sad'); await g.date('That wasn’t a joke, Rob.', 'sad'); }
    let here = await g.check();
    if (here) { // the thing that only happens with this partner
      await g.card(E.when); g.set(E.bg || 'frost', { rob: { x: 32, mood: 'side' }, date: { x: 74, who: d, mood: 'plain' } });
      await tell(g, E.set[0], 'shock', E.fact); await tell(g, E.set[1], d === 'ruby' ? 'angry' : 'side');
      const c = await g.pick(E.q, ...E.o); if (c === E.win) S.notice = 1; g.spark(c === E.win ? 14 : -17); await outcome(g, E, c); here = await g.check();
    }
    if (!here) { S.left = 1; g.set('frost', { rob: { x: 32, mood: 'sad' }, you: { x: 90, small: 1 } }); }
    await rob(here ? 'I’ve got to tell you about Percy. I was tiny. All speckles. Nobody notices you when you’re speckled.' : 'I might as well tell you about Percy now. I was tiny. All speckles. Nobody notices you when you’re speckled.', 'sad', 'speckles');
    await rob('He landed right there and said, “Lovely hedge.” Then he dropped something. It’s under that pot.', 'side');
    await g.lift('pot', 'Swipe the flower pot away', 'scrap');
    await say('note', 'A torn corner of an envelope. In Percy’s writing: “To my darling G...”');
    g.drop('date'); g.put('peg', { x: 74, mood: 'shock', in: 'top' }); g.sfx('gasp');
    await peg('G? My name doesn’t begin with G.', 'sad');
    g.next('Say something to Peg');
  } },

  { id: 'big', title: 'The big moment', when: 'The longest silence in the world, then...', async run(g) {
    const { say, rob, S, peg } = g; g.client(false); g.meter(false);
    g.set('roof', { peg: { x: 64, mood: 'sad' }, you: { x: 24 } });
    if (await g.pick('Peg is staring at the letter G', '“He loved YOU”', '“Let’s find out”') === 0) await peg('You never met him. You don’t get to say that.', 'angry'); else await peg('What if I don’t WANT to find out?', 'angry');
    await peg('Three years I’ve kept half a chip warm for that bird. Take his picture down.', 'sad');
    if (S.left) { g.put('rob', { x: 40, mood: 'sad', in: 'left' }); g.drop('you'); await rob('She’s not coming back. I’d like to try again. I’ve been practising not shouting.', 'sad'); await another(g, 'Rob tries again'); S.left = 0; }
    await g.card('Eleven weeks later. Spring.');
    const d = S.date, B = DATE_BITS[d], C = B.cat; S.spark = Math.max(42, Math.min(70, S.spark)); S.warned = 0;
    g.client(true); g.meter(true); g.set('spring', { rob: { x: 32, mood: 'shock' }, date: { x: 74, who: d, mood: 'happy' }, you: { x: 92, small: 1 } });
    await rob(B.nest[0], 'shock', 'nest'); await g.date(B.nest[1], 'happy');
    await g.date('Four eggs. I’m not moving. FEED ME.', 'angry', 'feed');
    if (await g.pick('She’s squeaking like a baby', 'Bring worms. Now', 'Say something lovely') === 0) { g.spark(9); await say('narr', 'Rob brings a worm. Then another. By teatime he’s brought sixty.', 'happy'); await g.date('That’s the most romantic thing I’ve ever swallowed.', 'love'); } else { g.spark(-17); await rob('Your eyes are like two little...', 'love'); await g.date('WORM.', 'angry'); }
    let here = await g.check(), go = '';
    if (here) {
      g.put('extra', { x: 53, who: 'cat', in: 'left', back: 1 }); g.sfx('cat'); await say('narr', 'A cat. On the wall. Looking at the nest.', 'shock');
      await tell(g, C.set, d === 'ingrid' || d === 'marge' ? 'shock' : 'side');
      const c = await g.pick(C.q, ...C.o), ok = c === C.win; if (ok) S.notice = (S.notice || 0) + 1; g.spark(ok ? 12 : -17); await outcome(g, C, c);
      if (!ok) { await rob('OI! WHISKERS! I’ve fought BIG KEV!', 'angry'); await say('narr', 'The cat’s never been shouted at by something so small. It leaves.', 'happy'); }
      g.drop('extra'); here = await g.check();
    }
    if (here) {
      await g.date('Rob. All this. The hedge, the shed, the shouting. Is it still YOUR garden?', 'side');
      go = await g.luck({ safe: '“You can visit”', bold: '“It’s OUR garden”', hint: S.brave ? 'He’s said harder things than this.' : 'He’s never shared anything. His voice may go.', odds: Math.min(.95, .3 + S.spark / 150 + (S.brave ? .15 : 0)) });
      if (go === 'safe') { g.spark(-12); await g.date('Visit. I LIVE here, Robert.', 'side'); } else if (go === 'magic') { g.spark(24); await rob('It’s our garden. Our hedge. You can even touch it.', 'love'); await g.date('I’ve been touching it for weeks.', 'love'); } else { g.spark(-14); await rob('It’s... our... gar... gargle.', 'shock'); await g.date('Did you just say “our gargle”?', 'happy'); }
    }
    const end = S.end = here && S.notice === 2 ? 'secret' : here && S.spark >= 55 && go !== 'safe' ? 'sweet' : 'chaos'; let line; S.ends[end] = 1; g.save();
    await g.card(end === 'chaos' ? 'The next morning, at the agency...' : 'Three weeks later...');
    if (end === 'secret') { g.set('spring', { rob: { x: 26, mood: 'side' }, date: { x: 56, who: d, mood: 'happy' }, extra: { x: 86, who: 'frankie', mood: 'happy' } });
      await rob('Next door’s blackbird babies were crying. I couldn’t think with that noise.', 'side');
      await g.date('He’s been feeding them for a WEEK. And our four. They’re bigger than he is.', 'love', 'otherkids');
      await say('extra', 'He feeds me as well. I’m not even a baby. I just opened my mouth.', 'happy', null, 'Frankie');
      line = 'Rob: “Shut up. I’m not crying. It’s a worm.”'; }
    else if (end === 'sweet') { g.set('spring', { rob: { x: 34, mood: 'love' }, date: { x: 70, who: d, mood: 'love' } });
      await say('narr', 'Four chicks. Brown, speckled and furious about everything.', 'love', 'speckles');
      await g.date('They’ve got your voice.', 'happy'); await rob('They’ve got OUR garden.', 'love');
      line = S.truth ? 'Somebody’s put a sock over the wing mirror. Rob says Kev’s retired.' : 'He still waves at Big Kev every morning. Kev always waves back.'; }
    else { g.set('roof', { peg: { x: 82, mood: 'shock' }, date: { x: 54, who: d, mood: 'happy' }, rob: { x: 26, mood: 'side' } });
      await peg('WHY is there a nest in my filing tray?', 'shock', 'nest');
      await g.date('We had a row about the hedge, so I moved out. It’s lovely and dry. There’s an egg in it already.', 'happy');
      await rob('I’ve moved in too. I’m not sleeping in a garden on my OWN.', 'side');
      line = 'Peg: “We’re SHUT until they can fly. Filed under E, for Eggs.”'; }
    g.burst(); g.client(false); g.meter(false); await g.ending(end, line);
    g.set(end === 'chaos' ? 'roof' : 'spring', { rob: { x: 62, mood: 'happy' }, you: { x: 26 } });
    await g.lift('gift', 'It’s from Rob. Swipe to unwrap it', 'worm'); S.gift = 1; g.save();
    await say('note', 'Rob’s emergency worm. Use it once, to rescue somebody else’s awful date.');
    await rob('I’m not good at thank you. And that bit of envelope? Turn it over. I never dared.', 'side');
    await g.lift('scrap', 'Swipe to turn it over', 'back');
    await say('note', 'It smells of pondweed. The postmark says COOKHAM. There’s a long chestnut feather stuck to it.');
    await g.card('One warm evening in May...');
    g.set('roof', { peg: { x: 64, mood: 'sad' }, you: { x: 24 } }); g.prop('back');
    if (await g.pick('Pondweed. Cookham. A feather. Where next?', 'The chip shop', 'Down the river') === 0) await peg('I’ve checked the chip shop. Every day. For three years. For CLUES. Smell it again. That’s river, that is.', 'side', 'pigeonsmell');
    await peg('Cookham’s down the river. And I know who’s got hair that colour. Greta. Greta the GREBE. Begins with G.', 'angry');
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
