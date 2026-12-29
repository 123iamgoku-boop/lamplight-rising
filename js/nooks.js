// Everything hidden: the floors behind the wall, what lives there, the lost tapes, the ducks, the thin spots and the odd things. Tables only.
const rows = t => t.trim().split('\n').map(l => l.split('|').map(s => s.trim()));
// ---- the floors. plan [kind, options]; w f c = which wall, floor and ceiling pattern; cols = wall, wall 2, trim, floor, floor 2, ceiling; lamp colour, brightness, gap; fog colour and thickness
export const LEVELS = {
  yellow: { n: 0, name: 'The Backrooms', line: 'Six hundred million square feet of nothing', plan: ['maze', { loops: .42, rooms: 9 }], h: 15, w: 0, f: 0, c: 0, cols: ['#e6d066', '#bca03c', '#8a7430', '#a08a4a', '#7a6632', '#d8d0a8'], lamp: ['#fff2b0', 1.12, 3], bad: .16, fog: ['#8a7428', .0062], amb: '#544a28', air: 'BA',
    props: [['fold', 9, 'm', 1, 1.2], ['socket', 22, 'w', 1, 0], ['boxes', 7, 'w', 1, 2.6]], foes: ['Carpet Crawler', 'Buzzer'], it: ['tall', 'hunt', 17.5, 'The Hum'], links: ['garage', 'pool'], odd: 'soft', prize: 'w:Tube Light s2', oddline: 'One wall here is not a wall.' },
  garage: { n: 1, name: 'The Parking Floors', line: 'You did not park here', plan: ['open', { clumps: 26, pillar: 4 }], h: 14, w: 3, f: 3, c: 3, cols: ['#7a7c84', '#d8a02c', '#3a3c44', '#4a4c54', '#c8ccd4', '#5a5c64'], lamp: ['#ffd8a0', 1.5, 4], bad: .26, fog: ['#3a3430', .0062], amb: '#3c3c4a', refl: .75, air: 'BB',
    props: [['sedan', 34, 'm', 1, 5.4], ['cone', 26, 'm', 1, .9], ['barrier', 12, 'm', 1, 2.6]], foes: ['Oil Stain', 'Parking Hound'], it: ['lights', 'dash', 40, 'The Headlights'], links: ['office', 'dark'], odd: 'horn', prize: 'w:Stop Sign s2', oddline: 'One car still has its lights on.' },
  pool: { n: 2, name: 'The Poolrooms', line: 'Warm, quiet, and much too clean', plan: ['rooms', { n: 17, lo: 5, hi: 9, wide: 2, pillar: 3 }], h: 19, w: 1, f: 1, c: 1, cols: ['#f0f4ec', '#7ad0d0', '#3aa8b8', '#9ae4e4', '#c8f0ee', '#eef8f6'], lamp: ['#f4fffa', 1.02, 4], bad: 0, fog: ['#5a9ca0', .0032], amb: '#34585e', refl: 1, water: '#18a8b8', air: 'BC',
    props: [['pslide', 5, 'm', 1, 5], ['floaty', 16, 'm', 1, 0], ['ladder', 12, 'w', 1, 0], ['lounger', 10, 'w', 1, 2.6]], foes: ['Pool Crab', 'Lap Swimmer'], it: ['bigduck', 'shy', 25, 'The Big Duck'], links: ['fun', 'mall'], odd: 'drain', prize: 'w:Pool Noodle s2', oddline: 'The water is going somewhere.' },
  fun: { n: 3, name: 'The Fun Rooms', line: 'The party started without you. It never stopped', plan: ['rooms', { n: 20, lo: 4, hi: 7, wide: 1 }], h: 14, w: 2, f: 2, c: 2, cols: ['#ffd84a', '#ff5a8a', '#4ab8ff', '#ff7ab0', '#fff0d0', '#fff4e0'], lamp: ['#fff0d8', .98, 3], bad: .08, fog: ['#8a3a5a', .0055], amb: '#4a343e', air: 'BD',
    props: [['party', 15, 'm', 1, 4], ['balloons', 24, 'm', .8, 1], ['gift', 26, 'w', 1, 1.6], ['bunting', 30, 'c', 1, 0]], foes: ['Party Guest', 'Cake Walker'], it: ['host', 'hunt', 18.5, 'The Host'], links: ['hotel', 'school'], odd: 'pop', prize: 'r:hat s2', oddline: 'Pop every red balloon.' },
  hotel: { n: 4, name: 'The Long Hotel', line: 'Every room is taken. Nobody has checked in', plan: ['halls', { gap: 5, drop: .2, rooms: .22 }], h: 13, w: 4, f: 4, c: 4, cols: ['#8a2430', '#c8944a', '#4a2618', '#8a1c28', '#d8a04a', '#e0cca8'], lamp: ['#ffc888', .98, 3], bad: .1, fog: ['#3a1416', .0078], amb: '#3c2424', air: 'BE',
    props: [['hdoor', 110, 'w', 1, 0], ['sconce', 60, 'w', 1, 0], ['vase', 18, 'w', 1, 1.4], ['cart', 7, 'w', 1, 2.2]], foes: ['Bellhop', 'Dust Sheet'], it: ['service', 'hunt', 18, 'Room Service'], links: ['dark', 'yellow'], odd: 'knock', prize: 'r:key404 s2', oddline: 'Somebody is knocking from inside one of the rooms.' },
  office: { n: 5, name: 'The Empty Office', line: 'Everybody left at five o\'clock. It is always five o\'clock', plan: ['desks', { clumps: 12 }], h: 14, w: 6, f: 6, c: 0, cols: ['#c8ccc4', '#8a9aa8', '#4a525a', '#6a7280', '#5a6270', '#dcdcd4'], lamp: ['#eaf6ff', 1.02, 3], bad: .2, fog: ['#6a747c', .0066], amb: '#40464e', air: 'BA',
    props: [['cubicle', 0, 'i', 1, 0], ['cooler', 9, 'w', 1, 1.6], ['plantp', 16, 'w', 1, 1.6], ['copier', 8, 'w', 1, 2.6]], foes: ['Temp', 'Paper Jam'], it: ['boss', 'hunt', 18, 'The Manager'], links: ['school', 'hotel'], odd: 'code', prize: 'r:badge s2', oddline: 'A locked door wants four numbers. Somebody outside knows them.' },
  dark: { n: 6, name: 'Lights Out', line: 'It can hear you run', plan: ['maze', { loops: .3, rooms: 7 }], h: 14, w: 0, f: 0, c: 3, cols: ['#4a4658', '#34304a', '#1c1a28', '#3a3648', '#2a2638', '#2a2838'], lamp: ['#a8a0ff', .16, 4], bad: .5, fog: ['#06050c', .0105], amb: '#1c1a2c', dark: 1, air: 'BF',
    props: [['fold', 8, 'm', 1, 1.2], ['boxes', 14, 'w', 1, 2.6]], foes: ['Bulb Eater', 'Lost Shoe'], it: ['grin', 'hear', 19, 'The Grin'], links: ['street', 'pool'], odd: 'lamps', prize: 'r:night s2', oddline: 'Six old lamps. Light them all.' },
  mall: { n: 7, name: 'The Closed Mall', line: 'Closing time was years ago. The music is still on', plan: ['mall', {}], h: 21, w: 7, f: 7, c: 0, cols: ['#e8dccc', '#ff6ac0', '#5a4a6a', '#d8ccc0', '#b87a8a', '#d8d0e0'], lamp: ['#ffe8f4', .9, 4], bad: .18, fog: ['#5a3c64', .0054], amb: '#463c54', refl: .9, air: 'BG',
    props: [['mannequin', 26, 'm', 1, 1.2], ['bench', 16, 'm', 1, 2.4], ['plantp', 20, 'm', 1.4, 1.8]], foes: ['Sale Rack', 'Price Tag'], it: ['doll', 'shy', 27, 'The Mannequins', 4], links: ['street', 'fun'], odd: 'fountain', prize: 'w:Wet Floor Sign s2', oddline: 'The fountain is dry, but it still takes coins.' },
  school: { n: 8, name: 'Night School', line: 'The bell never rings', plan: ['halls', { gap: 6, drop: .12, rooms: .6 }], h: 13, w: 8, f: 8, c: 0, cols: ['#d8d4bc', '#3a7a8a', '#5a4a34', '#d8d8cc', '#4a8a7a', '#d0d0c0'], lamp: ['#e8f0d8', .72, 4], bad: .34, fog: ['#28343a', .0078], amb: '#2c3438', refl: .6, air: 'BE',
    props: [['sdesk', 60, 'm', 1, 1.7], ['globe', 6, 'w', .8, 2.2], ['bin', 16, 'w', 1, 1.2]], foes: ['Hall Monitor', 'Pop Quiz'], it: ['teacher', 'hear', 20, 'The Substitute'], links: ['mall', 'office'], odd: 'sum', prize: 'r:pass s2', oddline: 'There is still a question on one of the boards.' },
  street: { n: 9, name: 'The Quiet Street', line: 'All the houses are the same house', plan: ['street', {}], h: 13, w: 9, f: 9, c: -1, cols: ['#c8ccd4', '#8a94a8', '#e8ecf4', '#2c2e36', '#2c4a34', '#101828'], lamp: ['#ffd8a0', 1.7, 6], bad: .1, fog: ['#1c2844', .0044], amb: '#4c5a80', sky: ['#070d20', '#2c3c66'], air: 'BH',
    props: [['slamp', 0, 'l', 1, .8], ['mailbox', 20, 'm', 1, .8], ['sedan', 12, 'm', 1, 5.4], ['roofh', 0, 'h', 1, 0], ['bin', 16, 'm', 1, 1.2]], foes: ['Lawn Ornament', 'Porch Moth'], it: ['neighbor', 'slow', 6.4, 'The Neighbor'], links: ['yellow', 'workshop'], odd: 'bell', prize: 'r:candy s2', oddline: 'One porch light is on.' },
  workshop: { n: 10, name: 'The Room Behind the Game', line: 'You were never supposed to find this', plan: ['one', {}], h: 15, w: 10, f: 10, c: 3, cols: ['#0c1420', '#3affb0', '#1c2c3c', '#0c141c', '#1c4a4a', '#0a0e16'], lamp: ['#a8ffe0', .95, 3], bad: 0, fog: ['#04080e', .005], amb: '#2c4044', refl: .9, air: 'BA', props: [], foes: [], it: null, links: [], odd: 'desk', prize: 'w:Maker\'s Pencil s5 p10', oddline: 'Somebody left the computer on.' },
};
export const ORDER = Object.keys(LEVELS);
// name | made from | colour | chest | head | hp | dmg | speed | size
export const BACKFOES = rows(`
Carpet Crawler|Gloomcap|#e8d45a|||1|1|1.1|.9
Buzzer|HiveWasp|#fff2a0|||.8|1|1.1|.9
Oil Stain|Gulper|#8a94c8|||1.1|1|1|.95
Parking Hound|GlitchHound|#ff9a3a||horns|1|1|1.1|.95
Pool Crab|Tidecrab|#7af0ff|||1|1|1|.9
Lap Swimmer|Razorfin|#3ad8e8|||1|1|1.1|.9
Party Guest|Harlequin|#ff7ac8||crown|1|1|1.1|1
Cake Walker|Sporecap|#ffc0e0|||1.1|1|1|1
Bellhop|TinSoldier|#ff4a4a||crown|1|1|1.1|1
Dust Sheet|InkWraith|#fff0d8|||1|1|1|1
Temp|PaperKnight|#c8e0f0|||1|1|1|1
Paper Jam|GlitchHound|#e8f0ff|spines||1|1|1.1|.9
Bulb Eater|MothDuelist|#a89aff|||1|1|1.1|1
Lost Shoe|Foxfire|#8a7aff|||.9|1|1.2|.8
Sale Rack|ChromeRonin|#ff7ad8|||1.1|1|1|1
Price Tag|CogSpider|#ffe05a|||1|1|1.1|.9
Hall Monitor|CogSpider|#7ae06a||horns|1.1|1|1|1
Pop Quiz|InkWraith|#9affc0|||1|1|1.1|1
Lawn Ornament|JackReaper|#ff9a3a|||1.1|1|1|1
Porch Moth|MothDuelist|#ffd88a|||1|1|1.1|.9`);
// name | fights like | glow | trait | art style | art | grow | speed | where | words   (the shapes are in forge6.js)
export const WEAPONS4 = rows(`
Tube Light|Crimson Fang|#fff6b0|shock|cuts|Lights On|1.16|.3|The Backrooms|It still hums. It still hates you.
Stop Sign|Dawnhalberd|#ff4a3a|crush|giant|Full Stop|1.17|.4|The Parking Floors|Nobody has ever obeyed it faster.
Pool Noodle|Gatekey Greatsword|#5affc8|keen|wave|Cannonball|1.18|.42|The Poolrooms|Soft. Bendy. Somehow the worst thing in the building.
Wet Floor Sign|Anchor Maul|#ffe23a|chill|quake|Caution|1.2|.48|The Closed Mall|You were warned.
Maker's Pencil|Starfall Spear|#5affb8|keen|lance|Draw the Line|1.24|.34|The Room Behind the Game|Everything here was drawn with it. Even you.
Honk|Skarnbone Maul|#ffd83a|crush|rain|Fifty Ducks|1.24|.46|Every rubber duck|HONK.`);
export const RELICS4 = rows(`
hat|Party Hat|+14% XP. It is still a party.|xp.14
key404|Key to Room 404|+18% glint. The room is not there.|glint.18
badge|Employee Badge|+10% damage. Please wear it at all times.|dmg.1
night|Night Light|6% less damage taken, +8% health.|guard.06 hp.08
pass|Hall Pass|You run 10% faster.|spd.1
candy|Full Size Candy Bar|+14% health.|hp.14
player|Tape Player|+9% critical chance. It plays by itself.|crit.09
thread|Loose Thread|+12% damage, you run 5% faster. Do not pull it.|dmg.12 spd.05
squeak|Squeaky|+25% oil refill. Squeak.|oil.25
golduck|The Golden Duck|+20% glint, +6% critical chance.|glint.2 crit.06
fork|Tuning Fork|Powers recharge 12% faster.|cd.12
moth|Moth Dust|+12% critical chance. Bought after dark.|crit.12`);
// two lost tapes on every floor, left by somebody who came before you
export const TAPES = {
  yellow: ['My name is Ansel Vane. Lamplighter, second lamp. I leaned on a wall. The wall was not in on it.', 'If the lights buzz, you are fine. If the lights stop buzzing, walk away. If the buzzing starts to walk, run.'],
  garage: ['I found a car that looks like mine. Same scratch on the door. I have never owned a car.', 'The Headlights only turn at walls. Stand beside a pillar, not in front of it. I learned this in the wrong order.'],
  pool: ['The water is exactly as warm as I am. I stopped being able to feel my feet, and it was nice, and that is when I left.', 'It only moves when you are not looking at it. Do not blink at the duck.'],
  fun: ['There is a cake with my name on it. The candles are lit. The number of candles is right.', 'The Host asked me to stay. I said I had a lamp to light. It has been smiling at me ever since.'],
  hotel: ['I checked in to every room on this floor. Every bed was still warm.', 'Room 404. You will hear it before you see it. Knock back. It is only polite.'],
  office: ['There was a memo about me. It said I was doing well. It was dated tomorrow.', 'The locked door takes four numbers. I rang them up to a telephone in the Gloomfen, in case I forgot. I forgot.'],
  dark: ['Stand still. It cannot see. It has never been able to see. It just listens, and it is a very good listener.', 'There are six lamps down here. I lit five. If you are reading this, please do the last one.'],
  mall: ['The music is a song I know, played one note too slow. I threw a coin in the fountain and heard it land yesterday.', 'I counted the mannequins. Then I tied my shoe. Then I counted the mannequins.'],
  school: ['Somebody wrote my name on the board, under the word LATE.', 'Do not run in the hall. That is not a rule. That is advice.'],
  street: ['He waves. He walks. He never runs. He has never once needed to.', 'One house has its porch light on. I rang the bell. A small voice said, you are a little old for this, and gave me chocolate.'],
  workshop: ['So this is where it all comes from. A desk. A lamp. A cup of something cold.', 'I could go home from here. The door is right there. But somebody has to leave the tapes. Light the next one for me. Ansel.'],
};
// thin spots: id | where (hub, a land number) | near what | how far | leads to | what the Almanac says
export const THIN = rows(`
well|hub|edge|0|yellow|In the city, at the edge of the light, a piece of floor cannot make up its mind.
bench|hub|mid|0|garage|In the city, somewhere between two doors, the ground hums like a lamp.
stair|hub|edge|0|hotel|In the city, far from the great lamp, there is carpet where there should be stone.
court|0|court|46|street|In the High Court, one step sounds like a porch.
wood|0|post|70|yellow|Near the camp in the Hollowwood, some of the grass is wallpaper.
fen|1|post|72|pool|Near the camp in Gloomfen, one puddle is too clean.
sand|2|post|78|pool|Near the camp in the Sunscar, the sand smells of chlorine.
peak|3|post|72|dark|Near the camp in the Frostspires, there is a shadow with nothing making it.
fire|4|post|74|garage|Near the camp in the Emberfall, you can hear a car alarm.
sky|5|post|70|dark|Near the camp in the Shattered Sky, one patch of ground is missing its stars.
maple|18|post|74|school|Near the camp in the Red Maples, the leaves have been raked into a perfect square.
coast|19|post|76|pool|Near the camp on the Glass Coast, the tide stops at a tiled edge.
canyon|21|post|76|office|Near the camp in Thunder Canyon, somebody is typing.
ruin|22|post|74|hotel|Near the camp in the Fallen Kingdom, a small bell rings for service.
lab|8|start|30|office|In Blackglass Labs, one square of floor is still on its lunch break.
neon|10|start|34|mall|In Neonfall, a piece of the street is having a sale.
carn|13|start|34|fun|In the Hollow Carnival, there is confetti that was not thrown.
tome|17|start|30|school|In the Endless Library, one floor board is a desk.
moon|11|start|36|street|On the Pale Moon, somebody has mown a lawn.
toybox|47|start|38|school|In the Toybox, one square of the blanket has homework on it.
dream|49|start|40|pool|In the Long Dream, one cloud is wet.
hallow|52|start|40|hotel|In Lantern Eve, there is a door mat, and no door.`);
// odd things that are not behind a wall
export const ODD = rows(`
bell|Ring the Great Lamp|Strike the great lamp in the middle of the city twelve times.|g40 s2
laps|Dizzy|Run five times around the great lamp without stopping.|g30 s1 T3
still|The Eleventh Door|Stand still in the very middle of the High Court.|g60 s3
phone|Wrong Number|A telephone is ringing in the Gloomfen.|g30 s1
night|The Moth Seller|Somebody waits on the road south of the city, but only after nine at night.|r:moth
edge|The End of the World|Keep walking until there is no more map.|g120 s3
tiny|Somebody Small|There is a very small door in the Hollowwood.|g50 T2 O2 s1
stones|Four Singing Stones|Four stones in the Red Maples want to teach you a tune.|r:fork s2`);
export const DUCKLAND = [...Array(6).fill('hub'), 'court', 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, ...ORDER, 45, 46, 47, 48, 49, 50, 51, 52];
export const DUCKPAY = [[5, 's3', '3 sparks'], [10, 'r:squeak', 'Squeaky, a relic'], [20, 'g150 p6', 'glint and 6 stat points'], [30, 's8', '8 sparks'], [40, 'r:golduck', 'The Golden Duck, a relic'], [50, 'w:Honk', 'Honk, a weapon'], [58, 's10 k2', '10 sparks and 2 power points']];
