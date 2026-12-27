// Every mod, as plain tables. One line is one mod. mods.js turns them into things the game can use.
const rows = t => t.trim().split('\n').map(l => l.split('|'));

// name | made from | main colour | second colour | shape (n plain, d double-ended, t triple, w winged, h ringed, s spiked, c crystal) | width,length | trait | art style | strength | swing time | words
export const WEAPON = rows(`
Emberwake|Neon Katana|#ff5a1c|#ffd27a|w|1.1,1.1|burn|cuts|1.1|.27|It leaves a warm line in the air.
Frostbite|Neon Katana|#8ae8ff|#ffffff|c|1,1.15|chill|cuts|1.1|.28|Your hand never quite thaws.
Night Heron|Petal Odachi|#3a2a6a|#b48aff|w|1,1.25|bleed|shades|1.15|.38|Stands very still, then does not.
Gravebloom|Laughing Scythe|#7aff6a|#e8ffd0|s|1.2,1.1|drain|spiral|1.15|.42|Flowers grow where it lands.
Thunderhead|Anchor Maul|#ffe04a|#fff6c0|c|1.3,1|shock|storm|1.25|.52|The weather follows it home.
Glasswing|Duskwing Fans|#c8f4ff|#ffffff|h|1.2,1.2|keen|rain|1.05|.26|You can see right through the edge.
Oathbreaker|Gatekey Greatsword|#c81a24|#2a0a10|s|1.1,1.15|bleed|giant|1.3|.46|It was sworn on once.
Sunpiercer|Starfall Spear|#ffc83a|#fff6d0|h|1,1.2|burn|lance|1.2|.34|Aim for noon.
Tidebiter|Tidecaller Trident|#2ab8ff|#d0fff8|t|1,1.1|chill|wave|1.2|.36|Three teeth, one tide.
Hollowpoint|Star Rapier|#b0b0c8|#ffffff|n|1,1.35|keen|lance|1.1|.26|The hole is the point.
Bonecaller|Skarnbone Maul|#e8dcc0|#8affa8|s|1.2,1|crush|quake|1.3|.52|Something always answers.
Violet Hour|Hourhand|#a04aff|#ffd8ff|h|1,1.15|chill|clock|1.15|.34|It is later than you think.
Rustsaint|Chainbreaker|#c86a2a|#ffd8a8|s|1.15,1.05|crush|giant|1.25|.48|Holy, mostly.
Paper Tiger|The Last Word|#fff0d8|#ff5a3a|n|1.3,1|keen|rain|1.1|.32|Bigger than it looks from the front.
Coil|Sporelash|#3aff9a|#0a3a24|t|1,1.2|drain|spiral|1.15|.38|It tightens by itself.
Midnight Oil|Lamp Pole|#2a3aff|#8ac8ff|h|1.2,1.1|burn|spiral|1.1|.38|Burns blue. Burns late.
Redline|Omega Cutter|#ff2a3a|#ffffff|w|1,1.2|shock|lance|1.2|.27|Do not cross.
Snowblind|Moonstring Bow|#ffffff|#9ad8ff|c|1,1.15|chill|rain|1.1|.33|Every arrow is a small winter.
Kingfisher|Riptide Blades|#1ac8d8|#ff9a3a|w|1.1,1.1|keen|wave|1.05|.23|Dives first, thinks later.
Old Growth|Eldergrove Cleaver|#4a8a2a|#d8ff8a|s|1.2,1.1|drain|quake|1.2|.48|Rings: four hundred.
Marrowlight|Bonewyrm Axe|#fff4d8|#ffb84a|h|1.1,1.05|burn|giant|1.25|.48|There was a lamp inside it all along.
Quicksilver|Nightfang Daggers|#d8e4f0|#7a8aa8|n|.9,1.2|keen|shades|1.05|.18|It would rather not be held.
Bee Season|Stingers|#ffc81a|#2a1a08|s|1.1,1|bleed|shades|1.05|.2|All of them at once.
Heartwood|Bramble Hook|#a83a2a|#ffb08a|d|1.1,1.05|drain|quake|1.1|.36|Still beating.
Longwinter|Frostking Axe|#4a7ad8|#eaf8ff|c|1.25,1|chill|quake|1.25|.5|Nobody remembers it ending.
Drakespine|Wyrmfang Scythe|#ff7a2a|#3a1408|s|1.1,1.2|burn|spiral|1.2|.42|Taken from the middle.
Pale Rider|Autumn Edge|#e0e0f0|#9a8aff|w|1,1.2|drain|wave|1.15|.34|It arrives before you do.
Static|Thunderpike|#4affea|#f0fffe|c|.9,1.2|shock|storm|1.2|.34|Your hair knows first.
Little Sister|Star Rapier|#ff8ad0|#fff0fa|w|.9,1.1|keen|cuts|1.05|.22|She is worse than the big one.
Big Sister|Vulkarn Greatblade|#ff5ab0|#ffe0f4|w|1.4,1.2|crush|giant|1.35|.52|She heard what you said.
Cathedral|Dawnhalberd|#ffe8a8|#8a6ad8|h|1.2,1.25|burn|storm|1.25|.42|Bells included.
Undertaker|Anchor Maul|#1a1a24|#c8ff5a|s|1.4,1.1|crush|quake|1.35|.56|Very punctual.
Ribbon|Petal Odachi|#ff3a6a|#ffffff|d|.8,1.3|bleed|cuts|1.15|.34|Ties up loose ends.
Moth King|Duskwing Fans|#d8a04a|#fff0c0|w|1.3,1.3|burn|rain|1.1|.27|They all follow the light.
Black Ice|Moonsplitter|#0a1424|#5ae0ff|c|1.2,1.1|chill|giant|1.3|.48|You will not see it.
Hush|Nightfang Daggers|#1a1024|#b45aff|n|.8,1.1|bleed|shades|1.1|.17|Quiet as a good idea.
Loudmouth|Piston Gauntlet|#ff9a1a|#fff0a0|s|1.4,1.2|crush|quake|1.2|.34|WHAT?
Comet Tail|Starfall Spear|#7a5aff|#ffd0ff|d|1,1.3|shock|rain|1.25|.34|Make a wish, quickly.
Garden Shears|Riptide Blades|#5ac83a|#ff7ab8|n|1.3,1|bleed|spiral|1.05|.24|Technically a tool.
Broken Promise|Kingsbane|#5a2a3a|#ff9aa8|d|1,1.1|bleed|lance|1.25|.4|Both halves are sharp.
Lantern Saint|Lamp Pole|#ffe28c|#ffffff|w|1.4,1.2|burn|storm|1.25|.4|The very first one lit.
Wavelength|Omega Cutter|#5a5aff|#5affd8|t|1,1.1|shock|wave|1.15|.28|Three frequencies of no.
Salt|Crimson Fang|#f4f0e8|#ff8a5a|c|1,1.1|crush|cuts|1.15|.28|Goes in every wound.
Pepper|Crimson Fang|#2a1a14|#ff4a1a|c|1,1.1|burn|cuts|1.15|.28|Best used with Salt.
Ferryman|Tidecaller Trident|#3a5a4a|#a8ffd8|h|1,1.25|drain|wave|1.2|.38|Two coins, please.
Mirrorblade|Neon Katana|#e8f0ff|#e8f0ff|d|1,1.1|keen|shades|1.2|.3|It cuts whoever is looking.
Dust Devil|Mirefang Flail|#d8a860|#fff0d0|t|1.1,1.1|crush|spiral|1.15|.42|Spins for fun.
Wick|Bramble Hook|#ff8a2a|#fff0d0|n|.9,1.2|burn|lance|1.05|.3|Short, bright, brave.
Overgrowth|Sporelash|#8a3aff|#5aff8a|s|1.3,1.2|drain|quake|1.2|.4|Trim it weekly.
Last Train|Chainbreaker|#4a4a5a|#ffe04a|h|1.2,1.2|shock|lance|1.3|.5|Stand behind the line.
Hailstone|Skarnbone Maul|#a8d8ff|#ffffff|c|1.3,.95|chill|storm|1.3|.52|Golf-ball sized, they said.
Inkwell|The Last Word|#14141c|#5a8aff|h|1.2,1.1|drain|shades|1.15|.33|Dip, then swing.
Firefly|Stingers|#c8ff3a|#fff8c0|w|.9,.9|burn|rain|1.05|.18|Tiny. Many.
Avalanche|Vulkarn Greatblade|#c8e4ff|#4a6a9a|s|1.4,1.1|chill|wave|1.35|.54|You heard it, and that is bad.
Sweet Tooth|Wyrmfang Scythe|#ff9ad8|#8af0ff|n|1.2,1.1|drain|cuts|1.1|.38|Tastes like trouble.
Compass Rose|Hourhand|#ff4a5a|#ffe8c0|t|1.1,1.1|keen|clock|1.15|.34|Points at whoever deserves it.
Verdict|Kingsbane|#ffffff|#ffd24a|w|1.2,1.2|crush|giant|1.35|.46|Guilty.
Second Opinion|Gatekey Greatsword|#4ad8a0|#ffffff|d|1.1,1.05|keen|lance|1.25|.44|Also guilty.
Driftwood|Autumn Edge|#a8886a|#d8f0ff|s|1.1,1|chill|wave|1.1|.36|It has been everywhere.
Hotfix|Piston Gauntlet|#3ae0ff|#ffffff|c|1.2,1.1|shock|lance|1.15|.3|Applied directly to the problem.
Halfmoon|Moonstring Bow|#ffd8a0|#a04a2a|d|1.2,1|burn|rain|1.15|.36|The other half is behind you.
Whale Song|Mirefang Flail|#3a6ad8|#c8e8ff|h|1.3,1.2|crush|wave|1.25|.46|You feel it in your teeth.
Needle and Thread|Star Rapier|#ffffff|#ff3a4a|n|.7,1.5|bleed|cuts|1.1|.24|Mending, in reverse.
Starved Wolf|Crimson Fang|#6a7a9a|#ffe04a|s|1.1,1.15|drain|shades|1.2|.28|Do not leave it alone.
Fault Line|Eldergrove Cleaver|#8a5a3a|#ff6a2a|c|1.4,1.1|crush|quake|1.3|.52|Mind the gap.
Blue Monday|Thunderpike|#3a4aff|#ff5ae0|d|1,1.15|shock|clock|1.2|.35|Nobody is ready for it.
Tenfold|Petal Odachi|#ffd24a|#ff7a2a|t|.8,1.2|keen|cuts|1.2|.36|One swing, ten opinions.
Doorstop|Gatekey Greatsword|#6a4a2a|#ffe8c0|n|1.6,.9|crush|quake|1.3|.5|It has one job.
Swansong|Duskwing Fans|#ffffff|#ff9ab8|w|1.4,1.4|drain|storm|1.15|.28|The last note is the loud one.
Bonfire Night|Dawnhalberd|#ff4a1a|#ffe04a|s|1.2,1.1|burn|rain|1.3|.42|Remember it.
Deep Six|Anchor Maul|#0a3a5a|#5affd8|h|1.3,1.1|chill|wave|1.3|.54|Straight down.
Echo|Omega Cutter|#e0c8ff|#5a3a8a|t|1,1|keen|shades|1.15|.27|Cho. Ho. O.
Velvet|Laughing Scythe|#8a1a4a|#ffc8e0|h|1.1,1.15|bleed|spiral|1.2|.4|Soft, until it is not.
Sundial|Hourhand|#ffb83a|#fff4d0|c|1.2,1.1|burn|clock|1.2|.36|Useless at night. Deadly at noon.
Tall Order|Starfall Spear|#5ad85a|#ffffff|n|.9,1.6|crush|lance|1.25|.4|With everything on it.
Mothwing|Riptide Blades|#c8b088|#ff7a4a|w|1.2,1.1|burn|shades|1.1|.23|Bad at staying away.
Iron Lung|Piston Gauntlet|#8a9ab0|#ff5a4a|h|1.3,1.1|drain|quake|1.2|.36|Breathe in. Punch out.
Fever Dream|Moonsplitter|#ff5ae0|#5affea|t|1.2,1.1|shock|spiral|1.3|.46|It makes sense while you hold it.
Homecoming|Lamp Pole|#ff7a5a|#fff0d8|d|1.2,1.2|drain|storm|1.25|.38|Light at both ends.
The First Flame Blade|Vulkarn Greatblade|#ffffff|#ff8a1a|h|1.5,1.25|burn|giant|1.5|.5|Every other lamp was lit from this one.
`);

