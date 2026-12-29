// Everyone who lives in the world of Lamplight Rising: name | build | what they do all day | what they say, one line per meeting.
import { PEOPLE4 } from './data4.js';
const rows = t => t.trim().split('\n').map(l => { const [name, build, job, ...say] = l.split('|'); return { name, build, job, say }; });
// builds: worker, robe, coat, dress, guard, elder, kid, scholar. The city: x and z of home, how far they roam, then the same.
export const CITY = `
Juno|0,66|worker|sweep|I have swept this square every day for nine years. The leaves are winning.|If you see who keeps dropping feathers, tell them I am looking.
Fenwick|-24,88|elder|read|This book says the seventh door eats people. It does not say which people.|Sit a while. The doors will still be there. That is the problem with them.
Mags|76,-22|dress|chat|Did you hear? Somebody walked into the Drowned Keep in dress shoes.|I am not a gossip. I am a newspaper with better hair.
Tobb|80,-17|worker|chat|She talks, I nod. Thirty years, never lost an argument.|My cousin went to the High Court. Came back quieter. An improvement.
Kip|34,30|kid|play|You can't catch me! Nobody can catch me! Posy can catch me.|When I grow up I'm going to have wings like that.
Posy|30,36|kid|play|Tag. You're it. You have to be it now, that's the law.|Kip cries when he loses. Don't tell him I told you.
Captain Holt|0,-88|guard|patrol|Move along. Or don't. It is a free city, and I am tired.|Three of my guards went through that door. Two came back. We do not talk about which two.
Amarant|-60,-46|robe|light|Every lamp in this square has a name. That one is Gerald.|I light them at dusk, and they go out at dawn. It is a good job. It never ends.
Ruka|-84,40|coat|train|Watch my feet, not the sword. No, my feet.|You make it look easy. I hate that about you.
Bastian|42,72|coat|lute|I am writing a song about you. What rhymes with "covered in monster"?|Tips are welcome. So is applause. So is silence, honestly.
Mira|50,66|dress|dance|If the music stops, the door opens. That is what my grandmother said, so I keep dancing.|Come on. One step. You fight giants, you can manage one step.
Dorran|-70,34|worker|hammer|Brannoch makes the swords. I make the nails. Guess who gets the statues.|Heavy? This is light. Yesterday was heavy.
Nib|-20,76|worker|shop|Fresh bread, warm tonic, slightly haunted apples. Half price on the apples.|For you? Same price as everybody. But I will smile.
Vesna|-62,84|scholar|fortune|I see a great beast in your future. I see one in everybody's future. Look around.|The cards say you should tip.
Pip|60,-60|kid|gawk|That door hums at night. I hum back.|I counted all the doors. Then I counted again and there were more.
Harrow|96,2|guard|guard|Nothing gets past me. Well. Nothing slow.|I used to climb the Long Stair. Then I met my knees.
Ilse|-98,-6|dress|water|These flowers only open for lamplight. Fussy little things.|Mind the roots. They bite when they are young.
Petra|-13,101|dress|shop|Flowers! They wilt when a door opens, so they are also an alarm.|Take a red one. Red means you are coming back.
Gus|20,103|worker|sit|I guard this bench. From other people. Who might sit on it.|My feet have opinions about today.
Lark|-36,58|kid|juggle|Watch this! Watch this! No, watch THIS one!|I dropped it on purpose. That's part of the trick.
Rosco|-6,112|guard|guard|South gate. Out is easy. In is easier. Coming back in one piece is the hard bit.|If it chases you, bring it to me. If it is very big, do not.
Nana Bea|40,-44|elder|water|I planted this the day the first door opened. It has seen everything.|You are too thin. Both you and that ghost behind you.
Silas|64,18|robe|pray|One for every lamplighter who went in. I run out of candles before I run out of names.|I lit one for you. Then I saw you fight and blew it out. No need.
Wick|-14,-48|worker|chop|Somebody has to feed the braziers. They are always hungry.|Three logs for the poor, two for the rich, one for me.
Old Corrin|22,-62|elder|feed|Shh. The crows are telling me about tomorrow.|They liked you. They do not like anybody.
`.trim().split('\n').map(l => { const [name, at, build, job, ...say] = l.split('|'); return { name, at: at.split(',').map(Number), build, job, say }; });
export const COURT = rows(`
Sir Edric|guard|guard|Zenith rank and up. I do not make the rules. I just stand very still near them.|You came back out. Good. The paperwork is terrible otherwise.
Dame Orla|guard|patrol|Ten doors. I have heard something knock from the inside of eight.|Do not lean on the First Door. It is warm for a reason.
Archivist Penn|scholar|read|Each door was built by whoever survived the one before it.|I have catalogued every scream. Alphabetically.
Weary Tomas|coat|sit|I got to the second room. The second room! Then a deer threw a tree at me.|One more minute. Then I go back in. One more minute.
`);
export const PLAZA = rows(`
Zubair|worker|shop|Just in from the Hive! Honey, wax, and only a few bees.|Everything here fell out of a portal. Finders, sellers.
Lennox|coat|look|Twelve portals. I flipped a coin. It fell into one.|The third one smells like rain. The fourth one smells like toast.
Professor Imre|scholar|read|The portals are not doors, you understand. They are questions.|I threw a boot into this one. It came back polished.
Dottie|kid|gawk|A moon man waved at me! I waved back with both hands.|Mum says don't touch the portals. She didn't say don't lick them.
`);
// three neighbours for every camp out in the lands, and for the landing of every world behind a portal
export const LANDS = Object.fromEntries(Object.entries({
  0: `Bram|worker|chop|I only take the dead ones. The live ones take it personally.|Trees older than the city. Ruder, too.
Wilda|dress|gather|Red cap, eat it. Red cap that blinks, run.|The mushrooms are good this year. Suspiciously good.
Fitch|kid|gawk|There's a bear in there bigger than our house! I named her Button.|I can whistle like an owl. The owls hate it.`,
  1: `Morwen|robe|fish|You do not catch fish here. You negotiate.|The lights in the fen are not lamps. Do not follow them. Do not wave.
Gil|worker|dig|Peat, mostly. Sometimes a boot. Once, a person. He was fine.|The mud remembers every name. Mine is spelled wrong.
Nessa|dress|gather|These reeds make a fine basket and a terrible boat.|If something green says hello, say hello back. Quickly.`,
  2: `Idris|coat|look|I am mapping the dunes. They moved again. I am starting over.|The sand is only a blanket. Something is asleep under it.
Samira|dress|water|One bucket a day. Half for me, half for the cactus. It is the better listener.|Walk at dusk. At noon even the shadows burn.
Haroun|worker|dig|There is a palace down there. I have found the roof. Twice.|Bones, bones, a spoon, more bones.`,
  3: `Sigrun|guard|guard|If the mountain sneezes, lie down flat.|My beard froze. I do not have a beard. Long story.
Aksel|worker|chop|Firewood. The only thing up here that loves you back.|Cold? This is the warm side.
Tuva|kid|play|I made a snowman and it left!|Snowball. Behind you. Made you look.`,
  4: `Ashka|worker|hammer|The lava does half the work. The other half is running.|I forge at the edge so the mountain can watch. It likes that.
Rook|coat|look|She smokes when she is thinking. The mountain. She has been thinking all week.|My boots melted. I am standing in what is left of my boots.
Pella|scholar|read|The last page of this says "too hot to write". Coward.|Everything here is either on fire or was.`,
  5: `Caelis|robe|pray|The ground forgot to fall. I am trying not to remind it.|Every star that lands here is somebody's wish. Step around them.
Juniper|coat|look|I dropped a sandwich off the edge in spring. I am still waiting to hear it land.|Do not look down. There is no down.
Orrin|scholar|read|By my maths, you and I are upside down.|I count the pieces every night. There is one more each time.`,
  18: `Hollis|worker|sweep|I sweep the leaves. More fall. That is what we call a career.|It has been autumn for eleven years. My coat bill is wonderful.
Marnie|dress|gather|Chestnuts! Do you want chestnuts? Please take the chestnuts.|The red stag walked by last night. Every leaf held its breath.
Teo|kid|play|I jumped in that pile and came out over THERE.|Bet I can climb higher than you. Bet you a chestnut.`,
  19: `Barnaby|worker|fish|He was this big. No. Bigger. My arms are short.|The tide brings things back. Mostly socks.
Coraline|dress|gather|Blue glass for luck, green glass for love, red glass for run.|Every shell has the sea in it. This one has an opinion.
Finch|kid|gawk|The crabs have swords! Why do the crabs have swords?|I put a letter in a bottle. The bottle came back with a reply.`,
  20: `Liri|robe|dance|If you stand still, the mushrooms think you are one of them. So I do not stand still.|Breathe slowly. Or in time with me.
Odo|worker|dig|These glow for a week after you pick them. So do I.|I came for one night. What year is it?
Sable|scholar|read|The whole forest is one thought. I think it is about soup.|It dreams of you now. Sorry.`,
  21: `Rhett|coat|look|The sky here holds grudges. I owe it money.|Count from the flash. If you do not reach one, that was you.
Dusty|worker|hammer|Lightning rods! Get your lightning rods! I sell a lot of them, once.|Struck four times. You get used to the taste.
Clementine|dress|water|My hat has blown to the coast. Twice. It walked back.|The dogs out here bark before the thunder does.`,
  22: `Old Percival|elder|pray|I was the king's cook. He liked his soup hot and his enemies hotter.|Long live the king. He took it very literally.
Rosalind|guard|patrol|Somebody should keep the wall. So I keep it. There is one wall left.|They still march at midnight. I nod. They nod back.
Wat|worker|dig|I am not robbing graves. I am returning things early.|Found a crown. It was cold and it whispered, so I put it back.`,
  23: `Ysolde|robe|pray|They came here to be forgotten. I am the one who remembers.|Walk softly. Some of these bones are only resting.
Grub|worker|dig|One tooth pays for a house. I have a tooth and no house. Long story.|The big one moved in the night. I moved further.
Tansel|kid|gawk|That's a rib! That's ALL a rib!|I sleep in the eye socket. It's cosy. Good view.`,
  24: `Mirelle|dress|dance|The other me is a better dancer. Look down. See? Better.|Do not wave at your reflection. It starts to expect it.
Salt Tam|worker|sweep|I sweep the sky. Somebody has to.|One day I swept up a cloud. Kept it. It is in the tent.
Quen|scholar|read|This page is written backwards. It is the right way round down there.|Two suns. One is a lie. I forget which.`,
  25: `Varga|guard|guard|He burned the capital to keep warm. I was a corporal. I was very warm.|The crown is still up there. So is the head.
Cinna|dress|water|One green shoot. In all of this. I would fight a dragon for it.|Everything grows back. It just takes its time about it.
Brokk|worker|hammer|Black glass makes the sharpest knife. Also the shortest.|My anvil was already hot. That is the only good thing I will say.`,
  26: `Jin|robe|pray|The stones here grow a finger's width a year. I have been watching. It is thrilling.|Even my shadow has moss on it.
Tavi|kid|play|I ride the big green heads! They don't mind! One smiled!|There's a mantis that lets me win.
Lotus|dress|gather|This leaf cures fever. This one causes it. They look the same. Good luck.|The vines hold hands at night. I find it sweet. Mostly.`,
  27: `Whisper Ann|robe|light|Shh.|Shhhh. ...Hello.
Nod|worker|sleep|Five more minutes.|I have not slept in a year. This is just my face.
Vesper Lee|scholar|look|I have seen it once. It was behind me at the time.|Speak softly. It collects voices. It has my brother's.`,
  28: `Prisma|dress|gather|Mind the edges. Everything here is an edge.|I collect the pieces. One day I will find a corner.
Jolt|worker|dig|If it hums, do not hit it. If it stops humming, run.|The sky fell right there. Missed my tent by a tent.
Kestrel|coat|look|Up there, that hole? That is where the pink comes from.|I was here when it broke. It sounded like a plate and a prayer.`,
  29: `Appleby|worker|gather|Pick one. Just one. She counts.|A star apple a day keeps the dark away. Two and you glow for a week.
Lumi|kid|play|I ate the seeds and now my hiccups sparkle.|Grandpa planted that one. It fell on him first, then he planted it.
Seren|robe|water|They need singing more than water. I do both. The singing is worse.|Somebody planted these. I keep the rows straight in case they come back.`,
  30: `Doric|worker|hammer|Step four thousand and nine. Loose again.|Nobody has found the top. I just fix the bit I can see.
Lady Ione|dress|look|I set off for the top at twenty. I am seventy-one. Lovely day for it.|The gold is real. The rest is a matter of opinion.
Marcus|guard|guard|Halt. Name. Reason for climbing. Emotional state.|Everyone goes up. I have never once seen anyone come down the same.`,
  31: `Marlo|worker|fish|The sea left. The fish did not get the message.|I cast into the light. Something casts back.
Anemone|dress|dance|When she breathes in, dance left. When she breathes out, dance fast.|The coral sings at low tide. It is always low tide.
Tidekeeper Oz|elder|light|I light the reef. The reef lights me. We take turns.|She was here before the water. She will be here after us.`,
  6: `Skye|coat|look|First rule: do not step off. That is the only rule. You would be amazed.|The big bird is the weather. Be polite to the weather.
Gale|worker|sweep|I sweep the clouds off the path. The path is a cloud. I have questions.|Left foot. Right foot. Do not think about the middle.
Wren|kid|play|I can jump that. I can. I'm going to. Tomorrow.|If you spit, it rains on somebody!`,
  7: `Ember Jack|worker|hammer|These chains do not break. I would know. I made them. I am sorry.|It is not the heat. It is the company.
Sister Cinder|robe|pray|I came down here to save souls. So far they have saved me a seat.|One lamp still burns down here. You brought it.
Tork|guard|guard|I used to be a demon. Now I work the door. Better hours.|Do not tell the King you saw me smile.`,
  8: `Doctor Vance|scholar|read|Tank nine was empty when I got here. That is what I will be telling everyone.|Do not press the red one. Do not press the green one. Lean on nothing.
Unit Seven|guard|patrol|GREETING. PLEASE STATE YOUR. PLEASE STATE YOUR. Hello.|I AM NOT LONELY. PLEASE COME BACK.
Mop|worker|sweep|Everybody asks what made this mess. Nobody asks who cleans it.|It was green yesterday. I preferred green.`,
  9: `Pearl|dress|dance|Up is wherever the bubbles go. I follow the bubbles.|The big one sleeps under the sand. We tiptoe. With eight feet, he does not.
Finn|worker|fish|Fishing down here is mostly introductions.|I have not been dry since the spring.
Captain Brine|elder|look|My ship is over there. And over there. And a bit over there.|A captain goes down with his ship. Nobody said for how long.`,
  10: `Vix|coat|dance|This beat has been playing for six years. Nobody knows who has the remote.|Neon does not lie. It flickers, but it does not lie.
Zero-One|guard|patrol|Citizen. Your wings are parked illegally.|The Oni ate my badge. I still have the voice.
Noodle|worker|shop|Extra spicy, extra glow. Do not eat it after midnight. It is always midnight.|Best stall in the city. The other stall exploded.`,
  11: `Buzz Harlan|coat|look|You can see home from here. I put my thumb over it when I miss it.|One small step. Then a big one. Then I floated off for an hour.
Selene|robe|pray|There used to be more stars. I keep a list.|It ate the bright ones first. Stay a little dim.
Rover|worker|dig|Cheese? No. I have checked. Extensively.|I dig a hole, and it forgets to be a hole.`,
  12: `Tilly Tock|worker|hammer|It is always one minute to midnight. I am never late and never early. It is awful.|Wind it left. Your other left.
Gearhart|scholar|read|I had a theory about time. I will have it again in a moment.|You were here before. You will be here before again.
Minnie|kid|play|Tick! Now you say tock. You HAVE to say tock.|I'm eight. I've been eight for ages.`,
  13: `Jolly Rafe|coat|juggle|Step up, step up! Do not step back. He notices if you step back.|Seven balls. Used to be eight. We do not ask.
Bettina|dress|dance|The show ends when he claps. He has never clapped.|Smile. Wider. There. Now he will leave you alone.
Crumbs|worker|sweep|Popcorn, confetti, teeth. Every night. In that order.|I found the exit once. It had a ticket booth.`,
  14: `Hana|dress|gather|Each petal is a promise. This one is mine. I promised to be on time.|If a fox bows to you, bow lower.
Master Ito|elder|pray|I have sat here one hundred years. My leg is asleep.|Fight like the petal: fall beautifully, and land where you like.
Kiko|kid|play|I saw nine tails! I counted twice! One was winking!|The stone lions blink if you pretend not to look.`,
  15: `Ugg|worker|chop|Ugg chop tree. Tree chop back.|Big king that way. Ugg go other way.
Mother Fern|dress|gather|Eat the blue ones. The red ones eat you.|My grandmother rode a raptor to market. I walk. I like my legs.
Dax|coat|look|I came to study them. Now I believe I am being studied.|Stand still. They see movement. And colour. And fear. Actually, run.`,
  16: `Beatrix|worker|gather|Move slowly, hum a little, and never, ever wear yellow.|They let me stay because I dance well. It is how they give directions.
Drone Bob|guard|patrol|Bzz. Sorry. Hello. Bzz.|I was promoted to Bee. My mother is very proud.
Clover|kid|play|I have a pet larva! Her name is Princess and she's going to be HUGE.|Honey for breakfast, honey for lunch, honey for my hair by accident.`,
  17: `Quillon|scholar|read|Please do not read aloud. The last one is still climbing the shelves.|I am looking for the end of this book. I have been told I am in it.
Margin|kid|gawk|I folded a paper knight and he saluted!|Someone drew a moustache on the villain. It was me. He's furious.
Miss Index|dress|sweep|That book is nine hundred years overdue. You owe us a small kingdom.|Fiction is on the left. The things that escaped from fiction are everywhere.`, ...PEOPLE4 }).map(([k, t]) => [k, rows(t)]));
// the new keepers of the Far Lands camps: name, colour, first meeting, with work, when it is done
export const KEEPERS = {
  24: ['Isaura', '#dce8ff', 'You walked here across the sky. Most people walk around. I like you already.', 'I have work, if you do not mind your own reflection watching.', 'Done? The other you looked tired. You look fine.'],
  25: ['Gorran', '#ff9a5a', 'Sit by my fire. It is the only one out here that asks first.', 'The old empire left soldiers behind. I left it too. Help me with them?', 'That is how the ash settles. One at a time. Thank you.'],
  26: ['Mei-Lin', '#5affb0', 'Mind the vine. It is asleep. So is the rock. So was I.', 'The jade is waking up angry. I could use somebody loud.', 'Listen. Quiet again. That was you.'],
  27: ['Hesper', '#b88aff', 'Speak low. Sit close. The fire is the only thing here that is allowed to talk.', 'It has been collecting again. I need somebody it has not heard yet.', 'You came back with your own voice. That is rarer than you think.'],
  28: ['Tamsin Rift', '#ff8ae8', 'Ha! A whole person! Everything else around here comes in pieces.', 'The sky keeps dropping things. Some of them bite. Interested?', 'In one piece, too. Look at you. Very old fashioned.'],
  29: ['Old Bramley', '#a8c8ff', 'Welcome to the orchard. Do not shake the trees. The trees shake back.', 'Something is in my rows, and it is not after the fruit.', 'Here. This one fell by itself. That means it is for you.'],
  30: ['Celestine', '#ffe8c0', 'You have climbed nine hundred steps to reach me. Only the rest to go.', 'The stairs are guarded, and the guards have forgotten why. Remind them?', 'Well climbed. Well fought. The top is still up there, you know.'],
  31: ['Nerissa', '#6affee', 'The tide went out one night and forgot to come home. We light candles for it.', 'The reef is restless. When it is restless, it grows teeth.', 'Feel that? She is breathing slowly again. She knows it was you.'] };
