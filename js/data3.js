// The Great Sea and everything in it, and the deep caves. Tables only.
const rows = t => t.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
// id | name | level | color | element | foes | boss | material | weapon | words | angle | distance | radius
export const LANDS3 = rows(`
harbor|Brightharbor|26|#ffd86a|tide|DockRaider,GaleGull|AdmiralBrine|Brass compass|Tidecaller|the city that faces the sea|0|4750|900
wreck|Wreckers' Rest|34|#6affd0|tide|DrownedHand,AnchorCrab|CaptainNobody|Black pearl|Nobody's Hook|every ship that was ever lost is here|-1.05|4850|760
jungle|The Tanglewild|42|#7aff4a|thorn|VineStalker,TotemShaman|Anaxa|Emerald scale|Serpent's Kiss|the trees grew over a kingdom|1.05|4900|960
dino|Primeval Isle|60|#ffb04a|dust|Razorbeak,Domehead|Thunderfoot|Amber tooth|Fossil Cleaver|nobody told them they were extinct|2.12|5000|940
redwood|The Redwood Deep|76|#ff9a5a|thorn|AntlerDruid,TimberBoar|WinterStag|Red resin|Timberfall|trees as tall as weather|3.14|5000|960
cog|Cogspire|90|#ffc04a|glass|BrassHoplite,SteamBeetle|Escapement|Golden cog|Minute Hand|a city that winds itself|-2.12|5000|900
petal|Everbloom|105|#ff8ad0|thorn|PetalWasp,ThornDancer|RoseEmpress|Dew crystal|Rosethorn|the flowers are taller than the houses|.52|7750|900
ice|The Frozen Sea|122|#a8e8ff|ice|TuskBull,FloeHunter|Vastodon|Ancient ice|Floebreaker|the waves stopped here, mid-wave|1.57|7900|980
karst|The Heavenstep Pillars|140|#8affc8|star|CraneMonk,CloudTiger|Tianlei|Cloud jade|Dragonstep|mountains standing on tiptoe|2.62|7850|960
gothic|Gravenhall|158|#ff5a7a|star|BloodBat,MaskedGuest|Morwen|Blood garnet|Last Waltz|it is always ten to midnight|-2.62|7850|880
sands|The Black Sands|178|#ff7a3a|fire|GlassScorpion,EmberTortoise|Obsidra|Volcanic glass|Hydra's Tooth|the beach is still cooling|-1.57|7900|920
thal|Old Thalassa|200|#5ae0ff|tide|TridentGuard,DriftJelly|Pelagor|Sunken gold|Thalassa's Trident|the city that came back up|-.52|7800|940`).map(r => ({ row: [r[0], r[1], +r[10], +r[2], r[3], r[4], r[5].split(','), r[6], r[7], r[8], r[9]], d: +r[11], r: +r[12] }));
export const SEA = ['ocean', 'The Great Sea', 0, 24, '#4ab8ff', 'tide', ['Reefjaw', 'Siren'], 'Kraken', 'Storm glass', 'Stormglass Harpoon', 'there is more of it than there is of us'];
export const CITY3 = ['harbor', 'cog', 'gothic', 'thal'];
// what stands where the lands have relics: id | land | chest | name | words | bonus
export const RELICS6 = rows(`
gullfeather|harbor|3|Gull Feather|You run 8% faster.|spd.08
admiralmedal|harbor|boss|The Admiral's Medal|+12% damage, +8% health.|dmg.12 hp.08
shipbottle|wreck|3|Ship in a Bottle|+12% glint, +6% XP.|glint.12 xp.06
nobodyshat|wreck|boss|Nobody's Hat|+12% critical chance.|crit.12
serpentegg|jungle|3|Serpent Egg|Hits heal a little.|leech.005
greenmother|jungle|boss|The Green Mother's Eye|+16% damage, hits heal a little.|dmg.16 leech.003
ambermosquito|dino|3|Amber Mosquito|+14% health.|hp.14
thunderrib|dino|boss|Thunderfoot's Rib|14% less damage taken.|guard.14
oldacorn|redwood|3|The Oldest Acorn|+16% oil refill, +8% health.|oil.16 hp.08
ninewinters|redwood|boss|Nine Winters|+18% damage, powers come back 8% faster.|dmg.18 cd.08
spareminute|cog|3|A Spare Minute|Powers come back 15% faster.|cd.15
grandspring|cog|boss|The Grand Spring|Powers come back 18% faster, you run 5% faster.|cd.18 spd.05
dewdrop|petal|3|The Last Dewdrop|+20% health.|hp.2
rosecrown|petal|boss|The Rose Crown|+20% damage, +6% critical chance.|dmg.2 crit.06
warmstone|ice|3|A Warm Stone|14% less damage taken, +6% health.|guard.14 hp.06
vasttusk|ice|boss|The Vast Tusk|+24% health, 8% less damage taken.|hp.24 guard.08
cranescroll|karst|3|The Crane Scroll|+14% critical chance.|crit.14
dragonpearl|karst|boss|The Dragon Pearl|+22% damage, +12% oil refill.|dmg.22 oil.12
invitation|gothic|3|An Old Invitation|+22% glint. You are expected.|glint.22
midnightlocket|gothic|boss|Midnight Locket|+20% damage, hits heal a little.|dmg.2 leech.006
hotglass|sands|3|Hot Glass|+20% damage.|dmg.2
threehearts|sands|boss|The Third Heart|+26% health, +12% damage.|hp.26 dmg.12
tidecoin|thal|3|The First Coin|+26% glint, +10% XP.|glint.26 xp.1
undertide|thal|boss|The Crown Under Tide|+26% damage, +10% health.|dmg.26 hp.1
krakenink|ocean|boss|Kraken Ink|+12% critical chance, +10% damage.|crit.12 dmg.1`);
// name | base weapon | glow | trait | style | art | growth | swing | where | words
export const WEAPONS6 = rows(`
Tidecaller|Neon Katana|#ffd86a|keen|cuts|High Water|1.2|.3|Brightharbor|The tide comes when it is called.
Nobody's Hook|Crimson Fang|#6affd0|drain|shades|Man Overboard|1.24|.3|Wreckers' Rest|It belongs to nobody. He wants it back.
Serpent's Kiss|Riptide Blades|#7aff4a|drain|cuts|Two Fangs|1.26|.23|The Tanglewild|One is enough. She gave you two.
Fossil Cleaver|Eldergrove Cleaver|#ffb04a|crush|quake|Extinction|1.3|.48|Primeval Isle|Sixty million years old. Still sharp.
Timberfall|Bonewyrm Axe|#ff9a5a|crush|quake|Timber|1.34|.46|The Redwood Deep|Shout first. It is only polite.
Minute Hand|Hourhand|#ffc04a|keen|shades|Borrowed Time|1.36|.36|Cogspire|It is later than they think.
Rosethorn|Starfall Spear|#ff8ad0|drain|lance|Every Petal|1.38|.31|Everbloom|Pretty. That is the last thing they notice.
Floebreaker|Anchor Maul|#a8e8ff|chill|quake|Thin Ice|1.42|.48|The Frozen Sea|Opens lakes. Closes arguments.
Dragonstep|Dawnhalberd|#8affc8|shock|storm|Nine Steps Up|1.44|.38|The Heavenstep Pillars|The ninth step is the one that hurts.
Last Waltz|Crimson Fang|#ff5a7a|drain|cuts|Ten to Midnight|1.46|.28|Gravenhall|May I?
Hydra's Tooth|Gatekey Greatsword|#ff7a3a|burn|giant|Two More|1.5|.42|The Black Sands|Break it and there are two.
Thalassa's Trident|Thunderpike|#5ae0ff|shock|lance|The Sea Stands Up|1.54|.34|Old Thalassa|The sea was only sitting down.
Stormglass Harpoon|Starfall Spear|#4ab8ff|shock|lance|White Whale|1.3|.33|The Great Sea|There was one that got away. Not this time.
Rootsplitter|Bonewyrm Axe|#b8ff6a|crush|quake|Dig|1.26|.44|Rootfall Cavern|Found at the end of the longest root.
Prismatic Edge|Neon Katana|#c8a8ff|keen|shades|Seven Colors|1.32|.29|The Crystal Throat|It cuts light into pieces first, for practice.
Molten Core|Skarnbone Maul|#ff6a1c|burn|quake|Eruption|1.38|.48|The Furnace Shaft|The handle stays cool. Mostly.
Marrowblade|Gatekey Greatsword|#e8f0c8|drain|giant|Bare Bones|1.42|.42|The Ossuary|It was somebody. Several somebodies.
Smuggler's Luck|Riptide Blades|#ffd23a|keen|cuts|Double or Nothing|1.3|.22|Smugglers' Deep|Heads you win. Tails they lose.
Webspinner|Sporelash|#a8ff8a|drain|storm|The Long Thread|1.34|.27|The Green Throat|Eight legs worked on this.
Overwound|Anchor Maul|#ffc04a|shock|storm|Unwind|1.44|.4|The Winding Works|Do not let go of the key.
The Bottom|Gatekey Greatsword|#8a6aff|keen|giant|Further Down|1.7|.4|The World Well|It was at the very bottom. It was waiting.`);
// armour: id | name | tier | price | rank | main | second | helm | horns | wings | halo | bonus | regalia | words
export const PLATE3 = rows(`
corsair|Corsair Coat|5|0|1|#1c3a5a|#ffd86a|crown|0|0|0|spd.08 glint.1|scarf|+8% speed, +10% glint
delver|Deepdelver|6|0|1|#4a3a2a|#ffb04a|visor|1|0|0|guard.12 hp.1|spikes|12% less damage taken, +10% health
clockwork|Clockwork Plate|7|0|1|#8a5a24|#ffe08a|visor|0|2|1|cd.15 dmg.12|halo|Powers come back 15% faster, +12% damage
briar|Briar Queen's Mail|8|0|1|#7a1a4a|#ff8ad0|crown|2|1|0|leech.006 hp.16|spines|Hits heal you, +16% health
nightfall|Nightfall Regalia|9|0|1|#1c0a18|#ff4a6a|crown|3|5|0|crit.14 dmg.18|scarf wings|+14% critical chance, +18% damage
tideking|Tideking Armor|10|0|1|#0e4a6a|#8af0ff|crown|2|3|1|dmg.24 guard.1|halo|+24% damage, 10% less damage taken
abyss|Abyssal Plate|11|0|1|#0a0814|#8a6aff|visor|4|5|1|dmg.28 crit.1 cd.1|wings horns|+28% damage, +10% critical chance, powers come back 10% faster`);
export const PLATEFROM = { corsair: 'harbor', clockwork: 'cog', briar: 'petal', nightfall: 'gothic', tideking: 'thal' };
// more creatures: name | base | color | chest | head | hp | damage | speed | size
export const FOES3 = rows(`
Lantern Lurker|Lurker|#ffb04a|||1|1|1|1
Moss Husk|Gloomcap|#a8ff6a|||1.4|1.1|1.1|1.2
Gem Crawler|CogSpider|#c88aff|spikes||1.3|1.1|1|1.1
Ice Lurker|Lurker|#9ad8ff|spikes||1.2|1.1|1.1|1.1
Slag Brute|FurnaceBrute|#ff6a1c|spikes||1.2|1.1|.9|.9
Ember Bat|BloodBat|#ff8a2c|||.9|1|1.1|.9
Bone Picker|Gravewalker|#d8ffb0|scarf||1.3|1.2|1.1|1
Marrow Hound|Bonehound|#c8ffd8|spines||1.2|1.2|1.2|1
Bilge Stinger|Dunestinger|#ffd23a|||1.2|1.1|1.1|.8
Cave Oarsman|DrownedHand|#6affd0|||1.1|1.1|1|1.1
Broodling|CaveSpider|#a8ff8a|||.8|.9|1.3|.8
Thornback Creeper|VineStalker|#5aff7a|spines||1.1|1.1|1.1|.9
Loose Gear|SteamBeetle|#ffc04a|||1|1.1|1.2|.8
Rust Sentry|BrassHoplite|#ff8a4a|spikes||1.2|1.2|1|1
Deep Watcher|Willowisp|#8a6aff|halo||1.3|1.2|1.1|1.5
Abyss Lurker|Lurker|#8a6aff|spikes|horns|1.6|1.3|1.2|1.3`);
export const KINGS3 = rows(`
The Blind Worm|Sarrakh|#c8ff8a|spikes|horns|1.1|1|1|.62|It has never seen a door. It makes its own.|EVERYTHING HUMS
Prismaw|Skarn|#c8a8ff|spikes|crown|1.1|1.05|1|.62|Every tooth is a different color|THE LIGHT BREAKS
Forgeheart|Vulkarn|#ff5a1c|spikes|horns|1.15|1.1|1|.62|The mountain left its heart down here|THE SHAFT ERUPTS
The Unburied|Morgrath|#e8f0c8|spines|crown|1.15|1.1|1|.62|A dragon that kept its bones and lost everything else|GET UP
The Drowned Idol|Leviath|#ffd23a|halo|crown|1.1|1.1|1|.62|The smugglers prayed to it. It listened.|THE WATER RISES
Mother of Threads|BroodMother|#a8ff8a||crown|1.2|1.1|1|1|She has already counted your legs|MY CHILDREN
The Mainspring|Kronheim|#ffc04a|halo|horns|1.2|1.15|1|.66|Wound too tight, a very long time ago|IT ALL LETS GO
The Thing at the Bottom|Umbrel|#8a6aff|wings|crown|1.6|1.3|1|.72|It was here before down was a direction|LOOK UP. THERE IS NO UP`);
// the caves: id | name | where | floors | looks (bottom looks last) | foes | king | weapon | relic | words
export const CAVES = rows(`
root|Rootfall Cavern|0|8|earth,moss|Lantern Lurker,Moss Husk|The Blind Worm|Rootsplitter|rootheart|Follow the roots. They know where the water is.
throat|The Crystal Throat|3|10|ice,crystal|Ice Lurker,Gem Crawler|Prismaw|Prismatic Edge|prismeye|It sings if you hit it. Do not hit it.
shaft|The Furnace Shaft|4|12|earth,lava|Slag Brute,Ember Bat|Forgeheart|Molten Core|coalheart|They dug until it dug back.
ossuary|The Ossuary|23|12|bone,abyss|Bone Picker,Marrow Hound|The Unburied|Marrowblade|knuckle|Mind the floor. It is people.
deep|Smugglers' Deep|wreck|10|sea,gold|Bilge Stinger,Cave Oarsman|The Drowned Idol|Smuggler's Luck|twoheads|X marks the first of many spots.
green|The Green Throat|jungle|12|moss,crystal|Broodling,Thornback Creeper|Mother of Threads|Webspinner|silkheart|Everything in here is somebody's lunch.
works|The Winding Works|cog|14|brass,gold|Loose Gear,Rust Sentry|The Mainspring|Overwound|windkey|Below the city there is a bigger city, and it is all clock.
well|The World Well|sea|50|earth,moss,ice,crystal,lava,bone,gold,abyss|Deep Watcher,Abyss Lurker|The Thing at the Bottom|The Bottom|bottomstone|Fifty floors. Nobody has ever counted fifty.`).map(r => ({ id: r[0], name: r[1], at: r[2], floors: +r[3], looks: r[4].split(','), foes: r[5].split(','), king: r[6], weapon: r[7], relic: r[8], words: r[9] }));
export const CAVERELICS = rows(`
rootheart|The Root's Heart|+12% health, hits heal a little.|hp.12 leech.002
prismeye|The Prism Eye|+12% critical chance.|crit.12
coalheart|Heart of Coal|+16% damage.|dmg.16
knuckle|A Giant's Knuckle|14% less damage taken.|guard.14
twoheads|The Two-Headed Coin|+20% glint.|glint.2
silkheart|Heart of Silk|You run 8% faster, +6% critical chance.|spd.08 crit.06
windkey|The Winding Key|Powers come back 18% faster.|cd.18
bottomstone|The Stone From the Bottom|+30% damage, +20% health.|dmg.3 hp.2
pressure|Pressure Diamond|+14% damage, 8% less damage taken.|dmg.14 guard.08
lastcandle|The Last Candle|+20% oil refill, powers come back 8% faster.|oil.2 cd.08
islemap|The Finished Map|You run 8% faster, +14% XP.|spd.08 xp.14
whalesong|Whale Song|+16% health, +12% oil refill.|hp.16 oil.12`);
// gems you mine down there: id | name | color | what 10 of them buy at the gem trader
export const GEMS = rows(`
quartz|Quartz|#e8f0ff|1
amber|Deep amber|#ffb04a|2
emerald|Emerald|#4aff8a|3
sapphire|Sapphire|#4a8aff|5
ruby|Ruby|#ff3a5a|8
voidstone|Voidstone|#a86aff|14`).map(([id, name, c, v]) => ({ id, name, c, v: +v }));
// one named monster for each new land: name | base | color | land | chest | head | reward | words
export const HUNTS3 = rows(`
Longfinger Moll|DockRaider|#ffd86a|harbor|scarf|crown|3 sparks|She has had your purse since the pier.
The Barnacle King|AnchorCrab|#6affd0|wreck|spikes|crown|4 sparks|He sank more ships than the storms did.
Whisperclaw|VineStalker|#7aff4a|jungle|spines|horns|4 sparks|You are not lost. You are being led.
Skullcracker|Domehead|#ffb04a|dino|spikes|horns|5 sparks|Walls ask him for permission.
Grandfather Tusk|TimberBoar|#ff9a5a|redwood|spikes|horns|6 sparks|The trees lean out of his way.
Unit Zero|BrassHoplite|#ffc04a|cog|halo|crown|7 sparks|The first one they built. The only one they regret.
The Belladonna|ThornDancer|#ff8ad0|petal|wings|crown|8 sparks|One dance. That is all it ever takes.
Old Blubber|TuskBull|#a8e8ff|ice|spikes|crown|9 sparks|He is not fat. He is armored.
The Ninth Crane|CraneMonk|#8affc8|karst|halo|crown|10 sparks|The other eight were practice.
The Uninvited|MaskedGuest|#ff5a7a|gothic|wings|horns|11 sparks|Nobody at the party knows him. Everybody is polite.
Cinderback|EmberTortoise|#ff7a3a|sands|spikes|horns|12 sparks|He was an island until somebody lit a fire on him.
The Tax Collector|TridentGuard|#5ae0ff|thal|halo|crown|14 sparks|The city sank. The taxes did not.`);
// little islands, by kind: kind | how many | smallest | biggest | names
export const ISLETS = rows(`
palm|8|46|80|Coconut Key,Sandwich Island,Lazy Bones,Gull Rock,Two Palm Cay,Driftwood,The Hammock,Barefoot Bay
wreck|5|44|70|The Good Intention,The Mary Late,Halfway Home,The Leaky Promise,Old Splinters
light|4|40|60|The Long Light,Stubborn Light,The Low Candle,Farlight
stones|5|54|84|The Seven Sisters,The Argument,The Quiet Ring,Moonsit,The Hum
hut|4|46|66|The Hermit's Half Acre,Nobody's Business,Uncle's Island,The Last Post
fire|3|70|110|Little Hothead,The Kettle,Grumbler
ruin|4|60|90|The Fallen Stair,Column Key,Echo Steps,The Drowned Porch
skull|3|64|96|Grinning Rock,The Jawbone,Old Toothless`).map(([k, n, a, b, names]) => ({ k, n: +n, a: +a, b: +b, names: names.split(',') }));
export const BOATS = [['The Matchbox', 1, '#8a5a34', '#fff4e0', '#ff9a3a', 'Small, dry, and yours.'], ['The Red Kite', 1.18, '#7a1c1c', '#ff5a4a', '#ffd86a', 'Find 8 little islands.'], ['The Brass Pigeon', 1.32, '#8a5a1c', '#ffe08a', '#ffd86a', 'Reach all four sea cities.'], ['The Black Swan', 1.5, '#14121c', '#3a2a5a', '#b08aff', 'Find 20 little islands.'], ['The Sea Dragon', 1.7, '#0e5a4a', '#8affc8', '#5affc8', 'Beat the Kraken.'], ['The Last Lantern', 2, '#2a1c4a', '#ffe8b0', '#ffc85a', 'Find all 36 little islands.']];
export const BOTTLES = ['Whoever finds this: I am fine. I have learned to like coconuts.', 'Dear Mother, the captain says we are not lost. The captain is also lost.', 'There is a well in the middle of the sea. I dropped a coin in. I am still listening.', 'If you hear singing, row the other way. If you hear nothing, row faster.', 'I counted forty floors. Then something counted me.', 'The Kraken has nine arms. I know because I met them one at a time.', 'Day 12. The turtle moved. We are not on an island.', 'Trade: one parrot, very rude, for any other bird.', 'The city under the sea has streetlights. They came on when we passed over.', 'Do not trust a lighthouse that moves.', 'I buried it under the third palm. There are now four palms.', 'Found your bottle. Sent it back. Please stop.'];
// people of the islands: name | build | what they do | line | line
export const VILLAGERS3 = rows(`
Harbormaster Oda|robe|read|Name, ship, and how long you plan to be trouble.|The palace has a door behind the bookcase. I did not say that.
Tully|worker|fish|Cast off the pier, reel in a boot, call it lunch.|The Kraken only comes up past the second lighthouse. Usually.
Bess Brine|dress|sweep|Salt gets into everything. Even the salt.|There is a hatch under the old inn. Smugglers, or mice.
Corwin|worker|hammer|Every ship in this harbor has a nail of mine in it.|Boats get faster the more islands they have seen. I cannot explain it.
Little Fen|kid|play|I am going to be a pirate AND a dentist!|I counted all the roofs. One of them has a star.
Margot Lime|dress|gather|Lemons, limes, and one apple with opinions.|Three rings of streets. The best shop is always in the third.
Old Tobin|elder|look|I have seen that whale. It saw me first.|There is a well in the middle of the sea. Do not ask how.
Drift|worker|dig|Finders keepers. That is the whole law here.|The captain walks the beach at night. Nobody is in the coat.
Saltha|dress|water|My house is two ships and a door.|The cave past the hulls goes down ten floors. The gold is on the last one. Of course.
Itzel|dress|gather|Step where I step. Not there.|The green cave is full of legs.
Quennel|robe|think|The temple is older than the trees. The trees disagree.|She sleeps coiled around the hill. Do not hum.
Grum|worker|dig|Big foot. Big big foot. We move the village when he walks.|Eggs in the nests are not breakfast. We checked. Once.
Nara Bone|dress|look|You get used to the ground shaking.|That thing with the red feathers opens doors now.
Sequoia|dress|sweep|Forty years sweeping needles. The tree is winning.|He sheds a winter every year. This will be the ninth.
Burl|worker|chop|I only cut the ones that ask.|My house is a stump. My cousin's house is the rest of it.
Gearwright Pim|robe|hammer|Wind it twice at noon and never on a Tuesday.|Under this city there is another one. It is all springs.
Cassia Cog|dress|sweep|Brass dust. It never ends, and it glitters.|The guards are clockwork. The mayor might be.
Tock|kid|gawk|I can hear the whole city ticking! It is fast today.|If you find a big key, do NOT turn it.
Ferro|worker|hammer|Tighten, loosen, tighten. It is a living.|Down in the Works, stand still when it goes quiet.
Lady Ampere|dress|think|My clock is always right. The city is sometimes wrong.|The palace strikes twelve at strange hours.
Rivet|worker|dig|Mind the gears. They do not mind you.|Fourteen floors down, there is a spring as big as a house.
Oriel|robe|look|You can see all the time from up here.|There is a star on the inn. Brass, I assume.
Primrose|dress|water|Our houses need watering. So do we.|She was a gardener once. Then the garden started listening.
Bumble|kid|play|I sat in a tulip and it CLOSED!|The big wasps like yellow. Do not wear yellow.
Skadi Frost|dress|gather|The sea froze mid-wave. Nobody was more surprised than the wave.|He walks across the ice at dusk. The ice complains.
Halvor|worker|fish|You cut a hole. You wait. Something looks back.|There is a warm stone somewhere in the snow. I dropped it.
Master Shen|robe|read|Nine steps. Most people stop at four and call it a view.|The dragon comes down for tea. We have learned to make a lot of tea.
Ling|dress|sweep|Clouds in the kitchen again.|The cranes teach anyone who can stand on one leg long enough.
Mr. Grimble|elder|think|Good evening. It is always evening.|The Countess is having a party. The Countess is always having a party.
Odette Vale|dress|sweep|I sweep the graves. They are very polite about it.|Wear a mask. Not everyone in one is wearing one.
Mortimer|worker|dig|Business is steady.|I dug a hole and it had a staircase in it.
Wren Ashby|kid|look|I am not supposed to talk to bats. The bats started it.|There are secret doors in the palace. I am small. I have seen them all.
Father Morrow|robe|read|Do come in. The bell only rings for guests.|Ten to midnight. Every clock. Every day.
Vesper Noll|dress|think|They say I should smile more. I smiled once. It rained.|The roof with the star is lovely at this hour. It is always this hour.
Edgar Pall|elder|look|I was invited in the spring. I forget which.|Do not dance with her. Or do. I am not your uncle.
Cinda|dress|water|The well water is hot. We call it soup.|The beach is glass. Shoes, please.
Scoria|worker|hammer|I do not light the forge. I open a window.|Three heads. We send three cooks.
Nereus Gray|robe|read|It sank on a Monday. We came back up on a Thursday. Different century.|The king is still down on the steps. He is still wearing the crown.
Coralie|dress|gather|Mind the kelp. It is somebody's garden.|The mosaics move when nobody looks.
Triton Bell|worker|fish|We used to be the fish.|The jellies are the streetlights. Be kind to them.
Isha of the Steps|dress|look|Low tide at noon, high tide in the kitchen.|The first coin ever made is in this city. Somewhere.
Murex|worker|hammer|Gold does not rust. Everything else does.|I found a hatch under the inn. It was wet on the wrong side.
Little Pearl|kid|play|I can hold my breath for a HUNDRED years!|I saw the king's trident. It is taller than my house.
Old Anemo|elder|think|I remember dry land. It was overrated.|Six streets were never found. We hear music from them.`);
