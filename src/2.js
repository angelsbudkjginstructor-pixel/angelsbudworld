/* =====================================================================
   ANGELS BUD WORLD  v22.1   (Prepared by Hafifi-115 KJG, Angels Bud Academy)
   ---------------------------------------------------------------------
   CHANGE LOG
   v1.0  First version: small 3D hub, quiz gates, 3 mini-games, teacher room.
   v2.0  Bigger world, 5 mini-games, 3 grade bands, teacher tools.
   v3.0  Rebuilt. Students now PLAY the answer (run, jump, battle):
         - new graphics: floating islands, shadows, new avatars, particles, music
         - Sky Tower (obby), Brain Run (runner), Boss Raid (whole class),
           Garden (plants), Egg Island (12 pets + 1 boss pet), Arcade
         - quests with a guide arrow, combo bonus, calm mode
   v4.0  Adventure update: Lost Temple (5 rooms, 8 treasures to collect),
         4 rides, 6 hidden chests a day, surprise events.
   v5.0  Boss ladder: 5 bosses that unlock one by one, new attacks, shields,
         power-ups, 4 new boss pets. The teacher picks the class boss.
   v6.0  Big update: 10 bosses, Normal/Hard/Nightmare, Gear shop (blasters,
         armour), 2 new eggs, more hats, trails and rides, bigger prizes,
         daily gift, "What's new" window and automatic update button.
         For the next update: change CFG.version, NEWS and version.json.
   v7.0  Boss final powers: cutscene + quick question. Every boss has its own
         special trait. Class bosses get stronger with more students.
         Coins rebalanced: pet bonus max +300% (CFG.petCap), plants must be
         watered (answered) once, repeat boss prizes are 40%.
   v8.0  Boss potions, My Home (own island with 4 houses and 30 items) and
         holiday items sold by date (New Year, CNY, Raya, Merdeka, Deepavali).
         EVERY YEAR: update the dates in SEASONS (section 15H).
   v9.0  Christmas: 2 hats, Snow Buddy pet, tree for My Home, snow in town.
   v10.0 Play together: class race, visiting homes, dances, football,
         snowballs, hide and seek. The teacher can switch play tools off.
   v10.1 Two links: the student link has no teacher button. The teacher
         link ends with ?teacher and asks for a PIN.
   v10.2 Boss fight sounds: a voice for every boss, a sound for every attack.
         The teacher can set student sound to all, quiet or silent.
   v10.3 Easy look: move the mouse to look around (can be switched off).
   v10.4 Students go back to the class by themselves after a lost
         connection. A sign shows Class / Reconnecting / Playing alone.
   v10.5 Easy look removed. Hold click and drag to look around, as before.
   v10.6 Control line: the teacher can pause or close the game of students
         who play alone on any Wi-Fi, and pause one student.
         Left and right arrow keys turn the view, and mouse drag is calmer.
   v10.7 Click to look: one click locks the mouse, Esc frees it.
   v11.0 Homes: walk inside, 8 house types, 32 new things, walls and floors,
         item upgrades, daily gift, friends live next door. Pets: 2 new eggs,
         a power for every pet and 7 mythical pets that must be earned.
   v11.1 Many more questions (more.js): 51 kinds of math, hundreds of new
         English, Bahasa Malaysia, Science and Sejarah questions.
   v12.0 Play anywhere: tap to walk, take my progress home (link or QR,
         qr.js), break timer, practise my mistakes. The teacher can invite
         students who play alone and remove someone from the room.
   v13.0 Story Chapter 1 and the Fog Castle (story.js), Falling Floor (story.js),
         five new arcade games (mini.js), a power button for every pet and a
         real function for hats, trails, rides, blasters, armour and home
         things (skills.js: change the tables HP, TP, RP, AP, SK and HF there).
   v14.0 The core (core.js): questions that fit each student (gFor, fit),
         Star Road gifts (ROAD), Surprise me, day and night, three more
         surprises and Endless Quest (QROOM, CARDS). Story Chapter 2: The
         Sixth Star (story2.js).
   v15.0 Story Chapter 3: Queen Gloom (story3.js): four friends, a shadow
         maze, a dragon flight, the last battle and a certificate.
   v16.0 Build your own level (build.js): map editor, 3D play, send to the
         teacher, approve, class levels. The teacher list now shows Story,
         Endless Quest and Student level.
   v17.0 Calm Island (calm.js): breathing flower, sand garden, music stones,
         picture puzzle, koi, lanterns, listening hut, feelings tree. Teacher
         button: Calm time.
   v18.0 Two devices, one class (remote.js): the phone controls the class
         that runs on the laptop, after a link code.
   v19.0 Better boss fights (fight.js): power bar + finisher, dizzy boss, angry
         form with a new attack for each boss, team combo in class.
         net.js: a free relay for Wi-Fi that blocks the class room, and a
         connection check that says what is wrong.
   v20.0 Our own helper server (relay/ and net.js) for Wi-Fi that blocks the
         class room. dial() tries the direct path first, then the helper.
   v21.0 Explorer Station with three new places: Malaysia Island
         (malaysia.js) with a sticker album (sticker.js: change STK there),
         Class Town (ctown.js: change TB for the bricks) and Kart Racing
         (kart.js: change KT for the tracks).
   v21.1 Core check-up: lighter town for tablets, the helper server stays
         awake while a teacher page is open.
   v22.0 Job City (city.js): hospital, vet, restaurant, bank, hotel, City
         Council and fire station. Seven jobs with an interview, a salary slip
         and levels (jobs.js: change ASK, FOOD, CASE, AID, LITTER, JOB there).
         Energy and health (needs.js: change EN and ILLS there).
         Teacher button: City emergency (the whole class stops a big fire).
   v22.1 Harder interviews (exam.js: change JT, XSTEP and ASK2): expert jobs and
         promotions need more right answers, and work is harder from Senior.
   HANDOVER NOTES
   - New teacher PIN: make the SHA-256 of 'abw-teacher-' + PIN, put it in
     CFG.pinHash. Never write the real PIN in these files (they are public).
   - Sections: 1 CONFIG, 2 QUESTIONS, 3 SAVE, 4 GRAPHICS KIT, 5 CHARACTERS,
     6 WORLD, 7 SOUND, 8 SCREEN + SCORE, 9 QUESTION SYSTEM, 10 WINDOWS,
     11 ARCADE, 12 EGGS + GARDEN, 13 SKY TOWER, 14 BRAIN RUN, 15 BOSS RAID,
     15B LOST TEMPLE, 15C RIDES + CHESTS + EVENTS, 15D MORE BOSSES, 15E GIFTS + UPDATES, 15F FINAL POWERS, 15G POTIONS, 15H HOLIDAY ITEMS, 15I MY HOME, 1B PETS AND POWERS (legend.js), 15L NEW HOMES (home.js), 15J PLAY TOGETHER, 15K CONTROL LINE (hq.js), 7B BOSS SOUNDS (snd.js),
     16 ONLINE ROOM, 17 PLAYER + CAMERA, 18 MAIN LOOP + MENU
   - Add questions in section 2. The correct answer is ALWAYS written first;
     the game shuffles. Teachers can also paste questions in the panel.
   - Safety checks: saved data and online data are checked before use, names
     are cleaned, there is NO free chat, and eggs only use coins earned by
     playing (no real money). The odds are shown to students.
   ===================================================================== */
