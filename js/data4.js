// The third ring: eight more worlds, who lives there, what they leave, and what the people ask for.
const rows = t => t.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
// id, name, angle, level, color, element, foes, boss, material, weapon, words
export const WORLDS4 = [
  ['candy', 'Sugarfall', 0, 1, '#ff9ad8', 'dust', ['GingerGuard', 'GumBear'], 'KingCrumble', 'Rock sugar', 'Candy Crusher', 'do not eat the houses. They are lived in'],
  ['grass', 'The Tall Grass', 0, 1, '#a8ff5a', 'thorn', ['SoldierAnt', 'Dotback'], 'LordStag', 'Morning dew', 'The Needle', 'you are about this big now'],
  ['toy', 'The Toybox', 0, 1, '#ff5a4a', 'glass', ['BlockKnight', 'WindBot'], 'TeddyGrimm', 'Loose button', 'Teddy\'s Claws', 'somebody grew up and never came back'],
  ['pixel', 'Blockstar', 0, 1, '#5aff5a', 'star', ['BitSlime', 'BitKnight'], 'FinalBoss', 'Gold pixel', 'Eight-Bit Blade', 'insert coin to continue'],
  ['dream', 'The Long Dream', 0, 1, '#b08aff', 'star', ['PillowGhost', 'EyeMoth'], 'Sandman', 'Dream sand', 'Lullaby', 'you fell asleep on the way here'],
  ['slime', 'Gloopwater', 0, 1, '#7aff6a', 'tide', ['Gloop', 'ToxFrog'], 'BigGloop', 'Goo pearl', 'Splatter', 'everything here has already been eaten once'],
  ['rust', 'The Iron Field', 0, 1, '#ff8a3a', 'fire', ['ScrapWalker', 'Sentry'], 'OldIron', 'Reactor core', 'Railspike', 'the war ended. Nobody told the machines'],
  ['eve', 'Lantern Eve', 0, 1, '#ff9a2a', 'fire', ['StrawMan', 'PumpkinImp'], 'HarvestKing', 'Pumpkin seed', 'Harvest Moon', 'it is always the last night of October']
];
export const foes4 = (f, b) => ({
  GingerGuard: f(1.4, 1.25, 17, 26, 'slam', .65, 1.5), GumBear: f(2.1, 1.35, 15, 34, 'charge', .9, 1.8), SoldierAnt: f(1.3, 1.25, 24, 34, 'bite', .5, 1.5), Dotback: f(1.2, 1.2, 21, 40, 'charge', .7, 1.5, { float: 3 }), BlockKnight: f(1.6, 1.3, 16, 34, 'slam', .7, 1.6), WindBot: f(1.4, 1.25, 17, 40, 'charge', .8, 1.6),
  BitSlime: f(1.3, 1.2, 18, 38, 'charge', .7, 1.4), BitKnight: f(1.6, 1.35, 19, 40, 'slam', .6, 1.7), PillowGhost: f(1.2, 1.2, 18, 30, 'lob', .8, 1.5, { float: 2 }), EyeMoth: f(1, 1.25, 22, 44, 'lob', .8, 1.5, { float: 4 }), Gloop: f(1.8, 1.25, 14, 38, 'lob', .8, 1.6), ToxFrog: f(1.3, 1.3, 22, 38, 'charge', .65, 1.5),
  ScrapWalker: f(2, 1.35, 14, 46, 'lob', .8, 1.8), Sentry: f(1, 1.25, 23, 50, 'lob', .75, 1.5, { float: 5 }), StrawMan: f(1.4, 1.3, 18, 34, 'slam', .65, 1.6), PumpkinImp: f(.9, 1.2, 27, 34, 'charge', .5, 1.3),
  KingCrumble: b(24, 1.6, 14, 38, .9, 14, 'King Crumble', 'somebody took one bite out of him. He is still looking for them', 'STALE? STALE?!', ['slam', 'rain', 'line', 'summon'], 'GingerGuard', { h: 27 }),
  LordStag: b(26, 1.65, 17, 42, .9, 14, 'Lord Stag', 'the tallest thing in the grass, until you came', 'MY GRASS', ['charge', 'rain', 'line', 'summon'], 'SoldierAnt', { h: 22 }),
  TeddyGrimm: b(25, 1.65, 15, 36, .9, 14, 'Teddy Grimm', 'he was loved so much that it went wrong', 'PLAY WITH ME', ['slam', 'rain', 'line', 'summon'], 'BlockKnight', { h: 27 }),
  FinalBoss: b(26, 1.7, 15, 44, .9, 14, 'The Final Boss', 'nobody has ever reached this screen before', 'SECOND FORM', ['line', 'rain', 'ring', 'summon'], 'BitSlime', { h: 25 }),
  Sandman: b(25, 1.65, 15, 42, .9, 14, 'The Sandman', 'he only wants you to rest. Forever is a good length', 'CLOSE YOUR EYES', ['rain', 'ring', 'line', 'summon'], 'PillowGhost', { h: 27, float: 2 }),
  BigGloop: b(28, 1.6, 12, 40, 1, 14, 'The Big Gloop', 'it ate the king, then the castle, then the crown, for looks', 'STILL HUNGRY', ['slam', 'rain', 'ring', 'summon'], 'Gloop', { h: 24 }),
  OldIron: b(28, 1.7, 13, 48, 1, 14, 'Old Iron', 'its last order was HOLD. That was three hundred years ago', 'REACTOR AT MAXIMUM', ['line', 'rain', 'ring', 'summon'], 'ScrapWalker', { h: 30 }),
  HarvestKing: b(27, 1.7, 15, 44, .9, 14, 'The Harvest King', 'he planted something here every October. It was not pumpkins', 'THE FIELD REMEMBERS', ['slam', 'rain', 'line', 'summon'], 'StrawMan', { h: 29 })
});
export const CRY4 = { GingerGuard: 1.7, GumBear: .7, SoldierAnt: 1.9, Dotback: 2.3, BlockKnight: 1.2, WindBot: 1.5, BitSlime: 2.2, BitKnight: 1.4, PillowGhost: 1.8, EyeMoth: 2.6, Gloop: .7, ToxFrog: .8, ScrapWalker: .6, Sentry: 2.4, StrawMan: 1.1, PumpkinImp: 2.7, KingCrumble: .8, LordStag: .6, TeddyGrimm: .5, FinalBoss: .7, Sandman: 1, BigGloop: .38, OldIron: .36, HarvestKing: .6 };
// name | swings like | color | trait | art | art name | growth | speed | where from | words
export const WEAPONS7 = rows(`
Candy Crusher|Anchor Maul|#ff9ad8|crush|quake|Sugar Rush|1.3|.46|Sugarfall|Best before the end of the world.
Sherbet Rapier|Starfall Spear|#8ae8ff|shock|lance|Fizz|1.28|.24|Sugarfall|It tickles. Then it does not.
The Needle|Starfall Spear|#a8ff5a|bleed|lance|A Stitch in Time|1.32|.28|The Tall Grass|To a giant it was a sewing needle. To you it is a spear.
Lord Stag's Horns|Riptide Blades|#ffb83a|crush|cuts|Lock Horns|1.34|.25|The Tall Grass|He lent them to you. He did not know.
Teddy's Claws|Stingers|#ff5a4a|bleed|cuts|One Big Hug|1.34|.2|The Toybox|Soft on the outside.
Pop Hammer|Anchor Maul|#ffc82a|shock|wave|Squeak|1.38|.44|The Toybox|SQUEAK. Then silence.
Eight-Bit Blade|Neon Katana|#5affff|keen|shades|Combo x99|1.38|.27|Blockstar|256 colors of pain.
Joystick|Anchor Maul|#ff3a4a|shock|storm|Button Masher|1.4|.4|Blockstar|Up, up, down, down. You know the rest.
Lullaby|Wyrmfang Scythe|#ffe08a|chill|spiral|Goodnight|1.42|.36|The Long Dream|One swing. Eight hours.
Dreamcatcher|Moonstring Bow|#c8a8ff|drain|rain|Falling Stars|1.4|.34|The Long Dream|Nightmares go in. Arrows come out.
Splatter|Anchor Maul|#7aff6a|drain|wave|Big Splash|1.42|.46|Gloopwater|It is alive. It likes you. Do not ask what it eats.
Slime Knives|Riptide Blades|#d8ffb8|drain|cuts|Slip and Slice|1.4|.21|Gloopwater|Always wet. Always sharp.
Railspike|Starfall Spear|#ff8a3a|shock|lance|Full Charge|1.46|.34|The Iron Field|Hold the handle. Only the handle.
Overclock|Gatekey Greatsword|#ff6a1c|burn|giant|Red Line|1.48|.4|The Iron Field|The warranty ended before the war did.
Harvest Moon|Wyrmfang Scythe|#ff9a2a|burn|spiral|Reap What You Sow|1.5|.36|Lantern Eve|It only gets full once a year. Here it never stops.
Candle Fist|Stingers|#ffc83a|burn|cuts|Four Little Flames|1.44|.19|Lantern Eve|Make a wish.
Kitestring|Sporelash|#8ad8ff|shock|storm|Catch the Wind|1.3|.26|A sky island|A hundred kites and one long string.
Cloudsplitter|Gatekey Greatsword|#e8f4ff|shock|giant|Out of the Blue|1.52|.4|The top of the world|The sky closed behind it. Mostly.`);
// what is in the chests in the sky. id | name | words | bonus
export const RELICS8 = rows(`
cloudmap|A Map of the Clouds|+10% XP, you run 6% faster.|xp.1 spd.06
tailwind|A Jar of Tailwind|You run 12% faster.|spd.12
quiet|A Minute of Quiet|Powers come back 10% faster, +12% oil refill.|cd.1 oil.12
topworld|The Flag from the Top|+14% damage, +14% health.|dmg.14 hp.14
wonder|The Pocket World|+12% damage, +12% health, +12% XP.|dmg.12 hp.12 xp.12`);
// id | name | tier | price | rank | color | second color | helmet | horns | wings | halo | bonus | extra | words
export const PLATE4 = rows(`
gumdrop|Gumdrop Guard|6|0|1|#c81c5a|#ffb0d8|crown|0|0|0|hp.18 xp.06|scarf|+18% health, +6% XP
beetle|Beetleback Plate|6|0|1|#1c4a5a|#ffb83a|visor|2|0|0|guard.12 dmg.1|horns spikes|12% less damage taken, +10% damage
playtime|Tin Hero Armor|7|0|1|#c8281c|#ffd83a|visor|0|0|1|dmg.14 spd.06|scarf|+14% damage, +6% speed
arcade|High Score Suit|7|0|1|#1c2c6a|#5affff|visor|0|1|1|crit.12 glint.12|halo|+12% critical chance, +12% glint
sleeper|Dreamweave Robes|8|0|1|#2a1c6a|#ffe08a|hood|0|2|1|pow.2 oil.2|orbit halo|Powers hit 20% harder, +20% oil
ooze|Gloop Suit|8|0|1|#0c6a34|#a8ff8a|visor|1|0|1|leech.008 hp.12|spines|Hits heal you, +12% health
ironclad|Old Iron Plate|9|0|1|#6a3a24|#ff8a3a|visor|1|1|0|guard.16 dmg.16|spikes wings|16% less damage taken, +16% damage
octobers|Harvest Regalia|10|0|1|#2a1434|#ff9a2a|crown|3|2|1|dmg.2 crit.1 xp.08|scarf wings|+20% damage, +10% critical chance, +8% XP`);
export const PLATEFROM4 = { gumdrop: 'candy', beetle: 'grass', playtime: 'toy', arcade: 'pixel', sleeper: 'dream', ooze: 'slime', ironclad: 'rust', octobers: 'eve' };
// id | world | chest | name | words | bonus
export const RELICS7 = rows(`
everlasting|candy|1|Everlasting Gumball|+12% oil refill, +6% health.|oil.12 hp.06
sugarcube|candy|4|One Sugar Cube|You run 9% faster.|spd.09
crumbcrown|candy|boss|The Gumdrop Crown|+14% health, +8% damage.|hp.14 dmg.08
dewdrop|grass|1|A Whole Dewdrop|Hits heal a little.|leech.005
cloverleaf|grass|4|Four-Leaf Clover|+9% critical chance, +8% glint.|crit.09 glint.08
staghorn|grass|boss|Tip of the Great Horn|+16% damage.|dmg.16
bluemarble|toy|1|The Blue Marble|Powers hit 14% harder.|pow.14
windkey|toy|4|Somebody's Wind-up Key|Powers come back 9% faster.|cd.09
buttoneye|toy|boss|The Other Button Eye|14% less damage taken.|guard.14
extralife|pixel|1|1-UP|+16% health.|hp.16
coincube|pixel|4|The Hundredth Coin|+22% glint.|glint.22
cheatcode|pixel|boss|The Cheat Code|+12% damage, +12% XP.|dmg.12 xp.12
nightlight|dream|1|Night Light|+20% oil refill.|oil.2
countingsheep|dream|4|Sheep Number Nine|10% less damage taken.|guard.1
hourglass|dream|boss|The Sandman's Hourglass|Powers come back 14% faster.|cd.14
goopearl|slime|1|Bubble in a Jar|+10% health, hits heal a little.|hp.1 leech.003
frogcrown|slime|4|Very Small Crown|+12% XP.|xp.12
gloopheart|slime|boss|A Piece of Gloop|Hits heal you.|leech.009
dogtag|rust|1|Dented Dog Tag|+12% damage.|dmg.12
sparkplug|rust|4|Spark Plug|You run 8% faster, +6% critical chance.|spd.08 crit.06
lastorder|rust|boss|The Last Order|18% less damage taken.|guard.18
candystash|eve|1|A Whole Bag of Candy|+10% XP, +10% glint.|xp.1 glint.1
crowfeather|eve|4|Crow Feather|+12% critical chance.|crit.12
harvestlantern|eve|boss|The Last Lantern|+16% damage, powers hit 10% harder.|dmg.16 pow.1`);
// who has settled in each world. name | build | job | line | line
export const PEOPLE4 = {
  45: `Praline|dress|gather|I came to pick sugar for the shop. That was in spring. The shop can wait.|My house used to have a door. I got hungry.
Old Nougat|worker|warm|The river is chocolate. The rain is syrup. My beard is ruined.|Do not trust anything here with a smile made of icing.
Toffee|kid|gawk|I have eaten ELEVEN lampposts!|My tooth fell out and I got it back in a gumball machine.`,
  46: `Granny Thistle|dress|sweep|One day I was knitting. The next day the needle was taller than the house.|That acorn is my roof. Mind your head.
Bennet|scholar|read|I study ants. The ants have started studying me.|If it has six legs, bow. If it has eight, run.
Pip Small|kid|gawk|A ladybug let me ride it! Then it did not let me get off.|I am three inches tall now. I was four before lunch.`,
  47: `Mister Buttons|worker|warm|I was a tailor. Now I am a repair shop for people.|Nobody winds me up any more. I do it myself.
Dolly May|dress|gather|I am a doll. You did not notice, did you? That is polite of you.|The bear used to be the nicest one here.
Jackie|kid|gawk|The train goes round and round! I have been on it for a year!|I built a castle and then it moved in.`,
  48: `Player Two|worker|stretch|I have been standing at the start since 1988. Nobody ever picks me.|Jump on their heads. Do not ask me why it works.
Mip|scholar|read|I found a wall you can walk through. I am not telling you which one.|My highest score is 999,999. It does not go higher. I checked.
Sprite|kid|gawk|I can only turn left and right! Up is new!|I touched a mushroom and now I am BIG. Medium. I am medium.`,
  49: `Yawna|robe|think|Oh good, you are asleep too.|You are late for a test, and you have no shoes. It is fine. Everybody here is.
Somnus|scholar|read|I am dreaming you. Please do not wake me while you are using the bridge.|Every star here is somebody who fell asleep happy.
Nod|kid|gawk|I can fly here! You have to forget that you cannot.|A sheep told me a secret. It was a number.`,
  50: `Gus Boots|worker|fish|I lost one boot in the goo. Then the other boot went to look for it.|It is slippery there. And there. It is easier to say where it is not.
Doctor Ooze|scholar|read|It is ninety parts water, nine parts slime, and one part opinion.|Do not taste it. The answer is lime. Do not ask.
Squish|kid|gawk|BOING! You can bounce on the ground here! BOING!|I have a pet slime. He ate my other pet slime.`,
  51: `Sergeant Rivet|worker|patrol|Three hundred years on this wall. Both sides have forgotten which side I am on.|If it beeps once, stand still. If it beeps twice, thank you for your service.
Magda Bolt|worker|warm|I build houses out of tanks. It is the best thing a tank ever did.|The big one still walks at night. The ground tells you first.
Scout|kid|gawk|I painted a flower on a robot. It has not shot at me since.|That one is called Steve.`,
  52: `Hazel Wick|robe|think|Trick or treat? Choose fast. It gets impatient, and so do I.|I light one lantern for every person who gets home. It is still quite dark.
Mortimer|worker|sweep|I dig the graves. They keep handing back the shovel.|Leaves, leaves, leaves. It has been October for sixty years.
Boo|kid|gawk|I am a ghost! ...It is a sheet. But do not tell the real ones.|I got a rock. AGAIN.` };
// what they ask for
export const TASKS4 = rows(`
Praline|Shop Supplies|mat~45~5=Bring Praline 5 pieces of Rock sugar from Sugarfall|w:Sherbet Rapier g14|If I go home with an empty basket they will know I have been eating the walls. Five pieces of rock sugar, please.|You did not lick any? Not one? Here. I made this for the shop window. You have more willpower than any customer I ever had.
Toffee|The Eleventh Lamppost|many~star~5=Find the five gold stars in Sugarfall|s2 T4|I stuck gold stars on five things so I would remember not to eat them. Now I cannot find them. I think I might have eaten one.|FIVE! I did not eat any! I am so good at this. You can have my emergency biscuits.
Granny Thistle|Dropped a Stitch|find~shiny=Find Granny Thistle's thimble in the Tall Grass|s2 g16|I dropped my thimble. It is a very ordinary thimble. It is also the size of a bathtub now, so I do not know how I lost it.|There it is. I shall have a bath in it. Thank you, dear.
Bennet|The Ants Have Questions|kill~15=Defeat 15 creatures in the Tall Grass|w:Lord Stag's Horns x.1|They have a file on me. A FILE. With a drawing. Make them busy while I steal it back.|It is quite a good drawing, actually. Take these. I pulled them out of the museum wing. They have a museum wing.
Mister Buttons|Loose Buttons|mat~47~5=Bring Mister Buttons 5 Loose buttons from the Toybox|w:Pop Hammer g14|A tailor without buttons is just a man with a needle and opinions. Five would do.|Lovely. Four holes each. You can have the hammer, it only ever makes one joke.
Dolly May|The Nice One|find~teddy=Find the little bear in the Toybox|s3 g18|There were two bears. The big one was left behind. The little one went out to look for the girl they belonged to. Would you look for him?|He walked all that way on stuffing. Hello, you. Come and sit by me. She would have been so proud of you both.
Player Two|Press Start|race~4~56=Touch the four flags in Blockstar before the time runs out|w:Joystick s1|I know every step of this level. I have watched a thousand people do it. Run it for me. I will shout.|NEW HIGH SCORE! That is your name up there! Well, three letters of it. Take my controller. I am coming with you next time.
Mip|The Wall You Can Walk Through|riddle~A game has 3 lives and gives 1 more every 10 coins. You start, and pick up 35 coins. How many lives?~Six~Three~Five~Four|k1 g14|I will tell you a secret if you can count like a game. Most people count like people.|Six! Three and three. Nobody remembers that you start with some. Here, a point. That is how games say thank you.
Yawna|Wake-up Call|guard~2=Stand with Yawna through two waves|p3 g18|The bad ones come when you turn over in your sleep. I can feel me turning over. Stand here?|Mm. Better. That was almost a nice dream. You were taller in it.
Somnus|Something Under the Bed|kill~15=Defeat 15 creatures in the Long Dream|w:Dreamcatcher x.12|There are fifteen things under my bed, and I am asleep, so I cannot reach them. You are asleep as well, but you have a sword.|I just slept through the night for the first time in a hundred years. I wove this out of the quiet.
Gus Boots|Both Boots|find~boots=Find both of Gus's boots in Gloopwater|T6 g18|My boots are out there somewhere. They are together, I think. I hope they are happy, but I need them.|They are full of frogs. That is all right. We will share.
Doctor Ooze|A Matter of Opinion|mat~50~5=Bring Doctor Ooze 5 Goo pearls from Gloopwater|w:Slime Knives g16|The slime makes pearls when it is thinking. I would like to know what about. Five samples, unlicked.|This one is thinking about you. Oh, that is sweet. Oh, no, it is hungry. Take these and stand further away.
Sergeant Rivet|Stand Down|kill~20=Defeat 20 machines on the Iron Field|w:Overclock s1|They follow orders. The man who gave the orders died before your grandmother was born. Somebody has to tell them. They only listen to one language.|Twenty. I knew some of those by number. At ease, soldier. That is an order. A good one, for once.
Magda Bolt|The Heart of the House|mat~51~5=Bring Magda 5 Reactor cores from the Iron Field|u1 g20|I have eleven houses and no heating. A core each for the five with babies in. The rest of us can wear hats.|Feel that? Warm. First warm winter in three hundred years. Hand me that weapon, I will put the spare heat in it.
Hazel Wick|Sixty Lanterns|find~lamp=Find Hazel's lantern in Lantern Eve|w:Candle Fist g20|I put out a lantern for everyone who gets home. Somebody took mine. So now I cannot, you see. Go home.|It is still lit. All that time in the dark, and it is still lit. Hold out your hand. No, make a fist. There.
Mortimer|My Good Shovel|clue~key=Find the key to Mortimer's shed in Lantern Eve|s3 g20|They handed back the wrong shovel. My good one is locked in the shed, and the key is out in the field with THEM.|My shovel! Look at that edge. You could dig right through to next year with this.`);

