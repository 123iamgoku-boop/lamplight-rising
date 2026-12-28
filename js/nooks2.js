// Words and prizes for villages, houses and secret openings. Tables only.
export const SITES = [
  ['steps', 'G', 'sky', 'The Cloud Steps', '', 'r:cloud s2', 'Near Lanternfield, stones hang in the air. Start with the lowest one and jump.', 78, 100],
  ['hollow', 'G', 'stump', 'The Hollow Stump', 'den', 'r:thimble s1', 'Near Lanternfield there is a stump as wide as a house. Get on top and jump, hard.'],
  ['king', 0, 'barrow', 'The First King', 'barrow', 'w:Church Bell s1', 'Near Mossgate a green mound has a door and no handle. The handle is not far.'],
  ['gate', 1, 'ruin', 'The Drowned Gate', 'cave', 'r:locket s1', 'Near Stiltwater a gate hangs on a rope that is just too high.'],
  ['dial', 2, 'plates', 'The Sun Ring', 'vault', 'r:dial s1', 'Near Oasis Kesh three stones want to be stepped on, quickly.'],
  ['mouth', 3, 'boulder', 'The Cold Mouth', 'cave', 'r:ember s1', 'Near Hearthspire one boulder has cracks that glow. Hit it.'],
  ['smiths', 4, 'statues', 'The Three Smiths', 'vault', 's3 p6', 'Near Cinderwick three statues look the wrong way.'],
  ['stair', 5, 'sky', 'The Broken Stair', '', 's4 g80', 'Near Skymoor somebody left half a staircase in the sky.'],
  ['redst', 18, 'stump', 'The Red Stump', 'shrine', 'r:acorn s1', 'Near Maplebridge the biggest tree is gone. What is left sounds hollow.'],
  ['tide', 19, 'barrow', 'The Tide Door', 'cave', 's2 g60', 'Near Shellhaven a door in a hill is waiting for a lever.'],
  ['glow', 20, 'plates', 'The Glow Ring', 'shrine', 'r:spore s1', 'Near Capstead there is a ring of stones. Dance.'],
  ['struck', 21, 'boulder', 'The Struck Rock', 'den', 's3 T3', 'Near Rookery lightning keeps hitting the same rock.'],
  ['kings', 22, 'statues', 'The Kings Who Look Away', 'barrow', 'w:Skeleton Key s2', 'Near Oldcrown three kings will not look at each other.'],
  ['jaw', 23, 'ruin', 'The Jaw', 'barrow', 's4 g90', 'Near Ribhold a gate made of iron teeth hangs from a rope.'],
  ['judge', 26, 'statues', 'The Green Judges', 'shrine', 's5 k1', 'Near Jadewell three judges need to agree.'],
  ['listen', 27, 'barrow', 'The Door That Listens', 'barrow', 'r:hush s2', 'Near Whisperend a mound hums when you stand still.'],
  ['ladder', 29, 'sky', 'The Apple Ladder', '', 'w:Weathervane s2', 'Near Appleside the highest apple is much, much too high.'],
  ['dance', 30, 'plates', 'The Marble Dance', 'vault', 's6 p10', 'Near Goldstep three tiles are a different color.'],
  ['lamp', 'hub', 'levers', 'Under the Great Lamp', 'vault', 'r:founder s3', 'Three levers are hidden around the edge of the city. Pull all three.', 26, 40],
];
export const ROOMPAY = [[1, 'g30 s1', 'First hidden room: glint and a spark'], [5, 'r:brass s1', 'At 5 rooms: the Brass Key, a relic'], [12, 's4 p5', 'At 12 rooms: 4 sparks and 5 stat points'], [25, 'r:mouse s2', 'At 25 rooms: the House Mouse, a relic'], [45, 's8 k1', 'At 45 rooms: 8 sparks and a power point'], [70, 'r:deed s5', 'At 70 rooms: the Deed, a relic'], [110, 's15 p15', 'At 110 rooms: 15 sparks and 15 stat points']];
const rows = t => t.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
export const WEAPONS5 = rows(`
Church Bell|Anchor Maul|#ffd86a|crush|quake|Sunday Morning|1.21|.46|The First King|One swing and everybody knows what time it is.
Skeleton Key|Gatekey Greatsword|#e8dcc0|keen|giant|Unlock|1.23|.4|The Kings Who Look Away|It opens doors. It opens other things too.
Weathervane|Starfall Spear|#8ad8ff|shock|lance|West Wind|1.24|.33|The Apple Ladder|It always points at the problem.`);
export const RELICS5 = rows(`
cloud|Cloud Shoes|Jump again while you are in the air. You run 4% faster.|spd.04
thimble|Giant's Thimble|+8% health. It was a very small giant.|hp.08
locket|Drowned Locket|+10% oil refill, +6% XP.|oil.1 xp.06
dial|Pocket Sundial|Powers recharge 9% faster.|cd.09
ember|Ember in a Jar|+9% damage.|dmg.09
acorn|Iron Acorn|7% less damage taken.|guard.07
spore|Lucky Spore|+8% critical chance.|crit.08
hush|The Hush|+11% damage, +5% critical chance.|dmg.11 crit.05
founder|The Founder's Match|+12% XP, +8% glint. It lit the first lamp.|xp.12 glint.08
brass|Brass Key|+10% glint.|glint.1
mouse|The House Mouse|You run 6% faster. It lives in your sleeve now.|spd.06
deed|The Deed|+16% glint, +8% health. You own the place.|glint.16 hp.08
vane|Star Weathervane|+10% damage, powers recharge 8% faster.|dmg.1 cd.08`);
// what people say when you walk into their house
export const HOUSELINES = {
  l: ['You could have knocked. But sit, sit.', 'That wall has been cold since I bought the place. No idea why.', 'My grandmother hid things. We found half of them. Only half.', 'If you are going up on the roof, mind the shingles.', 'The painting blinks. We do not talk about it.', 'There is soup. There is always soup.', 'Leave the door open, you will let the monsters in.', 'I dropped a ring behind the bookcase once. I never heard it land.'],
  bar: ['What will it be? We have brown, and we have the other brown.', 'The big barrel in the kitchen? Empty. Never touch it. No reason.', 'There is a hatch under somewhere. My father used it when the tax man came.', 'You break it, you sweep it. Except the pots. Everybody breaks the pots.', 'Beds are upstairs. Stairs are somewhere.'],
  t: ['I am not lost. I am between places.', 'See that rope? Nobody can reach it. Well. Nobody who cannot jump.', 'They say the roof has a star on it. A real one.', 'He has been telling that story since breakfast.', 'Two mugs in and I can sing. Three mugs in and I will.', 'I pulled a lever in a barrow once. Best worst day of my life.'],
  f: ['Mind the sparks. And the anvil. And me.', 'I hit things until they are better. You do the same, I hear.', 'The back wall is cracked. I keep meaning to fix it. Or finish it.'],
  s: ['Look with your eyes. Then with your glint.', 'Everything is for sale except the shelf in the back. That one does not come off the wall.', 'New stock every time I dust.'],
  c: ['Quiet, please. Somebody is listening.', 'The stones here move. Slowly. I try not to be offended.', 'Light one if you like. There is always somebody to light one for.'],
  a: ['Do not touch the orrery. It is right, and the sky is wrong.', 'One of my books is not a book. I forget which.', 'The cauldron is lunch. Probably.'],
  m: ['Round and round. It is honest work. Dizzy, but honest.', 'The flour gets everywhere. Even behind the wall. Think about that.'],
  n: ['Hay on the left, hay on the right. The hay at the end does not smell like hay.', 'The horse is out. He did not say when he would be back.'], k: ['Hands off the pie. The pie is for later.', 'The pantry is bigger on the inside. Ask the barrel.'], y: ['Shh. I am at the good part.', 'Every shelf in this house is full except one. It swings.'] };