(function(){
'use strict';
/* ---------- 1. CONFIG (easy numbers to change) ---------- */
const TEACH=new URLSearchParams(location.search).has('teacher'); // true on the teacher link
const CFG={version:22.1,pinHash:'03f28ee0e60c12f75aa8c488d44a7170a2dcaaee1f5e1dd645bd97e49c0dc41b',petCap:3,potMax:5,speed:9.5,jump:12.5,jump2:11,gravity:32,runGates:8,towerLevels:8,startCoins:60};
const PLACES={ // name, position and size of every island
 hub:{x:0,z:0,r:27,name:'Town'}, boss:{x:0,z:-84,r:25,name:'Boss Arena'}, garden:{x:80,z:0,r:19,name:'Garden'},
 eggs:{x:-80,z:0,r:19,name:'Egg Island'}, tower:{x:64,z:-64,r:21,name:'Sky Tower'}, temple:{x:-64,z:-64,r:20,name:'Lost Temple'}, calm:{x:22.4,z:76.8,r:19,name:'Calm Island'}};
const CHESTS=[['hub',21,-9],['garden',14,8],['eggs',4,-15],['tower',11,-14],['boss',-17,-12],['temple',4,-16]]; // hidden chests: island, x, z
const SUBJ=['math','english','bm','sej'];
const SUBJ_NAME={math:'Math',english:'English',bm:'Bahasa Malaysia',sej:'Sejarah / Science'};
const SUBJ_CSS={math:'#e5294b',english:'#0b74cc',bm:'#0f9d58',sej:'#8e3fd1'};
const COLORS=[0xff4f6d,0x1e9bff,0x1fc97a,0xffb300,0xa855f7,0xff7a1a,0x18c5d9,0x39406b];
const SKINS=[0xffdfc4,0xf0c08a,0xc98a55,0x8a5530];
const HAIRS=['Short','Spiky','Long','Bun','Tudung'],HAIRC=[0x2a1d18,0x6b3a1f,0xe0a53a,0xd94f8a,0x3f7be0,0x2f9e7a];
const HATS=[['none','No hat',0],['cap','Cap',40],['ears','Cat ears',60],['headset','Headset',90],['wizard','Wizard hat',140],['halo','Halo',180],['tophat','Top hat',220],['crown','Crown',400],['chef','Chef hat',300],['pirate','Pirate hat',700],['ninja','Ninja band',900],['shark','Shark hat',1500],['astro','Space helmet',2500],['flower','Flower crown',1200],['dragonh','Dragon horns',6000],['galaxy','Galaxy crown',20000]];
const TRAILS=[['none','No trail',0,[]],['spark','Sparkle',80,[0xfff176,0xffffff]],['leaf','Leaves',120,[0x5fd35f,0xa6e34b]],['fire','Fire',250,[0xff5a1f,0xffc21a]],['rainbow','Rainbow',450,[0xff4f6d,0xffb300,0x1fc97a,0x1e9bff,0xa855f7]],['ice','Snow',800,[0xffffff,0x9be7ff]],['toxic','Slime',1200,[0x9dff3a,0x3fae4b]],['gold','Gold dust',3000,[0xffd23f,0xfff3b8]],['galaxy','Galaxy',12000,[0x7df9ff,0xb06bff,0xff7ac0,0xffffff]]];
const HATX={},PETX={}; // holiday hats and pets are added in section 15H
const RARITY=['Common','Uncommon','Rare','Legendary'];
// pets: id, name, rarity, coin bonus, look
const PETS={
 bunny:{n:'Bunny',r:0,b:0.1,c:0xffffff,c2:0xffc4d6,ear:'long',tail:'puff'},
 fox:{n:'Fox',r:1,b:0.12,c:0xff8a3c,c2:0xfff3e2,ear:'tri',tail:'big'},
 owl:{n:'Wise Owl',r:2,b:0.2,c:0x9a6a45,c2:0xf4dfc0,ear:'tuft',wing:1,beak:1},
 deer:{n:'Golden Deer',r:3,b:0.3,c:0xffc933,c2:0xfff3b8,ear:'tri',horn:'antler',glow:0xffd54a},
 crab:{n:'Crabby',r:0,b:0.15,c:0xff5a4a,c2:0xffb09a,claw:1},
 penguin:{n:'Penguin',r:1,b:0.2,c:0x2f3f6b,c2:0xffffff,wing:1,beak:1},
 narwhal:{n:'Narwhal',r:2,b:0.3,c:0x5fb8ff,c2:0xe4f6ff,horn:'uni',tail:'fin'},
 pearl:{n:'Pearl Dragon',r:3,b:0.45,c:0xf2e6ff,c2:0xb8f3ff,horn:'two',wing:2,tail:'big',glow:0xd9b8ff},
 gummy:{n:'Gummy Bear',r:0,b:0.25,c:0xff5a7a,c2:0xffc4d0,ear:'tuft',tail:'puff'},
 cuppy:{n:'Cuppy Cake',r:1,b:0.3,c:0xffd9a8,c2:0xff8fc0,ear:'ant',tail:'puff'},
 candyuni:{n:'Candy Unicorn',r:2,b:0.5,c:0xffe3f4,c2:0x9be7ff,horn:'uni',tail:'big',ear:'tri'},
 sugar:{n:'Sugar Dragon',r:3,b:0.75,c:0xff8fd0,c2:0xfff3a8,horn:'two',wing:2,tail:'big',glow:0xff8fd0},
 kancil:{n:'Sang Kancil',r:0,b:0.35,c:0xa8683a,c2:0xffe6c4,ear:'tri',tail:'puff'},
 enggang:{n:'Hornbill',r:1,b:0.45,c:0x25253d,c2:0xffc21a,wing:1,beak:1,horn:'uni',tail:'big'},
 harimau:{n:'Malayan Tiger',r:2,b:0.65,c:0xff8a1f,c2:0xfff3e2,ear:'tri',tail:'big'},
 naga:{n:'Golden Naga',r:3,b:1,c:0xffc21a,c2:0xe5294b,horn:'two',wing:2,tail:'big',glow:0xffc21a},
 bolt:{n:'Bolt Bot',r:0,b:0.2,c:0xb8c4dd,c2:0x30e0ff,ear:'ant',box:1},
 blob:{n:'Blobby',r:1,b:0.25,c:0x7dea5a,c2:0xd8ffb8,ear:'ant'},
 comet:{n:'Comet Cat',r:2,b:0.4,c:0x5a3fd6,c2:0xffb8f0,ear:'tri',tail:'big'},
 phoenix:{n:'Star Phoenix',r:3,b:0.6,c:0xff4a2a,c2:0xffd23f,wing:2,beak:1,ear:'tuft',tail:'big',glow:0xff8a2a},
 snowy:{n:'Snow Buddy',r:2,b:.5,c:0xffffff,c2:0xf0f7ff,s:1},
 sparkle:{n:'Sparkle Fox',r:2,b:.5,c:0xffb3d9,c2:0xfff3a8,ear:'tri',tail:'big',glow:0xffd23f,s:1},
 barong:{n:'Little Lion',r:2,b:.5,c:0xe5294b,c2:0xffe9a0,ear:'tuft',tail:'puff',s:1},
 ketu:{n:'Ketupat Buddy',r:2,b:.5,c:0x7ac943,c2:0xe8f5a0,box:1,s:1},
 beruang:{n:'Sun Bear',r:2,b:.5,c:0x3a2a26,c2:0xd9b38c,ear:'tuft',tail:'puff',s:1},
 merak:{n:'Peacock',r:2,b:.5,c:0x1c5fd0,c2:0x5fe0c8,beak:1,ear:'tuft',s:1},
 muddle:{n:'Mini Muddle',r:3,b:0.3,c:0x4a4f86,c2:0xff4f8a,ear:'ant',box:1,glow:0xff4f8a,boss:1},
 magmini:{n:'Mini Magma',r:3,b:0.35,c:0x5a3038,c2:0xff7a1a,ear:'tri',glow:0xff6a1a,boss:1},
 yeti:{n:'Baby Yeti',r:3,b:0.4,c:0xf4faff,c2:0x8fd8ff,horn:'two',tail:'puff',glow:0x8fd8ff,boss:1},
 krakling:{n:'Krakling',r:3,b:0.45,c:0x8b45e8,c2:0xd9b8ff,claw:1,tail:'fin',glow:0xa855f7,boss:1},
 voidling:{n:'Void Dragon',r:3,b:0.55,c:0x3a2468,c2:0xff6ae0,horn:'two',wing:2,tail:'big',glow:0xff4fd8,boss:1},
 eaglet:{n:'Thunder Chick',r:3,b:0.6,c:0x3a5cb0,c2:0xffd23f,wing:2,beak:1,ear:'tuft',glow:0xffd23f,boss:1},
 spidey:{n:'Baby Spider',r:3,b:0.65,c:0x4a2c66,c2:0x9dff3a,claw:1,ear:'ant',glow:0x9dff3a,boss:1},
 ticktock:{n:'Tick-Tock',r:3,b:0.75,c:0xc98a4b,c2:0x5fe0ff,box:1,ear:'ant',glow:0xffa63d,boss:1},
 mummy:{n:'Mummy Cat',r:3,b:0.9,c:0xe9dcbc,c2:0x2fd6c3,ear:'tri',tail:'big',glow:0x2fd6c3,boss:1},
 cosmo:{n:'Cosmo',r:3,b:1.2,c:0x2a1470,c2:0x7df9ff,horn:'two',wing:2,tail:'big',glow:0x7df9ff,boss:1}};
// blasters: id, name, price, power against bosses, colour. armour: id, name, price, extra hearts, colour
const BLASTERS=[['none','Starter blaster',0,1,0x5fe0ff],['bubble','Bubble blaster',800,1.3,0x9be7ff],['fire','Fire blaster',2500,1.7,0xff6a1a],['ice','Ice blaster',6000,2.2,0x8fd8ff],['thunder','Thunder blaster',15000,3,0xffe45c],['galaxy','Galaxy blaster',40000,4,0xb06bff]];
const ARMORS=[['none','No armour',0,0,0],['leather','Leather armour',500,1,0xa8683a],['iron','Iron armour',2000,2,0xb8c4dd],['crystal','Crystal armour',8000,3,0x5fe0ff],['dragon','Dragon armour',25000,5,0xff4f6d]];
const EGGS=[
 {n:'Forest Egg',cost:50,c:0x7bd66a,c2:0xfff3b0,pets:['bunny','fox','owl','deer']},
 {n:'Ocean Egg',cost:150,c:0x39b5ff,c2:0xd8f6ff,pets:['crab','penguin','narwhal','pearl']},
 {n:'Galaxy Egg',cost:400,c:0x5b34c9,c2:0xff9df0,pets:['bolt','blob','comet','phoenix']},
 {n:'Candy Egg',cost:1000,c:0xff8fc8,c2:0xfff3a8,pets:['gummy','cuppy','candyuni','sugar']},
 {n:'Malaysia Egg',cost:3000,c:0xffc21a,c2:0xe5294b,pets:['kancil','enggang','harimau','naga']}];
const ODDS=[50,32,15,3],LUCKY=[38,32,24,6]; // percent chance; LUCKY when the first try is correct
const SEEDS=[ // name, icon, price, sells for, seconds to grow, look
 {n:'Strawberry',e:'🍓',cost:10,sell:22,t:60,c:0xff3b55,k:'bush'},{n:'Sunflower',e:'🌻',cost:30,sell:58,t:120,c:0xffc21a,k:'flower'},
 {n:'Rambutan',e:'🌳',cost:80,sell:145,t:210,c:0xe5294b,k:'tree'},{n:'Durian',e:'👑',cost:200,sell:340,t:330,c:0xa8c23a,k:'spike'},
 {n:'Moon Melon',e:'🌙',cost:500,sell:820,t:540,c:0x8fd8ff,k:'glow'}];
const EMOTES=['👋','😀','👍','🎉','❤️'];
const ABC=['#d92546','#0b74cc','#a85f00'],ABC3=[0xff4f6d,0x1e9bff,0xffab00];
const PREFIX='angelsbud-world3-',PEER_OPTS=Object.assign({},window.ABW_PEER_OPTS); // empty = free public PeerJS server

/* ---------- 2. QUESTIONS (correct answer FIRST) ---------- */
// Three grade bands: [0]=Grades 1-2, [1]=Grades 3-4, [2]=Grades 5-7.
const F=s=>s.trim().split('\n').map(l=>{const p=l.split('|');return {q:p[0],o:p.slice(1)};});
const BANK={
english:[F(`I ___ a student.|am|is|are
She ___ my friend.|is|am|are
They ___ happy.|are|is|am
Which one is a fruit?|apple|chair|shoe
Which one can fly?|bird|fish|table
Which word starts with "b"?|ball|cat|sun
Which word rhymes with "cat"?|hat|dog|cup
Which word rhymes with "sun"?|run|sit|pen
What do we use to write?|pencil|spoon|pillow
Which one is an animal?|tiger|window|bread
We sleep at ___.|night|noon|lunch
A baby cat is a…|kitten|puppy|chick
This is ___ apple.|an|a|two
I ___ see a bird.|can|cans|am`),
F(`She ___ to school every day.|goes|go|going
He ___ football yesterday.|played|plays|playing
Which word is a noun?|teacher|quickly|blue
Which word is a verb?|jump|table|green
Which word is an adjective?|tall|run|teacher
There ___ five books on the desk.|are|is|am
Which sentence is correct?|The dog is big.|Dog the big is.|The is dog big.
A question ends with a…|question mark|comma|full stop
The cat is ___ the box. (inside)|in|on|under
Which is a proper noun?|Malaysia|city|river
My brother is taller ___ me.|than|then|that
This bag belongs to Ali. It is ___.|his|her|their
We ___ TV last night.|watched|watch|watching
Which word means "more than one child"?|children|childs|childes`),
F(`They ___ playing football now.|are|is|was
Choose the correct spelling.|receive|recieve|receeve
Choose the correct spelling.|beautiful|beutiful|beautifull
Choose the correct spelling.|because|becuase|becouse
An adjective describes a…|noun|verb|comma
Which word is an adverb?|quickly|quick|quicker
I have ___ finished my homework.|already|yesterday|tomorrow
If it rains, we ___ stay inside.|will|did|was
"As brave as a lion" is a…|simile|noun|verb
Neither Ali nor Abu ___ here.|is|are|were
Which is a conjunction?|because|slowly|happy
"Its" or "It's"? ___ raining.|It's|Its|Its'
The book was ___ by Aina.|written|wrote|write
Which word is a pronoun?|they|school|run`)],
bm:[F(`Warna langit pada waktu siang ialah…|biru|hijau|hitam
Nombor "tiga" ialah…|3|2|5
Buah yang berwarna kuning ialah…|pisang|tembikai|anggur
Saya makan ___.|nasi|meja|kasut
Kucing suka makan ___.|ikan|batu|buku
Kita tidur pada waktu…|malam|pagi|tengah hari
Kita melihat dengan…|mata|telinga|hidung
Kita mendengar dengan…|telinga|mata|tangan
Ibu memasak di…|dapur|tandas|garaj
Haiwan yang boleh terbang ialah…|burung|kucing|ikan
"Selamat pagi" bermaksud…|good morning|good night|thank you
Suku kata pertama "buku" ialah…|bu|ku|uk`),
F(`Hari selepas Isnin ialah…|Selasa|Rabu|Ahad
"Mereka" bermaksud…|they|he|I
Sekolah ialah tempat untuk…|belajar|berenang|membeli-belah
Ucapan apabila menerima hadiah:|Terima kasih|Selamat jalan|Selamat tidur
Yang manakah kata kerja?|makan|meja|cantik
Yang manakah kata nama?|kerusi|lari|besar
Yang manakah kata adjektif?|tinggi|tidur|pokok
Bulan pertama dalam setahun ialah…|Januari|Mac|Disember
Ayah kepada ayah saya ialah…|datuk|pak cik|abang
Adik ___ susu.|minum|makan|tidur
Orang yang mengajar di sekolah ialah…|guru|doktor|nelayan
Orang yang menangkap ikan ialah…|nelayan|petani|posmen
Ayat tanya berakhir dengan tanda…|soal (?)|seru (!)|noktah (.)`),
F(`Bersatu teguh, ___ runtuh.|bercerai|berjalan|bermain
Sedikit-sedikit, lama-lama jadi…|bukit|sungai|batu
"Kaki ayam" bermaksud…|tidak berkasut|suka makan|berlari laju
"Buah tangan" bermaksud…|hadiah|jari|epal
"Ringan tulang" bermaksud…|rajin|sakit|kurus
"Kaki buku" bermaksud…|suka membaca|suka tidur|suka berlari
Imbuhan yang betul: Ali ___ bola.|menendang|ditendang|tendangan
Imbuhan yang betul: Surat itu ___ oleh Siti.|ditulis|menulis|tulisan
Yang manakah kata hubung?|dan|lari|cantik
Yang manakah kata sendi nama?|di|makan|besar
Kata nama khas ialah…|Kuala Lumpur|bandar|sungai
Kata ganti nama diri ketiga ialah…|dia|saya|awak
Ibu negara Malaysia ialah…|Kuala Lumpur|Ipoh|Kuching`)],
sej:[F(`We live on planet… / Kita tinggal di planet…|Earth / Bumi|Mars / Marikh|Venus / Zuhrah
Plants need ___ to grow. / Tumbuhan perlukan…|sunlight / cahaya matahari|plastic / plastik|smoke / asap
Malaysia's National Day / Hari Kebangsaan|31 August / 31 Ogos|1 January / 1 Januari|1 May / 1 Mei
How many legs does an insect have? / Berapa kaki serangga?|6|4|8
Name of our flag / Nama bendera kita|Jalur Gemilang|Bunga Raya|Negaraku
Name of our national anthem / Lagu kebangsaan kita|Negaraku|Jalur Gemilang|Bunga Raya
Malaysia's national flower / Bunga kebangsaan|Bunga Raya|rose / ros|orchid / orkid
The sun rises in the… / Matahari terbit di…|east / timur|west / barat|north / utara
Which lives in water? / Yang mana hidup di air?|fish / ikan|cat / kucing|goat / kambing
We smell with our… / Kita menghidu dengan…|nose / hidung|eyes / mata|ears / telinga
Which is hot? / Yang mana panas?|fire / api|ice / ais|snow / salji
A young frog is a… / Anak katak ialah…|tadpole / berudu|chick / anak ayam|kitten / anak kucing`),
F(`Capital of Malaysia / Ibu negara Malaysia|Kuala Lumpur|Johor Bahru|Ipoh
How many states in Malaysia? / Berapa negeri di Malaysia?|13|10|15
Planet closest to the Sun / Planet paling dekat Matahari|Mercury / Utarid|Earth / Bumi|Mars / Marikh
The heart pumps… / Jantung mengepam…|blood / darah|air / udara|food / makanan
Ice melts into… / Ais cair menjadi…|water / air|rock / batu|oil / minyak
Which is a mammal? / Yang mana mamalia?|whale / ikan paus|shark / jerung|frog / katak
Highest mountain in Malaysia / Gunung tertinggi di Malaysia|Kinabalu|Ledang|Tahan
We breathe with our… / Kita bernafas dengan…|lungs / paru-paru|stomach / perut|bones / tulang
Malaysia Day / Hari Malaysia|16 September|31 August / 31 Ogos|1 May / 1 Mei
A magnet pulls… / Magnet menarik…|iron / besi|wood / kayu|plastic / plastik
Father of Independence / Bapa Kemerdekaan|Tunku Abdul Rahman|Tun Abdul Razak|Tun Hussein Onn
Largest state in Malaysia / Negeri terbesar|Sarawak|Perlis|Melaka
Earth goes around the… / Bumi mengelilingi…|Sun / Matahari|Moon / Bulan|Mars / Marikh`),
F(`Malaya became independent in… / Malaya merdeka pada tahun…|1957|1963|1945
Malaysia was formed in… / Malaysia dibentuk pada tahun…|1963|1957|1971
Plants take in which gas? / Tumbuhan menyerap gas…|carbon dioxide / karbon dioksida|oxygen / oksigen|helium
Founder of the Melaka Sultanate / Pengasas Kesultanan Melaka|Parameswara|Hang Tuah|Tun Perak
The Portuguese captured Melaka in… / Portugis menawan Melaka pada…|1511|1641|1786
The Dutch captured Melaka in… / Belanda menawan Melaka pada…|1641|1511|1824
Francis Light came to Penang in… / Francis Light tiba di Pulau Pinang pada…|1786|1511|1957
Water boils at ___ °C. / Air mendidih pada ___ °C.|100|50|0
Chemical formula of water / Formula kimia air|H2O|CO2|O2
Smallest unit of life / Unit asas hidupan|cell / sel|atom|bone / tulang
Force that pulls us down / Daya yang menarik kita ke bawah|gravity / graviti|friction / geseran|magnetism / kemagnetan
Animals that eat only plants / Haiwan yang makan tumbuhan sahaja|herbivore / herbivor|carnivore / karnivor|omnivore / omnivor
Plants make food by… / Tumbuhan membuat makanan melalui…|photosynthesis / fotosintesis|digestion / pencernaan|evaporation / penyejatan
Solid to liquid is called… / Pepejal menjadi cecair dipanggil…|melting / peleburan|freezing / pembekuan|boiling / pendidihan`)]
};
// Word lists: the game builds many extra questions from these pairs.
const W2=s=>s.split(',').map(p=>p.split('='));
const GEN={
 opp:[W2('big=small,hot=cold,up=down,day=night,happy=sad,fast=slow,open=closed,in=out'),W2('early=late,strong=weak,full=empty,clean=dirty,heavy=light,loud=quiet,near=far,thick=thin'),W2('ancient=modern,brave=afraid,arrive=depart,victory=defeat,increase=decrease,include=exclude,generous=selfish,polite=rude')],
 plural:[W2('dog=dogs,cup=cups,box=boxes,bus=buses,pen=pens'),W2('baby=babies,leaf=leaves,tooth=teeth,foot=feet,man=men,story=stories,knife=knives'),W2('mouse=mice,goose=geese,person=people,wolf=wolves,sheep=sheep,shelf=shelves,city=cities')],
 past:[W2('play=played,jump=jumped,walk=walked,look=looked'),W2('go=went,eat=ate,run=ran,see=saw,sit=sat,come=came,drink=drank'),W2('write=wrote,teach=taught,catch=caught,think=thought,buy=bought,fly=flew,begin=began,choose=chose')],
 syn:[null,W2('large=big,begin=start,glad=happy,quick=fast,angry=mad,shut=close'),W2('huge=enormous,brave=courageous,clever=intelligent,silent=quiet,tired=exhausted,rich=wealthy,difficult=hard')],
 enbm:[W2('cat=kucing,water=air,book=buku,house=rumah,fish=ikan,sun=matahari,red=merah,big=besar,rice=nasi,milk=susu'),W2('school=sekolah,teacher=guru,friend=kawan,family=keluarga,market=pasar,river=sungai,mountain=gunung,window=tingkap,road=jalan'),W2('library=perpustakaan,government=kerajaan,neighbour=jiran,holiday=cuti,health=kesihatan,history=sejarah,science=sains,island=pulau,weather=cuaca')],
 lawan:[W2('besar=kecil,tinggi=rendah,panas=sejuk,siang=malam,buka=tutup,naik=turun'),W2('panjang=pendek,kaya=miskin,rajin=malas,cepat=lambat,bersih=kotor,berat=ringan,jauh=dekat'),W2('jujur=bohong,berani=takut,maju=mundur,menang=kalah,ramai=sedikit,sempit=luas')],
 seerti:[null,W2('cantik=indah,pandai=cerdik,laju=pantas,sayang=kasih'),W2('gembira=riang,letih=penat,marah=murka,hajat=niat,mustahak=penting')],
 bil:[null,W2('kucing=seekor,rumah=sebuah,pensel=sebatang,baju=sehelai,guru=seorang,telur=sebiji'),W2('bunga=sekuntum,kasut=sepasang,pisau=sebilah,surat=sepucuk,payung=sekaki,cincin=sebentuk,gambar=sekeping')]};
const PLWRONG={sheep:['sheeps','sheepes'],person:['persones','peoples']};
