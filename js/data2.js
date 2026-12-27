// The high ranks, the Far Lands, hunts and adventure packs, as plain tables. data.js and mods.js read them.
export const rows = t => t.trim().split('\n').map(l => l.split('|'));
// name | made from | colour | wings, tails and horns borrowed from another creature | chest | head | hp | dmg | speed | size
export const CREATURES = rows(`
Noon Sentry|PrismKnight|#fff4d8||halo|crown|1.2|1.1|1|1
Glare Hound|Stormhound|#ffe8a0||spines|horns|1|1.2|1.1|1
Halo Wasp|HiveWasp|#fff0b0||||.9|1.1|1.1|1
Flare Imp|PitFiend|#ff9a2a||||1|1.2|1.1|1
Sunskimmer|Skyray|#ffb83a||||1|1.1|1|1.15
Slag Giant|FurnaceBrute|#ff6a14||spikes|horns|1.4|1.2|.9|1.2
Holly Stag|Rimehorn|#3aff8a||||1.1|1.2|1.1|1.1
Mossfrost Golem|Cragfist|#8affc0||spikes||1.4|1.1|.9|1.1
Mistletoe Witch|HollowWeaver|#d0ffd8||scarf|crown|1|1.2|1|1
Shade Monk|Starless|#a05aff||scarf||1.2|1.2|1|1
Moon Eater|Moonstalker|#7a3ad8||spines|horns|1.1|1.3|1.1|1.1
Choir Moth|MothDuelist|#c89aff||||1|1.2|1.1|1
Burst Beetle|Hornback|#ff5ad8||spikes||1.4|1.2|1|1
Nova Ronin|ChromeRonin|#ff9af0||swords||1|1.3|1.1|1
Shrapnel Sprite|Skyray|#ffb8f4||||.9|1.2|1.2|.8
Star Calf|StoneLion|#8ab8ff|Aurelion|||1.2|1.1|1|1
Comet Fox|Foxfire|#b0d4ff||||1|1.3|1.2|1
Cradle Keeper|PaperKnight|#5a8aff||halo||1.2|1.2|1|1
Marble Guard|FallenKnight|#fff0dc||||1.4|1.2|1|1.1
Cloud Lion|StoneLion|#ffffff||scarf||1.3|1.2|1.1|1.1
Trumpet Herald|Stormsinger|#ffe0a0||halo||1|1.3|1|1
Lumen Drone|WardenMech|#5affea||||1.4|1.1|1|1
Glass Eel|Razorfin|#9afff2||||1|1.3|1.2|1.1
Filament Spider|CogSpider|#3ad8c8||||1|1.2|1.2|1.2
Gilded Duelist|ChromeRonin|#ffd23a||swords|crown|1.1|1.4|1.2|1
Sunmane|StoneLion|#ffb01a||spines||1.4|1.3|1.1|1.2
Torch Titan|Thunderfist|#ffe08a||spikes|horns|1.6|1.3|.9|1.2
First Ember|AshReaver|#ff4a1a||||1.1|1.4|1.2|1
Elder Lamp|Willowisp|#ffb04a||halo||1.1|1.4|1|1.4
Cinder Saint|FallenKnight|#ff7a2a|Malgorath|halo|crown|1.6|1.4|1|1.15
Salt Strider|Dunestinger|#e8f0ff||||1.1|1.1|1.1|1.1
Mirage Knight|PrismKnight|#b8ccff||swords||1.2|1.2|1|1
Cinder Vulture|Ashwing|#ff8a2a||||1|1.2|1.1|1.2
Basalt Brute|Cragfist|#ff5a1a||spikes|horns|1.5|1.2|.9|1.15
Jade Mantis|HiveMantis|#3affa0||||1.1|1.3|1.1|1.1
Vine Ape|Thunderfist|#4ad86a||spines||1.5|1.2|1|1.1
Hush Owl|Galewing|#9a6ae8||||1|1.2|1.1|1.1
Nightcoil|Gulper|#6a3aff||||1.3|1.2|1|1.1
Shard Crawler|Bladecrawler|#ff5ad8||||1.1|1.3|1.1|1.1
Pink Gale|Stormsinger|#ffa8f0||||1|1.2|1.1|1
Orchard Keeper|Rootstalker|#8ab8ff||spikes|crown|1.4|1.2|1|1
Falling Star|Willowisp|#d0e4ff||||1|1.3|1.1|1.3
Stair Warden|Gravewalker|#fff0d8||||1.4|1.2|1|1.1
Gold Gryph|Galewing|#ffd46a||||1.2|1.3|1.1|1.2
Lantern Angler|Gulper|#5affea||||1.4|1.2|1|1.2
Reef Dancer|Tidecrab|#ff9ad0||||1.2|1.3|1.2|1
`);
// the kings of the new doors and the Far Lands: last column is the line on the title card, then what it learned from another king
export const KINGS = rows(`
Ophanel, the Wheel of Noon|GlassSentinel|#fff0b8|Aurelion|halo|crown|1.3|1.2|1.1|1.15|Nothing stands behind it, not even a shadow|Astrael
Helionath, Crown of Fire|Vulkarn|#ffa01a||wings|horns|1.4|1.2|1.1|1.15|The sun has a guard dog|Malgorath
Yulmira of the Long Night|QueenVesper|#4affa0|Sanguin|spines|crown|1.4|1.2|1.1|1.1|She has waited since midsummer|Hrimgar
Vael, the Covered Sun|Umbrel|#b06aff||halo|crown|1.5|1.3|1.1|1.15|Do not look straight at it|Kagura
Quasarion|StarEater|#ff5ae0||orbit|horns|1.5|1.3|1.2|1.2|It is still exploding|OniZero
The Mother of Stars|MotherMire|#8ab8ff||halo|crown|1.6|1.3|1.1|1.2|Every light you know is one of hers|Astrael
The Twelve-Winged Judge|KingHollow|#fff0dc|Morgrath|wings|crown|1.6|1.4|1.2|1.2|It has already decided|Gatewarden
Axiom, the Thinking Light|Omega|#5affea||orbit|crown|1.7|1.4|1.2|1.2|It proved you do not exist|Kronheim
Lucerne, Who Carried It First|Astrael|#ffd23a|Aurelion|swords|crown|1.7|1.5|1.3|1.2|The first lamplighter never put it down|KingHollow
The First Flame|Malgorath|#ff5a1a|Umbrel|wings|horns|2|1.6|1.3|1.35|Every lamp in the world was lit from this|Umbrel
Miravel, the Second Sky|Leviath|#dce8ff|Aurelion|halo|crown|1.4|1.2|1.1|1.1|Look down. It is looking up|GlassSentinel
Korrath, the Ash Emperor|Skarn|#ff7a2a||spikes|horns|1.5|1.2|1|1.2|He burned his own kingdom to keep warm|Vulkarn
Old Verdigris|Eldergrove|#3affb0||spines|horns|1.6|1.2|1|1.15|Copper, moss and a very long memory|OldThicket
Nocturne|Sanguin|#9a5aff|QueenVexa|swords|crown|1.4|1.3|1.3|1.15|You will not hear it. That is the point|Umbrel
Vexillon|Volkaris|#ff5ad8||wings|horns|1.5|1.3|1.2|1.15|The sky broke here, and this fell out|StarEater
Seraphine of the Orchard|QueenVexa|#a0c8ff||halo|crown|1.5|1.3|1.2|1.15|Pick one star. Just one|Kagura
The Marble Colossus|CinderColossus|#fff4e4|Aurelion|spikes|crown|1.8|1.3|1|1.3|Carved in one night, by nobody|Gatewarden
Luminara, the Living Tide|Thalassor|#5affea||spines|crown|1.7|1.4|1.1|1.2|The whole reef breathes when she does|Leviath
`);
const L = ['Noon Sentry', 'Glare Hound', 'Halo Wasp', 'Flare Imp', 'Sunskimmer', 'Slag Giant', 'Holly Stag', 'Mossfrost Golem', 'Mistletoe Witch', 'Shade Monk', 'Moon Eater', 'Choir Moth', 'Burst Beetle', 'Nova Ronin', 'Shrapnel Sprite', 'Star Calf', 'Comet Fox', 'Cradle Keeper', 'Marble Guard', 'Cloud Lion', 'Trumpet Herald', 'Lumen Drone', 'Glass Eel', 'Filament Spider', 'Gilded Duelist', 'Sunmane', 'Torch Titan', 'First Ember', 'Elder Lamp', 'Cinder Saint'];
export const key = n => 'N' + n.replace(/[^A-Za-z]/g, '');
// name | place | rank | level | boss | weapon | colour | sky top, sky bottom | style | hall: pillar,wall,hang,floor,back | dark, mid
export const DOORS2 = rows(`
The White Door|The Hall of Noon|7|64|Ophanel, the Wheel of Noon|Noonblade|#fff0b8|#24407c,#b8864a|glass|0,2,4,1,0|#34364e,#8a84a0
The Burning Door|The Sun Furnace|8|76|Helionath, Crown of Fire|Corona Maul|#ffa01a|#1a0602,#ff7a1a|fire|3,4,1,2,0|#2a100a,#8a3a18
The Longest Door|The Evergreen Vault|9|88|Yulmira of the Long Night|Midwinter Bough|#5affa8|#021410,#1c6a4a|thorn|2,1,5,1,7|#0c2a20,#2a6a4a
The Covered Door|The Umbral Choir|10|100|Vael, the Covered Sun|Umbra|#b06aff|#05010c,#3a1470|star|5,2,2,0,1|#120a20,#3a2462
The Cracked Door|The Nova Crater|11|115|Quasarion|Nova Edge|#ff5ae0|#140410,#8a1c70|star|1,5,2,2,4|#2a0a24,#7a2464
The Blue Door|The Star Nursery|12|130|The Mother of Stars|Cradlesong|#8ab8ff|#040a24,#2a5ac0|star|7,5,5,4,10|#0c1838,#2c4c9a
The Marble Door|The Upper Court|13|145|The Twelve-Winged Judge|Gavel of the Court|#ffe8c0|#1c3a8a,#a88a6a|glass|0,3,4,3,5|#4a4458,#b4a690
The Teal Door|The Everlight Engine|14|160|Axiom, the Thinking Light|Theorem|#5affea|#02100f,#0c6a64|glass|3,4,4,0,3|#08201e,#1c5a56
The Golden Door|The Bringer's Road|15|180|Lucerne, Who Carried It First|The Long Torch|#ffd23a|#2a1804,#e8981a|fire|8,3,1,3,9|#4a300c,#c8922a
The First Door|Where the Fire Began|16|200|The First Flame|Firstborn|#ff5a1a|#000000,#8a1c04|fire|9,1,2,2,11|#140604,#5a1c0c
`).map((r, i) => ({ id: 'Door' + (i + 7), name: r[0], place: r[1], rank: +r[2], level: +r[3], foes: [0, 1, 2].map(k => key(L[i * 3 + k])), boss: key(r[4]), drop: r[5], color: r[6], sky: r[7].split(','), st: r[8], kit: r[9].split(',').map(Number), stone: r[10].split(','), high: true }));
// weapons of the new doors and lands, made from older ones: name | from | main | second | shape | size | trait | art style | art name | power | swing | range tier | words
export const ARMS2 = rows(`
Noonblade|Dawnhalberd|#fff4d0|#ffc83a|h|1.2,1.15|burn|lance|High Noon|520|.36|Noon|It has no shadow and neither will they.
Corona Maul|Skarnbone Maul|#ff9a1a|#ffe08a|s|1.4,1.1|burn|quake|Solar Flare|760|.5|Corona|Handle warm. Head much warmer.
Midwinter Bough|Eldergrove Cleaver|#4affa0|#e8fff0|c|1.2,1.1|chill|storm|Longest Night|1050|.44|Solstice|Still green under the ice.
Umbra|Kingsbane|#8a3aff|#14081e|w|1.1,1.2|drain|shades|Total Eclipse|1450|.38|Eclipse|You only see the edge of it.
Nova Edge|Neon Katana|#ff5ae0|#ffffff|c|1.1,1.2|shock|cuts|Chain Reaction|2000|.28|Nova|Do not drop it.
Cradlesong|Starfall Spear|#8ab8ff|#ffffff|h|1.1,1.25|chill|rain|Lullaby|2900|.32|Starborn|It hums until everything is asleep.
Gavel of the Court|Anchor Maul|#fff0dc|#ffd24a|w|1.4,1.1|crush|giant|Order|4100|.48|Celestial|Court is in session.
Theorem|Omega Cutter|#5affea|#0c5a54|t|1.1,1.15|shock|lance|Therefore|5600|.26|Everlight|Elegant, short, and very final.
The Long Torch|Lamp Pole|#ffd23a|#ffffff|w|1.5,1.4|burn|storm|Follow the Light|8200|.34|Lightbringer|Carried all the way from the beginning.
Firstborn|Vulkarn Greatblade|#ff4a14|#fff4d0|h|1.5,1.3|burn|giant|Let There Be|12000|.42|First Flame|Before this, there was only the dark.
Mirrorwake|Riptide Blades|#dce8ff|#8ab0ff|d|1.1,1.1|keen|shades|Two of Everything|560|.22|Far Lands|One blade is real. Guess.
Ash Sceptre|Bonewyrm Axe|#ff7a2a|#2a1410|s|1.2,1.1|burn|quake|Scorched Earth|820|.46|Far Lands|He never put it down, even at the end.
Jade Fang|Crimson Fang|#3affb0|#e0fff0|w|1.1,1.15|drain|cuts|Green Tide|1150|.27|Far Lands|Bites back.
Nocturne's Quill|The Last Word|#9a5aff|#e8d8ff|h|1.1,1.1|drain|rain|Night Letters|1600|.32|Far Lands|It writes in the dark. Fights from far away.
Shatterglass|Moonsplitter|#ff5ad8|#ffe0fa|c|1.3,1.1|shock|giant|Break Everything|2250|.46|Far Lands|Handle it like it already broke.
Appleshear|Wyrmfang Scythe|#a0c8ff|#ffffff|w|1.2,1.1|keen|spiral|Harvest|3300|.38|Far Lands|For picking stars.
Keystone|Gatekey Greatsword|#fff0dc|#c8a87a|n|1.6,1.05|crush|quake|Bring It Down|4600|.48|Far Lands|Pull it out and the stairs fall.
Reefsong|Tidecaller Trident|#5affea|#ff9ad0|h|1.2,1.2|chill|wave|High Water Mark|6400|.34|Far Lands|The whole reef sings along.
`);
// Far Lands: id | name | angle | level | colour | style | foes | boss | material | weapon | line
export const LANDS2 = rows(`
flats|The Mirror Flats|.3927|66|#dce8ff|glass|Salt Strider,Mirage Knight|Miravel, the Second Sky|Mirror salt|Mirrorwake|you can walk on the sky here
burnt|The Burnt Crown|1.1781|78|#ff8a3a|fire|Cinder Vulture,Basalt Brute|Korrath, the Ash Emperor|Black glass|Ash Sceptre|an empire that chose the fire
jade|The Jade Deep|1.9635|90|#3affa0|thorn|Jade Mantis,Vine Ape|Old Verdigris|Living jade|Jade Fang|even the stones are growing
hush|The Hushed Dark|2.7489|102|#a06aff|star|Hush Owl,Nightcoil|Nocturne|Bottled quiet|Nocturne's Quill|say nothing. It is listening
shatter|The Shatterfields|-2.7489|117|#ff6ae0|star|Shard Crawler,Pink Gale|Vexillon|Nova shard|Shatterglass|the sky fell here, in pieces
orchard|The Star Orchard|-1.9635|132|#9ac0ff|star|Orchard Keeper,Falling Star|Seraphine of the Orchard|Star apple|Appleshear|somebody planted these
steps|The Marble Steps|-1.1781|147|#ffe8c0|glass|Stair Warden,Gold Gryph|The Marble Colossus|Gold vein|Keystone|nobody has found the top
reef|The Everlight Reef|-.3927|165|#5affea|tide|Lantern Angler,Reef Dancer|Luminara, the Living Tide|Light coral|Reefsong|the sea left, and the reef stayed lit
`).map(r => [r[0], r[1], +r[2], +r[3], r[4], r[5], r[6].split(',').map(key), key(r[7]), r[8], r[9], r[10]]);
// armour of the high ranks: id | name | tier | price | rank | main | second | helm | horns | wings | halo | bonus | regalia | words
export const PLATE2 = rows(`
noon|Noonplate|8|240000|7|#e8e4f0|#ffc83a|crown|0|4|1|dmg.22 pow.12|halo scarf|+22% damage, powers hit 12% harder
umbra|Umbral Mail|9|900000|10|#1a1030|#b06aff|visor|2|5|0|crit.12 dmg.2 leech.006|wings horns|+12% critical chance, +20% damage, every hit heals you
astral|Starborn Robes|10|2400000|12|#1c2c6a|#a0c8ff|hood|0|6|1|pow.36 cd.16 oil.4|orbit halo|powers hit 36% harder and return 16% faster, +40% oil
court|Regalia of the Court|11|6000000|13|#fff0dc|#ffd24a|crown|0|7|1|hp.34 guard.14 kin.4|swords halo|+34% health, 14% less damage taken, Lanternkin hit 40% harder
first|Mantle of the First Flame|13|24000000|16|#2a0a04|#ff5a1a|visor|2|8|1|dmg.4 hp.25 pow.25|wings spikes crown|+40% damage, +25% health, powers hit 25% harder
`);
// relics: id | name | words | bonus
export const RELICS2 = rows(`
saltmirror|Salt Mirror|+9% critical chance, 8% less damage taken.|crit.09 guard.08
emperorash|Emperor's Ash|+30% damage.|dmg.3
jadeheart|Jade Heart|+30% health, and hits heal a little.|hp.3 leech.004
quietbell|The Quiet Bell|Powers come back 22% faster.|cd.22
novacore|Nova Core|Powers hit 36% harder.|pow.36
starapple|Star Apple|+40% XP and glint.|xp.4 glint.4
goldvein|Gold Vein|Lanternkin hit 60% harder.|kin.6
reeflamp|Reef Lamp|+24% damage, health and power damage.|dmg.24 hp.24 pow.24
bloodtooth|Blood Tooth|+14% damage.|dmg.14
owlfeather|Owl Feather|You run 12% faster.|spd.12
tinheart|Tin Heart|+16% health.|hp.16
blackcandle|Black Candle|Powers hit 16% harder.|pow.16
luckycoin|Lucky Coin|+35% glint.|glint.35
oldmap|Old Map|+30% XP.|xp.3
foxmask|Fox Mask|+7% critical chance.|crit.07
ironring|Iron Ring|You take 9% less damage.|guard.09
warhorn|War Horn|Lanternkin hit 30% harder.|kin.3
oiljar|Bottomless Jar|+50% oil.|oil.5
`);
// hunts: name | made from | colour | land | borrowed parts | chest | head | reward | words
export const HUNTS = rows(`
Old Snaggle|Briarback|#c8ff4a|0||spikes|horns|bloodtooth|Ate three wagons and a toll booth.
The Weeping Bride|HollowWeaver|#d8f0ff|0||scarf|crown|2 sparks|Do not take the ring back to her.
Croak the Unkind|FenCroaker|#ff8a3a|1||spikes|crown|tinheart|He bites first and does not ask questions after.
Lady Marshlight|Willowisp|#ff5ad8|1||halo|crown|2 sparks|Eleven travellers followed her. None came back.
Sting of the East|Dunestinger|#ff3a3a|2||spines|horns|foxmask|The caravans go around him now.
King Under the Sand|Bonewalker|#ffd84a|2||swords|crown|2 sparks|Buried twice. It did not take.
Grandmother Avalanche|Cragfist|#8ae0ff|3||spikes|crown|ironring|Every hill here is something she threw.
Whitemane|Snowstalker|#ffffff|3||spines|horns|3 sparks|You will only see the breath.
Cinder Duke|MagmaHound|#fff04a|4||wings|crown|blackcandle|He burned down the inn. All four of them.
The Ash Widow|AshReaver|#ff5ab0|4||swords|crown|3 sparks|She sharpens the blades on tombstones.
Splitlight|PrismKnight|#5affea|5||swords|crown|owlfeather|Seven colors, one bad temper.
Voidkite|Skyray|#ff5a3a|5||wings|horns|3 sparks|It drops things. From very high up.
Red Bough|Mapleback|#ff2a2a|18||spikes|horns|oldmap|The trees lean away from it.
Quickfire Nell|Emberfox|#ffe84a|18||scarf|crown|2 sparks|Fastest thing in the maples.
Captain Pinch|Tidecrab|#5a8aff|19||swords|crown|luckycoin|He keeps the coins he takes.
Glowmother|Glowcroak|#5affa0|20||halo|crown|warhorn|Every little light down there is hers.
The Gray Conductor|Stormhound|#e8e8ff|21||spines|crown|oiljar|When he howls, look up.
Sir Nobody|FallenKnight|#8a8aff|22||swords|crown|4 sparks|He has forgotten which side he was on.
Cairn|Bonehound|#ffb04a|23||spikes|horns|4 sparks|Made of everyone it ever caught.
The Pale Mirage|Dunestinger|#c8a8ff|24||halo|crown|saltmirror|There are two of them. One is real.
Furnace Jack|Cragfist|#ffe04a|25||wings|horns|emperorash|He was the emperor's bodyguard. He still is.
Emerald Tyrant|HiveMantis|#d8ff3a|26||swords|crown|jadeheart|It prays. Not for you.
Whisperwing|Galewing|#ff8af0|27||scarf|horns|quietbell|If you can hear this, it has moved.
Fracture|Bladecrawler|#5ad8ff|28||spikes|crown|novacore|Cut it in half and you get two problems.
The Gardener|Rootstalker|#ffd8ff|29||halo|crown|starapple|He waters the stars. With what, nobody asks.
Goldbeak|Galewing|#ffb01a|30||wings|crown|goldvein|Steals only from the rich. Everyone is rich to it.
Deep Lamp|Gulper|#ff5a8a|31||spines|crown|reeflamp|That light is not a lamp.
`);
// ---- adventure packs. Each adds a dungeon, three creatures, two or three bosses, followers, weapons, armour, a relic and six quests.
// id | name | place | token | colour | dark, mid | sky | hall | creatures (name=from) | bosses | followers | weapons | armour | relic | bonus | story
export const PACKS = rows(`
winter|The Long Winter|The House of Frost|Snow bead|#a8e0ff|#1c3458,#6a98c8|#0a1830,#a8d8f8|1,1,2,2,10|White Howler=Snowstalker,Frost Widow=Frostwraith,Icebreaker Ram=Rimehorn|The Bride of Snow,Glacierjaw|Snowdrift|Frostbite,Longwinter,Avalanche,Hailstone|Glacierborn,Stormglass|Frozen Veil|pow.2 guard.08|A wedding was called off a hundred winters ago. The bride never took down the snow.
bees|Bee Season|The Honey Palace|Honey drop|#ffc81a|#4a2c08,#c8882a|#2a1804,#ffc84a|6,2,5,3,5|Honey Wasp=HiveWasp,Waxblade=HiveMantis,Royal Beetle=Hornback|Hexxis,Duchess Dragonfly|Honeyguard,Beetle Baron|Bee Season,Firefly,Sweet Tooth,Coil|Candlekeeper,Goldspire|Queen's Seal|kin.45 xp.1|Somebody stole the queen's crown. The whole hive thinks it was you.
rust|The Rust Kingdom|The Scrap Throne|Cog|#d87a3a|#2a1a14,#8a5232|#120a06,#8a4a1c|3,4,1,0,3|Scrap Sentry=WardenMech,Bolt Spider=CogSpider,Rivet Soldier=TinSoldier|Grandfather Rust,Kettlejaw,Gridlock|Rustbucket,Tick|Rustsaint,Iron Lung,Hotfix,Loudmouth|Ironhide,Clockmaster|Mainshaft|guard.12 hp.14|Machines that nobody turned off crowned one of their own.
moths|The Moth Court|The Silk Ballroom|Wing dust|#ffc8f0|#2a1430,#8a5a8a|#14081c,#c87ab8|0,3,5,1,9|Silk Dancer=MothDuelist,Dust Footman=Dustweaver,Ember Page=Ashwing|Queen of Splinters,Queen Marrow|Moonmoth,Lady Lace|Moth King,Mothwing,Glasswing,Swansong|Featherfall,Roseguard|Dance Card|spd.12 crit.06|The ball started at midnight, years ago. No one is allowed to leave before the last dance.
bells|Drowned Bells|The Sunken Belfry|Brass scale|#5affe0|#0a2430,#2a5a6a|#02141c,#1a7a8a|6,1,1,1,8|Bell Ghoul=Ripclaw,Tide Reaver=Razorfin,Anchor Guard=Reefguard|Yorrow the Drowned,Sunken Bell,Ninth Wave|Captain Crumbs|Tidebiter,Deep Six,Whale Song,Ferryman|Tidewarden,Deepdiver|Ship's Bell|hp.24 oil.2|A church slid into the sea in one night. On Sundays you can still hear it.
circus|Circus After Dark|The Upside-Down Tent|Torn ticket|#ff5ad8|#2a0a2a,#8a2a5a|#0c0414,#8a1c5a|8,3,3,3,2|Stilt Clown=Harlequin,Knife Juggler=JackReaper,Ink Mime=InkWraith|The Understudy,Threadbare|Little Reaper,Hexwing|Fever Dream,Ribbon,Violet Hour,Velvet|Jesterking,Duskmantle|Ringmaster's Whistle|crit.1 glint.2|The show must go on. It has gone on for eleven years without stopping.
garden|The Garden Gone Wrong|The Greenhouse|Black seed|#8aff5a|#10240c,#3a6a2a|#061208,#3a8a2a|2,1,6,2,7|Hedge Hound=Bramblehound,Root Butler=Rootstalker,Trellis Weaver=HollowWeaver|Bramblefather,Worldroot|Sprig,Mossy|Gravebloom,Overgrowth,Garden Shears,Old Growth|Mossback,Thornmail|Gardener's Glove|hp.2 leech.004|The gardener went on holiday. The garden did not.
dragon|Dragon Season|The Egg Vault|Dragon scale|#ff7a2a|#2a0c06,#8a3418|#1c0402,#e8501a|4,1,2,2,6|Nest Hound=MagmaHound,Scale Thief=AshReaver,Wyrmling=Skyray|Pyrelord Azhkan,Hearthless,The Quiet Drake|Pocket Dragon,Hellhound Deluxe,Cinderpup|Drakespine,Bonfire Night,Halfmoon,Fault Line|Magmaheart,Emberqueen|Warm Egg|dmg.2 hp.08|One egg was stolen, and now every dragon alive is looking for the thief. You are holding it.
riot|Neon Riot|The Night Market|Neon chit|#4affea|#0c0a20,#3a1c6a|#0a0424,#c81ab0|7,4,4,0,4|Chrome Punk=ChromeRonin,Glitch Dog=GlitchHound,Tank Escapee=SubjectNine|Lady Static,Demon Zero Zero|Neon,Blade Marquis|Redline,Static,Blue Monday,Wavelength|Neonrunner,Voidstep|Backstage Pass|spd.1 cd.12|The power went out in one block, and the block liked it.
kings|Kings and Pretenders|The Hall of Nine Thrones|Broken seal|#e8c86a|#2a2438,#6a5a7a|#141020,#8a6a4a|0,3,3,3,5|False Knight=FallenKnight,Paper Heir=PaperKnight,Bone Steward=Gravewalker|Ser Ignoble,Old Money|Sir Paper,Old Bones|Oathbreaker,Verdict,Broken Promise,Second Opinion|Bonewright,Highwayman|Tenth Crown|dmg.16 glint.2|Nine people say they are king. Nine people are wrong.
train|The Last Train|Platform Zero|Punched ticket|#ffe04a|#14141c,#3a3a4a|#08080e,#4a4a6a|8,4,1,0,9|Late Passenger=Bonewalker,Ticket Shade=Starless,Lost Pilot=LostAstronaut|Tollkeeper,Mister Tuesday|Grumble,Tock|Last Train,Undertaker,Midnight Oil,Echo|Undertower|Conductor's Watch|cd.18|It stops here once a night. Nobody has ever seen it leave.
storm|Storm Chasers|The Eye|Storm bottle|#fff04a|#1a2440,#4a5a8a|#101a34,#8a9ad8|7,5,4,4,8|Thunder Pup=Stormhound,Cloud Boxer=Thunderfist,Squall Crow=Galewing|Voltigern,Aurora Rex|Boltback,Thud|Thunderhead,Comet Tail,Kingfisher,Needle and Thread|Cloudpiercer,Starcaptain|Lightning Rod|dmg.12 spd.08|They drove into the storm to take one picture. The storm kept them.
kitchen|The Angry Kitchen|The Endless Buffet|Gold spoon|#ff9a5a|#3a1c14,#b8623a|#2a100a,#ffb06a|6,2,1,3,9|Walking Mushroom=Sporecap,Dinner Crab=Tidecrab,Furious Chicken=Raptor|Big Clementine,Redcap Colossus|Drowsy|Salt,Pepper,Doorstop,Tall Order|Scholar|Secret Recipe|hp.18 xp.14|Everything on the menu has read the menu.
hunt|The Night Hunt|The Trophy Lodge|Silver fang|#8a9aff|#10121c,#3a3a5a|#05060f,#3a4a8a|2,2,3,2,10|Moon Hound=Moonstalker,Lantern Fox=Foxfire,Grave Dog=Bonehound|Sable,Nine Regrets|Gleamfox,Pocket Kagura|Hush,Starved Wolf,Quicksilver,Night Heron|Redhunter,Wolfheart|Hunter's Moon|crit.12|Every year the lodge picks one guest to be the fox.
sun|Desert Sun|The Buried Palace|Sun coin|#ffc85a|#4a3010,#c8923a|#c86a1c,#ffe8a8|0,2,4,1,0|Sand Lancer=Dunestinger,Palace Lion=StoneLion,Dry Servant=Bonewalker|Dune Empress,Halcyon Wyrm|Pebble|Sunpiercer,Dust Devil,Compass Rose,Sundial|Sunforged|Hourglass Key|dmg.14 cd.08|The wind uncovered one door. Behind it, dinner is still warm.
mirror|The Mirror Wing|The Gallery of You|Mirror sliver|#d8d0ff|#2a2a3a,#8a8aa8|#1a1a2a,#c8c8e8|5,2,2,1,1|Copycat=PrismKnight,Frame Lurker=InkWraith,Silver Page=PaperKnight|The Glass Twin,Archivist Nul|Prism Pal|Mirrorblade,Hollowpoint,Black Ice,Snowblind|Prismatic|Your Other Face|crit.08 pow.12|There is a painting of you at the end of the hall. It was painted before you were born.
below|Below the Below|The Under-Cellar|Black tooth|#ff5a5a|#1c0a0e,#5a1c24|#0a0204,#6a1018|4,1,6,2,6|Cellar Fiend=PitFiend,Swallower=Hellmaw,Pale Croaker=Glowcroak|Mawdrel,Bishop of Teeth|Inky|Paper Tiger,Inkwell,Marrowlight,Bonecaller|Abyssal,Plaguebearer|Trapdoor Key|leech.008 dmg.08|Under the cellar was a cellar. Under that one, something was knocking.
autumn|The Autumn Road|The Leaf King's Hall|Red leaf|#ff8a3a|#2a140a,#8a4a1c|#3a1c2c,#ff9a4a|2,3,6,4,7|Leafback=Mapleback,Road Fox=Emberfox,Bramble Boar=Briarback|Prince Ember,Crumb|Rex|Pale Rider,Heartwood,Driftwood,Homecoming|Ashwalker,Beastmaster|Pressed Leaf|kin.3 spd.08|The road only appears in October. Lately it has been October a lot.
lamps|The Cathedral of Lamps|The Nave of Ten Thousand|Candle end|#ffe8a8|#3a2a1c,#a8885a|#2a1c10,#ffd890|5,2,5,1,9|Wax Penitent=Gravewalker,Choir Flame=Willowisp,Stained Knight=PrismKnight|The Lamplighter Before,The Patient,Anvil|Major Tomorrow,Pocket Kronheim|Cathedral,Lantern Saint,Wick,Emberwake|Seraphic,Lampking|Ten Thousandth Lamp|pow.16 oil.3|One lamp for every lamplighter who ever lived. One of them is already yours, and it is not lit.
last|The Last Dark|Before the Lamps|Drop of dark|#b48aff|#05030a,#1c1030|#000000,#1a0a30|9,5,2,2,11|Unlit=Starless,Hollow Star=Moonstalker,Old Shadow=InkWraith|The Second Umbrel,The Last Dark|Pocket Umbrel,Pocket Vulkarn|Big Sister,Little Sister,Tenfold,The First Flame Blade|Nightbloom,Paperlord|First Spark|dmg.18 pow.18|Before the first lamp there was something here. It wants its night back.
`);