export const SHELFLINES = ['How to Fold a Map, volume nine. The first eight did not help.', 'A cookbook. Every recipe ends with: and then add more butter.', 'Doors I Have Known, by a very tired locksmith.', 'The page is marked. It says: if there is a draft, there is a door.', 'A love story. The bear dies at the end. The bear was the good one.', 'Jumping for Beginners. Chapter one: up.', 'A diary. "Day 400. Still have not told anyone about the lever."', 'The Lamplighter\'s Handbook. Rule one: carry matches. Rule two: carry more matches.', 'It is upside down. It is better upside down.', 'Birds of the Hollowwood. Half the birds are crossed out. Somebody wrote: ate it.', 'A book with no words. The pictures are all of this room.', 'Collected Echoes. Collected Echoes. Collected Echoes.'];
// people out in the village squares: name | build | what they do | line | line
export const VILLAGERS = rows(`
Marnie Wells|dress|water|Welcome to Lanternfield. Wipe your boots, or do not, I am not your mother.|Every door here opens. That is either trust or laziness.
Colm|worker|chop|Those stones floating past the houses? My uncle tried. He came down quickly.|Crates by the wall, then the roof. You did not hear it from me.
Pippin|kid|play|I can jump over a hen!|There is a star on the inn. A REAL one.
Aldous|elder|look|Nothing ever changes in Mossgate. We checked.|The mound has a door. The door has a lever. The lever has moved, I swear it.
Fenna|dress|gather|Moss tea? It is mostly moss.|My cellar has a cellar.
Otto|worker|fish|The fish here glow. We eat them anyway. We glow a bit.|That gate past the reeds only opens for tall people. Or jumpy ones.
Lys|dress|water|Everything in Stiltwater is damp, including the jokes.|Do not drink the well. Do not drink from the well either.
Hadi|robe|think|Shade costs extra. I am joking. Sit.|Three stones, one breath. My sister can do it. I cannot.
Zaynab|dress|sweep|I sweep the sand out. The sand comes back. We understand each other.|Thick walls keep the heat out. Some of them are thicker than they should be.
Bjorn|worker|chop|Cold? This is not cold. This is Tuesday.|There is a rock up there that is warm. Rocks should not be warm.
Siggi|dress|gather|Come in, come in, you are letting the weather out.|If the bookcase creaks, let it.
Cass|worker|hammer|If it is on fire, it is probably mine.|The three smiths outside town were real people, once. They disagreed.
Ruta|dress|sweep|Ash again. I name the big flakes.|Hot floor, cold wall. Something is behind that wall.
Ithe|robe|read|The village is held up by good intentions and four chains.|Half a stair is still a stair, if you are brave.
Quill|kid|gawk|I threw a rock off the edge last year. Still listening for it.|My mum says do not jump. So I only hop.
Haru|worker|sweep|Leaves, leaves, leaves.|The old red tree had a room in it. The room is still there.
Mei|dress|water|Slide the door gently. It remembers.|One of the paintings here is a very good listener.
Tamsin|dress|gather|Low tide is for shells. High tide is for running.|There is a hill with a door in it. Hills should not have doors.
Perrin|worker|fish|I caught one this big. It let me go.|The lighthouse keeper left. The light did not.
Morel|robe|think|Everything here is a little bit alive. Be polite to the chairs.|Step on the ring, all three, before it forgets you.
Tansy|kid|play|If you jump on the caps they go boing!|I hid in a barrel once and the barrel was a DOOR.
Dustin Reed|worker|dig|Wind took my hat in spring. Wind brought back a different hat.|The struck rock is cracked right through. One good swing.
Juniper Vale|dress|look|You can see a storm from here three days before it is rude to you.|Flat roofs. Good for sleeping. Good for running, too.
Edmund|elder|think|This was a kingdom. Now it is a very nice walk.|Turn the kings to face each other. They have a lot to talk about.
Maud|dress|sweep|I dust the thrones on Fridays.|Every castle has a second way out. So does every cottage here.
Gorm|worker|hammer|We build with what the dragons left. They left a lot.|Pull the rope. Mind the teeth.
Sela|dress|gather|The bones hum at night. In tune, mostly.|If the wall is a rib, knock on it.
Iver|robe|look|Look down. That is also up.|I waved at my reflection. It waved second.
Nell|dress|water|We do not have a well. We have a sky with a lid.|Somebody in the mirror has a door I do not.
Brand|worker|chop|The fire comes by most evenings.|Charcoal is just a tree that has made up its mind.
Tinder|kid|gawk|I am not allowed to have matches. I have eleven.|There is a cold spot in our kitchen. In THIS town!
Ren|worker|sweep|Bamboo grows a hand a day. The path does not stand a chance.|The judges turn if you push. They like to be asked, though.
Suli|dress|water|Drink. It is only green.|One plate, two plate, three. The floor listens.
Hesper|robe|read|Please whisper. It is not a rule. It is a suggestion from below.|The mound outside knows your name. It asked me.
Moth|kid|look|I am not scared of the dark. The dark is scared of my dog.|The manor has two secrets. I only found one.
Opal|dress|gather|Watch your step, the ground is mostly edges.|Everything that broke here is still looking for the rest of itself.
Slate|worker|dig|I glue things. It is a full time job.|Hit the cracked ones. Always hit the cracked ones.
Astrid|dress|gather|Apples with stars in them. The pie is dangerous.|The best apple is up the ladder. The ladder is mostly gaps.
Bram Oak|elder|think|I planted that one the night she was born. The tree and the girl, both trouble.|A roof is just a high field.
Cassius|robe|look|Do mind the marble. It minds you.|Three tiles, one dance. We used to charge for it.
Livia|dress|sweep|Gold is very hard to keep clean. Nobody warns you.|Every pillar is real. Nearly every wall is.
Nerys|dress|fish|We sleep with the windows open. The fish are quiet.|The reef built half of this house. It will not say which half.`);