// name | main | second | helm (visor, hood, crown, none) | horns | wings | halo | bonus | regalia
export const PLATE = rows(`
Ashwalker|#3a2a28|#ff7a3a|visor|1|0|0|dmg.14 hp.08|spikes scarf
Tidewarden|#1a4a6a|#5affe0|crown|0|4|0|hp.2 guard.06|spines orbit
Nightbloom|#2a1440|#ff7ae0|hood|0|0|0|crit.1 spd.08|scarf orbit
Goldspire|#c8942a|#fff4c0|crown|1|5|1|dmg.18 glint.2|wings halo
Bonewright|#d8ccb0|#8affa0|visor|2|0|0|guard.12 leech.004|spikes horns
Stormglass|#6ab0e8|#ffffff|visor|0|4|0|cd.16 pow.1|orbit halo
Redhunter|#6a1018|#ffb0a0|hood|0|0|0|dmg.12 crit.08|scarf swords
Mossback|#3a5a24|#d8ff8a|visor|1|0|0|hp.26|spines spikes
Paperlord|#f0e8d0|#3a5aff|crown|0|0|0|pow.22 oil.2|swords orbit
Voidstep|#0c0818|#9a5aff|hood|0|5|0|spd.14 cd.1|wings scarf
Sunforged|#e87a1a|#fff0a0|visor|1|5|1|dmg.24|halo spikes
Glacierborn|#a8d8f8|#ffffff|crown|2|0|0|guard.14 pow.08|spines crown
Clockmaster|#a8783a|#ffe8a0|visor|0|0|1|cd.24|halo orbit
Emberqueen|#a82a3a|#ffc85a|crown|0|4|0|pow.2 dmg.08|wings crown
Ironhide|#5a6270|#c8d8f0|visor|1|0|0|guard.2|spikes horns
Featherfall|#e8f0ff|#8ac8ff|none|0|6|0|spd.18|wings scarf
Plaguebearer|#4a5a1a|#c8ff3a|hood|1|0|0|leech.008|spines scarf
Jesterking|#d82a5a|#ffe04a|crown|0|0|0|crit.12 glint.15|scarf orbit
Deepdiver|#0a2a4a|#3ae0ff|visor|0|0|0|oil.5 hp.1|orbit spines
Starcaptain|#1a1a4a|#ffd84a|visor|0|4|1|xp.25 pow.1|halo swords
Wolfheart|#5a5a6a|#ffb84a|hood|2|0|0|spd.1 dmg.12|scarf horns
Candlekeeper|#f4e0b0|#ff8a2a|hood|0|0|1|oil.4 kin.15|halo orbit
Thornmail|#2a3a1a|#ff5a6a|visor|2|0|0|guard.08 dmg.1|spikes spines
Prismatic|#ffffff|#ff8ae8|crown|0|5|1|pow.16 crit.06|halo wings
Undertower|#1a2a2a|#7affc8|visor|1|0|0|hp.16 leech.004|swords spikes
Roseguard|#a83a6a|#ffd8e8|none|0|4|0|hp.12 crit.06|swords scarf
Neonrunner|#14141e|#4affea|visor|0|0|0|spd.16 crit.05|scarf orbit
Magmaheart|#3a0a04|#ff5a0a|visor|2|0|0|dmg.2 hp.06|spikes horns
Cloudpiercer|#c8d8e8|#ffd87a|visor|0|6|0|dmg.1 spd.1|wings swords
Duskmantle|#2a1a3a|#ff9a5a|hood|0|0|0|cd.12 dmg.1|scarf crown
Seraphic|#fff8e8|#ffd84a|crown|0|6|1|hp.14 kin.3|wings halo
Abyssal|#04101c|#1a8aff|visor|2|5|0|pow.24|wings horns
Beastmaster|#6a4a2a|#8aff5a|hood|2|0|0|kin.4|horns scarf
Highwayman|#2a2420|#d8b060|hood|0|0|0|glint.4 crit.04|scarf swords
Scholar|#3a3a5a|#e8e0ff|none|0|0|1|xp.4|orbit halo
Lampking|#ffe8b0|#ff7a1a|crown|1|6|1|dmg.2 hp.15 pow.15|wings halo crown
`);

