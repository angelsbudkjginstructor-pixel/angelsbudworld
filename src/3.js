// Word Match pairs [English, Bahasa Malaysia] per band
const WORDS=[
 [['cat','kucing'],['water','air'],['book','buku'],['house','rumah'],['fish','ikan'],['sun','matahari'],['red','merah'],['big','besar']],
 [['school','sekolah'],['teacher','guru'],['friend','kawan'],['family','keluarga'],['market','pasar'],['river','sungai'],['mountain','gunung'],['window','tingkap']],
 [['library','perpustakaan'],['science','sains'],['government','kerajaan'],['neighbour','jiran'],['holiday','cuti'],['health','kesihatan'],['music','muzik'],['history','sejarah']]
];
// Spell It: [word, picture] per language and band
const SPELL={
 en:[[['cat','🐱'],['dog','🐶'],['sun','☀️'],['fish','🐟'],['book','📖'],['star','⭐'],['moon','🌙'],['cake','🍰'],['tree','🌳'],['bird','🐦']],
     [['apple','🍎'],['house','🏠'],['flower','🌸'],['school','🏫'],['rabbit','🐰'],['banana','🍌'],['orange','🍊'],['pencil','✏️'],['train','🚆'],['clock','⏰']],
     [['elephant','🐘'],['rainbow','🌈'],['mountain','⛰️'],['computer','💻'],['football','⚽'],['umbrella','☂️'],['butterfly','🦋'],['airplane','✈️'],['kangaroo','🦘'],['hospital','🏥']]],
 bm:[[['ikan','🐟'],['buku','📖'],['bulan','🌙'],['topi','🧢'],['nasi','🍚'],['kuda','🐴'],['api','🔥'],['roti','🍞'],['bola','⚽'],['sapu','🧹']],
     [['kucing','🐱'],['rumah','🏠'],['bunga','🌸'],['pisang','🍌'],['gajah','🐘'],['kereta','🚗'],['burung','🐦'],['hujan','🌧️'],['kasut','👟'],['bintang','⭐']],
     [['sekolah','🏫'],['pelangi','🌈'],['komputer','💻'],['gunung','⛰️'],['payung','☂️'],['hospital','🏥'],['basikal','🚲'],['jambatan','🌉'],['matahari','☀️'],['kapal','🚢']]]
};
// Sort It: bins [label, icon] and items [text, binIndex] per band
const SORTS=[
 {bins:[['Living / Hidup','🌱'],['Non-living / Bukan hidup','🪨']],items:[['dog / anjing',0],['tree / pokok',0],['rock / batu',1],['fish / ikan',0],['chair / kerusi',1],['flower / bunga',0],['car / kereta',1],['bird / burung',0]]},
 {bins:[['Solid / Pepejal','🧊'],['Liquid / Cecair','💧'],['Gas','💨']],items:[['ice / ais',0],['water / air',1],['air / udara',2],['milk / susu',1],['wood / kayu',0],['steam / wap',2],['juice / jus',1],['stone / batu',0]]},
 {bins:[['Mammal / Mamalia','🐘'],['Bird / Burung','🐦'],['Fish / Ikan','🐟']],items:[['whale / ikan paus',0],['eagle / helang',1],['shark / jerung',2],['cat / kucing',0],['penguin / penguin',1],['salmon / salmon',2],['bat / kelawar',0],['owl / burung hantu',1]]}
];

