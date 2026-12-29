// Every name and number worth tweaking.
import * as X from './data2.js';
import { WEAPONS3, RELICS3, KEEP3 } from './tasks.js';
import { BACKFOES, WEAPONS4, RELICS4 } from './nooks.js';
import { WEAPONS5, RELICS5 } from './nooks2.js';
import { LANDS3, SEA, WEAPONS6, RELICS6, CAVERELICS, PLATE3, FOES3, KINGS3, HUNTS3 } from './data3.js';
import { WORLDS4, foes4, CRY4, WEAPONS7, PLATE4, RELICS7, RELICS8, GOLD4, POWERS4 } from './data4.js';
// the worlds behind the portals are not next to each other in the list of lands: world number to land, and back
export const AW = k => k > 12 ? 32 + k : 5 + k, WA = i => i > 5 && i < 18 ? i - 5 : i > 44 ? i - 32 : 0, WORLDLIST = Array.from({ length: 20 }, (_, i) => AW(i + 1));
export const RANKS = [['Spark', 1, '#ff9646'], ['Flicker', 8, '#ffbe50'], ['Flame', 16, '#ff6e28'], ['Blaze', 26, '#ff3228'], ['Beacon', 38, '#50e6ff'], ['Dawn', 52, '#ffe28c'], ['Zenith', 64, '#ffffff'], ['Corona', 76, '#ff9a3a'], ['Solstice', 88, '#7affb0'], ['Eclipse', 100, '#a05aff'], ['Nova', 115, '#ff5ad8'], ['Starborn', 130, '#8ab8ff'], ['Celestial', 145, '#ffe8c0'], ['Everlight', 160, '#5affea'], ['Lightbringer', 180, '#ffd23a'], ['First Flame', 200, '#ff4a1a']].map(([name, level, color]) => ({ name, level, color }));
export const POWERS = [
  { id: 'Gust', name: 'Gust Step', unlock: 1, oil: 6, cd: 2.2, mult: .8, range: 26, color: '#78f0ff', desc: 'Vanish through your enemies. Nothing can hit you mid-step.' },
  { id: 'Crescent', name: 'Crescent Flare', unlock: 2, oil: 14, cd: 5, mult: 2.4, range: 25, color: '#ff6028', desc: 'Three burning crescents that split the ground.' },
  { id: 'Moths', name: 'Ember Swarm', unlock: 6, oil: 20, cd: 8, mult: .9, range: 70, color: '#ffaa3c', desc: 'Six living embers hunt the nearest foes.' },
  { id: 'Bell', name: 'Toll of Glass', unlock: 12, oil: 26, cd: 13, mult: 2.2, range: 22, color: '#5696ff', desc: 'A dome of glass seals the room, then shatters. Stuns everything.' },
  { id: 'Comet', name: 'Comet Verdict', unlock: 20, oil: 34, cd: 16, mult: 5.2, range: 18, color: '#ff5428', desc: 'Open a gate in the sky and drop a burning mountain through it.' },
  { id: 'Daybreak', name: 'Daybreak', unlock: 30, oil: 60, cd: 45, mult: 4, range: 34, color: '#ffce60', desc: 'Bring the sun up inside the room. Heals you and empowers your kin.' },
  { id: 'Chain', name: 'Chainstorm', unlock: 9, oil: 22, cd: 9, mult: 1.5, range: 46, color: '#8ac8ff', desc: 'Lightning leaps between up to ten foes, then strikes them all at once.' },
  { id: 'Frost', name: 'Frost Garden', unlock: 16, oil: 28, cd: 14, mult: 2.1, range: 27, color: '#aef0ff', desc: 'Ice flowers burst up around you and freeze everything in place.' },
  { id: 'Well', name: 'Black Lantern', unlock: 24, oil: 34, cd: 18, mult: 3.4, range: 60, color: '#9a5aff', desc: 'A lantern of pure dark drags foes together, then collapses.' },
  { id: 'Cuts', name: 'Thousand Cuts', unlock: 34, oil: 42, cd: 20, mult: 5.6, range: 50, color: '#ff4a6a', desc: 'Move faster than light and cut everything you can see. Nothing can touch you.' },
  { id: 'Still', name: 'Stillness', unlock: 44, oil: 46, cd: 32, mult: 2.6, range: 60, color: '#e8e0ff', desc: 'Stop time for four seconds. Every blow you land in it lands again when it ends.' },
  { id: 'Dragon', name: 'Lantern Dragon', unlock: 52, oil: 64, cd: 48, mult: 7.5, range: 60, color: '#ffb03a', desc: 'Call down a dragon of living fire.' }, ...POWERS4];