// name | made from | colour | size | health | damage | speed | chest | head | learns from | what it says of itself
export const BOSS = rows(`
Pyrelord Azhkan|CinderColossus|#ff3a0a|1.25|1.3|1.2|1.2|wings|horns|Vulkarn|Heir to the first fire
Queen of Splinters|QueenVesper|#8affea|1.1|1.1|1.2|1.3|swords|crown|GlassSentinel|She counts every shard
Grandfather Rust|Omega|#c86a2a|1.3|1.6|1.1|.9|spikes|crown|CinderColossus|Last serviced: never
The Bride of Snow|ColdAstronomer|#eaf8ff|1.1|1.1|1.1|1.2|wings|crown|Hrimgar|Still waiting at the altar
Mawdrel|MotherMire|#ff5ab8|1.2|1.3|1.2|1.2|spines|horns|Mycelith|She is mostly mouth
Ser Ignoble|KingHollow|#ffd24a|1|1.1|1.3|1.4|scarf|crown|Kagura|Banned from every tournament
The Second Umbrel|Umbrel|#ff2a5a|1.15|1.5|1.4|1.2|halo|crown|Astrael|It heard about the first one
Tollkeeper|Gatewarden|#5ac8ff|1.15|1.3|1.2|1.1|swords|crown|Kronheim|Exact change only
Yorrow the Drowned|DrownedCaptain|#3aff8a|1.2|1.3|1.2|1.2|spines|horns|Thalassor|Went down with the ship. Came back up
Lady Static|Kagura|#fff04a|1.05|1.1|1.3|1.5|halo|horns|Aurelion|You will hear a buzzing
Bramblefather|OldThicket|#ff6a3a|1.3|1.5|1.1|1|spikes|horns|Eldergrove|Autumn, with a grudge
The Understudy|MaestroGrin|#b45aff|1.05|1.2|1.2|1.4|scarf|crown|Unwritten|Tonight the lead is unwell
Halcyon Wyrm|Leviath|#ffd8a0|1.15|1.2|1.2|1.3|wings|crown|Sarrakh|Calm seas, until now
Hexxis|QueenVexa|#c8ff3a|1.1|1.2|1.3|1.3|wings|crown|MotherMire|Six legs, no patience
Old Money|Skarn|#ffe28c|1.2|1.6|1.2|.9|halo|crown|KingHollow|Buried with all of it
The Lamplighter Before|KingHollow|#ff8a2a|1.05|1.4|1.4|1.4|swords|crown|Umbrel|You have his job
Nine Regrets|Kagura|#8a5aff|1.15|1.3|1.3|1.3|swords|crown|Kagura|One for each tail
Mister Tuesday|Kronheim|#ff5a8a|1|1.2|1.3|1.5|orbit|crown|MaestroGrin|He is always early
Glacierjaw|Hrimgar|#3a8aff|1.35|1.6|1.2|.9|spikes|horns|ColdAstronomer|Do not wake the mountain
Voltigern|Volkaris|#ff5aff|1.15|1.3|1.3|1.2|halo|horns|OniZero|Struck twice, liked it
Sable|Sanguin|#2a2a3a|1.1|1.2|1.3|1.5|wings|crown|Umbrel|The only thing in the wood
The Patient|Astrael|#a8ffd8|1.2|1.4|1.2|1|halo|crown|StarEater|Has all day
Big Clementine|Mycelith|#ff9a3a|1.4|1.8|1|.8|spines|crown|OldThicket|A prize-winner
Kettlejaw|CinderColossus|#c8c8d8|1.1|1.3|1.3|1.3|spikes|horns|Omega|About to boil
Aurora Rex|Aurelion|#5affb8|1.2|1.3|1.3|1.3|wings|crown|Leviath|The lights in the sky were a warning
Threadbare|Unwritten|#ff7a7a|1.05|1.1|1.2|1.4|scarf|horns|QueenVesper|Coming apart, and taking you along
Bishop of Teeth|Malgorath|#fff0d0|1.15|1.4|1.3|1.1|halo|crown|Skarn|Kindly open wide
Ninth Wave|Thalassor|#e8ffff|1.25|1.4|1.3|1.1|spines|crown|DrownedCaptain|The first eight were practice
Demon Zero Zero|OniZero|#ff2a2a|1.2|1.3|1.4|1.5|spikes|horns|Volkaris|The prototype nobody mentions
Crumb|StarEater|#ffd0f0|.7|1.2|1.5|1.8|orbit|crown|OniZero|What the Star Eater left. It is furious
Duchess Dragonfly|QueenVexa|#4ac8ff|.95|1.1|1.3|1.7|wings|crown|Aurelion|Over before you blinked
The Quiet Drake|Morgrath|#b8c8d8|1.2|1.4|1.3|1.1|wings|horns|Umbrel|Nobody has heard it land
Redcap Colossus|Mycelith|#ff2a3a|1.2|1.4|1.2|1.2|spikes|crown|MotherMire|Strictly not for eating
Archivist Nul|Unwritten|#f0f0ff|1.15|1.3|1.3|1.2|swords|crown|Astrael|You are overdue
Hearthless|Vulkarn|#4affff|1.25|1.4|1.3|1.2|wings|horns|Hrimgar|A drake burning cold
Queen Marrow|QueenVesper|#e8e0c8|1.15|1.3|1.2|1.2|spines|crown|Morgrath|Her dress is all ribs
Gridlock|Omega|#5aff5a|1.15|1.5|1.1|1|swords|crown|Gatewarden|Nobody moves
The Glass Twin|GlassSentinel|#ff8ae8|1.1|1.2|1.3|1.4|halo|crown|MaestroGrin|It fights just like you, only better dressed
Sunken Bell|DrownedCaptain|#ffc85a|1.2|1.5|1.2|1|halo|crown|Kronheim|It rings before every storm
Prince Ember|Sanguin|#ff7a1a|1|1.2|1.4|1.6|wings|crown|Vulkarn|Runs with the wildfire
Worldroot|Eldergrove|#7affff|1.45|2|1.1|.8|spines|horns|OldThicket|The land is standing on it
Dune Empress|Sarrakh|#ff5a9a|1.2|1.4|1.3|1.2|halo|crown|QueenVexa|The desert is her veil
Anvil|KingHollow|#8a9ab0|1.3|1.8|1.3|.8|spikes|horns|Hrimgar|Hit it. Go on
The Last Dark|Umbrel|#14081e|1.4|2.2|1.6|1.2|halo|horns|Malgorath|What was there before the lamps
`);

