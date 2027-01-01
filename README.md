# Wingman

You are the wingman at a struggling dating agency for birds, run by a pigeon called Peg. Travel the world, help birds through their love lives, and find out what happened to Peg's lost love, Percy. Every problem, and every right answer, is based on real bird behaviour.

**Play: https://francesca4242.github.io/wingman/**

## What's in it

- 9 places (village, rivers, moorland, sea cliffs, oceans, desert, jungle, Down Under, Antarctica), 37 birds, and a five-chapter love story for each one: 185 chapters, 185 facts
- Four bird clubs to fill: all 18 penguins, 16 cormorants, 14 long-distance flyers and 8 jungle birds
- A searchable Bird Book that keeps every fact you've learned, plus 55 "How birds work" facts that are open from the start
- The map follows Percy's trail and only shows the places you've reached, plus the next one
- Five ways to find a match, which change from level to level: swiping, planning a date, party pairs, mystery texts, and flip and match. All but swiping can also be played from the Games tab
- When swiping, you go through dating profiles to find a match for each client. Some are blind dates, and some are catfish: the right photo with another bird's life story
- Then help with what happens next, in 8 activities: give advice, true or nonsense, spot the bird, catch, dance, guess the number, put it in order, and find the cuckoo's egg
- An Install button puts it on a phone or computer as an app. It works offline, bird calls included
- Presents with a joke from Peg on every fifth level
- Real bird calls: voice notes on blind dates, a play button for each bird, and a "Who's calling?" listening game
- Peg and Percy's story, told in 16 letters that arrive as you collect feathers
- Feathers, presents, a love tree of happy couples, and 50 egg cards with a bonus fact each
- Star ratings for every chapter, and you can replay for three stars
- Speed dating (60 seconds, beat your best) and the golden quiz (remember a fact, turn its feather gold)
- A new egg every day and three daily quests
- Three personalities with different powers, 11 ranks, and hats to buy with seeds

Progress is saved in the browser, on that device only.

## Run it

Open `index.html` in a browser. There is nothing to install or build. Pushing to `main` updates the live game.

## Files

| File | What's in it |
| --- | --- |
| `cases.js` | Birds, chapters, jokes, facts, places, letters, dating profiles, perfect dates, egg cards, hats. **Edit this one to add or change content.** |
| `clubs.js` | Bird clubs (name, home, clue, fact and look for each member) and the "How birds work" facts |
| `calls/` | Bird recordings. Credits and licences are in `cases.js`, and shown in the game under You |
| `birds-art.js` | Drawings of everything (SVG) |
| `game.js` | The game itself |
| `style.css` | How it looks |
| `app.js`, `sw.js`, `manifest.webmanifest`, `icons/` | Make it install and behave like a phone app |

When you change any file, bump the `?v=` numbers in `index.html` so phones fetch the new version. If you add a file or a bird call, add it to the list in `sw.js` too, so it works offline.

## Where some of the facts come from

