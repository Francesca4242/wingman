// All the birds, their love lives and the facts. To add a bird: draw it in birds-art.js, then add an entry here.
// Every bird has three cases. A case has a `type`:
//   pick  - choose one of three plans      myth - is this true or made up?
//   match - choose the right picture       catch - tap the good things as they pop up
//   dance - copy the moves                 odd  - find the egg that doesn't belong
// `fact` is what the player learns. `clue` is how the golden quiz asks about it later.

const BIRDS = [
  { id: 'gentoo', name: 'Gary', species: 'Gentoo penguin', home: 'Antarctica and nearby islands', c: ['#262b38', '#f5812a'],
    present: ['pebble', 'A really good pebble', 'Gary says it is his second best one. He is keeping the best one.'],
    cases: [
      { stage: 'Flirting', type: 'pick', say: 'She looked at me. What do I DO?', setup: 'Gary has spotted someone special across the colony. He has one chance to impress her.',
        opts: [
          { t: 'Bring her a pebble', ok: 1 },
          { t: 'Puff up a giant red throat balloon', why: 'Gary does not have one. That is how male frigatebirds do it!' },
          { t: 'Build her a blue art gallery', why: 'Lovely thought, but that is a satin bowerbird’s trick.' }],
        fact: 'Male gentoos carry stones back to their partner during courtship, and the pair use them to build a nest. The stories about searching a whole beach for one perfect pebble are exaggerated, but the pebbles are real.',
        clue: 'Which bird woos a partner by carrying stones to the nest?' },
      { stage: 'Nesting', type: 'catch', say: 'We need a nest. Ours is a puddle.', setup: 'The snow is melting and the nest site is getting soggy.', ask: 'Tap the pebbles. Leave the snow and the fish.',
        good: ['pebble'], bad: ['snowball', 'fish'],
        fact: 'A heap of stones lifts the eggs above the icy meltwater. Good pebbles are so useful that penguins steal them from their neighbours’ nests.',
        clue: 'Whose nest is a heap of stones that keeps eggs out of meltwater?' },
      { stage: 'Raising chicks', type: 'pick', say: 'Two chicks. Both screaming. One fish supper.', setup: 'Both of Gary’s chicks want feeding first and nobody will wait their turn.',
        opts: [
          { t: 'Run away and make them chase you', ok: 1 },
          { t: 'Make them sing for it', why: 'They are already making plenty of noise, Gary.' },
          { t: 'Let them share one beakful', why: 'Chaos. Fish everywhere. Nobody is happy.' }],
        fact: 'Some penguin parents really do sprint off and make the chicks chase them for food. A study of chinstrap penguins, close cousins of gentoos, found it separates the two chicks so each can be fed without squabbling.',
        clue: 'Whose family includes parents that run away so the chicks chase them for dinner?' }] },

  { id: 'bowerbird', name: 'Stevie', species: 'Satin bowerbird', home: 'Eastern Australia', c: ['#27336f', '#5b8cff'],
    present: ['bluecap', 'A blue bottle top', 'The pride of his collection. This is a very big deal.'],
    cases: [
      { stage: 'Flirting', type: 'catch', say: 'She only likes blue. Help me decorate!', setup: 'Stevie has built an avenue of sticks called a bower. Now it needs decorating, and he has strong opinions about colour.', ask: 'Tap everything blue. Nothing else.',
        good: ['bluecap', 'bluefeather', 'blueberry', 'bluepeg'], bad: ['redberry', 'redcap', 'coin'],
        fact: 'Male satin bowerbirds decorate their bowers with blue things: feathers, berries, flowers and even bottle tops and clothes pegs. They also steal decorations from each other.',
        clue: 'Which bird decorates with blue bottle tops and pegs?' },
      { stage: 'First date', type: 'pick', say: 'I danced at her and she flinched.', setup: 'Stevie’s dance is loud, buzzy and a bit much. She has just jumped backwards.',
        opts: [
          { t: 'Calm it down and watch how she reacts', ok: 1 },
          { t: 'Dance even harder', why: 'She has left. Males who startle females are less successful.' },
          { t: 'Hide until she goes', why: 'She came to see a show, Stevie. Give her some show.' }],
        fact: 'Scientists built a robot female bowerbird to test this. The most successful males danced intensely but toned it down when she looked startled. Listening is attractive.',
        clue: 'Which bird was tested with a robot girlfriend?' },
      { stage: 'Parenting', type: 'myth', say: 'So... do I move into the nest now?', setup: 'She is ready to lay eggs. Stevie is looking at his beautiful bower.', claim: 'The bower is a nest, and Stevie will help raise the chicks in it.', ans: 0,
        fact: 'A bower is only for showing off. The female builds a separate nest in a tree and raises the chicks by herself, while he stays home rearranging his blue things.',
        clue: 'Whose famous building is for showing off, and is never used as a nest?' }] },

  { id: 'grebe', name: 'Greta', species: 'Great crested grebe', home: 'Lakes across Europe, Asia, Africa and Australia', c: ['#c8571e', '#7b5647'],
    present: ['weed', 'A beakful of waterweed', 'Still dripping. She dived for it specially.'],
    cases: [
      { stage: 'First date', type: 'dance', say: 'He knows the whole dance. I do not.', setup: 'Grebes dance together, so Greta has to match her partner move for move.',
        moves: [['Shake head', 'shake'], ['Dive', 'dive'], ['Rise up', 'rise'], ['Flick weed', 'spin']],
        fact: 'Courting grebes shake their heads face to face. Then, in the “weed dance”, they paddle so hard they rise out of the water chest to chest, holding beakfuls of waterweed.',
        clue: 'Which pair rises out of the water chest to chest, holding weed?' },
      { stage: 'Raising chicks', type: 'pick', say: 'The chicks are out! There are pike in here!', setup: 'Greta’s stripy chicks have just hatched, and there are hungry fish below.',
        opts: [
          { t: 'Carry them on your back', ok: 1 },
          { t: 'Hide them in a tree', why: 'Grebes nest on the water and are hopeless at climbing.' },
          { t: 'Tuck them in a pouch', why: 'Wrong animal entirely. Try a kangaroo.' }],
        fact: 'Young grebe chicks ride around on their parents’ backs, tucked in the feathers, for their first few weeks. One parent often gives lifts while the other fetches food.',
        clue: 'Whose chicks spend their first weeks riding on a parent’s back in a lake?' },
      { stage: 'Raising chicks', type: 'myth', say: 'I have fed the baby a feather. Is that bad?', setup: 'It was one of Greta’s own. The chick seems pleased.', claim: 'Grebe parents feed feathers to their chicks on purpose.', ans: 1,
        fact: 'It is true! Feathers are often among a grebe chick’s very first meals. The best explanation is that they form a plug in the stomach that holds back sharp fish bones, though scientists are still working it out.',
        clue: 'Which parents feed their babies feathers?' }] },

  { id: 'kingfisher', name: 'Finn', species: 'Common kingfisher', home: 'Rivers across Europe, Asia and North Africa', c: ['#1277bd', '#f07f2a'],
    present: ['fish', 'One small fish', 'Handed over head first, because Finn has manners.'],
    cases: [
      { stage: 'Flirting', type: 'match', say: 'Which one of these is a girl?', setup: 'Both of these kingfishers look gorgeous. Finn would like to ask out the female. Look closely.', ask: 'Tap the female',
        opts: [{ art: ['kingfisher', 'f'], ok: 1 }, { art: ['kingfisher', ''], why: 'That one has an all-black beak, so he is another male. Awkward.' }],
        fact: 'Look at the beak. A male’s is all black, but the lower half of a female’s is orangey-red. Birdwatchers remember it as lipstick.',
        clue: 'Which females can be told apart by their “lipstick”?' },
      { stage: 'First date', type: 'pick', say: 'I caught her a fish. How do I hand it over?', setup: 'Dinner is served. But there is a right way to pass someone a fish.',
        opts: [
          { t: 'Head pointing towards her', ok: 1 },
          { t: 'Tail pointing towards her', why: 'The scales and fins would catch in her throat. Not romantic.' },
          { t: 'Cut into small pieces', why: 'With what? Kingfishers swallow fish whole.' }],
        fact: 'A male kingfisher turns the fish round so it goes down her throat head first. That way the fins and scales fold flat and she does not choke.',
        clue: 'Who carefully turns a fish round before giving it to their date?' },
      { stage: 'Nesting', type: 'pick', say: 'She wants a place by the river.', setup: 'Location, location, location. Where should they build?',
        opts: [
          { t: 'Dig a tunnel in the riverbank', ok: 1 },
          { t: 'Float a nest on the water', why: 'That is more of a grebe thing.' },
          { t: 'Weave a nest in the reeds', why: 'The reed warblers have already moved in there.' }],
        fact: 'Kingfishers dig a tunnel into a steep riverbank, usually 60 to 90 cm long, with a chamber at the end for the eggs. Both partners do the digging.',
        clue: 'Which colourful couple digs a tunnel in a riverbank?' }] },

  { id: 'puffin', name: 'Muffin', species: 'Atlantic puffin', home: 'North Atlantic coasts and islands', c: ['#f5672a', '#4e6076'],
    present: ['sandeel', 'Two sandeels', 'From Muffin, who had several more but got hungry.'],
    cases: [
      { stage: 'Flirting', type: 'match', look: 'w', say: 'Am I dressed for this?', setup: 'Spring is coming and Muffin is still in his winter outfit. Which look says “ready for love”?', ask: 'Tap the breeding season look',
        opts: [{ art: ['puffin', ''], ok: 1 }, { art: ['puffin', 'w'], why: 'That is the winter look: grey face and a small, dull beak.' }],
        fact: 'A puffin’s bright beak is seasonal. After breeding it sheds the colourful outer plates, its face turns grey, and the whole outfit grows back in time for spring.',
        clue: 'Whose colourful beak falls partly off after the breeding season?' },
      { stage: 'Reunited', type: 'pick', say: 'My love is back from sea! Quick, how do I say hi?', setup: 'After a winter apart on the ocean, they are both back at their burrow.',
        opts: [
          { t: 'Rub beaks together', ok: 1 },
          { t: 'Drum on a hollow tree', why: 'That is the palm cockatoo, who even makes his own drumstick.' },
          { t: 'Give a formal bow and leave', why: 'After months apart? Muffin, no.' }],
        fact: 'Puffin pairs greet each other by rubbing and tapping their beaks together. It is called billing. Pairs often return to the same burrow year after year.',
        clue: 'Which couple greets each other by “billing” outside a burrow?' },
      { stage: 'Raising chicks', type: 'catch', say: 'The puffling is hungry AGAIN.', setup: 'Baby puffins are called pufflings. This one has an enormous appetite.', ask: 'Tap the sandeels. Leave the jellyfish and plastic.',
        good: ['sandeel'], bad: ['jelly', 'plastic'],
        fact: 'Puffins bring home about 10 fish per trip, and one in Britain was seen with 62. Backward-pointing spines in the mouth hold the catch in place while the bird grabs more.',
        clue: 'Who can hold dozens of fish in one beak?' }] },

  { id: 'jackdaw', name: 'Jack', species: 'Jackdaw', home: 'Europe, western Asia and North Africa', c: ['#363b48', '#a9b4cc'],
    present: ['wool', 'A tuft of wool', 'Borrowed from a sheep. The sheep has not been told.'],
    cases: [
      { stage: 'Going steady', type: 'pick', say: 'I think she’s the one. What do I do?', setup: 'Jack is young, but he is serious. How do jackdaws show it?',
        opts: [
          { t: 'Share your food and preen her', ok: 1 },
          { t: 'Find someone new every spring', why: 'That is not the jackdaw way at all.' },
          { t: 'Moonwalk along a branch', why: 'Save it for the red-capped manakin.' }],
        fact: 'Jackdaws form long-term pairs that often last for life. Partners share food, even placing it right in the other’s throat, and preen each other’s feathers.',
        clue: 'Which member of the crow family shares food with a partner it often keeps for life?' },
      { stage: 'Trouble', type: 'pick', say: 'Someone is trying to steal our hole!', setup: 'Good nest holes are hard to find and a rival jackdaw is peering in.',
        opts: [
          { t: 'Stare at him', ok: 1 },
          { t: 'Pretend nobody is home', why: 'An empty hole is exactly what he is looking for.' },
          { t: 'Dig a new hole', why: 'Jackdaws cannot dig their own. They have to defend the one they have.' }],
        fact: 'Those pale eyes work like an “occupied” sign. When scientists put pictures of bright jackdaw eyes in nest boxes, other jackdaws were put off going in.',
        clue: 'Whose pale stare warns rivals away from the nest hole?' },
      { stage: 'Nesting', type: 'catch', say: 'The chimney is pokey. We need something soft.', setup: 'Jack and his partner have dropped enough sticks down a chimney to make a base. Now for something soft.', ask: 'Tap the wool and hair. Leave the coins and nails.',
        good: ['wool', 'hair'], bad: ['coin', 'nail'],
        fact: 'Jackdaws fill a hole or chimney with sticks, then line it with soft things such as wool and hair. The pair build it together, and carry material equally often.',
        clue: 'Who fills chimneys with sticks and lines them with wool?' }] },

  { id: 'mandarin', name: 'Mandy', species: 'Mandarin duck', home: 'East Asia, with wild flocks in Britain too', c: ['#f08a24', '#1f6b57'],
    present: ['sail', 'An orange sail feather', 'He won’t need it. He’s moulting.'],
    cases: [
      { stage: 'Flirting', type: 'match', say: 'My friend set me up. Which one is he?', setup: 'Mandy is meeting a male mandarin duck by the lake. Two ducks are waiting.', ask: 'Tap the male',
        opts: [{ art: ['mandarin', ''], ok: 1 }, { art: ['mandarin', 'f'], why: 'That is another female. Soft grey feathers and a white line behind the eye.' }],
        fact: 'The male has the orange sails, green crest and red beak. The female is soft grey with a neat white eye ring. Her quiet colours help hide her while she sits on eggs.',
        clue: 'Which duck has males with orange sails on their backs?' },
      { stage: 'Trouble', type: 'myth', say: 'Everyone says we are a symbol of true love.', setup: 'In East Asia, pairs of mandarin ducks stand for a loving marriage. Mandy has started to wonder.', claim: 'Mandarin dads stay to help raise the ducklings.', ans: 0,
        fact: 'The male usually leaves before the eggs hatch and goes off to moult. A pair may get back together in later years, but the ducklings are Mum’s job.',
        clue: 'Which symbol of true love has dads who leave before the eggs hatch?' },
      { stage: 'Raising chicks', type: 'pick', say: 'The ducklings can’t fly and we live up a tree.', setup: 'The nest is in a tree hole, high above the ground. The ducklings have just hatched and need to reach the water.',
        opts: [
          { t: 'Fly down and call them to jump', ok: 1 },
          { t: 'Carry them down one by one', why: 'She does not carry them. They are braver than you think.' },
          { t: 'Wait until they can fly', why: 'They would go hungry long before that.' }],
        fact: 'Soon after they hatch, the mother flies down and calls. One by one the fluffy ducklings leap out, sometimes from as high as 9 metres, and walk away unharmed.',
        clue: 'Whose babies leap out of a high tree hole before they can fly?' }] },

  { id: 'longtail', name: 'Dot', species: 'Long-tailed tit', home: 'Woods and hedges across Europe and Asia', c: ['#e2a19f', '#2b2a33'],
    present: ['lichenball', 'A tiny model nest', 'Made from the leftovers. There were not many leftovers.'],
    cases: [
      { stage: 'Nesting', type: 'catch', say: 'I want a stretchy nest. Is that weird?', setup: 'Dot is planning something ambitious: a domed nest that is soft inside and hidden outside.', ask: 'Tap lichen, spider silk, moss and feathers.',
        good: ['lichen', 'silk', 'moss', 'whitefeather'], bad: ['stick', 'plastic', 'nail'],
        fact: 'A long-tailed tit nest can use around 3,000 flakes of lichen, moss held together by spider silk, and a lining of about 1,500 feathers. It takes the pair up to three weeks.',
        clue: 'Whose nest uses thousands of lichen flakes and spider silk?' },
      { stage: 'Heartbreak', type: 'pick', say: 'Our nest failed. What do we do now?', setup: 'It happens a lot to small birds, and it is too late in the season for Dot to start again.',
        opts: [
          { t: 'Help a relative feed their chicks', ok: 1 },
          { t: 'Steal another pair’s nest', why: 'Dot is far too nice, and there is a kinder option.' },
          { t: 'Lay an egg in someone else’s nest', why: 'That is a cuckoo’s plan.' }],
        fact: 'When their own nest fails, long-tailed tits often help to feed another pair’s chicks. The family they help is usually related to them. Most of these helpers are males.',
        clue: 'Which tiny birds become helpers at a relative’s nest if theirs fails?' },
      { stage: 'Winter', type: 'myth', say: 'It’s freezing and I weigh less than a pencil case.', setup: 'It is a frosty night and Dot is very, very small.', claim: 'Long-tailed tits spend cold nights huddled in a row on a branch.', ans: 1,
        fact: 'They squeeze up side by side in a fluffy line to share warmth. Being tiny means losing heat fast, so sticking with the family helps them survive the night.',
        clue: 'Which tiny long-tailed bird sleeps huddled in a fluffy row?' }] },

  { id: 'warbler', name: 'Ruth', species: 'Reed warbler', home: 'Reedbeds in Europe, winters in Africa', c: ['#a98252', '#d8b77a'],
    present: ['reeds', 'A square of woven reeds', 'Hand made. Well, beak made.'],
    cases: [
      { stage: 'Trouble', type: 'pick', say: 'There’s a cuckoo watching my nest.', setup: 'Cuckoos lay their eggs in other birds’ nests, and Ruth’s is just the type they like.',
        opts: [
          { t: 'Mob it and make a racket', ok: 1 },
          { t: 'Offer it a seat', why: 'It will be delighted, and then it will lay an egg.' },
          { t: 'Leave the nest until it goes', why: 'An unguarded nest is just what the cuckoo wants.' }],
        fact: 'Reed warblers gang up on cuckoos, and they learn from their neighbours. After watching others mob a cuckoo, they mob more themselves. Watching neighbours mob a harmless parrot made no difference.',
        clue: 'Which bird learns to mob cuckoos by watching the neighbours?' },
      { stage: 'Eggs', type: 'odd', say: 'I’m sure I didn’t lay that one.', setup: 'A cuckoo has been. One of these eggs is not Ruth’s.',
        fact: 'A cuckoo lays an egg that mimics the ones already there, but it is usually a little bigger. Spotting the fake is hard, and reed warblers are often fooled.',
        clue: 'Whose nest in the reeds often hides a cuckoo’s copycat egg?' },
      { stage: 'Raising chicks', type: 'myth', say: 'My baby is bigger than me. Is that normal?', setup: 'Ruth missed the fake egg last year. The chick was enormous and never full.', claim: 'A cuckoo chick tricks its foster parents by sounding like a whole nest of chicks.', ans: 1, art: ['cuckoochick', ''],
        fact: 'One cuckoo chick calls so fast that it sounds like a full brood of hungry warblers. The parents hear a crowd, so they bring enough food for a crowd.',
        clue: 'Who can be tricked by one chick that sounds like a whole brood?' }] },

  { id: 'albatross', name: 'Winnie', species: 'Laysan albatross', home: 'North Pacific, mostly nesting in Hawaii', c: ['#4a4246', '#f2b9a0'],
    present: ['squid', 'A squid', 'Carried a very long way. You can tell.'],
    cases: [
      { stage: 'First date', type: 'dance', say: 'I have been practising this for years.', setup: 'Albatross dances have many moves, and Winnie’s partner will expect her to keep up.',
        moves: [['Bob head', 'dive'], ['Clap beak', 'shake'], ['Point at sky', 'rise'], ['Turn', 'spin']],
        fact: 'Laysan albatross courtship is full of head bobs, rapid beak clapping and pointing at the sky. Young birds can practise for years before they settle with a partner.',
        clue: 'Which ocean traveller claps its beak and points at the sky to find love?' },
      { stage: 'Going steady', type: 'myth', say: 'I’ve met a lovely girl. Can we raise a chick?', setup: 'Winnie has fallen for another female and they would like to nest together.', claim: 'Two female albatrosses can pair up and raise a chick together.', ans: 1,
        fact: 'They can and they do. In one colony in Oahu, Hawaii, 31% of nests were cared for by two females. Some of these pairs stayed together for years.',
        clue: 'Which bird has many two-mum families in Hawaii?' },
      { stage: 'Parenting', type: 'pick', say: 'We’ve got an egg! How many more this year?', setup: 'Winnie wants to plan ahead for the family.',
        opts: [
          { t: 'None. One is plenty', ok: 1 },
          { t: 'About five more', why: 'With only two parents flying across an ocean for food? Goodness, no.' },
          { t: 'One every week', why: 'You may be thinking of a chicken.' }],
        fact: 'A pair lays just one egg a year and spends months raising the chick in turns. One wild Laysan albatross, Wisdom, was still laying at about 74 years old.',
        clue: 'Which bird lays one egg a year, and can still be a mum in her seventies?' }] },

  { id: 'emu', name: 'Bruce', species: 'Emu', home: 'Australia', c: ['#6a5040', '#7ba3b8'],
    present: ['emushell', 'A piece of green eggshell', 'He kept it. He gets emotional about it.'],
    cases: [
      { stage: 'Eggs', type: 'pick', say: 'She laid the eggs and walked off.', setup: 'Bruce is standing over a pile of eggs. Who is going to sit on them?',
        opts: [
          { t: 'You are, Bruce. For eight weeks', ok: 1 },
          { t: 'Go and fetch her back', why: 'She has places to be, and possibly another male to meet.' },
          { t: 'Leave them in the sun', why: 'Eggs need steady warmth and turning. They need Bruce.' }],
        fact: 'Emu dads do all the sitting. For about eight weeks he eats nothing and lives off his body fat, losing a third of his weight or more.',
        clue: 'Which dad sits on eggs for about eight weeks without eating?' },
      { stage: 'Raising chicks', type: 'match', art: ['emu', 'c'], say: 'I’ve lost one. It was here a second ago.', setup: 'Emu chicks look nothing like their dad. Which of these belongs to Bruce?', ask: 'Tap the emu chick',
        opts: [{ art: ['emu', 'c'], ok: 1 }, { art: ['warbler', ''], why: 'That is a fully grown reed warbler and she is quite offended.' }, { art: ['cuckoochick', ''], why: 'That is a cuckoo chick. Do not feed it. You will never stop.' }],
        fact: 'Emu chicks hatch with cream and brown stripes, which help them vanish into long grass. The stripes fade as they grow.',
        clue: 'Whose chicks are striped cream and brown to hide in the grass?' },
      { stage: 'Parenting', type: 'myth', say: 'When does their mum take over?', setup: 'Bruce is tired. He has several stripy toddlers and no plan.', claim: 'The emu mum comes back after hatching to raise the chicks.', ans: 0,
        fact: 'It is Dad’s job all the way. He guards the chicks and shows them how to find food for at least five months, and sometimes well over a year.',
        clue: 'Which very tall bird has single dads who guard the chicks for months?' }] },

  { id: 'manakin', name: 'Mikey', species: 'Red-capped manakin', home: 'Rainforests from Mexico to Ecuador', c: ['#ee2f2a', '#23232b'],
    present: ['redberry', 'A rainforest berry', 'He moonwalked it over to you.'],
    cases: [
      { stage: 'Flirting', type: 'pick', say: 'Where do I go to meet someone?', setup: 'Mikey has the moves. He just needs the right venue.',
        opts: [
          { t: 'A dance-off with the other males', ok: 1 },
          { t: 'Somewhere quiet, all alone', why: 'Nobody will see you, Mikey.' },
          { t: 'Her nest', why: 'Much too soon.' }],
        fact: 'Male manakins gather in a group called a lek. Each one claims his own perch as a stage, and the females come to watch and choose.',
        clue: 'Which rainforest bird gathers in a lek, each with a perch as a stage?' },
      { stage: 'First date', type: 'dance', say: 'She’s watching. Hit the music!', setup: 'This is Mikey’s big moment. Keep up with his routine.',
        moves: [['Moonwalk', 'slide'], ['Snap wings', 'shake'], ['Spin round', 'spin'], ['Hop', 'rise']],
        fact: 'The red-capped manakin slides backwards along a branch as if it is moonwalking. His wings make loud snapping sounds, moving so fast that scientists needed high-speed cameras to see how.',
        clue: 'Who moonwalks along a branch?' },
      { stage: 'Parenting', type: 'myth', say: 'I’ll be a great dad. I’ll teach them to dance.', setup: 'It went well! She is off to build a nest.', claim: 'Male manakins help to feed the chicks.', ans: 0,
        fact: 'In manakins, the males put everything into dancing and the females raise the young alone. She only needs him for his moves.',
        clue: 'Which red-headed dancer leaves all the parenting to her?' }] }
];

const RANKS = [[0, 'Egg'], [3, 'Hatchling'], [8, 'Fledgling'], [15, 'Wingman'], [24, 'Super wingman'], [36, 'Legend of love']];