// name | made from | colour | chest | head | health | damage
export const KINDLED = rows(`
Cinderpup|Bramblehound|#ff6a1c|scarf|crown|1.6|1.5
Gleamfox|Foxfire|#fff0a0|wings|crown|1.5|1.8
Sir Paper|PaperKnight|#5a8aff|swords|crown|2|1.9
Mossy|Glowcroak|#7aff5a|spines|crown|2.2|1.4
Boltback|Stormhound|#ffe83a|spines|horns|1.7|2
Tick|CogSpider|#ffc86a|halo|crown|1.4|1.8
Tock|TinSoldier|#c88a4a|spikes|crown|2|1.8
Lady Lace|MothDuelist|#ffc8f0|wings|crown|1.5|2.1
Grumble|Cragfist|#a8a0b8|spikes|horns|3|1.9
Snowdrift|Snowstalker|#e8f8ff|spines|crown|1.8|1.8
Hexwing|Ashwing|#b45aff|wings|horns|1.4|2
Captain Crumbs|Tidecrab|#ff8a5a|swords|crown|2.6|1.6
Little Reaper|JackReaper|#ff9a2a|scarf|horns|1.7|2.4
Pebble|StoneLion|#c8d0c0|wings|crown|3.2|1.8
Neon|GlitchHound|#ff5ae0|halo|horns|1.6|2.2
Major Tomorrow|LostAstronaut|#ffffff|halo|crown|2.1|2
Beetle Baron|Hornback|#3affb0|spikes|crown|3|2
Honeyguard|HiveWasp|#ffc81a|swords|crown|1.6|2.2
Inky|InkWraith|#5a5aff|scarf|crown|1.7|2.3
Drowsy|Sporecap|#ff9ad0|orbit|crown|2.3|1.6
Rustbucket|WardenMech|#d87a3a|spikes|crown|3.2|2.1
Sprig|HollowWeaver|#a8ff7a|spines|crown|1.8|2
Blade Marquis|ChromeRonin|#4affea|swords|horns|2|2.7
Thud|Thunderfist|#ffd84a|spikes|crown|3.4|2.4
Prism Pal|PrismKnight|#c8a8ff|halo|crown|2.4|2.3
Hellhound Deluxe|MagmaHound|#ff3a1a|wings|horns|2|2.6
Moonmoth|Moonstalker|#d8e4ff|wings|crown|2|2.4
Old Bones|Gravewalker|#8affa8|swords|crown|2.6|2.3
Rex|Raptor|#ff5a5a|spines|crown|2|2.8
Pocket Dragon|Skyray|#ffb03a|wings|horns|2.2|3
Pocket Kronheim|Kronheim|#ffe0a0|halo|crown|1.2|1.3
Pocket Kagura|Kagura|#ff6a9a|swords|crown|1.2|1.3
Pocket Umbrel|Umbrel|#a05aff|halo|horns|1.3|1.4
Pocket Vulkarn|Vulkarn|#ff7a2a|wings|horns|1.3|1.4
`);