export const PEDDLERS = ['Marguerite', 'Osric', 'Tilda Vane', 'Rasmus', 'Old Hob', 'Yara', 'Benedikt', 'Sunniva', 'Caspar', 'Ottoline', 'Bo Tanner', 'Ingrid', 'Lazlo', 'Prudence', 'Ezra Finch', 'Nadja', 'Wilhelm', 'Saffi', 'Cuthbert', 'Dagny'];
export const PEDDLE = ['Long road, light feet, heavy pack. Need anything?', 'I sell tonics, oil and bad advice. The advice is free.', 'I have walked every road here. This one is my favourite. I say that on all of them.', 'She carries the pack, I carry the conversation.', 'Something big went over that hill. I went around it.'];
// things people call out as you pass
export const BARKS = { any: ['Evening.', 'Nice night for it.', 'Mind how you go.', 'Is that thing on fire?', 'Look who it is.', 'Lamplighter!', 'Keep that lamp up.', 'You look tired.', 'Good hunting.', 'Watch the edges.'], army: ['Are those... with you?', 'Your friend is staring at me.', 'Does it bite?', 'I want one.'], high: ['It is really you.', 'Make way, make way!', 'My mother has your picture.', 'So bright! Mind my eyes.'], mid: ['Heard about you.', 'They talk about you at the well.', 'You have come a long way.'], kid: ['Whoa!', 'Can I hold it?', 'Do a spin!', 'You\'re so tall!', 'Pew pew!'], hit: ['Hey! Careful!', 'Not near the hats!', 'Some of us are fragile!', 'Easy with that!'], flee: ['Run!', 'Behind the tent!', 'You take that one!', 'Not again!'], won: ['Is it over?', 'You did it!', 'Did you SEE that?', 'Drinks are on you!'], rain: ['There goes my hat.'], keep: ['This way!', 'Come on!', 'Keep up!', 'Over here!'] };
import { VILLAGERS } from './nooks2.js';
import { VILLAGERS3 } from './data3.js';
export const VILLAGE = [...VILLAGERS, ...VILLAGERS3].map(([name, build, job, ...say]) => ({ name, build, job, say }));