// the golden one in each world
export const GOLD4 = { 13: ['GumBear', 'The Golden Gummy'], 14: ['Dotback', 'The Golden Beetle'], 15: ['WindBot', 'The Golden Robot'], 16: ['BitSlime', 'The Golden Pixel'], 17: ['PillowGhost', 'The Golden Pillow'], 18: ['ToxFrog', 'The Golden Frog'], 19: ['ScrapWalker', 'The Golden Walker'], 20: ['PumpkinImp', 'The Golden Pumpkin'] };

// one power from each boss of the third ring: you win it, you cannot learn it
export const POWERS4 = [
  { id: 'Sweets', world: 'candy', name: 'Sugar Rain', oil: 30, cd: 13, mult: 3.4, range: 60, color: '#ff8ac8', desc: 'A sugar star breaks open and the sweets bounce from foe to foe.' },
  { id: 'Stampede', world: 'grass', name: 'Stampede', oil: 36, cd: 17, mult: 5, range: 60, color: '#ffb83a', desc: 'Three giant beetles run straight through everything in front of you.' },
  { id: 'Tumble', world: 'toy', name: 'Falling Tower', oil: 32, cd: 14, mult: 5.4, range: 50, color: '#ff5a4a', desc: 'Build a tower of blocks under your enemy. Then push it over.' },
  { id: 'Combo', world: 'pixel', name: 'Bonus Stage', oil: 38, cd: 18, mult: 5.6, range: 60, color: '#5affff', desc: 'Ten hits, each bigger than the last. The last one is very big.' },
  { id: 'Afloat', world: 'dream', name: 'Falling Awake', oil: 40, cd: 20, mult: 5.8, range: 34, color: '#b08aff', desc: 'Everything around you forgets how to stay down. Then it remembers.' },
  { id: 'Goowave', world: 'slime', name: 'Tide of Gloop', oil: 34, cd: 15, mult: 4.8, range: 60, color: '#7aff6a', desc: 'A wall of slime sweeps them away and keeps biting for a while.' },
  { id: 'Orbital', world: 'rust', name: 'Fire Mission', oil: 48, cd: 26, mult: 7, range: 70, color: '#ff8a3a', desc: 'A beam from very high up. It follows whatever is still moving.' },
  { id: 'Reaper', world: 'eve', name: 'Reap', oil: 44, cd: 22, mult: 6.4, range: 36, color: '#ff9a2a', desc: 'The great scythe goes round you three times. Then the pumpkins go off.' }].map(p => ({ unlock: 999, ...p }));