// ladders of rank names, lowest to highest
export const LADDER = rows(`
Royal|Page,Squire,Knight,Banneret,Baron,Viscount,Count,Marquis,Duke,Archduke,Prince,Regent,King,High King,Emperor,Emperor of Lamps
Pirate|Bilge Rat,Deckhand,Gunner,Bosun,Quartermaster,First Mate,Captain,Commodore,Corsair,Sea Wolf,Dread Captain,Storm Lord,Kraken Tamer,Pirate Lord,Sea King,Legend of the Tide
Space|Cadet,Ensign,Pilot,Navigator,Commander,Star Captain,Comet Rider,Nebula Lord,Pulsar,Quasar,Supernova,Void Walker,Galaxy Warden,Cosmic Judge,Universe,Everything
Letter|F Rank,E Rank,D Rank,C Rank,B Rank,B+ Rank,A Rank,A+ Rank,S Rank,S+ Rank,SS Rank,SSS Rank,X Rank,Z Rank,Omega Rank,Off the Chart
Metal|Tin,Copper,Bronze,Iron,Steel,Silver,Gold,Platinum,Titanium,Obsidian,Mythril,Stardust,Sunsteel,Moonsteel,Voidsteel,Lampsteel
Gem|Pebble,Quartz,Amber,Topaz,Garnet,Amethyst,Sapphire,Emerald,Ruby,Diamond,Black Opal,Star Sapphire,Dragonstone,Heartstone,Worldstone,Lightstone
Beast|Mouse,Rabbit,Fox,Wolf,Boar,Bear,Lion,Tiger,Griffin,Wyvern,Drake,Dragon,Elder Dragon,Phoenix,Leviathan,World Beast
Kitchen|Dishwasher,Prep Cook,Line Cook,Fry Cook,Grill Master,Baker,Pastry Chef,Sous Chef,Head Chef,Iron Ladle,Golden Whisk,Spice Lord,Flame Tamer,Sauce Boss,Grand Chef,The Whole Menu
Haunted|Whisper,Shade,Spook,Ghost,Phantom,Wraith,Specter,Banshee,Reaper,Lich,Grave Lord,Nightmare,Dread,Doom,Death,After That
Weather|Breeze,Drizzle,Fog,Rain,Gale,Thunder,Lightning,Hail,Blizzard,Tornado,Hurricane,Typhoon,Tempest,Cataclysm,Ice Age,Clear Skies
School|Late,Detention,Passing,Honor Roll,Hall Monitor,Prefect,Head Student,Teacher's Pet,Substitute,Teacher,Vice Principal,Principal,Superintendent,Professor,Dean,Summer Vacation
Streamer|Lurker,Follower,Chatter,Regular,Sub,VIP,Mod,Raider,Partner,Trending,Front Page,Viral,Icon,Legend,Main Character,The Algorithm
`);