export const WEAPONS = {
  'Lamp Pole': { power: 10, speed: .42, range: 13, rank: 1, price: 0, tier: 'Common', glow: '#ffc24d', desc: 'The tool of your old job.' },
  'Bramble Hook': { power: 17, speed: .38, range: 13, rank: 1, price: 450, tier: 'Common', glow: '#b6ff4a', desc: 'Cut from the heart of the Blackthorn.' },
  'Anchor Maul': { power: 38, speed: .55, range: 15, rank: 2, price: 1800, tier: 'Fine', glow: '#8dfbff', desc: 'Slow. Very convincing.' },
  'Star Rapier': { power: 44, speed: .3, range: 14, rank: 3, price: 5200, tier: 'Rare', glow: '#7fe3ff', desc: 'Cold enough to leave frost on the air.' },
  'Piston Gauntlet': { power: 80, speed: .36, range: 12, rank: 4, price: 14000, tier: 'Rare', glow: '#ff7a24', desc: 'It punches back.' },
  'Duskwing Fans': { power: 112, speed: .28, range: 14, rank: 5, price: 32000, tier: 'Grand', glow: '#ff7ce6', desc: 'Silk on one side, edge on the other.' },
  'Dawnhalberd': { power: 210, speed: .4, range: 17, rank: 6, price: 90000, tier: 'Storied', glow: '#ffe9a3', desc: 'The first light, on a stick.' },
  'Nightfang Daggers': { power: 34, speed: .2, range: 12, rank: 2, price: 3200, tier: 'Fine', glow: '#b48aff', desc: 'One for each hand. The fastest blades there are.' },
  'Moonstring Bow': { power: 62, speed: .34, range: 48, rank: 3, price: 8400, tier: 'Rare', glow: '#a8d0ff', desc: 'Shoots light. Fight from far away.' },
  // only found inside gates
  'Crimson Fang': { power: 90, grow: 1.12, speed: .27, range: 15, rank: 1, price: 0, tier: 'Red gate', glow: '#ff3a44', desc: 'It was waiting on the wrong side of the gate.' },
  'Gatekey Greatsword': { power: 90, grow: 1.22, speed: .44, range: 18, rank: 1, price: 0, tier: 'Double gate', glow: '#ffdf7a', desc: 'It opens anything, once.' },
  // made by Brannoch from the kings of the Wilds
  'Eldergrove Cleaver': { power: 32, speed: .5, range: 15, rank: 1, price: 0, tier: 'Wild', glow: '#b6ff4a', desc: 'A slab of the oldest tree. It still grows.' },
  'Mirefang Flail': { power: 50, speed: .44, range: 15, rank: 1, price: 0, tier: 'Wild', glow: '#5affb8', desc: 'Every swing drags the swamp along.' },
  'Wyrmfang Scythe': { power: 88, speed: .42, range: 16, rank: 1, price: 0, tier: 'Wild', glow: '#ffb04a', desc: 'One tooth. That was enough.' },
  'Frostking Axe': { power: 135, speed: .5, range: 16, rank: 1, price: 0, tier: 'Wild', glow: '#8ae0ff', desc: 'It split a mountain once.' },
  'Vulkarn Greatblade': { power: 205, speed: .48, range: 17, rank: 1, price: 0, tier: 'Wild', glow: '#ff7a24', desc: 'Forged in the dragon that hated it.' },
  'Starfall Spear': { power: 290, speed: .34, range: 18, rank: 1, price: 0, tier: 'Wild', glow: '#d8b8ff', desc: 'The last star, sharpened.' },
  // from the other worlds: these grow stronger every time you level up
  'Stormtalon Glaive': { power: 90, grow: 1, speed: .34, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#ffe28c', desc: 'It hums before the thunder does.' },
  'Chainbreaker': { power: 90, grow: 1, speed: .5, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#ff4a1c', desc: 'A king was tied up with the rest of it.' },
  'Omega Cutter': { power: 90, grow: 1, speed: .3, range: 15, rank: 1, price: 0, tier: 'Otherworld', glow: '#4affd8', desc: 'Warranty void in every world.' },
  'Tidecaller Trident': { power: 90, grow: 1, speed: .36, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#5ad0ff', desc: 'The sea leans the way it points.' },
  'Neon Katana': { power: 90, grow: 1, speed: .26, range: 15, rank: 1, price: 0, tier: 'Otherworld', glow: '#ff5ae0', desc: 'So sharp that the light falls off it.' },
  "Hourhand": { power: 90, grow: 1.05, speed: 0.36, range: 16, rank: 1, price: 0, tier: 'Otherworld', glow: '#ffd27a', desc: "It takes a second off everything it touches." },
  "Laughing Scythe": { power: 90, grow: 1.05, speed: 0.42, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#ff7a4a', desc: "You will hear the joke eventually." },
  "Petal Odachi": { power: 90, grow: 1.05, speed: 0.38, range: 18, rank: 1, price: 0, tier: 'Otherworld', glow: '#ffa8d4', desc: "Longer than you are. Lighter than a leaf." },
  "Skarnbone Maul": { power: 90, grow: 1.05, speed: 0.52, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#a8ff5a', desc: "The oldest weapon anyone has swung." },
  "Stingers": { power: 90, grow: 1.05, speed: 0.22, range: 13, rank: 1, price: 0, tier: 'Otherworld', glow: '#ffc83a', desc: "One pair of wings short of alive." },
  "The Last Word": { power: 90, grow: 1.05, speed: 0.34, range: 46, rank: 1, price: 0, tier: 'Otherworld', glow: '#8ab0ff', desc: "It has never lost an argument. Fights from far away." },
  "Autumn Edge": { power: 44, speed: 0.36, range: 15, rank: 1, price: 0, tier: 'Wild', glow: '#ff9a3a', desc: "It cuts in one color." },
  "Riptide Blades": { power: 62, speed: 0.24, range: 13, rank: 1, price: 0, tier: 'Wild', glow: '#5adcff', desc: "Two waves, one shore." },
  "Sporelash": { power: 92, speed: 0.4, range: 18, rank: 1, price: 0, tier: 'Wild', glow: '#ff8af0', desc: "It reaches further than it should." },
  "Thunderpike": { power: 140, speed: 0.36, range: 18, rank: 1, price: 0, tier: 'Wild', glow: '#ffd84a', desc: "Point it at the sky and mean it." },
  "Kingsbane": { power: 200, speed: 0.42, range: 17, rank: 1, price: 0, tier: 'Wild', glow: '#e8c86a', desc: "Forged by the last loyal knight." },
  "Bonewyrm Axe": { power: 300, speed: 0.48, range: 17, rank: 1, price: 0, tier: 'Wild', glow: '#8affa8', desc: "It remembers how to bite." },
  'Moonsplitter': { power: 90, grow: 1, speed: .46, range: 17, rank: 1, price: 0, tier: 'Otherworld', glow: '#d8e4ff', desc: 'Half of the moon is still looking for it.' } };
export const ITEMS = { Tonic: { name: 'Honey Tonic', price: 60, desc: 'Heals half your health.' }, Oil: { name: 'Lamp Oil', price: 50, desc: 'Refills your oil.' } };
const f = (hp, dmg, speed, reach, style, wind, xp, o = {}) => ({ hp, dmg, speed, reach, style, wind, xp, ...o });
const b = (hp, dmg, speed, reach, wind, xp, title, line, rage, moves, adds, o = {}) => ({ hp, dmg, speed, reach, style: 'boss', wind, xp, title, line, rage, moves, adds, h: 23, ...o });
export const FOES = {
  Bramblehound: f(.8, .8, 19, 7, 'bite', .55, 1), Gloomcap: f(.9, 1, 10, 38, 'lob', 1.1, 1.2, { radius: 7, float: .5 }), Rootstalker: f(1.6, 1.3, 12, 10, 'slam', .95, 1.5, { radius: 9 }),
  Ripclaw: f(1, .9, 18, 8, 'bite', .5, 1), Gulper: f(1.3, 1.2, 14, 26, 'charge', .9, 1.4, { float: 1.2 }), Frostwraith: f(.8, 1, 13, 42, 'lob', 1, 1.2, { radius: 7, float: .6 }), Rimehorn: f(1.7, 1.4, 17, 30, 'charge', .95, 1.6),
  Bladecrawler: f(.9, .9, 21, 8, 'bite', .42, 1), FurnaceBrute: f(2, 1.4, 12, 11, 'slam', .9, 1.8, { radius: 12 }), MothDuelist: f(1.2, 1.2, 22, 24, 'charge', .65, 1.5), Dustweaver: f(1.1, 1.1, 14, 46, 'lob', .85, 1.4, { radius: 9, float: 1 }), Starless: f(1.5, 1.3, 22, 26, 'charge', .6, 1.8),
  GlintThief: f(1.1, .5, 20, 20, 'bite', .9, 3), Briarback: f(1.5, 1.2, 16, 30, 'charge', .9, 1.4), HollowWeaver: f(1.1, 1, 17, 36, 'lob', .9, 1.4), FenCroaker: f(1.7, 1.2, 13, 28, 'slam', .95, 1.5), Willowisp: f(.9, 1.1, 13, 42, 'lob', 1, 1.3, { float: .8 }), Dunestinger: f(1.4, 1.2, 17, 22, 'slam', .75, 1.5), Bonewalker: f(1, 1.1, 21, 20, 'bite', .5, 1.3),
  Cragfist: f(2.4, 1.5, 11, 20, 'slam', 1, 1.9), Snowstalker: f(1.1, 1.2, 24, 30, 'charge', .5, 1.5), MagmaHound: f(1.2, 1.2, 22, 26, 'charge', .6, 1.5), AshReaver: f(1.8, 1.4, 18, 18, 'slam', .75, 1.8), PrismKnight: f(1.5, 1.3, 19, 28, 'charge', .75, 1.8), Skyray: f(1.1, 1.2, 22, 38, 'lob', .8, 1.6, { float: 4 }),
  Eldergrove: b(17, 1.45, 11, 20, 1.15, 14, 'Eldergrove', 'the first tree, and the last to forgive', 'THE FOREST STANDS UP', ['slam', 'line', 'rain', 'summon'], 'Briarback', { h: 28 }),
  MotherMire: b(19, 1.5, 12, 26, 1, 14, 'Mother Mire', 'five mouths, one hunger', 'THE SWAMP RISES', ['slam', 'rain', 'ring', 'summon'], 'FenCroaker', { h: 26 }),
  Sarrakh: b(21, 1.55, 13, 34, 1.05, 14, 'Sarrakh, the Dune Wyrm', 'the desert is only its bed', 'THE SANDS OPEN', ['charge', 'rain', 'line', 'summon'], 'Dunestinger', { h: 26 }),
  Hrimgar: b(24, 1.65, 13, 24, 1, 14, 'Hrimgar, the Mountain King', 'he has worn winter as a crown for a thousand years', 'KNEEL', ['slam', 'line', 'ring', 'summon'], 'Snowstalker', { h: 26 }),
  Vulkarn: b(27, 1.7, 17, 36, .95, 14, 'Vulkarn, the Molten Drake', 'the mountain breathes because he does', 'THE MOUNTAIN WAKES', ['rain', 'charge', 'line', 'ring'], 'MagmaHound', { h: 34 }),
  Astrael: b(32, 1.8, 18, 34, .85, 14, 'Astrael, the Last Star-Keeper', 'she broke the sky rather than share it', 'LET IT ALL FALL', ['rain', 'charge', 'ring', 'summon'], 'PrismKnight', { h: 28 }),
  Galewing: f(1.3, 1.1, 22, 32, 'charge', .7, 1.5), Stormsinger: f(1, 1.15, 16, 42, 'lob', .85, 1.5, { float: 2.4 }), PitFiend: f(1.6, 1.3, 17, 20, 'slam', .7, 1.6), Hellmaw: f(1.8, 1.25, 20, 28, 'charge', .7, 1.7), SubjectNine: f(1.7, 1.2, 14, 22, 'slam', .8, 1.6), WardenMech: f(2.1, 1.3, 13, 40, 'lob', .85, 1.8),
  Razorfin: f(1.2, 1.25, 23, 34, 'charge', .65, 1.5, { float: 2.6 }), Reefguard: f(1.8, 1.2, 14, 22, 'slam', .8, 1.6), ChromeRonin: f(1.2, 1.3, 23, 24, 'bite', .5, 1.6), GlitchHound: f(1, 1.1, 25, 30, 'charge', .5, 1.4), LostAstronaut: f(1.5, 1.15, 13, 36, 'lob', .85, 1.6, { float: 1 }), Moonstalker: f(1.2, 1.25, 22, 28, 'charge', .55, 1.5),
  Aurelion: b(20, 1.5, 17, 36, .95, 14, 'Aurelion, the Storm Roc', 'its wings are where the weather comes from', 'THE SKY SCREAMS', ['rain', 'charge', 'line', 'summon'], 'Galewing', { h: 30, float: 2 }),
  Malgorath: b(24, 1.65, 14, 26, .95, 14, 'Malgorath, King of Chains', 'every soul down here is a link', 'THE CHAINS COME LOOSE', ['slam', 'line', 'ring', 'summon'], 'PitFiend', { h: 28 }),
  Omega: b(23, 1.6, 13, 34, .95, 14, 'Project Omega', 'they switched it off eleven times', 'SAFETY LIMITS REMOVED', ['line', 'rain', 'ring', 'summon'], 'WardenMech', { h: 28 }),
  Thalassor: b(23, 1.6, 11, 34, 1, 14, 'Thalassor, the Hungry Tide', 'the deep has arms', 'THE SEA CLOSES', ['slam', 'rain', 'ring', 'summon'], 'Razorfin', { h: 27 }),
  OniZero: b(24, 1.7, 17, 28, .85, 14, 'Oni Zero', 'the city built a god and forgot the off switch', 'OVERDRIVE', ['slam', 'charge', 'line', 'summon'], 'GlitchHound', { h: 27 }),
  StarEater: b(27, 1.75, 13, 38, .9, 14, 'The Star Eater', 'there used to be more stars than this', 'IT IS STILL HUNGRY', ['rain', 'ring', 'line', 'summon'], 'Moonstalker', { h: 26, float: 3 }),
  Gatewarden: b(30, 1.7, 15, 30, .95, 20, 'The Gatewarden', 'he has kept the second gate since there was a first', 'THE LAST LAW', ['slam', 'line', 'ring', 'summon'], null, { h: 27 }), SealStone: f(3.4, .4, .01, 60, 'lob', 1, 1.2),
  TinSoldier: f(1.4, 1.2, 15, 30, 'charge', .75, 1.5), CogSpider: f(1.2, 1.2, 20, 30, 'charge', .6, 1.5), Harlequin: f(1.1, 1.2, 22, 34, 'lob', .65, 1.5), JackReaper: f(1.5, 1.35, 18, 22, 'slam', .75, 1.6), Foxfire: f(1, 1.2, 24, 36, 'lob', .6, 1.5), StoneLion: f(2.1, 1.35, 15, 26, 'charge', .9, 1.8), Raptor: f(1, 1.25, 27, 26, 'bite', .45, 1.4), Hornback: f(2.3, 1.4, 15, 34, 'charge', 1, 1.9), HiveWasp: f(1, 1.2, 24, 38, 'charge', .6, 1.4, { float: 4 }), HiveMantis: f(1.5, 1.35, 20, 20, 'slam', .6, 1.6), InkWraith: f(1.1, 1.2, 15, 42, 'lob', .85, 1.5, { float: 1 }), PaperKnight: f(1.5, 1.3, 17, 26, 'charge', .75, 1.6),
  Mapleback: f(1.6, 1.2, 17, 30, 'charge', .9, 1.5), Emberfox: f(1, 1.2, 25, 30, 'charge', .5, 1.4), Tidecrab: f(1.7, 1.2, 17, 22, 'slam', .75, 1.5), Foamhorn: f(1.7, 1.3, 19, 30, 'charge', .85, 1.6), Sporecap: f(1.1, 1.2, 11, 40, 'lob', 1, 1.4, { float: .5 }), Glowcroak: f(1.8, 1.3, 15, 28, 'slam', .85, 1.6), Stormhound: f(1.2, 1.3, 25, 28, 'charge', .5, 1.6), Thunderfist: f(2.5, 1.5, 12, 22, 'slam', .95, 1.9), FallenKnight: f(1.7, 1.4, 19, 28, 'charge', .7, 1.8), Gravewalker: f(1.2, 1.25, 22, 20, 'bite', .5, 1.5), Bonehound: f(1.4, 1.35, 24, 18, 'bite', .5, 1.7), Ashwing: f(1.3, 1.35, 23, 40, 'lob', .75, 1.8, { float: 4 }),
  Kronheim: b(24, 1.6, 12, 32, .95, 14, 'Kronheim, the Last Hour', 'it has been one minute to midnight for nine hundred years', 'MIDNIGHT', ['slam', 'ring', 'line', 'summon'], 'TinSoldier', { h: 28 }),
  MaestroGrin: b(23, 1.65, 17, 34, .85, 14, 'Maestro Grin', 'he never lets a guest leave early', 'THE FINAL ACT', ['rain', 'charge', 'line', 'summon'], 'Harlequin', { h: 25 }),
  Kagura: b(24, 1.65, 18, 34, .85, 14, 'Kagura, the Nine-Tailed', 'she counted a thousand years in falling petals', 'NINE TAILS, NINE FIRES', ['rain', 'charge', 'ring', 'summon'], 'Foxfire', { h: 25 }),
  Skarn: b(29, 1.8, 17, 30, .95, 14, 'Skarn, the First King', 'he was here before the word for king', 'OLDER THAN FEAR', ['slam', 'charge', 'line', 'summon'], 'Raptor', { h: 29 }),
  QueenVexa: b(25, 1.65, 16, 36, .85, 14, 'Queen Vexa', 'every wing in the hive beats for her', 'THE SWARM WAKES', ['rain', 'line', 'ring', 'summon'], 'HiveWasp', { h: 28, float: 2 }),
  Unwritten: b(26, 1.7, 14, 38, .85, 14, 'The Unwritten', 'the story that ate its own author', 'TURN THE PAGE', ['rain', 'ring', 'line', 'summon'], 'InkWraith', { h: 27, float: 2 }),
  Sanguin: b(20, 1.5, 15, 24, 1, 14, 'Sanguin, the Red Stag', 'the leaves fall because he walks', 'THE LAST LEAF FALLS', ['slam', 'line', 'charge', 'summon'], 'Mapleback', { h: 26 }),
  Leviath: b(22, 1.55, 14, 34, 1, 14, 'Leviath, the Glass Serpent', 'the tide is only his breathing', 'THE SEA STANDS UP', ['charge', 'rain', 'line', 'summon'], 'Tidecrab', { h: 26 }),
  Mycelith: b(23, 1.55, 12, 28, 1, 14, 'Mycelith, the Dreaming Rot', 'the whole forest is one thought', 'IT WAKES UP', ['slam', 'rain', 'ring', 'summon'], 'Sporecap', { h: 26 }),
  Volkaris: b(26, 1.7, 18, 36, .9, 14, 'Volkaris, the Thunder Drake', 'he was struck by lightning and kept it', 'THE STORM LANDS', ['rain', 'charge', 'line', 'ring'], 'Stormhound', { h: 34 }),
  KingHollow: b(29, 1.75, 14, 26, .95, 14, 'The Hollow King', 'the crown is still full. he is not', 'LONG LIVE THE KING', ['slam', 'line', 'ring', 'summon'], 'FallenKnight', { h: 27 }),
  Morgrath: b(34, 1.85, 19, 36, .85, 14, 'Morgrath, the Bone Drake', 'death tried him once', 'NOTHING STAYS BURIED', ['ring', 'rain', 'charge', 'line', 'summon'], 'Bonehound', { h: 34 }),
  GlassSentinel: b(24, 1.3, 19, 13, .8, 10, 'The Glass Sentinel', 'it has your stance, and none of your mercy', 'NO REFLECTION', ['slam', 'charge', 'ring'], null, { h: 13 }),
  OldThicket: b(20, 1.5, 13, 18, 1.15, 14, 'Old Thicket', 'the forest that learned to hunt', 'THE ROOTS WAKE', ['slam', 'line', 'charge', 'summon'], 'Bramblehound'),
  DrownedCaptain: b(24, 1.5, 14, 18, 1.05, 14, 'The Drowned Captain', 'he went down with the ship and brought it back', 'ALL HANDS BELOW', ['charge', 'rain', 'ring', 'slam']),
  ColdAstronomer: b(26, 1.6, 11, 40, 1, 14, 'The Cold Astronomer', 'he has already seen how you die', 'THE SKY FALLS', ['rain', 'ring', 'line', 'summon'], 'Frostwraith'),
  CinderColossus: b(30, 1.7, 14, 18, .95, 14, 'The Cinder Colossus', 'a furnace that eats its own makers', 'OPEN THE GATES', ['slam', 'charge', 'rain', 'line']),
  QueenVesper: b(36, 1.8, 18, 30, .85, 14, 'Queen Vesper', 'every flame belongs to her in the end', 'PUT OUT THE SUN', ['rain', 'charge', 'ring', 'spiral', 'summon'], 'MothDuelist', { float: 2 }),
  Umbrel: b(120, 2, 20, 34, .8, 20, 'Umbrel, the Eclipse Drake', 'the reason the other lanterns went dark', 'TOTALITY', ['ring', 'rain', 'charge', 'spiral', 'line', 'slam', 'summon'], 'Starless', { h: 34 }) };
const d = (id, name, place, rank, level, foes, boss, drop, color, sky, st) => ({ id, name, place, rank, level, foes, boss, drop, color, sky, st });
export const DOORS = [
  d('Door1', 'The Overgrown Door', 'The Blackthorn', 1, 1, ['Bramblehound', 'Gloomcap', 'Rootstalker'], 'OldThicket', 'Bramble Hook', '#8cff5a', ['#020a05', '#12401f'], 'thorn'),
  d('Door2', 'The Flooded Door', 'The Drowned Keep', 2, 9, ['Ripclaw', 'Gulper'], 'DrownedCaptain', 'Anchor Maul', '#4fe9ff', ['#02080f', '#0b4358'], 'tide'),
  d('Door3', 'The Frozen Door', 'Rime Observatory', 3, 18, ['Frostwraith', 'Rimehorn'], 'ColdAstronomer', 'Star Rapier', '#aadeff', ['#050a1c', '#2c5796'], 'ice'),
  d('Door4', 'The Rusted Door', 'The Red Foundry', 4, 29, ['Bladecrawler', 'FurnaceBrute'], 'CinderColossus', 'Piston Gauntlet', '#ff5a2b', ['#0c0303', '#6e1a0a'], 'fire'),
  d('Door5', 'The Unlit Door', 'The Court of Dust', 5, 42, ['MothDuelist', 'Dustweaver'], 'QueenVesper', 'Duskwing Fans', '#ff6fe0', ['#0b0414', '#56185a'], 'dust'),
  d('Door6', 'The Last Door', 'The Starved Sky', 6, 56, ['Starless', 'MothDuelist', 'Dustweaver'], 'Umbrel', 'Dawnhalberd', '#9664ff', ['#020108', '#24105c'], 'star')];
export const EXTRAS = {
  Stair: { id: 'Stair', name: 'The Long Stair', place: 'The Long Stair', rank: 1, color: '#ff9a6b', sky: ['#090506', '#4a2618'], desc: 'Endless floors. How high can you climb?' },
  Trial: { id: 'Trial', name: 'Hall of Glass', place: 'Hall of Glass', rank: 1, color: '#ffd36b', sky: ['#030b0c', '#1c5650'], desc: 'Break the Glass Sentinel alone' },
  Overdue: { id: 'Overdue', name: 'The Overdue Page', place: 'The Overdue Page', rank: 1, color: '#ff2f2f', sky: ['#0a0203', '#5c0c10'], desc: 'Survive 75 seconds' },
  Arena: { id: 'Arena', name: 'The Mod Arena', place: 'The Mod Arena', rank: 1, color: '#c88aff', sky: ['#08040f', '#3a1a5c'], desc: 'Fight a boss again' },
  High: { id: 'High', name: 'The High Court', place: 'The High Court', rank: 7, color: '#fff0b8', sky: ['#1a1c44', '#c86a3a'], desc: 'Ten great doors for high ranks' },
  Story: { id: 'Story', name: 'The Story Door', place: 'The Story Door', rank: 1, color: '#5affb0', sky: ['#04120c', '#1c5a44'], desc: 'Adventure packs start here' } };
export const HUBSKY = ['#0a0618', '#6e2416'];
export const ORDER = ['Bramblehound', 'Gloomcap', 'Rootstalker', 'Ripclaw', 'Gulper', 'Frostwraith', 'Rimehorn', 'Bladecrawler', 'FurnaceBrute', 'MothDuelist', 'Dustweaver', 'Starless'];
export const PLACES = { Door1: [-105.25, 0, -38.31], Door2: [-74.94, 0, -83.23], Door3: [-27.1, 0, -108.67], Door4: [27.1, 0, -108.67], Door5: [74.94, 0, -83.23], Door6: [105.25, 0, -38.31], Trial: [-102.85, 0, 25.64], Stair: [102.85, 0, 25.64], Overdue: [78.77, 0, 70.93], Wrenna: [-56.99, 0.3, 58.99, -45], Brannoch: [-83.38, 0.3, 16.24, -80], Odalys: [60.99, 0.3, 56.99, 45], Pell: [14, 0.6, 58, -25], Spawn: [0, 1, 84], High: [-78.77, 0, 70.93], Story: [44, 0, 96] };
export const pretty = k => FOES[k].title || k.replace(/([a-z])([A-Z])/g, '$1 $2');
const q = (text, kind, n, xp, glint, what) => ({ text, kind, n, xp, glint, what });
export const STORY = [q('Walk through the Overgrown Door', 'enter', 1, 40, 80, 'Door1'), q('Defeat 8 creatures', 'kill', 8, 90, 100), q('Kindle your first Lanternkin', 'kindle', 1, 110, 120), q('Spend 4 stat points in the Almanac', 'stat', 4, 120, 120), q('Defeat Old Thicket', 'boss', 1, 260, 300, 'OldThicket'), q("Improve a weapon at Brannoch's forge", 'forge', 1, 200, 150), q('Pass a Rank Trial in the Hall of Glass', 'rank', 1, 420, 500), q('Defeat the Drowned Captain', 'boss', 1, 1100, 900, 'DrownedCaptain'), q('Climb to floor 10 of the Long Stair', 'floor', 10, 1500, 1200), q('Defeat the Cold Astronomer', 'boss', 1, 3600, 2600, 'ColdAstronomer'), q('Kindle 25 Lanternkin in total', 'kindle', 25, 3800, 2800), q('Defeat the Cinder Colossus', 'boss', 1, 8600, 6500, 'CinderColossus'), q('Defeat Queen Vesper', 'boss', 1, 21000, 16000, 'QueenVesper'), q('Reach the rank of Dawn', 'rankis', 6, 30000, 40000), q('Go through the Last Door and defeat Umbrel', 'boss', 1, 90000, 120000, 'Umbrel')];
export const DAILY = [q('Defeat 40 creatures', 'kill', 40), q('Land 15 critical hits', 'crit', 15), q('Clear 2 doors', 'clear', 2), q('Kindle 5 Lanternkin', 'kindle', 5), q('Use powers 30 times', 'power', 30), q('Walk 3,000 steps', 'walk', 3000), q('Climb 8 floors of the Long Stair', 'climb', 8)];
export const SUDDEN = [{ text: 'Defeat 5 creatures in 25 seconds', kind: 'kill', n: 5, time: 25 }, { text: 'Land 3 critical hits in 20 seconds', kind: 'crit', n: 3, time: 20 }, { text: 'Use 4 powers in 25 seconds', kind: 'power', n: 4, time: 25 }];
export const STATS = [['Might', 'Weapon and power damage'], ['Vigor', 'Health and healing'], ['Swift', 'Speed and critical chance'], ['Focus', 'Oil, kindling and kin damage']];
export const TOP = 250, need = l => Math.floor(45 + 26 * l ** 1.8), foeHp = l => Math.floor((38 + 15 * l ** 1.52) * (1 + (l / 30) ** 1.7)), foeDmg = l => 7 + 1.75 * l ** 1.27, foeXp = l => (9 + 3.1 * l ** 1.28) * (1 + Math.max(0, l - 60) / 60), foeGlint = l => 5 + 1.6 * l ** 1.18;
export const maxHp = S => 1 + Math.floor((110 + S.level * 9 + S.stats.Vigor * 13) * (1 + rel(S, 'hp'))), maxOil = S => Math.floor((80 + S.level * 1.5 + S.stats.Focus * 2.5) * (1 + rel(S, 'oil'))), speed = S => Math.min(30, 20 + S.stats.Swift * .09) * (1 + rel(S, 'spd')), crit = S => Math.min(.65, .06 + S.stats.Swift * .004 + rel(S, 'crit'));
// what the mods add: numbers for rel(), and whether a modded thing may be used
export const modk = { m: {}, kinCap: 0, on: () => false }, off = o => !!o?.mod && !modk.on(o.mod) && !(live.S && o.has?.(live.S)), base = k => FOES[k]?.base || k;
export const live = { S: null }, wPower = (n, l) => (WEAPONS[n].grow ? (14 + (live.S?.level || 1) * 4.4) * WEAPONS[n].grow : WEAPONS[n].power) * (1 + .13 * l), damage = S => (wPower(S.weapon, S.weapons[S.weapon]) + 5) * (1 + S.stats.Might * .028) * (1 + S.level * .012) * (1 + (S.rank - 1) * .1) * (1 + rel(S, 'dmg'));
// a colour for every follower: the ones that walk with you never share one
const HUES = ['#ff3b3b', '#3ba7ff', '#4dff6a', '#ffd23b', '#b45bff', '#ff7a1f', '#2ff3e0', '#ff5ad1', '#f4f4ff', '#a4ff2e', '#5a6bff', '#ff9fb0', '#1fd191', '#ffb98a', '#8fd8ff', '#c9a2ff'];
export const tints = S => { const T = {}, used = new Set(), K = Object.keys(S.kin), n = HUES.length; for (const k of K) if (S.kin[k].out > 0) { let i = K.indexOf(k) % n, g = 0; while (used.has(i) && g++ < n) i = (i + 5) % n; used.add(i); T[k] = HUES[i]; } K.forEach((k, i) => { T[k] ||= HUES[i % n]; }); return T; };
export const kinPower = (S, k) => { const q = S.kin[k], d = FOES[k]; return Math.round(damage(S) * (1 + rel(S, 'kin')) * (d.style === 'boss' ? .55 : .22) * d.dmg * (1 + q.lvl * .02) * (1 + (q.n - 1) * .12) * (1 + S.stats.Focus * .007) * d.hp ** .12); };
export const forgeCost = (n, l) => Math.floor((60 + WEAPONS[n].power * 9) * 1.35 ** l), kinCap = S => Math.max(0, Math.min(S.rank > 6 ? 10 : 9, 2 + S.rank + Math.floor(S.level / 20)) + modk.kinCap);
export const comma = n => Math.floor(n).toString().replace(/\B(?=(\d{3})+$)/g, ',');

// how each creature sounds: pitch of its cry
Object.entries({ TinSoldier: 1.6, CogSpider: 2.1, Harlequin: 2.2, JackReaper: .8, Foxfire: 2.3, StoneLion: .6, Raptor: 1.8, Hornback: .5, HiveWasp: 2.6, HiveMantis: 1.7, InkWraith: 1.9, PaperKnight: 1.3, Mapleback: .75, Emberfox: 1.9, Tidecrab: 1.4, Foamhorn: .9, Sporecap: 1.1, Glowcroak: .6, Stormhound: 1.05, Thunderfist: .5, FallenKnight: 1, Gravewalker: 1.2, Bonehound: .9, Ashwing: 1.9, Kronheim: .5, MaestroGrin: 1.3, Kagura: 1.7, Skarn: .34, QueenVexa: 1.6, Unwritten: .7, Sanguin: .5, Leviath: .4, Mycelith: .55, Volkaris: .4, KingHollow: .45, Morgrath: .32, Bramblehound: 1.25, Gloomcap: .9, Rootstalker: .7, Ripclaw: 1.9, Gulper: .62, Frostwraith: 2.3, Rimehorn: .85, Bladecrawler: 1.7, FurnaceBrute: .5, MothDuelist: 2.6, Dustweaver: 2.1, Starless: .72, GlassSentinel: 1.5, Gatewarden: .5, SealStone: 1.4, OldThicket: .5, DrownedCaptain: .48, ColdAstronomer: 1.1, CinderColossus: .38, QueenVesper: 1.8, Umbrel: .34, Briarback: .7, HollowWeaver: 2.4, FenCroaker: .55, Willowisp: 2.2, Dunestinger: 1.6, Bonewalker: 1.3, Cragfist: .5, Snowstalker: 1.05, MagmaHound: .95, AshReaver: .75, PrismKnight: 1.9, Skyray: 2.5, Eldergrove: .36, MotherMire: .6, Sarrakh: .42, Hrimgar: .5, Vulkarn: .32, Astrael: 1.5, Galewing: 1.7, Stormsinger: 2.4, PitFiend: .7, Hellmaw: .55, SubjectNine: .65, WardenMech: 1.2, Razorfin: .9, Reefguard: .75, ChromeRonin: 1.5, GlitchHound: 1.8, LostAstronaut: .8, Moonstalker: 2.2, Aurelion: 1.1, Malgorath: .33, Omega: .5, Thalassor: .4, OniZero: .45, StarEater: .3 }).forEach(([k, v]) => { FOES[k].cry = v; });
Object.assign(FOES, { DockRaider: f(1.2, 1.1, 17, 14, 'slam', .6, 1.4), GaleGull: f(.9, 1.1, 24, 34, 'charge', .7, 1.3, { float: 1.6 }), DrownedHand: f(1.3, 1.1, 14, 20, 'slam', .7, 1.4), AnchorCrab: f(1.8, 1.3, 14, 26, 'slam', .9, 1.6), VineStalker: f(1.2, 1.2, 24, 26, 'charge', .55, 1.5), TotemShaman: f(1, 1.2, 13, 40, 'lob', .8, 1.5), Razorbeak: f(1.2, 1.2, 25, 24, 'charge', .5, 1.5), Domehead: f(2, 1.4, 16, 34, 'charge', .95, 1.7),
  AntlerDruid: f(1.4, 1.2, 14, 38, 'lob', .8, 1.6), TimberBoar: f(2, 1.4, 19, 34, 'charge', .9, 1.7), BrassHoplite: f(1.9, 1.3, 14, 22, 'slam', .7, 1.7), SteamBeetle: f(1.6, 1.3, 14, 30, 'slam', .8, 1.6), PetalWasp: f(1.1, 1.2, 25, 36, 'charge', .65, 1.6, { float: 1.4 }), ThornDancer: f(1.3, 1.3, 22, 24, 'charge', .6, 1.6), TuskBull: f(2.2, 1.4, 14, 24, 'slam', .8, 1.8), FloeHunter: f(1.4, 1.3, 15, 38, 'lob', .75, 1.6), CraneMonk: f(1.4, 1.3, 22, 26, 'charge', .55, 1.7), CloudTiger: f(1.6, 1.4, 25, 30, 'charge', .6, 1.7),
  BloodBat: f(1, 1.2, 26, 30, 'charge', .55, 1.5, { float: 1.8 }), MaskedGuest: f(1.5, 1.4, 22, 24, 'charge', .5, 1.8), GlassScorpion: f(1.8, 1.4, 17, 22, 'slam', .7, 1.8), EmberTortoise: f(2.6, 1.4, 11, 34, 'lob', .9, 1.9), TridentGuard: f(1.9, 1.4, 16, 28, 'slam', .7, 1.8), DriftJelly: f(1.3, 1.3, 11, 32, 'lob', .8, 1.7, { float: 1.6 }), Reefjaw: f(1.6, 1.3, 24, 34, 'charge', .8, 1.6), Siren: f(1.2, 1.3, 14, 40, 'lob', .9, 1.7), Lurker: f(1.2, 1.3, 20, 22, 'charge', .55, 1.6), CaveSpider: f(1, 1.2, 22, 24, 'charge', .5, 1.5),
  AdmiralBrine: b(20, 1.5, 13, 34, 1, 14, 'Admiral Brine', 'he never lost a ship. He only lost the sea', 'ALL GUNS', ['charge', 'rain', 'line', 'summon'], 'DockRaider', { h: 25 }), CaptainNobody: b(21, 1.5, 14, 34, 1, 14, 'Captain Nobody', 'the coat is empty. The coat is very angry', 'ABANDON SHIP', ['charge', 'rain', 'line', 'summon'], 'DrownedHand', { h: 25 }), Anaxa: b(22, 1.55, 13, 36, 1, 15, 'Anaxa, the Green Mother', 'the whole jungle is her nest', 'THE JUNGLE WAKES', ['charge', 'rain', 'line', 'summon'], 'VineStalker', { h: 26 }), Thunderfoot: b(26, 1.6, 12, 38, 1.05, 16, 'Old Thunderfoot', 'the maps move when he walks', 'THE GROUND GIVES UP', ['charge', 'rain', 'line', 'summon'], 'Razorbeak', { h: 27 }), WinterStag: b(24, 1.6, 17, 40, 1, 16, 'The Stag of Nine Winters', 'the leaves fall when he looks at them', 'THE NINTH WINTER', ['charge', 'rain', 'line', 'summon'], 'TimberBoar', { h: 26 }), Escapement: b(26, 1.6, 13, 36, 1, 17, 'The Grand Escapement', 'it was built to keep time. It is not giving it back', 'IT STRIKES TWELVE', ['charge', 'rain', 'line', 'summon'], 'BrassHoplite', { h: 26 }), RoseEmpress: b(24, 1.65, 15, 38, .95, 17, 'The Rose Empress', 'everything here grew for her', 'EVERY THORN', ['charge', 'rain', 'line', 'summon'], 'ThornDancer', { h: 25 }), Vastodon: b(30, 1.65, 14, 38, 1.1, 18, 'Vastodon', 'the ice did not catch him. He was wearing it', 'THE LONG WINTER', ['charge', 'rain', 'line', 'summon'], 'TuskBull', { h: 26 }),
  Tianlei: b(27, 1.7, 16, 44, 1, 18, 'Tianlei, the Step Dragon', 'he only comes down for people worth the walk', 'THE NINTH STEP', ['charge', 'rain', 'line', 'summon'], 'CloudTiger', { h: 27 }), Morwen: b(25, 1.75, 20, 36, .9, 19, 'Countess Morwen', 'you are late. She has been waiting since midnight', 'THE LAST WALTZ', ['charge', 'rain', 'line', 'summon'], 'BloodBat', { h: 25 }), Obsidra: b(31, 1.7, 13, 42, 1.05, 19, 'Obsidra, the Three-Headed', 'two of them are asleep. That is the good news', 'ALL THREE', ['charge', 'rain', 'line', 'summon'], 'GlassScorpion', { h: 27 }), Pelagor: b(32, 1.75, 14, 40, 1, 20, 'Pelagor, King Under Tide', 'his city sank. He did not', 'THE SEA STANDS UP', ['charge', 'rain', 'line', 'summon'], 'TridentGuard', { h: 26 }), Kraken: b(30, 1.7, 8, 60, 1, 20, 'The Kraken, Old Nine-Arms', 'the last ship is still up there somewhere', 'NINE ARMS', ['charge', 'rain', 'line', 'summon'], 'Reefjaw', { h: 26 }), PaleWhale: b(28, 1.6, 15, 50, 1.1, 20, 'The Pale Whale', 'forty harpoons, and not one of them mattered', 'THAR SHE GOES', ['charge', 'rain', 'line', 'summon'], 'Reefjaw', { h: 18 }), BroodMother: b(26, 1.65, 17, 40, .95, 18, 'The Brood Mother', 'the ceiling is moving', 'THEY HATCH', ['charge', 'rain', 'line', 'summon'], 'CaveSpider', { h: 25 }) });
Object.assign(FOES, foes4(f, b)); for (const k in CRY4) FOES[k].cry = CRY4[k];
Object.entries({ DockRaider: 1.2, GaleGull: 2.8, DrownedHand: .8, AnchorCrab: .9, VineStalker: 1.4, TotemShaman: 1.5, Razorbeak: 2.1, Domehead: .6, AntlerDruid: .8, TimberBoar: .6, BrassHoplite: .7, SteamBeetle: 1.3, PetalWasp: 2.7, ThornDancer: 2.2, TuskBull: .5, FloeHunter: 1.1, CraneMonk: 2, CloudTiger: 1, BloodBat: 3, MaskedGuest: 1.6, GlassScorpion: 1.3, EmberTortoise: .5, TridentGuard: .9, DriftJelly: 2.4, Reefjaw: .7, Siren: 2.5, Lurker: 1.5, CaveSpider: 2.6 }).forEach(([k, v]) => { FOES[k].cry = v; });

// Relics are found in the Wilds. You can wear three.
export const RELICS = {
  mainspring: { area: 12, chest: 1, name: "Mainspring", desc: "Powers come back 14% faster.", m: {"cd": 0.14} },
  pocketmidnight: { area: 12, chest: 4, name: "Pocket Midnight", desc: "+9% critical chance.", m: {"crit": 0.09} },
  kronheimsheart: { area: 12, chest: 'boss', name: "Kronheim's Heart", desc: "Powers come back 20% faster, +12% damage.", m: {"cd": 0.2, "dmg": 0.12} },
  luckyticket: { area: 13, chest: 1, name: "Lucky Ticket", desc: "+40% glint.", m: {"glint": 0.4} },
  papercrown: { area: 13, chest: 4, name: "Paper Crown", desc: "+16% health.", m: {"hp": 0.16} },
  grinsmask: { area: 13, chest: 'boss', name: "Grin's Mask", desc: "+22% damage, +6% critical chance.", m: {"dmg": 0.22, "crit": 0.06} },
  foxbell: { area: 14, chest: 1, name: "Fox Bell", desc: "You run 13% faster.", m: {"spd": 0.13} },
  foldedwish: { area: 14, chest: 4, name: "Folded Wish", desc: "+26% XP.", m: {"xp": 0.26} },
  ninthtail: { area: 14, chest: 'boss', name: "Ninth Tail", desc: "Powers hit 26% harder, +20% oil.", m: {"pow": 0.26, "oil": 0.2} },
  raptortooth: { area: 15, chest: 1, name: "Raptor Tooth", desc: "+14% damage.", m: {"dmg": 0.14} },
  hornbackhide: { area: 15, chest: 4, name: "Hornback Hide", desc: "You take 12% less damage.", m: {"guard": 0.12} },
  skarnseye: { area: 15, chest: 'boss', name: "Skarn's Eye", desc: "+26% health, +14% damage.", m: {"hp": 0.26, "dmg": 0.14} },
  royaljelly: { area: 16, chest: 1, name: "Royal Jelly", desc: "+18% health.", m: {"hp": 0.18} },
  ambereye: { area: 16, chest: 4, name: "Amber Eye", desc: "+8% critical chance.", m: {"crit": 0.08} },
  hivecrown: { area: 16, chest: 'boss', name: "Hive Crown", desc: "Your Lanternkin hit 34% harder.", m: {"kin": 0.34} },
  bookmark: { area: 17, chest: 1, name: "Bookmark", desc: "Powers hit 17% harder.", m: {"pow": 0.17} },
  silverink: { area: 17, chest: 4, name: "Silver Ink", desc: "+38% oil.", m: {"oil": 0.38} },
  themissingpage: { area: 17, chest: 'boss', name: "The Missing Page", desc: "+16% damage, power damage and XP.", m: {"dmg": 0.16, "pow": 0.16, "xp": 0.16} },
  mapleseal: { area: 18, chest: 1, name: "Maple Seal", desc: "+11% damage.", m: {"dmg": 0.11} },
  redlantern: { area: 18, chest: 4, name: "Red Lantern", desc: "+20% oil, +8% health.", m: {"oil": 0.2, "hp": 0.08} },
  stagantler: { area: 18, chest: 'boss', name: "Stag Antler", desc: "+20% health, you run 10% faster.", m: {"hp": 0.2, "spd": 0.1} },
  messagebottle: { area: 19, chest: 1, name: "Message Bottle", desc: "+18% XP.", m: {"xp": 0.18} },
  seaglassring: { area: 19, chest: 4, name: "Sea Glass Ring", desc: "You take 9% less damage.", m: {"guard": 0.09} },
  leviathscale: { area: 19, chest: 'boss', name: "Leviath Scale", desc: "You take 15% less damage, +10% damage.", m: {"guard": 0.15, "dmg": 0.1} },
  dreamspore: { area: 20, chest: 1, name: "Dream Spore", desc: "Powers hit 14% harder.", m: {"pow": 0.14} },
  glowjar: { area: 20, chest: 4, name: "Glow Jar", desc: "Your Lanternkin hit 20% harder.", m: {"kin": 0.2} },
  rotheart: { area: 20, chest: 'boss', name: "Rot Heart", desc: "Powers hit 20% harder, each hit heals you a little.", m: {"pow": 0.2, "leech": 0.004} },
  stormbottle: { area: 21, chest: 1, name: "Storm Bottle", desc: "+6% critical chance.", m: {"crit": 0.06} },
  dustgoggles: { area: 21, chest: 4, name: "Dust Goggles", desc: "You run 11% faster.", m: {"spd": 0.11} },
  thundercore: { area: 21, chest: 'boss', name: "Thunder Core", desc: "+18% damage, +7% critical chance.", m: {"dmg": 0.18, "crit": 0.07} },
  royalsignet: { area: 22, chest: 1, name: "Royal Signet", desc: "+30% glint, +8% damage.", m: {"glint": 0.3, "dmg": 0.08} },
  knightsvow: { area: 22, chest: 4, name: "Knight's Vow", desc: "You take 12% less damage.", m: {"guard": 0.12} },
  hollowcrown: { area: 22, chest: 'boss', name: "Hollow Crown", desc: "+20% damage, you take 10% less damage.", m: {"dmg": 0.2, "guard": 0.1} },
  dragontooth: { area: 23, chest: 1, name: "Dragon Tooth", desc: "+15% damage.", m: {"dmg": 0.15} },
  gravemoss: { area: 23, chest: 4, name: "Grave Moss", desc: "+20% health.", m: {"hp": 0.2} },
  morgrathsskull: { area: 23, chest: 'boss', name: "Morgrath's Skull", desc: "+24% damage, +16% health.", m: {"dmg": 0.24, "hp": 0.16} },
  gust: { area: 6, chest: 1, name: "Gust Bell", desc: 'You run 12% faster.', m: {'spd': 0.12} },
  halo: { area: 6, chest: 4, name: "Cloud Halo", desc: '+14% health.', m: {'hp': 0.14} },
  stormheart: { area: 6, chest: 'boss', name: "Storm Heart", desc: '+18% damage, +6% critical chance.', m: {'dmg': 0.18, 'crit': 0.06} },
  link: { area: 7, chest: 1, name: "Broken Link", desc: '+13% damage.', m: {'dmg': 0.13} },
  ashcrown: { area: 7, chest: 4, name: "Ash Crown", desc: 'Powers hit 15% harder.', m: {'pow': 0.15} },
  hellchain: { area: 7, chest: 'boss', name: "King's Chain", desc: '+24% damage, and each hit heals you a little.', m: {'dmg': 0.24, 'leech': 0.004} },
  keycard: { area: 8, chest: 1, name: "Black Keycard", desc: '+35% glint.', m: {'glint': 0.35} },
  serum: { area: 8, chest: 4, name: "Serum Nine", desc: '+18% health.', m: {'hp': 0.18} },
  reactor: { area: 8, chest: 'boss', name: "Omega Reactor", desc: 'Powers come back 22% faster.', m: {'cd': 0.22} },
  shell: { area: 9, chest: 1, name: "Spiral Shell", desc: '+35% oil.', m: {'oil': 0.35} },
  anglerlamp: { area: 9, chest: 4, name: "Angler Lamp", desc: 'Your Lanternkin hit 24% harder.', m: {'kin': 0.24} },
  tideheart: { area: 9, chest: 'boss', name: "Tide Heart", desc: 'You take 18% less damage, +14% health.', m: {'guard': 0.18, 'hp': 0.14} },
  chip: { area: 10, chest: 1, name: "Overclock Chip", desc: '+8% critical chance.', m: {'crit': 0.08} },
  visor: { area: 10, chest: 4, name: "Neon Visor", desc: '+25% XP.', m: {'xp': 0.25} },
  onimask: { area: 10, chest: 'boss', name: "Oni Mask", desc: '+16% damage, you run 12% faster.', m: {'dmg': 0.16, 'spd': 0.12} },
  moondust: { area: 11, chest: 1, name: "Moon Dust", desc: 'You take 12% less damage.', m: {'guard': 0.12} },
  patch: { area: 11, chest: 4, name: "Mission Patch", desc: '+20% XP and glint.', m: {'xp': 0.2, 'glint': 0.2} },
  eatenstar: { area: 11, chest: 'boss', name: "Eaten Star", desc: '+20% damage and power damage, +10% health.', m: {'dmg': 0.2, 'pow': 0.2, 'hp': 0.1} },
  acorn: { area: 0, chest: 1, name: 'Acorn Charm', desc: '+10% health.', m: {'hp': 0.1} },
  thornring: { area: 0, chest: 4, name: 'Thorn Ring', desc: '+7% damage.', m: {'dmg': 0.07} },
  elderheart: { area: 0, chest: 'boss', name: 'Elder Heart', desc: '+22% health, and each hit heals you a little.', m: {'hp': 0.22, 'leech': 0.004} },
  coin: { area: 1, chest: 1, name: 'Drowned Coin', desc: '+30% glint.', m: {'glint': 0.3} },
  candle: { area: 1, chest: 4, name: 'Fen Candle', desc: 'Your Lanternkin hit 18% harder.', m: {'kin': 0.18} },
  hydraeye: { area: 1, chest: 'boss', name: 'Hydra Eye', desc: 'Powers hit 20% harder.', m: {'pow': 0.2} },
  scarab: { area: 2, chest: 1, name: 'Sun Scarab', desc: '+5% critical chance.', m: {'crit': 0.05} },
  hourglass: { area: 2, chest: 4, name: 'Cracked Hourglass', desc: 'Powers come back 12% faster.', m: {'cd': 0.12} },
  wyrmtooth: { area: 2, chest: 'boss', name: 'Wyrm Tooth', desc: '+16% damage, +4% critical chance.', m: {'dmg': 0.16, 'crit': 0.04} },
  wolfpelt: { area: 3, chest: 1, name: 'Stalker Pelt', desc: 'You run 10% faster.', m: {'spd': 0.1} },
  rimeplate: { area: 3, chest: 4, name: 'Rime Plate', desc: 'You take 10% less damage.', m: {'guard': 0.1} },
  kingcrown: { area: 3, chest: 'boss', name: "Hrimgar's Crown", desc: 'You take 16% less damage, +12% health.', m: {'guard': 0.16, 'hp': 0.12} },
  emberflask: { area: 4, chest: 1, name: 'Ember Flask', desc: '+30% oil.', m: {'oil': 0.3} },
  ashseal: { area: 4, chest: 4, name: 'Ash Seal', desc: '+12% damage.', m: {'dmg': 0.12} },
  drakecore: { area: 4, chest: 'boss', name: 'Drake Core', desc: '+20% damage, powers hit 12% harder.', m: {'dmg': 0.2, 'pow': 0.12} },
  feather: { area: 5, chest: 1, name: 'Falling Feather', desc: 'You run 14% faster, +4% critical chance.', m: {'spd': 0.14, 'crit': 0.04} },
  prism: { area: 5, chest: 4, name: 'Prism Lens', desc: '+20% XP and glint.', m: {'xp': 0.2, 'glint': 0.2} },
  starcrown: { area: 5, chest: 'boss', name: 'Star Crown', desc: '+18% damage, health and power damage.', m: {'dmg': 0.18, 'hp': 0.18, 'pow': 0.18} } };
export const rel = (S, k) => { const v = (S.worn || []).reduce((a, id) => a + (RELICS[id]?.m[k] || 0), 0) + arm(S, k) + (modk.m[k] || 0); return k === 'guard' || k === 'cd' ? Math.min(.9, v) : Math.max(-.97, v); };
// ---- armor: four places to wear it, nine sets. Two pieces of a set wake half its power, four wake all of it.
export const SLOTS = { helm: 'Helm', chest: 'Chest', gloves: 'Gloves', boots: 'Boots' };
export const ARMOR = {
  scout: { name: 'Nightrunner', tier: 1, price: 900, rank: 1, color: '#b48aff', m: { spd: .1, crit: .06 }, desc: 'run 10% faster, +6% critical chance' },
  iron: { name: 'Gatebreaker', tier: 2, price: 3600, rank: 2, color: '#8ac4ff', m: { guard: .1, hp: .1 }, desc: '10% less damage taken, +10% health' },
  ember: { name: 'Cinderplate', tier: 3, price: 9000, rank: 3, color: '#ff9a4a', m: { dmg: .16 }, desc: '+16% damage' },
  rime: { name: 'Rimeguard', tier: 4, price: 22000, rank: 4, color: '#bff0ff', m: { pow: .2, guard: .06 }, desc: 'powers hit 20% harder, 6% less damage taken' },
  storm: { name: 'Stormcaller', tier: 5, price: 52000, rank: 5, color: '#ffe28c', m: { cd: .18, spd: .08 }, desc: 'powers return 18% faster, run 8% faster' },
  drake: { name: 'Drakescale', tier: 5, price: 0, rank: 1, color: '#7affa0', m: { hp: .2, dmg: .12 }, desc: '+20% health, +12% damage', from: 'World bosses' },
  star: { name: 'Starweave', tier: 5, price: 0, rank: 1, color: '#e0c8ff', m: { pow: .24, oil: .3, xp: .1 }, desc: 'powers hit 24% harder, +30% oil, +10% XP', from: 'A-Rank and S-Rank gates' },
  blood: { name: 'Bloodgate', tier: 6, price: 0, rank: 1, color: '#ff5a64', m: { dmg: .24, crit: .08, leech: .006 }, desc: '+24% damage, +8% critical chance, every hit heals you', from: 'Red gates' },
  warden: { name: 'Gatewarden', tier: 7, price: 0, rank: 1, color: '#ffe28c', m: { dmg: .2, guard: .14, hp: .2, kin: .25 }, desc: '+20% damage, +20% health, 14% less damage taken, Lanternkin hit 25% harder', from: 'Double gates' } };
const PIECE = { helm: ['pow', .012], chest: ['hp', .03], gloves: ['dmg', .014], boots: ['spd', .008] };
export const armorBonus = (set, slot, l) => { const t = ARMOR[set].tier, k = 1 + l * .12, [s, v] = PIECE[slot]; return { guard: .004 + t * .0035 * k, [s]: v * (1 + t * .45) * k }; };
export const armorCost = (id, l) => Math.floor((140 + ARMOR[id.split('.')[0]].tier ** 2 * 190) * 1.42 ** l);
export const setCount = S => { const n = {}; for (const k in SLOTS) { const s = S.wear?.[k]; if (s) n[s] = (n[s] || 0) + 1; } return n; };
export const fresh = () => { armK = '-'; };
let armK = '', armV = {}; function arm(S, k) { const w = S.wear; if (!w) return 0; const key = Object.keys(SLOTS).map(s => (w[s] || '') + (S.armor[w[s] + '.' + s] || 0)).join(); if (key !== armK) { armK = key; armV = {}; for (const s in SLOTS) if (w[s]) { const b = armorBonus(w[s], s, S.armor[w[s] + '.' + s] || 0); for (const q in b) armV[q] = (armV[q] || 0) + b[q]; } const n = setCount(S); for (const s in n) { const f = n[s] > 3 ? 1 : n[s] > 1 ? .5 : 0; for (const q in ARMOR[s].m) armV[q] = (armV[q] || 0) + ARMOR[s].m[q] * f; } armV.guard = Math.min(.45, armV.guard || 0); } return armV[k] || 0; }
export const stat = m => Object.entries(m).filter(([, v]) => v).map(([k, v]) => `${{ guard: 'damage taken -', hp: 'health +', dmg: 'damage +', pow: 'power damage +', spd: 'speed +' }[k]}${(v * 100).toFixed(v < .1 ? 1 : 0)}%`).join(', ');
// ---- gates: they open anywhere, for a while
export const GRADES = [['E', 1, '#7ae0ff'], ['D', 9, '#5ac0ff'], ['C', 17, '#5a90ff'], ['B', 28, '#7a6aff'], ['A', 40, '#b45aff'], ['S', 54, '#ff8ae0'], ['SS', 78, '#ffd84a'], ['SSS', 112, '#ff7a3a'], ['EX', 155, '#ffffff']].map(([g, level, color]) => ({ g, level, color }));
export const GATELANDS = [['Rootbound Hollow', 'Door1'], ['The Sunken Vault', 'Door2'], ['The Hoarfrost Cellar', 'Door3'], ['The Slag Mines', 'Door4'], ['The Silk Crypt', 'Door5'], ['The Lightless Stair', 'Door6']];
// ---- the Wilds: six areas around the city. ang: direction from the city, 0 is south
const ar = (id, name, ang, level, color, st, foes, boss, mat, weapon, line) => ({ id, name, ang, level, color, st, foes, boss, mat, weapon, line });
export const AREAS = [
  ar('wood', 'The Hollowwood', 0, 5, '#8cff5a', 'thorn', ['Briarback', 'HollowWeaver'], 'Eldergrove', 'Heartwood', 'Eldergrove Cleaver', 'trees older than the city'),
  ar('fen', 'Gloomfen', -1.047, 14, '#5affb8', 'tide', ['FenCroaker', 'Willowisp'], 'MotherMire', 'Fen pearl', 'Mirefang Flail', 'the water remembers every name'),
  ar('sand', 'The Sunscar', 1.047, 24, '#ffb04a', 'dust', ['Dunestinger', 'Bonewalker'], 'Sarrakh', 'Sunglass', 'Wyrmfang Scythe', 'a desert that buried a kingdom'),
  ar('peak', 'The Frostspires', -2.094, 34, '#9ad8ff', 'ice', ['Cragfist', 'Snowstalker'], 'Hrimgar', 'Rimesteel', 'Frostking Axe', 'mountains that hold up the sky'),
  ar('fire', 'The Emberfall', 2.094, 46, '#ff5a24', 'fire', ['MagmaHound', 'AshReaver'], 'Vulkarn', 'Cinderheart', 'Vulkarn Greatblade', 'the mountain is awake'),
  ar('sky', 'The Shattered Sky', 3.1416, 58, '#b48aff', 'star', ['PrismKnight', 'Skyray'], 'Astrael', 'Sky shard', 'Starfall Spear', 'the ground forgot to fall'),
  // through the portals: worlds of their own, always as strong as you are
  ar('aero', 'Cloudreach', 0, 1, '#ffd24a', 'star', ['Galewing', 'Stormsinger'], 'Aurelion', 'Storm feather', 'Stormtalon Glaive', 'islands that never learned to fall'),
  ar('hell', 'The Burning Below', 0, 1, '#ff3a1c', 'fire', ['PitFiend', 'Hellmaw'], 'Malgorath', 'Brimstone', 'Chainbreaker', 'where every lantern goes out'),
  ar('lab', 'Blackglass Labs', 0, 1, '#4affd8', 'glass', ['SubjectNine', 'WardenMech'], 'Omega', 'Power cell', 'Omega Cutter', 'somebody left the tanks open'),
  ar('deep', 'The Drowned Deep', 0, 1, '#3ab8ff', 'tide', ['Razorfin', 'Reefguard'], 'Thalassor', 'Black pearl', 'Tidecaller Trident', 'the sunlight stops here'),
  ar('neon', 'Neonfall', 0, 1, '#ff4ad8', 'glass', ['ChromeRonin', 'GlitchHound'], 'OniZero', 'Neon chip', 'Neon Katana', 'a city that forgot the night'),
  ar('moon', 'The Pale Moon', 0, 1, '#c8d4ff', 'star', ['LostAstronaut', 'Moonstalker'], 'StarEater', 'Moonstone', 'Moonsplitter', 'you can see your home from here'),
  // six more worlds behind the second ring of portals
  ar('clock', 'Tickspire', 0, 1, '#ffc04a', 'glass', ['TinSoldier', 'CogSpider'], 'Kronheim', 'Brass gear', 'Hourhand', 'the city that ran out of time'),
  ar('carn', 'The Hollow Carnival', 0, 1, '#ff6a3a', 'fire', ['Harlequin', 'JackReaper'], 'MaestroGrin', 'Black ticket', 'Laughing Scythe', 'admission is one soul'),
  ar('bloom', 'Thousand Petals', 0, 1, '#ff9ac8', 'dust', ['Foxfire', 'StoneLion'], 'Kagura', 'Spirit petal', 'Petal Odachi', 'every petal is a promise she kept'),
  ar('primal', 'The First Jungle', 0, 1, '#9aff4a', 'thorn', ['Raptor', 'Hornback'], 'Skarn', 'Old claw', 'Skarnbone Maul', 'nothing here ever died out'),
  ar('hive', 'The Hive', 0, 1, '#ffb82a', 'thorn', ['HiveWasp', 'HiveMantis'], 'QueenVexa', 'Amber drop', 'Stingers', 'you can hear it thinking'),
  ar('tome', 'The Endless Library', 0, 1, '#6a9aff', 'glass', ['InkWraith', 'PaperKnight'], 'Unwritten', 'Torn page', 'The Last Word', 'please do not read aloud'),
  // the outer ring of the Wilds
  ar('maple', 'The Red Maples', .5236, 12, '#ff9a3a', 'fire', ['Mapleback', 'Emberfox'], 'Sanguin', 'Red amber', 'Autumn Edge', 'autumn came once and stayed'),
  ar('coast', 'The Glass Coast', -.5236, 20, '#5adcff', 'tide', ['Tidecrab', 'Foamhorn'], 'Leviath', 'Sea glass', 'Riptide Blades', 'the tide brings things back'),
  ar('glow', 'The Glowdeep', -1.5708, 28, '#ff8af0', 'dust', ['Sporecap', 'Glowcroak'], 'Mycelith', 'Glowspore', 'Sporelash', 'breathe slowly, or not at all'),
  ar('canyon', 'Thunder Canyon', 1.5708, 38, '#ffd84a', 'star', ['Stormhound', 'Thunderfist'], 'Volkaris', 'Storm quartz', 'Thunderpike', 'the sky has a grudge here'),
  ar('ruin', 'The Fallen Kingdom', -2.618, 50, '#e8c86a', 'glass', ['FallenKnight', 'Gravewalker'], 'KingHollow', 'Crown gold', 'Kingsbane', 'a throne with nobody left to kneel'),
  ar('bone', 'The Dragon Graveyard', 2.618, 62, '#8affa8', 'star', ['Bonehound', 'Ashwing'], 'Morgrath', 'Dragon bone', 'Bonewyrm Axe', 'they came here to be forgotten')
];
// ---- the high ranks: creatures, kings, doors, weapons, armor, lands, hunts, all from the tables in data2.js
export const eff = t => Object.fromEntries(t.trim().split(/\s+/).filter(Boolean).map(x => { const m = x.match(/^([a-z]+)(.*)$/); return [m[1], +m[2]]; }));
export const variant = (k, name, base, color, o = {}) => { const f = FOES[base]; if (!f) throw new Error('no ' + base); FOES[k] = { ...f, title: name, line: o.line || f.line, hp: f.hp * (o.hp || 1), dmg: f.dmg * (o.dmg || 1), speed: f.speed * (o.speed || 1), size: o.size || 1, base, color, wear: [o.chest || false, o.head || false] }; if (f.h) FOES[k].h = f.h * (o.size || 1); if (o.from && o.from !== base) FOES[k].from = o.from; return k; };
for (const [n, b0, c, , chest, head, hp, dmg, speed, size] of X.CREATURES) variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size });
for (const [n, b0, c, , chest, head, hp, dmg, speed, size, line, from] of X.KINGS) variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size, line: line[0].toLowerCase() + line.slice(1), from });
DOORS.push(...X.DOORS2);
for (const [n, from, a, , , size, , , , power, speed, tier, words] of X.ARMS2) WEAPONS[n] = { power: +power, speed: +speed, range: Math.round(WEAPONS[from].range * Math.max(1, +size.split(',')[1])), rank: 1, price: 0, tier, glow: a, desc: words, base: from };
for (const [id, name, tier, price, rank, , second, , , , , bonus, , words] of [...X.PLATE2, ...PLATE3, ...PLATE4]) ARMOR[id] = { name, tier: +tier, price: +price, rank: +rank, color: second, m: eff(bonus), desc: words };
AREAS.push(...X.LANDS2.map(a => ar(...a)));
for (const [id, name, desc, m] of X.RELICS2) RELICS[id] = { area: -1, name, desc, m: eff(m) };
AREAS.push(...LANDS3.map(l => ar(...l.row)), ar(...SEA), ...WORLDS4.map(l => ar(...l))); export const landOf = id => AREAS.findIndex(a => a.id === id);
export const HUNTS = [...X.HUNTS, ...HUNTS3.map(([n, b0, c, land, ...z]) => [n, b0, c, landOf(land), '', ...z])].map(([name, b0, color, land, , chest, head, reward, words], i) => { const k = 'H' + name.replace(/[^A-Za-z]/g, ''); variant(k, name, b0, color, { chest, head, hp: 1.5, dmg: 1.15, speed: 1.08 }); FOES[k].hunt = i; return { i, id: k, name, land: +land, reward, words: words }; });
STORY.push(q('Reach the rank of Zenith', 'rankis', 7, 140000, 160000), q('Win one quest from an adventure pack', 'pack', 1, 60000, 60000), ...X.DOORS2.flatMap((D2, i) => [...(i === 0 ? [q('Walk through the White Door in the High Court', 'enter', 1, 60000, 60000, 'Door7')] : []), ...(i === 1 ? [q('Win 3 hunts in the Wilds', 'hunt', 3, 150000, 120000)] : []), ...(i === 3 ? [q('Beat a boss of the Far Lands', 'far', 1, 300000, 260000)] : []), q(`Defeat ${FOES[D2.boss].title}`, 'boss', 1, 160000 * (i + 1), 170000 * (i + 1), D2.boss)]));
// halls of the high doors can also open behind a gate
export const HIGHLANDS = X.DOORS2.map(d => [d.place, d.id]);
// ---- what people give you, and who waits in the secret places
export const key = X.key;
for (const [n, from, a, , , size, , , , grow, speed, tier, words] of WEAPONS3) WEAPONS[n] = { power: 90, grow: +grow, speed: +speed, range: Math.round(WEAPONS[from].range * Math.max(1, +size.split(',')[1])), rank: 1, price: 0, tier, glow: a, desc: words, base: from };
for (const [n, b0, c, chest, head, hp, dmg, speed, size] of BACKFOES) variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size });
for (const [n, from, a, , , , grow, speed, tier, words] of [...WEAPONS4, ...WEAPONS5, ...WEAPONS6, ...WEAPONS7]) WEAPONS[n] = { power: 90, grow: +grow, speed: +speed, range: Math.round(WEAPONS[from].range * 1.08), rank: 1, price: 0, tier, glow: a, desc: words, base: from };
for (const [id, name, desc, m] of [...RELICS3, ...RELICS4, ...RELICS5, ...CAVERELICS, ...RELICS8]) RELICS['q' + id] = { area: -1, name, desc, m: eff(m) };
export const SECRETKINGS = KEEP3.map(([n, b0, c, chest, head, hp, dmg, speed, size, line, from]) => variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size, line, from }));
// ---- the Great Sea and the deep caves
for (const [id, land, at, name, desc, m] of [...RELICS6, ...RELICS7]) RELICS[id] = { area: landOf(land), chest: at === 'boss' ? 'boss' : +at, name, desc, m: eff(m) };
for (const [n, b0, c, chest, head, hp, dmg, speed, size] of FOES3) variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size });
for (const [n, b0, c, chest, head, hp, dmg, speed, size, line, rage] of KINGS3) { variant(X.key(n), n, b0, c, { chest, head, hp: +hp, dmg: +dmg, speed: +speed, size: +size, line: line[0].toLowerCase() + line.slice(1) }); FOES[X.key(n)].rage = rage; }
for (const k in GOLD4) variant('Gold' + k, GOLD4[k][1], GOLD4[k][0], '#ffc828', { hp: .55, speed: 1.2, line: 'catch it if you can' });