- Penguin pebbles: [Africa Check](https://africacheck.org/fact-checks/fbchecks/penguins-use-pebbles-build-nests-they-dont-search-beach-perfect-pebble-present)
- Penguin feeding chases: [chinstrap penguin study](https://publish.csiro.au/MU/MU98027)
- Robot bowerbird: [Patricelli and others, 2002](https://pubmed.ncbi.nlm.nih.gov/11796996/)
- Grebes: [RSPB](https://www.rspb.org.uk/birds-and-wildlife/great-crested-grebe), [feather eating](https://web.stanford.edu/group/stanfordbirds/text/essays/Eating_Feathers.html)
- Kingfishers: [RSPB](https://community.rspb.org.uk/ourwork/b/scotland/posts/five-facts-about-kingfishers)
- Puffins: [Audubon Hog Island](https://hogisland.audubon.org/puffin-faqs-0), [Hinterland Who's Who](https://hww.ca/?p=4281)
- Jackdaw eyes: [University of Cambridge](https://www.cam.ac.uk/research/news/the-eyes-have-it); [pair bonds](https://pmc.ncbi.nlm.nih.gov/articles/PMC4398860)
- Mandarin ducks: [National Geographic](https://www.nationalgeographic.com/animals/article/150215-ducks-sex-animals-mating-science), [Wildlife Trusts](https://www.wildlifetrusts.org/node/204)
- Long-tailed tit nests: [Discover Wildlife](https://www.discoverwildlife.com/animal-facts/birds/long-tailed-tit-nest)
- Reed warblers and cuckoos: [mobbing](https://www.eurekalert.org/news-releases/872338), [cuckoo chick calls](https://pmc.ncbi.nlm.nih.gov/articles/PMC1689031)
- Albatross female pairs: [Young and others, 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2610150); [Wisdom](https://www.cbsnews.com/news/wisdom-albatross-worlds-oldest-wild-bird-lays-egg-at-74)
- Emu dads: [Smithsonian's National Zoo](https://nationalzoo.si.edu/animals/emu)
- Manakins: [National Geographic](https://www.nationalgeographic.com/animals/article/animals-birds-courtship-mating), [Scientific American](https://www.scientificamerican.com/article/wings-with-a-snap/)
- Greater flamingos: [WWT](https://www.wwt.org.uk/about-us/news/why-are-flamingos-pink-and-other-flamingo-questions), [Discover Wildlife](https://www.discoverwildlife.com/wildlife/birds/facts-about-flamingo)
- Lyrebirds: [faking a panicking flock](https://www.eurekalert.org/news-releases/914740), [BirdLife Australia](https://birdlife.org.au/bird-profiles/superb-lyrebird)
- Barn owls: [sharing food](https://www.sciencenews.org/article/barn-owlets-share-food-younger-siblings-exchange-grooming), [Natural History Museum](https://nhm.ac.uk/discover/barn-owl-tyto-alba.html)
- Great hornbills: [Denver Zoo](https://denverzoo.org/animals/great-hornbill/), [Animal Diversity Web](https://animaldiversity.org/accounts/Buceros_bicornis)
- Blue-footed boobies: [foot colour study](https://link.springer.com/doi/10.1007/s00442-006-0457-5)
- Robins: [Natural History Museum](https://nhm.ac.uk/discover/robin-erithacus-rubecula.html), [BTO on courtship feeding](https://www.bto.org/cy/node/55303)
- Swifts: [ten months in the air](https://www.nature.com/news/record-breaking-common-swifts-fly-for-10-months-without-landing-1.20873)
- Kakapo: [Department of Conservation](https://www.doc.govt.nz/nature/native-animals/birds/birds-a-z/kakapo/behaviour/)
- Satin bowerbirds: [Australian Museum](https://australian.museum/learn/animals/birds/satin-bowerbird/)
- Kingfisher blue: [University of Cambridge](https://www.cam.ac.uk/research/news/why-does-the-kingfisher-have-blue-feathers)
- Jackdaws: [voting](https://www.eurekalert.org/news-releases/952891), [dangerous people](https://pmc.ncbi.nlm.nih.gov/articles/PMC6774944)
- Puffin beaks under UV: [University of Nottingham](https://www.nottingham.ac.uk/news/pressreleases/2019/jan/puffin-bills-%27glow%27-under-uv-light-study-discovers.aspx)
- Long-tailed tits and family calls: [Sharp and others, 2005](https://www.nature.com/articles/nature03522)
- Emperor penguins: [Australian Antarctic Programme](https://www.antarctica.gov.au/about-antarctica/animals/penguins/emperor-penguin/breeding-cycle/), [Animal Diversity Web](https://animaldiversity.org/accounts/Aptenodytes_forsteri/)
- Adélie penguins: [Australian Antarctic Programme](https://www.antarctica.gov.au/about-antarctica/animals/penguins/adelie-penguin/), [Ballard and others, 2010, on migration](https://esajournals.onlinelibrary.wiley.com/doi/10.1890/09-0688.1)
- Snow petrels: [New Zealand Birds Online](https://www.nzbirdsonline.org.nz/species/snow-petrel), [foraging ranges and stomach oil](https://link.springer.com/article/10.1186/s40462-025-00609-7)
- Curlews: [BTO](https://www.bto.org/learn/about-birds/birdfacts/curlew), [oldest UK curlew, GWCT](https://www.gwct.org.uk/news/news/2026/march/new-forest-curlew-becomes-the-oldest-living-bird-of-its-species-in-the-uk)
- Fulmars: [BTO](https://www.bto.org/learn/about-birds/birdfacts/fulmar)
- Sandgrouse feathers: [MIT](https://news.mit.edu/2023/scientists-uncover-sandgrouse-hold-water-feathers-0411)
- Roadrunners: [National Geographic](https://www.nationalgeographic.com/animals/birds/facts/greater-roadrunner), [Audubon](https://audubon.org/field-guide/bird/greater-roadrunner)
- Ostriches: [National Geographic](https://www.nationalgeographic.com/magazine/article/they-may-look-goofy-but-ostriches-are-nobodys-fool-feature), [Smithsonian's National Zoo](https://www.nationalzoo.si.edu/node/16512)
- Toucans: [Animal Diversity Web](https://animaldiversity.org/accounts/Ramphastos_toco/), [beaks as radiators](https://www.allaboutbirds.org/news/toucans-use-enormous-bills-to-cool-off/)
- Scarlet macaws: [Animal Diversity Web](https://animaldiversity.org/accounts/Ara_macao/), [Discover Wildlife](https://www.discoverwildlife.com/animal-facts/birds/scarlet-macaw-facts)
- Flightless cormorants: [Wikipedia](https://en.wikipedia.org/wiki/Flightless_cormorant)
- Wandering albatross energy use: [Weimerskirch and others, 2000](https://pmc.ncbi.nlm.nih.gov/articles/PMC1690761)

Some smaller facts, the bird clubs, "How birds work" and the egg cards were written from general knowledge and have not been individually checked against a source.

## Bird call recordings

All from iNaturalist, trimmed, filtered and volume-matched. Most are CC0 or CC BY. One lyrebird recording is CC BY-SA, and the blue-footed booby is CC BY-NC, so **replace that one before ever charging money for the game or adding adverts**.

- `robin1.mp3`: Andrew Skotnicki, CC-BY, https://www.inaturalist.org/observations/339203221
- `robin2.mp3`: Gianni Del Bufalo bygdb, CC-BY, https://www.inaturalist.org/observations/330849731
- `jackdaw1.mp3`: Nick Brodin, CC-BY, https://www.inaturalist.org/observations/114132870
- `jackdaw2.mp3`: Alessandra Aleotti, CC-BY, https://www.inaturalist.org/observations/147726366
- `barnowl1.mp3`: Guille C. Lera, CC-BY, https://www.inaturalist.org/observations/244958094
- `longtail1.mp3`: Jose Gutierrez Higa, CC-BY, https://www.inaturalist.org/observations/360941705
- `longtail2.mp3`: Alison JC Brown, CC0, https://www.inaturalist.org/observations/340038761
- `swift1.mp3`: Gijs Romijn, CC-BY, https://www.inaturalist.org/observations/167960192
- `kingfisher1.mp3`: Jeremy Barker, CC-BY, https://www.inaturalist.org/observations/64785851
- `kingfisher2.mp3`: Charlie Farrell, CC0, https://www.inaturalist.org/observations/70696966
- `grebe1.mp3`: Christoph Moning, CC-BY, https://www.inaturalist.org/observations/69467304
- `warbler1.mp3`: Mike Kerry, CC-BY, https://www.inaturalist.org/observations/47876331
- `warbler2.mp3`: Christoph Moning, CC-BY, https://www.inaturalist.org/observations/78560811
- `mandarin1.mp3`: Andrew Skotnicki, CC-BY, https://www.inaturalist.org/observations/338606706
- `flamingo1.mp3`: Christoph Moning, CC-BY, https://www.inaturalist.org/observations/278338397
- `flamingo2.mp3`: Stuart Fisher, CC-BY, https://www.inaturalist.org/observations/71450526
- `puffin1.mp3`: Steve Lawson, CC-BY, https://www.inaturalist.org/observations/167903634
- `emperor1.mp3`: steve b, CC0, https://www.inaturalist.org/observations/200575498
- `emperor2.mp3`: steve b, CC0, https://www.inaturalist.org/observations/420633081
- `adelie1.mp3`: steve b, CC0, https://www.inaturalist.org/observations/107788518
- `adelie2.mp3`: steve b, CC0, https://www.inaturalist.org/observations/107788518
- `gentoo1.mp3`: steve b, CC0, https://www.inaturalist.org/observations/107779876
- `gentoo2.mp3`: steve b, CC0, https://www.inaturalist.org/observations/420536335
- `booby1.mp3`: lauraelenawicochea, CC-BY-NC, https://www.inaturalist.org/observations/18848231
- `albatross1.mp3`: Damien Wallace, CC0, https://www.inaturalist.org/observations/327563613
- `manakin1.mp3`: Eric Knight, CC-BY, https://www.inaturalist.org/observations/259491737
- `hornbill1.mp3`: Sam Hambly, CC-BY, https://www.inaturalist.org/observations/147876604
- `bowerbird1.mp3`: Dr Pamela Muggeridge, CC-BY, https://www.inaturalist.org/observations/181279958
- `bowerbird2.mp3`: Tanya Zubakin, CC0, https://www.inaturalist.org/observations/395732311
- `lyrebird1.mp3`: jimchurches, CC-BY-SA, https://www.inaturalist.org/observations/165086325
- `lyrebird2.mp3`: Donald Davesne, CC-BY, https://www.inaturalist.org/observations/218101837
- `emu1.mp3`: gsexauer, CC0, https://www.inaturalist.org/observations/175847918
- `curlew1.mp3`: Christoph Moning, CC-BY, https://www.inaturalist.org/observations/74245668
- `grouse1.mp3`: Geoff Morgan, CC-BY, https://www.inaturalist.org/observations/357517504
- `fulmar1.mp3`: Hilary Rose Dawson, CC-BY, https://www.inaturalist.org/observations/5017250
- `cormorant1.mp3`: Donald Davesne, CC-BY, https://www.inaturalist.org/observations/204003248
- `tern1.mp3`: Pieter Huybrechts, CC0, https://www.inaturalist.org/observations/231149062
- `godwit1.mp3`: Sam Hambly, CC-BY, https://www.inaturalist.org/observations/402270834
- `roadrunner1.mp3`: Jaxon Rickel, CC-BY, https://www.inaturalist.org/observations/10521072
- `toucan1.mp3`: Celso Henrique Varela Rios, CC-BY, https://www.inaturalist.org/observations/282343155
- `macaw1.mp3`: keesgroenendijk, CC-BY, https://www.inaturalist.org/observations/411846948

## The story test page (`rob.html`)

A separate trial of a story version. The live game does not use any of these files, and the page saves under its own key, `wingman-rob-test`.

| File | What it holds |
| --- | --- |
| `rob.html` | The page |
| `rob.js` | Everything said in Rob's story, the dating profiles, the endings and the facts |
| `story.js` | The machinery: scenes, swiping, messages, the flight, the Bird Book and the menu |
| `story.css` | How it looks |

It reuses `birds-art.js`, `cases.js` and `calls/`. Facts marked `f('robin', 0)` in `rob.js` come from `cases.js`. These are new, with where they were checked:

- Robins fighting, sometimes to the death: BTO and Natural History Museum robin pages
- Birds attacking their reflection: Cornell Lab, All About Birds
- City robins singing at night: Fuller, Warren & Gaston 2007, Biology Letters 3(4)
- Robins from northern and eastern Europe wintering in Britain: BTO BirdFacts
- Robins following gardeners: RSPB
- Postmen nicknamed "robins" (a popular story, and worded as one): The Postal Museum
- Robins feeding other species' chicks: BTO, Cross-species feeding
- Swift at about 111 km/h: Henningsson and others 2010, Journal of the Royal Society Interface

How the test story works, for anyone editing `rob.js`:

- `f('robin', 2, 'sing')` picks a fact by the chapter's own `k` number in `cases.js`, not its place in the list. The last word must appear in the fact, or the browser console shows an error.
- The first swipe comes within four taps, and there are never more than five speech bubbles in a row without something to do.
- When the spark drops to 25 or less, the date threatens to leave. You get one chance per scene to save it (`save` in `DATE_BITS`).
- Each partner says something about themselves on the first date (`tell`). It comes true in their own event in scene 3 and with the cat in scene 4. Spotting both gives the secret ending. The kind-sounding answer is always the wrong one.