export const COLORS = { Crimson: '#ff2a3a', Ember: '#ff7a1c', Golden: '#ffd23a', Venom: '#a8ff2a', Emerald: '#2aff7a', Seafoam: '#4affd8', Frost: '#a8ecff', Azure: '#2a9aff', Royal: '#4a4aff', Violet: '#a04aff', Magenta: '#ff4ae0', Rose: '#ff9ac8', Pearl: '#ffffff', Midnight: '#3a3a6a' };

// skies: name | top | bottom | fog 0-1 | stars
export const SKY = rows(`
Endless Night|#010108|#0a1030|.7|1
Blood Moon|#120004|#8a0a14|1|1
Golden Hour|#3a4a9a|#ffb04a|.6|0
High Noon|#2a7ae8|#c8ecff|.4|0
Cotton Candy|#8a6aff|#ffb0e0|.6|.3
Toxic Dawn|#0a1a04|#a8d81a|1.1|.2
Deep Sea|#001424|#0a6a8a|1.5|0
Northern Lights|#02081c|#1ad89a|.5|1
Paper White|#d8d8e0|#ffffff|1.2|0
Ember Storm|#1a0402|#ff5a14|1.4|.2
Neon Nights|#0c0220|#e01ab0|.8|.8
Rainy Monday|#2a3440|#8a98a8|1.7|0
Autumn Haze|#5a3a5a|#ff8a3a|1|0
Moonrise|#060a20|#6a7ab8|.6|1
Desert Glare|#4a90d8|#ffe0a0|.9|0
Void|#000000|#100818|.3|1
`);
export const WEATHER = rows(`
Snowfall|star|#ffffff|.24|60
Ash Rain|ember|#a8a0a0|.5|45
Fireflies|star|#d8ff6a|.3|40
Petal Wind|star|#ffb0d0|.4|55
Spark Shower|ember|#ffb03a|.8|60
Bubbles|star|#8af0ff|.5|30
Stardust|star|#d8c0ff|.3|70
Green Embers|ember|#6aff5a|.7|50
Gold Leaf|star|#ffd84a|.36|45
Blood Mist|ember|#ff2a3a|.7|50
`);
export const FILTER = rows(`
Old Film|sepia(.75) contrast(1.15) brightness(.95)|Brown and grainy, like a very old movie.
Black and White|grayscale(1) contrast(1.25)|No color at all.
Ink|grayscale(1) contrast(2.4) brightness(1.1)|Hard black, hard white.
Extra Vivid|saturate(1.9) contrast(1.1)|Every color turned up.
Pastel|saturate(.7) brightness(1.2) contrast(.85)|Soft and sleepy.
Dream|saturate(1.3) brightness(1.15) blur(.6px)|A little out of focus.
Cold Case|hue-rotate(-18deg) saturate(.75) contrast(1.15)|Blue and serious.
Upside-Down Colors|invert(1) hue-rotate(180deg)|Dark is light and light is dark.
Other Side|hue-rotate(180deg)|Every color swaps with its opposite.
Slow Sunset|sepia(.35) saturate(1.7) hue-rotate(-12deg)|Everything glows orange.
Night Vision|grayscale(1) sepia(1) hue-rotate(60deg) saturate(4) brightness(1.1)|Green, like a spy.
Comic Book|contrast(1.6) saturate(1.7)|Thick shadows and loud colors.
`);

