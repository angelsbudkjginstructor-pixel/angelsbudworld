
/* ---------- 4C. MORE QUESTIONS (v11.1) ---------- */
// To add your own: one line = question|right answer|wrong answer|wrong answer. The right answer always comes first; the game mixes them.
// Three levels in each subject: Grade 1-2, Grade 3-4, Grade 5-7. Keep answers short so they fit on the signs.
const addB=(s,L)=>L.forEach((t,i)=>{const seen=new Set(BANK[s][i].map(q=>q.q));F(t).forEach(q=>{if(!seen.has(q.q)){seen.add(q.q);BANK[s][i].push(q);}});});
addB('english',[`Which one is a colour?|green|chair|seven
Which one is a number?|six|red|dog
Which one can swim?|duck|hen|goat
Which one do we wear?|shirt|plate|door
Which one do we eat?|bread|shoe|book
Which word starts with "s"?|sun|moon|hat
Which word starts with "m"?|milk|tea|rice
Which word ends with "g"?|dog|cat|bus
Which word rhymes with "tree"?|bee|top|car
Which word rhymes with "cake"?|lake|cup|key
Which word rhymes with "ball"?|wall|bell|bag
Which one is a vowel?|a|b|t
What letter comes after "D"?|E|C|F
What letter comes before "H"?|G|I|J
A baby dog is a…|puppy|kitten|calf
A baby cow is a…|calf|lamb|puppy
We see with our…|eyes|ears|feet
We hear with our…|ears|eyes|nose
We cut paper with…|scissors|a spoon|a cup
Which day comes after Sunday?|Monday|Friday|Tuesday
He ___ a boy.|is|are|am
You ___ my friend.|are|is|am
This is ___ cat.|a|an|two
I have ___ egg.|an|a|two
The bird is ___ the tree. (high up)|in|under|behind
The ball is ___ the table. (below)|under|on|in
A sentence starts with a…|capital letter|full stop|small letter
A sentence can end with a…|full stop|capital letter|space
Good ___! (when you wake up)|morning|night|bye`,
`He ___ his teeth every night.|brushes|brush|brushing
The girls ___ singing now.|are|is|was
I ___ to the market last week.|went|go|goes
She ___ a cake yesterday.|made|makes|make
We ___ lunch at school every day.|eat|eats|eating
There ___ a cat on the roof.|is|are|am
Which word is a noun?|garden|run|slowly
Which word is a verb?|write|happy|chair
Which word is an adjective?|beautiful|dance|table
Which word is a pronoun?|she|book|jump
Siti and I = ___|we|they|you
Ali and Abu = ___|they|we|he
The dog wags ___ tail.|its|their|our
Which is the correct sentence?|I like rice.|i like rice.|I like rice
"Don't" is short for…|do not|did not|does not
"I'm" is short for…|I am|I will|I have
Which word is spelled correctly?|friend|freind|frend
Which word is spelled correctly?|because|becos|becuse
A person who flies a plane is a…|pilot|farmer|chef
A person who grows food is a…|farmer|pilot|nurse
A place to borrow books is a…|library|bakery|clinic
A place to buy medicine is a…|pharmacy|library|bakery
Fast, faster, ___|fastest|more fast|fasterest
This box is ___ than that one.|heavier|heavy|heaviest
Mount Kinabalu is the ___ mountain in Malaysia.|highest|higher|high
A group of birds is a…|flock|pack|school
A group of fish is a…|school|flock|herd
We go to school ___ bus.|by|in|at
My birthday is ___ May.|in|on|at
School starts ___ 7:30.|at|on|in
We say "___" when we make a mistake.|sorry|thank you|welcome
How ___ apples are there?|many|much|long
How ___ water is in the cup?|much|many|tall
Which word means "very cold"?|freezing|boiling|dry`,
`She has ___ her homework.|finished|finish|finishing
While I ___ reading, the phone rang.|was|am|is
The cake was ___ by my mother.|baked|bake|baking
Each of the boys ___ a book.|has|have|having
Everyone ___ here.|is|are|were
If I were you, I ___ study.|would|will|am
She sings ___.|beautifully|beautiful|beauty
Which word is an adverb?|carefully|careful|care
Which word is a conjunction?|although|quickly|under
Which word is a preposition?|between|and|run
"The wind whispered" is…|personification|a simile|a fact
"As busy as a bee" is a…|simile|metaphor|rhyme
"He is a night owl" is a…|metaphor|simile|question
"Buzz" and "splash" are…|sound words|adverbs|pronouns
The main idea tells you…|what it is about|the page number|the author's age
The person who writes a book is the…|author|reader|illustrator
A story that is not real is…|fiction|non-fiction|a report
A book about someone's real life is a…|biography|fairy tale|poem
The place and time of a story is the…|setting|plot|character
The problem in a story is the…|conflict|title|cover
The prefix "un-" means…|not|again|before
The prefix "re-" means…|again|not|under
"Unhappy" means…|not happy|very happy|happy again
"Rewrite" means…|write again|not write|write first
Choose the correct spelling.|necessary|neccesary|necesary
Choose the correct spelling.|separate|seperate|seperete
Choose the correct spelling.|definitely|definately|definitly
They left ___ books at home.|their|there|they're
Put it over ___.|there|their|they're
___ going to be late!|You're|Your|Yours
I would like ___ go home.|to|too|two
I want to come ___!|too|to|two
A fact can be…|proven|guessed|imagined
"I think cats are cute" is…|an opinion|a fact|a question
"It's raining cats and dogs" means…|raining heavily|animals falling|a sunny day
"A piece of cake" means…|very easy|very sweet|very small
"Break the ice" means…|start a talk|break a cup|feel cold
The opposite of "transparent" is…|opaque|clear|shiny
"Rapid" means…|fast|slow|quiet`]);
addB('bm',[`Kita berjalan dengan…|kaki|tangan|mata
Kita menulis dengan…|pensel|sudu|kasut
Kita menghidu dengan…|hidung|telinga|mata
Kita makan dengan…|mulut|kaki|telinga
Haiwan yang berbunyi "meow" ialah…|kucing|lembu|itik
Haiwan yang berbunyi "kokok" ialah…|ayam|kucing|ikan
Haiwan yang ada belalai ialah…|gajah|arnab|kuda
Haiwan yang hidup di dalam air ialah…|ikan|kambing|ayam
Warna daun ialah…|hijau|biru|ungu
Warna susu ialah…|putih|hitam|merah
Nombor "lima" ialah…|5|4|9
Nombor "lapan" ialah…|8|7|6
Nombor "sepuluh" ialah…|10|1|20
Yang manakah buah?|epal|meja|kerusi
Yang manakah sayur?|bayam|roti|susu
Yang manakah minuman?|teh|nasi|roti
Saya memakai ___ di kaki.|kasut|topi|baju
Saya memakai ___ di kepala.|topi|kasut|stoking
Adik lelaki ayah ialah…|pak cik|mak cik|nenek
Emak kepada ibu saya ialah…|nenek|kakak|adik
"Terima kasih" bermaksud…|thank you|sorry|goodbye
"Maaf" bermaksud…|sorry|hello|please
"Selamat jalan" bermaksud…|goodbye|good morning|thank you
Saya ___ air.|minum|makan|tidur
Saya ___ buku.|membaca|minum|makan
Burung ada dua ___.|sayap|tanduk|belalai
Kita mandi menggunakan…|sabun|garam|gula
Bola berbentuk…|bulat|segi tiga|segi empat
Huruf vokal ialah…|a|b|t
Kita tinggal di dalam…|rumah|kasut|beg`,
`Hari sebelum Rabu ialah…|Selasa|Khamis|Isnin
Hari selepas Jumaat ialah…|Sabtu|Ahad|Khamis
Bulan selepas Mac ialah…|April|Mei|Februari
Bulan terakhir dalam setahun ialah…|Disember|November|Januari
Seminggu ada ___ hari.|tujuh|lima|sepuluh
Setahun ada ___ bulan.|dua belas|sepuluh|tujuh
Orang yang merawat pesakit ialah…|doktor|guru|petani
Orang yang memadamkan kebakaran ialah…|ahli bomba|posmen|nelayan
Orang yang menghantar surat ialah…|posmen|petani|guru
Orang yang menanam padi ialah…|petani|nelayan|doktor
Tempat meminjam buku ialah…|perpustakaan|hospital|pasar
Tempat membeli ikan dan sayur ialah…|pasar|sekolah|masjid
Tempat merawat orang sakit ialah…|hospital|stadium|pasar
Yang manakah kata kerja?|berlari|bunga|cantik
Yang manakah kata kerja?|menulis|pensel|panjang
Yang manakah kata nama?|sungai|tidur|besar
Yang manakah kata nama?|jiran|makan|laju
Yang manakah kata adjektif?|cantik|buku|makan
Yang manakah kata adjektif?|manis|gula|minum
Gula rasanya…|manis|masin|pahit
Garam rasanya…|masin|manis|masam
Limau nipis rasanya…|masam|manis|masin
Anak kucing dan ibunya tidur di ___ kerusi.|atas|dan|yang
Kakak pergi ___ sekolah.|ke|di|dari
Ayah pulang ___ pejabat.|dari|di|dan
Buku itu ada ___ dalam beg.|di|ke|dari
Ali ___ Abu bermain bola.|dan|tetapi|atau
Kata ganti nama untuk diri sendiri ialah…|saya|dia|mereka
"Kami" bermaksud…|we|they|he
"Dia" bermaksud…|he or she|we|you
Ayat seruan berakhir dengan tanda…|seru (!)|soal (?)|koma (,)
Ayat penyata berakhir dengan tanda…|noktah (.)|soal (?)|seru (!)
Huruf pertama dalam ayat ialah huruf…|besar|kecil|condong
Apabila membuat kesalahan, kita berkata…|minta maaf|tahniah|selamat pagi
Apabila kawan menang, kita berkata…|tahniah|takziah|selamat malam`,
`"Berat tulang" bermaksud…|malas|rajin|kuat
"Panjang tangan" bermaksud…|suka mencuri|suka memberi|tinggi
"Murah hati" bermaksud…|suka memberi|kedekut|penakut
"Kepala batu" bermaksud…|degil|pandai|sakit
"Anak emas" bermaksud…|anak kesayangan|anak kaya|barang kemas
"Makan angin" bermaksud…|bersiar-siar|lapar|bernafas
"Cahaya mata" bermaksud…|anak|lampu|matahari
"Otak cair" bermaksud…|pandai|sakit|pelupa
"Tangan kanan" bermaksud…|orang harapan|tangan kuat|orang malas
"Buruk siku" bermaksud…|minta balik pemberian|siku sakit|suka menolong
Bagai aur dengan ___.|tebing|sungai|batu
Seperti kacang lupakan ___.|kulit|biji|pokok
Bagai isi dengan ___.|kuku|kulit|tulang
Air dicincang tidak akan ___.|putus|kering|panas
Di mana ada kemahuan, di situ ada…|jalan|rumah|kawan
Hendak seribu daya, tak hendak seribu…|dalih|jalan|wang
Melentur buluh biarlah dari…|rebungnya|daunnya|akarnya
Biar lambat asalkan…|selamat|cepat|penat
Berat mata memandang, berat lagi bahu…|memikul|melihat|menolak
Imbuhan yang betul: Ibu ___ nasi.|memasak|dimasak|masakan
Imbuhan yang betul: Buku itu ___ oleh Ali.|dibaca|membaca|bacaan
Imbuhan yang betul: Kakak ___ lantai.|menyapu|disapu|sapuan
Imbuhan yang betul: Kucing itu ___ tikus.|mengejar|dikejar|kejaran
Kata terbitan bagi "ajar" ialah…|pelajar|ajar-ajar|ajar
Kata ganda ialah…|buku-buku|sebuah buku|buku besar
Kata majmuk ialah…|kapal terbang|terbang tinggi|sangat tinggi
Kata hubung: Saya mahu pergi ___ hujan turun.|tetapi|di|yang
Kata hubung: Dia tidak hadir ___ sakit.|kerana|tetapi|atau
Kata tanya untuk tempat ialah…|di mana|siapa|bila
Kata tanya untuk masa ialah…|bila|siapa|mengapa
Kata tanya untuk orang ialah…|siapa|bila|berapa
Kata tanya untuk sebab ialah…|mengapa|berapa|siapa
Kata nama am ialah…|negeri|Pahang|Siti
Kata nama khas ialah…|Aminah|budak|guru
Kata penguat ialah…|sangat|lari|meja
Ayat pasif ialah…|Ikan itu dimakan.|Ali makan ikan.|Ali suka ikan.
Kata sendi nama yang betul: Hadiah ini ___ ibu.|untuk|di|ke
"Bapa Kemerdekaan" merujuk kepada…|Tunku Abdul Rahman|Parameswara|Hang Tuah`]);
addB('sej',[`How many days in a week? / Berapa hari dalam seminggu?|7|5|10
Which animal gives us milk? / Haiwan yang memberi susu|cow / lembu|cat / kucing|snake / ular
Which animal lays eggs? / Haiwan yang bertelur|chicken / ayam|goat / kambing|dog / anjing
Which animal can fly? / Haiwan yang boleh terbang|bird / burung|fish / ikan|cow / lembu
We see the Moon at… / Kita nampak bulan pada waktu…|night / malam|noon / tengah hari|lunch / makan tengah hari
Which one gives us light? / Yang mana memberi cahaya?|Sun / Matahari|tree / pokok|stone / batu
We taste with our… / Kita merasa dengan…|tongue / lidah|hand / tangan|ear / telinga
We touch with our… / Kita menyentuh dengan…|skin / kulit|eyes / mata|nose / hidung
Which one is cold? / Yang mana sejuk?|ice / ais|fire / api|Sun / Matahari
Which part of a plant is in the soil? / Bahagian tumbuhan di dalam tanah|root / akar|flower / bunga|leaf / daun
What colour are most leaves? / Warna kebanyakan daun|green / hijau|blue / biru|black / hitam
Fish breathe with… / Ikan bernafas dengan…|gills / insang|lungs / paru-paru|nose / hidung
A caterpillar becomes a… / Ulat beluncas menjadi…|butterfly / rama-rama|bird / burung|frog / katak
When it rains we use an… / Apabila hujan kita guna…|umbrella / payung|fan / kipas|lamp / lampu
Which is healthy food? / Makanan yang sihat|vegetables / sayur|sweets / gula-gula|soft drinks / minuman bergas
Before eating we should… / Sebelum makan kita perlu…|wash hands / basuh tangan|sleep / tidur|run / lari
How many legs does a dog have? / Berapa kaki anjing?|4|2|6
How many legs does a spider have? / Berapa kaki labah-labah?|8|6|4
Our country is… / Negara kita ialah…|Malaysia|Japan / Jepun|India
How many colours are on our flag? / Berapa warna pada bendera kita?|4|2|6
Our national animal / Haiwan kebangsaan kita|tiger / harimau|elephant / gajah|cat / kucing
Which one is a Malaysian food? / Makanan Malaysia|nasi lemak|pizza|sushi
Red traffic light means… / Lampu merah bermaksud…|stop / berhenti|go / jalan|run / lari
Green traffic light means… / Lampu hijau bermaksud…|go / jalan|stop / berhenti|sleep / tidur
Who puts out fires? / Siapa memadamkan api?|firefighter / ahli bomba|teacher / guru|farmer / petani
Who helps sick people? / Siapa membantu orang sakit?|doctor / doktor|pilot / juruterbang|baker / tukang roti`,
`Water turns to ice when… / Air menjadi ais apabila…|frozen / dibekukan|boiled / dididihkan|shaken / digoncang
Steam is a… / Wap ialah…|gas|solid / pepejal|liquid / cecair
How many planets go around the Sun? / Berapa planet mengelilingi Matahari?|8|7|10
Biggest planet / Planet terbesar|Jupiter / Musytari|Earth / Bumi|Mars / Marikh
Planet with big rings / Planet yang ada cincin besar|Saturn / Zuhal|Mars / Marikh|Venus / Zuhrah
The Moon goes around the… / Bulan mengelilingi…|Earth / Bumi|Sun / Matahari|Mars / Marikh
Day and night happen because Earth… / Siang dan malam berlaku kerana Bumi…|spins / berputar|stops / berhenti|jumps / melompat
Which one is an insect? / Yang mana serangga?|ant / semut|spider / labah-labah|snail / siput
Which one is a reptile? / Yang mana reptilia?|snake / ular|frog / katak|bat / kelawar
Which one is an amphibian? / Yang mana amfibia?|frog / katak|fish / ikan|lizard / cicak
A snake is covered with… / Badan ular dilitupi…|scales / sisik|fur / bulu|feathers / bulu pelepah
Which part makes food for a plant? / Bahagian yang membuat makanan tumbuhan|leaf / daun|root / akar|flower / bunga
Which part becomes a fruit? / Bahagian yang menjadi buah|flower / bunga|root / akar|stem / batang
Bones protect our… / Tulang melindungi…|organs|hair / rambut|clothes / pakaian
We think with our… / Kita berfikir dengan…|brain / otak|heart / jantung|stomach / perut
Food goes from the mouth to the… / Makanan dari mulut pergi ke…|stomach / perut|lungs / paru-paru|brain / otak
Which material is waterproof? / Bahan yang kalis air|plastic / plastik|paper / kertas|cotton / kapas
Which can bend easily? / Yang mudah dibengkokkan|rubber / getah|glass / kaca|stone / batu
A shadow forms when light is… / Bayang-bayang terbentuk apabila cahaya…|blocked / dihalang|coloured / diwarnakan|heard / didengar
Sound is made when things… / Bunyi terhasil apabila benda…|vibrate / bergetar|sleep / tidur|melt / cair
Smallest state in Malaysia / Negeri terkecil di Malaysia|Perlis|Sarawak|Pahang
The King of Malaysia is called… / Raja Malaysia digelar…|Yang di-Pertuan Agong|Perdana Menteri|Menteri Besar
How many Rukun Negara principles? / Berapa prinsip Rukun Negara?|5|10|3
First Rukun Negara principle / Prinsip pertama Rukun Negara|Believe in God / Kepercayaan kepada Tuhan|Uphold the law / Kedaulatan undang-undang|Be polite / Kesopanan
How many stripes on our flag? / Berapa jalur pada bendera kita?|14|13|11
Points on our flag's star / Bucu bintang pada bendera|14|5|8
Which state is on Borneo? / Negeri di Borneo|Sabah|Kedah|Johor
Which state is famous for a historic city? / Negeri terkenal dengan bandar bersejarah|Melaka|Perlis|Kelantan
Sea between Peninsular Malaysia and Borneo / Laut antara Semenanjung dan Borneo|South China Sea / Laut China Selatan|Red Sea / Laut Merah|Black Sea / Laut Hitam
Who first shouted "Merdeka!" in 1957? / Siapa melaungkan "Merdeka!" pada 1957?|Tunku Abdul Rahman|Hang Tuah|Parameswara
Administrative centre of Malaysia / Pusat pentadbiran Malaysia|Putrajaya|Ipoh|Kuantan
Capital of Sarawak / Ibu negeri Sarawak|Kuching|Miri|Sibu
Capital of Sabah / Ibu negeri Sabah|Kota Kinabalu|Sandakan|Tawau`,
`The Pangkor Treaty was signed in… / Perjanjian Pangkor ditandatangani pada…|1874|1511|1957
First British Resident of Perak / Residen British pertama di Perak|J.W.W. Birch|Francis Light|Stamford Raffles
Japan occupied Malaya from… / Jepun menduduki Tanah Melayu dari…|1941-1945|1914-1918|1957-1963
The Malayan Union began in… / Malayan Union bermula pada…|1946|1957|1930
The Federation of Malaya began in… / Persekutuan Tanah Melayu bermula pada…|1948|1963|1941
Singapore left Malaysia in… / Singapura keluar dari Malaysia pada…|1965|1957|1970
The Rukun Negara was announced in… / Rukun Negara diisytiharkan pada…|1970|1957|1963
Second Prime Minister of Malaysia / Perdana Menteri kedua Malaysia|Tun Abdul Razak|Tunku Abdul Rahman|Tun Hussein Onn
Father of Development / Bapa Pembangunan|Tun Abdul Razak|Tun Hussein Onn|Parameswara
Father of Unity / Bapa Perpaduan|Tun Hussein Onn|Tun Abdul Razak|Hang Tuah
Lembah Bujang is in… / Lembah Bujang terletak di…|Kedah|Johor|Sabah
The Terengganu Stone tells about… / Batu Bersurat Terengganu menunjukkan…|the coming of Islam / kedatangan Islam|tin mining / lombong bijih|the Dutch / Belanda
Laksamana of Melaka famous for loyalty / Laksamana Melaka yang terkenal setia|Hang Tuah|Tun Perak|J.W.W. Birch
Bendahara who made Melaka strong / Bendahara yang menguatkan Melaka|Tun Perak|Francis Light|Alfonso de Albuquerque
The fort built by the Portuguese in Melaka / Kota yang dibina Portugis di Melaka|A Famosa|Stadthuys|Fort Cornwallis
Melaka became rich because of… / Melaka menjadi kaya kerana…|trade / perdagangan|gold mines / lombong emas|oil / minyak
Early people used tools made of… / Manusia awal menggunakan alat daripada…|stone / batu|plastic / plastik|steel / keluli
Perak Man was found in… / Perak Man ditemui di…|Lenggong|Kuching|Muar
Perak was famous for mining… / Perak terkenal dengan lombong…|tin / bijih timah|gold / emas|coal / arang batu
Main gas in the air / Gas utama dalam udara|nitrogen|oxygen / oksigen|carbon dioxide / karbon dioksida
Gas we need to breathe / Gas yang kita perlukan untuk bernafas|oxygen / oksigen|nitrogen|helium
Plants give out which gas in sunlight? / Tumbuhan membebaskan gas apa di bawah cahaya?|oxygen / oksigen|nitrogen|helium
Liquid to gas is called… / Cecair menjadi gas dipanggil…|evaporation / penyejatan|melting / peleburan|freezing / pembekuan
Gas to liquid is called… / Gas menjadi cecair dipanggil…|condensation / kondensasi|evaporation / penyejatan|melting / peleburan
Which one lets electricity pass? / Yang mana mengalirkan elektrik?|copper / kuprum|wood / kayu|rubber / getah
Force is measured in… / Daya diukur dalam unit…|newton|metre / meter|litre / liter
Tool that measures temperature / Alat mengukur suhu|thermometer / termometer|ruler / pembaris|scale / penimbang
Force between two rubbing things / Daya antara dua permukaan bergesel|friction / geseran|gravity / graviti|magnetism / kemagnetan
Energy from the Sun / Tenaga daripada Matahari|solar / suria|wind / angin|nuclear / nuklear
Which one is renewable energy? / Tenaga boleh baharu|wind / angin|coal / arang batu|petrol
Animals that eat plants and meat / Haiwan yang makan tumbuhan dan daging|omnivore / omnivor|herbivore / herbivor|carnivore / karnivor
A food chain starts with a… / Rantai makanan bermula dengan…|plant / tumbuhan|lion / singa|snake / ular
Earth takes about ___ days to go around the Sun. / Bumi mengambil kira-kira ___ hari mengelilingi Matahari.|365|30|7
What carries blood away from the heart? / Apakah yang membawa darah keluar dari jantung?|artery / arteri|vein / vena|nerve / saraf
Which travels faster? / Yang mana lebih laju?|light / cahaya|sound / bunyi|a car / kereta
Mixing red and yellow paint gives… / Cat merah campur kuning menjadi…|orange / jingga|green / hijau|purple / ungu
Largest ocean on Earth / Lautan terbesar di Bumi|Pacific / Pasifik|Atlantic / Atlantik|Indian / Hindi
Largest continent / Benua terbesar|Asia|Africa / Afrika|Europe / Eropah`]);
// more word pairs: each pair becomes a question
const addG=(k,L)=>L.forEach((t,i)=>{if(!t)return;const cur=GEN[k][i]||(GEN[k][i]=[]),seen=new Set(cur.map(p=>p[0]));W2(t).forEach(p=>{if(!seen.has(p[0]))cur.push(p);});});
addG('opp',['tall=short,wet=dry,old=new,left=right,push=pull,boy=girl','buy=sell,find=lose,laugh=cry,win=lose,deep=shallow,smooth=rough,asleep=awake,before=after','expand=shrink,accept=refuse,temporary=permanent,maximum=minimum,success=failure,ascend=descend,allow=forbid']);
addG('plural',['book=books,fox=foxes,hat=hats,dish=dishes,car=cars','woman=women,child=children,lady=ladies,wife=wives,bench=benches,fly=flies','ox=oxen,thief=thieves,hero=heroes,puppy=puppies,half=halves,loaf=loaves']);
Object.assign(PLWRONG,{woman:['womans','womens'],child:['childs','childes'],ox:['oxes','oxs'],mouse:['mouses','mices'],goose:['gooses','geeses']});
addG('past',['help=helped,open=opened,clean=cleaned,cook=cooked,wash=washed','give=gave,take=took,sing=sang,swim=swam,sleep=slept,tell=told,ride=rode','speak=spoke,break=broke,bring=brought,fight=fought,forget=forgot,wear=wore,steal=stole,freeze=froze']);
addG('syn',[null,'small=little,end=finish,scared=afraid,smart=clever,shout=yell,choose=pick','begin=commence,wrong=incorrect,strange=odd,famous=well-known,answer=reply,help=assist,ancient=very old']);
addG('enbm',['hand=tangan,eye=mata,door=pintu,chair=kerusi,shoe=kasut,bread=roti,tree=pokok,bird=burung,rain=hujan,small=kecil,blue=biru,eat=makan','kitchen=dapur,garden=taman,shop=kedai,farmer=petani,bridge=jambatan,beach=pantai,forest=hutan,picture=gambar,answer=jawapan,question=soalan,morning=pagi,cousin=sepupu','knowledge=ilmu,environment=alam sekitar,economy=ekonomi,population=penduduk,safety=keselamatan,responsibility=tanggungjawab,competition=pertandingan,journey=perjalanan,experience=pengalaman,freedom=kebebasan,unity=perpaduan,agriculture=pertanian']);
addG('lawan',['baru=lama,atas=bawah,masuk=keluar,kanan=kiri,basah=kering,hitam=putih','kuat=lemah,tebal=nipis,terang=gelap,tajam=tumpul,beli=jual,ingat=lupa','untung=rugi,setuju=bantah,tetap=sementara,rapat=renggang,untuk=daripada,hidup=mati'.replace('untuk=daripada,','')]);
addG('seerti',[null,'mula=awal,takut=gerun,kawan=sahabat','makan=santap,cantik=jelita,berani=gagah,susah=sukar,melihat=memandang']);
addG('bil',[null,'ikan=seekor,buku=sebuah,pokok=sebatang,kertas=sehelai,doktor=seorang,epal=sebiji,kereta=sebuah','mawar=sekuntum,stoking=sepasang,parang=sebilah,senapang=selaras,rantai=seutas,roti=sebuku,kunci=sebentuk'.replace(',kunci=sebentuk','')]);
WORDS[0].push(['cat','kucing'],['hand','tangan'],['door','pintu'],['tree','pokok'],['rain','hujan'],['bird','burung'],['bread','roti'],['blue','biru'],['eat','makan']);WORDS[0]=WORDS[0].filter((w,i,A)=>A.findIndex(x=>x[0]===w[0])===i);
WORDS[1].push(['kitchen','dapur'],['garden','taman'],['shop','kedai'],['farmer','petani'],['bridge','jambatan'],['beach','pantai'],['forest','hutan'],['picture','gambar']);
WORDS[2].push(['knowledge','ilmu'],['economy','ekonomi'],['safety','keselamatan'],['journey','perjalanan'],['freedom','kebebasan'],['unity','perpaduan'],['competition','pertandingan'],['agriculture','pertanian']);
SPELL.en[0].push(['ball','⚽'],['duck','🦆'],['milk','🥛'],['frog','🐸'],['key','🔑'],['egg','🥚']);SPELL.en[1].push(['monkey','🐵'],['guitar','🎸'],['turtle','🐢'],['cheese','🧀'],['rocket','🚀'],['tomato','🍅']);SPELL.en[2].push(['crocodile','🐊'],['pineapple','🍍'],['telescope','🔭'],['volcano','🌋'],['strawberry','🍓'],['dinosaur','🦖']);
SPELL.bm[0].push(['itik','🦆'],['susu','🥛'],['gigi','🦷'],['katak','🐸'],['baju','👕'],['telur','🥚']);SPELL.bm[1].push(['monyet','🐵'],['pensel','✏️'],['ayam','🐔'],['kunci','🔑'],['lembu','🐄'],['pintu','🚪']);SPELL.bm[2].push(['buaya','🐊'],['nanas','🍍'],['dinosaur','🦖'],['kapal terbang','✈️'],['gitar','🎸'],['jagung','🌽']);SPELL.bm[2]=SPELL.bm[2].filter(w=>!w[0].includes(' '));
// ---- MATH: many kinds of questions. Numbers are new every time. mk(question, right, wrong list) ----
const NM=['Siti','Ali','Mei','Ravi','Aina','Adam','Lina','Kumar'],R2=(a,b)=>a-1+rnd(b-a+1),rm=c=>'RM'+(c/100).toFixed(c%100?2:0),gcd=(a,b)=>b?gcd(b,a%b):a;
function mk(q,ans,wrong,f){f=f||String;const t=f(ans),S=[];for(const w of shuffle(wrong||[])){const k=typeof w==='string'?w:w<0&&!(ans<0)&&f===String?null:f(w);if(k!==null&&k!==t&&!S.includes(k))S.push(k);}if(typeof ans==='number')for(let d=1;S.length<3&&d<30;d++){const k=f(ans+(d%2?1:-1)*Math.ceil(d/2)*(f===rm?50:1));if(k!==t&&!S.includes(k)&&(ans<0||ans+(d%2?1:-1)*Math.ceil(d/2)>=0))S.push(k);}return {q,opts:shuffle([{t,c:true}].concat(S.slice(0,3).map(t=>({t,c:false}))))};}
const near=(n,d)=>[n+d,n-d,n+2*d];
const MATHX=[[
 ()=>{const n=R2(2,9),e=pick(['🍎','⭐','🐟','🌸','⚽']);return mk('How many? '+e.repeat(n),n,near(n,1));},
 ()=>{const a=R2(1,8),b=R2(1,9);return mk(`${a} + ___ = ${a+b}`,b,near(b,1));},
 ()=>{const a=R2(10,60),b=a+pick([-9,-5,-2,3,6,10]);return mk(`Which number is the biggest?`,Math.max(a,b),[Math.min(a,b),Math.min(a,b)-1]);},
 ()=>{const a=R2(10,60),b=a+pick([4,8,11,15]);return mk('Which number is the smallest?',a,[b,b+5]);},
 ()=>{const s=pick([2,5,10]),a=s*R2(1,5);return mk(`What comes next? ${a}, ${a+s}, ${a+2*s}, ___`,a+3*s,near(a+3*s,s===2?1:s));},
 ()=>{const n=R2(11,79);return mk('What number comes after '+n+'?',n+1,[n-1,n+2,n+10]);},
 ()=>{const n=R2(11,79);return mk('What number comes before '+n+'?',n-1,[n+1,n-2,n-10]);},
 ()=>{const t=R2(1,9),o=R2(1,9);return mk(`${t} tens and ${o} ones is…`,t*10+o,[o*10+t,t+o,t*10+o+1]);},
 ()=>{const q=pick([['triangle',3],['square',4],['rectangle',4],['circle',0]]);return mk(`How many sides does a ${q[0]} have?`.replace('sides does a circle','corners does a circle'),q[1],[3,4,5,0,6]);},
 ()=>{const a=R2(3,9),b=R2(1,9),n=pick(NM);return mk(`${n} has ${a} sweets and gets ${b} more. How many now?`,a+b,near(a+b,1));},
 ()=>{const a=R2(5,12),b=R2(1,4),n=pick(NM);return mk(`${n} has ${a} balloons. ${b} fly away. How many are left?`,a-b,[a+b,a-b+1,a-b-1]);},
 ()=>{const a=R2(1,9),b=R2(1,9);return mk(`A pen is RM${a}. A book is RM${b}. How much for both?`,a+b,near(a+b,1),v=>'RM'+v);},
 ()=>{const h=R2(1,11);return mk(`It is ${h} o'clock. What time is it in 1 hour?`,(h+1)+" o'clock",[(h+2)+" o'clock",(h||12)+" o'clock",(h+3)+" o'clock"]);},
 ()=>{const n=R2(2,9);return mk(`Double ${n} is…`,n*2,[n*2+1,n+2,n*2-1]);}
],[
 ()=>{const n=R2(11,98);if(n%10===5||n%10===0)return MATHX[1][1]();const r=Math.round(n/10)*10;return mk(`Round ${n} to the nearest 10.`,r,[r+10,r-10,n]);},
 ()=>{const a=R2(2,9),b=R2(2,9);return mk(`${a*b} ÷ ${a} = ?`,b,near(b,1));},
 ()=>{const a=R2(1,9),b=R2(1,9),c=R2(1,9);const q=pick([['hundreds',a],['tens',b],['ones',c]]);if(new Set([a,b,c]).size<3)return MATHX[1][1]();return mk(`In ${a}${b}${c}, which digit is in the ${q[0]} place?`,q[1],[a,b,c].filter(v=>v!==q[1]));},
 ()=>{const d=pick([4,5,6,8,10]),a=R2(1,d-2);return mk(`Which fraction is the biggest?`,`${a+1}/${d}`,[`${a}/${d}`,`${a}/${d+2}`]);},
 ()=>{const d=pick([5,6,7,8,9]),a=R2(1,2),b=R2(1,2);return mk(`${a}/${d} + ${b}/${d} = ?`,`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a+b+1}/${d}`]);},
 ()=>{const l=R2(4,12),w=R2(2,l-1);return mk(`A rectangle is ${l} cm long and ${w} cm wide. What is its perimeter?`,2*(l+w),[l+w,l*w===2*(l+w)?l*w+2:l*w,2*(l+w)+2],v=>v+' cm');},
 ()=>{const s=R2(2,12);return mk(`A square has sides of ${s} cm. What is its perimeter?`,4*s,[2*s,3*s,4*s+4],v=>v+' cm');},
 ()=>{const h=R2(1,10),m=pick([0,10,15,20]),d=pick([15,30]);const t=(h,m)=>h+':'+String(m).padStart(2,'0');return mk(`It is ${t(h,m)}. What time is it in ${d} minutes?`,t(h,m+d),[t(h+1,m),t(h,m+d+5),t(h+1,m+d)]);},
 ()=>{const q=pick([['minutes in 1 hour',60,[100,30,24]],['hours in 1 day',24,[12,60,7]],['days in 1 week',7,[5,10,30]],['months in 1 year',12,[10,24,7]],['cm in 1 metre',100,[10,1000,60]],['g in 1 kg',1000,[100,10,60]],['ml in 1 litre',1000,[100,10,60]],['seconds in 1 minute',60,[100,30,24]],['sen in RM1',100,[10,50,1000]]]);return mk(`How many ${q[0]}?`,q[1],q[2]);},
 ()=>{const s=pick([3,4,6,7,8,9]),a=R2(1,9);return mk(`What comes next? ${a}, ${a+s}, ${a+2*s}, ___`,a+3*s,near(a+3*s,1));},
 ()=>{const a=R2(2,9),b=R2(2,9),n=pick(NM);return mk(`${n} has ${a} bags with ${b} marbles each. How many marbles?`,a*b,[a+b===a*b?a*b+3:a+b,a*b+a,a*b-b]);},
 ()=>{const a=R2(2,6),b=R2(2,9),n=pick(NM);return mk(`${n} shares ${a*b} cookies equally with ${a} friends in total. How many each?`.replace(' with '+a+' friends in total',' among '+a+' friends'),b,near(b,1));},
 ()=>{const p=R2(2,18)*50;return mk(`You pay RM10 for food that costs ${rm(p)}. How much change?`,1000-p,[1000-p+100,1000-p-50,1000-p+50],rm);},
 ()=>{const a=R2(3,9),b=R2(2,9);return mk(`${a} × ___ = ${a*b}`,b,near(b,1));},
 ()=>{const n=R2(5,40);const e=n%2===0;return mk(`Which number is ${e?'even':'odd'}?`,n,[n+1,n+3]);},
 ()=>{const q=pick([['pentagon',5],['hexagon',6],['octagon',8],['triangle',3]]);return mk(`How many sides does ${q[0]==='octagon'?'an':'a'} ${q[0]} have?`,q[1],[3,4,5,6,8,10].filter(v=>v!==q[1]));},
 ()=>{const n=R2(2,10)*2;return mk(`Half of ${n} is…`,n/2,[n/2+1,n/2-1,n*2]);}
],[
 ()=>{const d=pick([2,3,4,5,10]),n=R2(2,9);return mk(`1/${d} of ${d*n} is…`,n,near(n,1));},
 ()=>{const d=pick([3,4,5]),k=R2(2,d-1),n=R2(2,9);return mk(`${k}/${d} of ${d*n} is…`,k*n,[n,k*n+n,d*n-k*n===k*n?k*n+1:d*n-k*n]);},
 ()=>{const p=pick([10,20,25,50]),b=pick([20,40,60,80,100,200]);return mk(`${p}% of ${b} is…`,p*b/100,[p===b?p+5:p,p*b/100+5,p*b/50]);},
 ()=>{const l=R2(3,12),w=R2(2,9);return mk(`A rectangle is ${l} cm by ${w} cm. What is its area?`,l*w,[2*(l+w),l*w+l,l+w],v=>v+' cm²');},
 ()=>{const b=R2(2,10),h=R2(1,6)*2;return mk(`A triangle has base ${b} cm and height ${h} cm. What is its area?`,b*h/2,[b*h,b+h,b*h/2+b],v=>v+' cm²');},
 ()=>{const a=R2(2,5),b=R2(2,5),c=R2(2,5);return mk(`A box is ${a} × ${b} × ${c} cm. What is its volume?`,a*b*c,[a+b+c,a*b+c,a*b*c+a],v=>v+' cm³');},
 ()=>{const m=R2(4,12),d=R2(1,3);return mk(`What is the average of ${m-d}, ${m} and ${m+d}?`,m,[m+1,3*m,m-1]);},
 ()=>{const x=R2(2,15),b=R2(2,12);return mk(`x + ${b} = ${x+b}. What is x?`,x,[x+b*2,x+1,x-1]);},
 ()=>{const x=R2(2,9),a=R2(2,9);return mk(`${a}x = ${a*x}. What is x?`,x,[a*x-a===x?x+2:a*x-a,x+1,x-1]);},
 ()=>{const a=R2(2,9),b=R2(2,6),c=R2(2,6);return mk(`${a} + ${b} × ${c} = ?`,a+b*c,[(a+b)*c,a+b+c,a*b+c]);},
 ()=>{const a=R2(20,80),b=R2(20,80);return mk(`Two angles of a triangle are ${a}° and ${b}°. What is the third?`,180-a-b,[180-a,360-a-b,190-a-b],v=>v+'°');},
 ()=>{const a=R2(11,79),b=R2(11,79);return mk(`${(a/10).toFixed(1)} + ${(b/10).toFixed(1)} = ?`,(a+b)/10,[(a+b+10)/10,(a+b-1)/10,(a+b+1)/10],v=>v.toFixed(1));},
 ()=>{const a=R2(1,8),b=a+R2(1,8);return mk(`${a} − ${b} = ?`,a-b,[b-a,a+b,a-b-1],v=>v<0?'−'+-v:String(v));},
 ()=>{const p=pick([11,13,17,19,23,29,31]);return mk('Which one is a prime number?',p,[pick([9,15,21]),pick([25,27,33])]);},
 ()=>{const n=R2(2,10);return mk(`${n}² = ?`,n*n,[n===2?6:n*2,n*n+n,n*n-1]);},
 ()=>{const s=pick([40,50,60,80]),h=R2(2,5);return mk(`A car goes ${s} km in 1 hour. How far in ${h} hours?`,s*h,[s*h+s,s+h,s*h-s],v=>v+' km');},
 ()=>{const k=R2(2,5),a=R2(1,4),b=a+R2(1,4),g=gcd(a,b);if(b===a)return MATHX[2][0]();return mk(`Simplify ${a/g*k}/${b/g*k}.`,`${a/g}/${b/g}`,[`${a/g+1}/${b/g+1}`,`${a/g}/${b/g+1}`,`${a/g+1}/${b/g+2}`]);},
 ()=>{const q=pick([['1/2','50%','0.5'],['1/4','25%','0.25'],['3/4','75%','0.75'],['1/5','20%','0.2'],['1/10','10%','0.1']]);const L=['50%','25%','75%','20%','10%'].filter(v=>v!==q[1]);return Math.random()<.5?mk(`${q[0]} as a percentage is…`,q[1],L):mk(`${q[2]} as a percentage is…`,q[1],L);},
 ()=>{const p=pick([20,30,40,50,60,80,100]),d=pick([10,20,50]),n=pick(NM);return mk(`A bag costs RM${p}. It is ${d}% off. How much does ${n} pay?`,p*(100-d)/100,[p*d/100===p*(100-d)/100?p:p*d/100,p,p*(100-d)/100+5],v=>'RM'+(v%1?v.toFixed(2):v));},
 ()=>{const c=R2(2,5),b=R2(3,8),n=pick(NM);const a=c*b;return mk(`${c} pens cost RM${a}. How much is 1 pen?`,b,near(b,1),v=>'RM'+v);}
]];
const lastX=[];
function mathX(g){const L=MATHX[band(g)];let i=rnd(L.length)-1;for(let t=0;t<8&&lastX.includes(i);t++)i=rnd(L.length)-1;lastX.push(i);if(lastX.length>5)lastX.shift();return L[i]();} // 5 different kinds in a row
// written questions come out like a shuffled pack of cards: no repeats until all have been used
const deck={};function bankQ(subj,b){const k=subj+b;if(!deck[k]||!deck[k].length)deck[k]=shuffle(BANK[subj][b]);return deck[k].pop();}