// everything else: name | what it does | words | group (only one of a group can be on)
export const FOE = rows(`
Giants|foeScale:1.6 foeHp:1.4|Every creature is much bigger and tougher.|fs
Pocket Monsters|foeScale:.5 foeHp:.7|Every creature is half the size.|fs
Colossal Bosses|bossScale:1.45|Bosses tower over everything.|bs
Tiny Bosses|bossScale:.45|All the attitude, none of the height.|bs
Horde|foeCount:2|Twice as many creatures.|fc
Endless Horde|foeCount:3 foeHp:.8|Three times as many creatures.|fc
Swift Foes|foeSpeed:1.5|Creatures move half again as fast.|fv
Slow Foes|foeSpeed:.55|Creatures wade through honey.|fv
Trigger Happy|foeCool:.5|Creatures attack twice as often.|fa
Polite Foes|foeCool:2|They wait their turn.|fa
Paper Foes|foeFlat:.12|Every creature is as thin as a card.|ff
Wide Foes|foeFlat:2.1|Every creature ate very well.|ff
Big Heads|head:2.1|Enormous heads on everyone.|fh
Tiny Heads|head:.45|Very small heads on everyone.|fh
All Elites|elite:1|Every creature is an elite, with better rewards.|fe
Always Angry|rage:1|Bosses start the fight furious.|
Twin Bosses|twins:1|Every boss brings its twin.|
Boss Roulette|roulette:1|Any boss can turn up behind any door.|
Exploding Foes|boom:1|Creatures blow up when they fall and hurt the ones nearby.|
Golden Foes|foeCol:#ffd23a mglint:1|Everything is solid gold and pays double glint.|fg
Ghost Foes|foeCol:#a8ecff|Pale blue spirits, all of them.|fg
Shadow Foes|foeCol:#8a3aff|Creatures made of purple dark.|fg
Rainbow Foes|foeCol:rainbow|No two creatures share a color.|fg
Molten Foes|foeCol:#ff5a14|Every creature burns from inside.|fg
Regalia for All|foeWear:1|Wings, crowns and blades on every creature.|
Feather Foes|foeHp:.4|Creatures fall over easily.|fp
Iron Foes|foeHp:2.5 mxp:.6|Creatures take a real beating, and give much more XP.|fp
Soft Hits|foeDmg:.5|Everything hits you half as hard.|fd
Hard Hits|foeDmg:1.8 mxp:.35 mglint:.35|Everything hurts more and pays more.|fd
`);
export const HERO = rows(`
Double Damage|mdmg:1|You hit twice as hard.|
Titan Health|mhp:1.5|Two and a half times the health.|
Thick Skin|mguard:.35|You take 35% less damage.|
Fast Feet|mspd:.35|You run much faster.|sp
Lightning Feet|mspd:.8|You run almost twice as fast.|sp
Lucky|mcrit:.25|25% more critical hits.|
Quick Hands|swing:.65|You swing much faster.|sw
Blender|swing:.4|You swing absurdly fast.|sw
Long Arms|range:1.6|Every swing reaches further.|
Deep Tank|moil:1|Twice the oil.|
Quick Study|mxp:1|Double XP.|xp
Prodigy|mxp:4|Five times the XP.|xp
Coin Magnet|mglint:1|Double glint.|gl
Treasure Hunter|mglint:4|Five times the glint.|gl
Second Wind|regen:.02|You slowly heal, all the time.|
Oil Spring|oilgen:6|Your oil refills quickly.|
Vampire|mleech:.02|Every hit heals you.|
Thorns|thorns:1|Whatever hurts you gets hurt back.|
Big Army|kinCap:4|Four more Lanternkin can walk with you.|
Strong Army|mkin:1|Lanternkin hit twice as hard.|
Giant Army|kinScale:1.8|Lanternkin are almost twice as big.|ks
Pocket Army|kinScale:.5|Lanternkin fit in your hand.|ks
Sure Kindle|kindle:1|Kindling a light never fails.|
Long Dash|dash:1.8|Gust Step goes almost twice as far.|
Every Weapon Burns|trait:burn|Adds Burning to whatever you hold.|
Every Weapon Freezes|trait:chill|Adds Freezing to whatever you hold.|
Every Weapon Shocks|trait:shock|Adds Shocking to whatever you hold.|
Every Weapon Drains|trait:drain|Adds Draining to whatever you hold.|
`);
export const FUN = rows(`
Nothing Hurts|god:1|You cannot be hurt.|
One Hit|onehit:1|Everything falls in one hit, bosses in a few.|
Free Powers|freeoil:1|Powers cost no oil.|
No Waiting|cd0:1|Powers come back almost at once.|
Endless Potions|potions:1|Tonics and oil never run out.|
Slow Motion|time:.55|The whole world at half speed.|tm
Fast Forward|time:1.5|The whole world sped up.|tm
Tiny Hero|hero:.5|You are half the size.|hs
Giant Hero|hero:1.9|You are nearly twice the size.|hs
Ant|hero:.25|Good luck finding yourself.|hs
Huge Weapon|weapon:1.8|Your weapon is taller than you.|ws
Toothpick|weapon:.45|Your weapon is very small.|ws
Paper Hero|heroFlat:.12|You are as thin as a card.|hf
Bouncy Boots|hop:1|You bounce as you run.|
Far Camera|cam:1.7|See much more of the fight.|cm
Close Camera|cam:.6|Right behind your shoulder.|cm
Wide Lens|fov:1.3|Everything stretches at the edges.|fo
Steady Camera|calm:1|The camera never shakes.|
Bigger Booms|fx:1.6|Every effect is larger.|fxs
Ghost Trail|ghosts:1|You leave copies of yourself behind.|
`);
export const TRIAL = rows(`
Glass Cannon|mdmg:2 mhp:-.7|Triple damage, very little health.|
Nightmare|foeHp:2 foeDmg:2 foeSpeed:1.25 mxp:1 mglint:1|Everything is far harder. Double rewards.|
One Lantern|mhp:-.95 mxp:1.5|One or two hits end you. Much more XP.|
Empty Tank|moil:-.8 mdmg:.4|Hardly any oil, but you hit harder.|
Alone|kinCap:-20 mdmg:.6|No Lanternkin. You hit much harder.|
Heavy Boots|mspd:-.35 mguard:.2|Slow, but tough.|
Boss Rush|roulette:1 twins:1 rage:1 mglint:1|Two furious surprise bosses every time.|
Swarm|foeCount:3 foeScale:.6 foeHp:.5 foeSpeed:1.3|Tiny, fast, and everywhere.|
Big Game|foeScale:2 foeHp:2.4 mxp:.8|Few things are worse than a big one.|
Bullet Time|time:.75 foeSpeed:1.4 mcrit:.2|Slower world, faster foes, more critical hits.|
Pacifist's Regret|mkin:3 mdmg:-.7|Your army does the work.|
Wizard|mpow:1.5 mdmg:-.5|Powers hit far harder, weapons far softer.|
Brawler|mdmg:.8 mpow:-.7 swing:.8|Weapons only.|
Speedrun|mspd:.6 time:1.25 mdmg:.5|Go, go, go.|
Berserker|berserk:1|The lower your health, the harder you hit.|
Old School|mhp:-.4 foeDmg:1.4 mglint:.8|Three mistakes and you are out.|
`);
