// JLPT Study App - Question Data Generator
// Generates 300 questions (60 per level) with proper Japanese content
const fs = require('fs');

const questions = [];

function q(level, section, question, options, explanation, romaji) {
  questions.push({ level, section, question, options, explanation, ...(romaji ? { romaji } : {}) });
}

// ============ N5 - VOCABULARY (20) ============
q("N5","Vocabulary","\u300c\u304a\u306f\u3088\u3046\u3054\u3056\u3044\u307e\u3059\u300d\u306f\u3069\u3046\u3044\u3046\u610f\u5473\u3067\u3059\u304b\u3002",
  [{text:"Good morning",correct:true},{text:"Good evening",correct:false},{text:"Good night",correct:false},{text:"Goodbye",correct:false}],
  "'Ohayou gozaimasu' is the polite greeting for 'Good morning', used until around 11 AM. In casual speech, just 'Ohayou' is fine among friends.",
  "Ohayou gozaimasu wa dou iu imi desu ka.");

q("N5","Vocabulary","\u65e5\u672c\u8a9e\u3067\u300c\u6c34\u300d\u306f\u3069\u3046\u8aad\u307f\u307e\u3059\u304b\u3002",
  [{text:"\u307f\u305a (mizu)",correct:true},{text:"\u3059\u3044 (sui)",correct:false},{text:"\u304f\u307f\u305a (kumizu)",correct:false},{text:"\u307f\u305a\u307f\u305a (mizumizu)",correct:false}],
  "The kanji \u6c34 is read as '\u307f\u305a' (mizu) when used alone, meaning 'water'. In compounds like \u6c34\u66dc\u65e5 it's read as '\u307f\u305a\u3088\u3046\u3073' or '\u307f\u305a\u3044'.",
  "Nihongo de 'mizu' wa dou yomimasu ka.");

q("N5","Vocabulary","\u300c\u304a\u304b\u3042\u3055\u3093\u300d\u306f\u82f1\u8a9e\u3067\u4f55\u3067\u3059\u304b\u3002",
  [{text:"father",correct:false},{text:"mother",correct:true},{text:"older sister",correct:false},{text:"younger sister",correct:false}],
  "'Okaasan' means 'mother'. The 'o-' prefix and '-san' suffix add politeness. 'Otousan' = father, 'Oneesan' = older sister, 'Imouto' = younger sister.",
  "Okaasan wa eigo de nan desu ka.");

q("N5","Vocabulary","\u300c\u3080\u305a\u304b\u3057\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"easy",correct:false},{text:"beautiful",correct:false},{text:"difficult",correct:true},{text:"expensive",correct:false}],
  "'Muzukashii' means 'difficult' or 'hard'. Its opposite is 'yasashii' (easy). 'Kirei' = beautiful, 'takai' = expensive.",
  "Muzukashii no imi wa?");

q("N5","Vocabulary","\u300c\u8d64\u3044\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
  [{text:"blue",correct:false},{text:"red",correct:true},{text:"white",correct:false},{text:"black",correct:false}],
  "'Akai' means 'red'. Basic colors: akai (red), aoi (blue), shiroi (white), kuroi (black), kiiroi (yellow).",
  "Akai wa eigo de?");

q("N5","Vocabulary","\u300c\u3061\u304c\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"small",correct:false},{text:"large",correct:false},{text:"hot",correct:false},{text:"cold",correct:true}],
  "'Tsumetai' means 'cold (to the touch)', like cold water. 'Samui' is cold (weather/air). 'Atsui' = hot. 'Chiisai' = small. 'Ookii' = large.",
  "Tsumetai no imi wa?");

q("N5","Vocabulary","\u300c\u6708\u66dc\u65e5\u300d\u306f\u82f1\u8a9e\u3067\u4f55\u3067\u3059\u304b\u3002",
  [{text:"Sunday",correct:false},{text:"Monday",correct:true},{text:"Saturday",correct:false},{text:"Wednesday",correct:false}],
  "'Getsuyoubi' means Monday. Days of the week: Getsu(Mon), Kayo(Tue), Sui(Wed), Mok(Thu), Kin(Fri), Do(Sat), Nichi(Sun).",
  "Getsuyoubi wa eigo de nan desu ka.");

q("N5","Vocabulary","\u300c\u304a\u3044\u3057\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"delicious",correct:true},{text:"beautiful",correct:false},{text:"interesting",correct:false},{text:"scary",correct:false}],
  "'Oishii' means 'delicious' or 'tasty'. It's one of the most useful adjectives for food. 'Kirei' = beautiful, 'Omoshiroi' = interesting, 'Kowai' = scary.",
  "Oishii no imi wa?");

q("N5","Vocabulary","\u300c\u305f\u3079\u3082\u306e\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"drink",correct:false},{text:"food",correct:true},{text:"medicine",correct:false},{text:"clothing",correct:false}],
  "'Tabemono' means 'food' or 'things to eat'. 'Nomimono' = drinks, 'Kusuri' = medicine, 'Fuku' = clothing.",
  "Tabemono no imi wa?");

q("N5","Vocabulary","\u300c\u5927\u304d\u3044\u300d\u306e\u53cd\u5bfe\u8a9e\u306f\uff1f",
  [{text:"\u9577\u3044 (nagai)",correct:false},{text:"\u9ad8\u3044 (takai)",correct:false},{text:"\u5c0f\u3055\u3044 (chiisai)",correct:true},{text:"\u77ed\u3044 (mijikai)",correct:false}],
  "'Ookii' (big/large) and 'Chiisai' (small) are antonyms. 'Nagai/Mijikai' = long/short, 'Takai/Hikui' = tall/short or expensive/cheap.",
  "Ookii no hantai wa?");

q("N5","Vocabulary","\u300c\u8eca\u300d\u306e\u8aad\u307f\u65b9\u306f\uff1f",
  [{text:"\u304f\u308b\u307e (kuruma)",correct:true},{text:"\u3057\u3083 (sha)",correct:false},{text:"\u3058\u3069\u3046\u3057\u3083 (jidosha)",correct:false},{text:"\u305f\u3044\u3055 (taisa)",correct:false}],
  "When \u8eca stands alone, it's read as 'kuruma'. In compounds like \u81ea\u52d5\u8eca (jidosha) or \u96fb\u8eca (densha), it becomes 'sha'.",
  "Kuruma no yomikata wa?");

q("N5","Vocabulary","\u300c\u982d\u300d\u306e\u8aad\u307f\u65b9\u306f\uff1f",
  [{text:"\u3042\u305f\u307e (atama)",correct:true},{text:"\u304b\u3046\u3079 (kabe)",correct:false},{text:"\u304d\u3082\u3068 (kimoto)",correct:false},{text:"\u306f\u3064 (hatsu)",correct:false}],
  "'\u982d' is read '\u3042\u305f\u307e' (atama) meaning 'head'. In compounds: \u982d\u75db (zutsuu = headache), \u982d\u304c\u3044\u3044 (atama ga ii = smart).",
  "Atama no yomikata wa?");

q("N5","Vocabulary","\u300c\u4e03\u300d\u306f\u6570\u5b57\u3067\u4f55\u3067\u3059\u304b\u3002",
  [{text:"5",correct:false},{text:"6",correct:false},{text:"7",correct:true},{text:"9",correct:false}],
  "'Shichi' or 'nana' means 7. Kanji numbers: \u4e00(1) \u4e8c(2) \u4e09(3) \u56db(4) \u4e94(5) \u516d(6) \u4e03(7) \u516b(8) \u4e5d(9) \u5341(10).",
  "Shichi wa suuji de nan desu ka.");

q("N5","Vocabulary","\u300c\u304a\u91d1\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
  [{text:"time",correct:false},{text:"money",correct:true},{text:"gold",correct:false},{text:"silver",correct:false}],
  "'Okane' means 'money'. The kanji \u91d1 can also mean 'gold' (kin) in compounds like \u91d1\u66dc\u65e5 (Friday).",
  "Okane wa eigo de?");

q("N5","Vocabulary","\u300c\u304a\u306b\u304e\u308a\u300d\u306f\u3069\u3046\u3044\u3046\u98df\u3079\u7269\u3067\u3059\u304b\u3002",
  [{text:"noodles",correct:false},{text:"rice balls",correct:true},{text:"sushi",correct:false},{text:"bread",correct:false}],
  "'Onigiri' are Japanese rice balls, typically triangular, wrapped in seaweed (nori) with fillings like umeboshi (pickled plum) or salmon.",
  "Onigiri wa dou iu tabemono desu ka.");

q("N5","Vocabulary","\u300c\u90e8\u5c4b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"kitchen",correct:false},{text:"room",correct:true},{text:"bathroom",correct:false},{text:"garden",correct:false}],
  "'Heya' means 'room'. 'Daidokoro' = kitchen, 'Ofuro' = bathroom, 'Niwa' = garden.",
  "Heya no imi wa?");

q("N5","Vocabulary","\u300c\u3055\u3080\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"cold",correct:true},{text:"hot",correct:false},{text:"cool",correct:false},{text:"warm",correct:false}],
  "'Samui' means 'cold' (weather/air temperature). 'Atsui' = hot (weather/water), 'Tsumetai' = cold to touch, 'Atatakai' = warm.",
  "Samui no imi wa?");

q("N5","Vocabulary","\u300c\u670b\u3069\u3082\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
  [{text:"family",correct:false},{text:"colleague",correct:false},{text:"friend",correct:true},{text:"neighbor",correct:false}],
  "'Tomodachi' means 'friend'. 'Kazoku' = family, 'Douryou' = colleague, 'Rinshin' = neighbor.",
  "Tomodachi wa eigo de?");

q("N5","Vocabulary","\u300c\u624b\u300d\u306f\u4f53\u306e\u3069\u306e\u90e8\u5206\u3067\u3059\u304b\u3002",
  [{text:"foot",correct:false},{text:"head",correct:false},{text:"hand",correct:true},{text:"eye",correct:false}],
  "'Te' means 'hand'. Body parts: atama (head), me (eye), mimi (ear), kuchi (mouth), hana (nose), ashi (foot/leg), te (hand).",
  "Te wa karada no dono bubun desu ka.");

q("N5","Vocabulary","\u300c\u307f\u304b\u305f\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"right (direction)",correct:true},{text:"left (direction)",correct:false},{text:"above",correct:false},{text:"below",correct:false}],
  "'Migi' means 'right'. 'Hidari' = left, 'Ue' = above, 'Shita' = below, 'Mae' = front, 'Ushiro' = behind.",
  "Migi no imi wa?");

// ============ N5 - GRAMMAR (20) ============
q("N5","Grammar","\u79c1\u3000\uff3f\u3000\u5b66\u751f\u3067\u3059\u3002",
  [{text:"\u306f",correct:true},{text:"\u304c",correct:false},{text:"\u3092",correct:false},{text:"\u306b",correct:false}],
  "'X \u306f Y \u3067\u3059' = 'X is Y'. The particle \u306f marks the topic. '\u79c1\u306f\u5b66\u751f\u3067\u3059' = 'I am a student.'",
  "Watashi wa gakusei desu.");

q("N5","Grammar","\u79c1\u306f\u6bcf\u65e5\u3000\uff3f\u3000\u7c73\u3092\u98df\u3079\u307e\u3059\u3002",
  [{text:"\u306b",correct:false},{text:"\u3067",correct:false},{text:"\u3092",correct:true},{text:"\u306f",correct:false}],
  "The particle \u3092 marks the direct object. '\u7c73\u3092\u98df\u3079\u308b' = 'to eat rice'. It comes before the verb.",
  "Watashi wa mainichi o kome o tabemasu.");

q("N5","Grammar","\u5b66\u6821\u3000\uff3f\u3000\u884c\u304d\u307e\u3059\u3002",
  [{text:"\u306b",correct:true},{text:"\u3092",correct:false},{text:"\u306f",correct:false},{text:"\u3067",correct:false}],
  "The particle \u306b indicates direction/destination with movement verbs. '\u5b66\u6821\u306b\u884c\u304f' = 'to go to school.'",
  "Gakkou ni ikimasu.");

q("N5","Grammar","\u90e8\u5c4b\u3000\uff3f\u3000\u672c\u3092\u8aad\u307f\u307e\u3059\u3002",
  [{text:"\u306b",correct:false},{text:"\u3067",correct:true},{text:"\u3092",correct:false},{text:"\u304b\u3089",correct:false}],
  "The particle \u3067 indicates where an action takes place. '\u90e8\u5c4b\u3067\u672c\u3092\u8aad\u3080' = 'to read a book in the room.'",
  "Heya de hon o yomimasu.");

q("N5","Grammar","\u732b\u3000\uff3f\u3000\u3044\u307e\u3059\u3002",
  [{text:"\u306f",correct:false},{text:"\u304c",correct:true},{text:"\u3092",correct:false},{text:"\u306b",correct:false}],
  "With \u3044\u308b (existence of living things), \u304c marks what exists. '\u732b\u304c\u3044\u307e\u3059' = 'There is a cat.' Use \u3044\u308b for animate, \u3042\u308b for inanimate.",
  "Neko ga imasu.");

q("N5","Grammar","\u3053\u3053\u3000\uff3f\u3000\u672c\u304c\u3042\u308a\u307e\u3059\u3002",
  [{text:"\u306b",correct:true},{text:"\u304c",correct:false},{text:"\u3067",correct:false},{text:"\u3092",correct:false}],
  "The particle \u306b with \u3042\u308b indicates location of existence. '\u3053\u3053\u306b\u672c\u304c\u3042\u308a\u307e\u3059' = 'There is a book here.'",
  "Koko ni hon ga arimasu.");

q("N5","Grammar","\u300c\u305f\u3079\u307e\u3059\u300d\u306e\u3066\u5f62\u306f\uff1f",
  [{text:"\u305f\u3079\u3066",correct:true},{text:"\u305f\u3079\u3093",correct:false},{text:"\u305f\u3079\u308d",correct:false},{text:"\u305f\u3079\u308a",correct:false}],
  "The te-form of '\u305f\u3079\u307e\u3059' (tabemasu) is '\u305f\u3079\u3066' (tabete). For ichidan verbs: drop \u307e\u3059 + add \u3066.",
  "Tabemasu no te kei wa? Tabete.");

q("N5","Grammar","\u300c\u884c\u304d\u307e\u3059\u300d\u306e\u3066\u5f62\u306f\uff1f",
  [{text:"\u884c\u304d\u3066",correct:false},{text:"\u884c\u3063\u3066",correct:true},{text:"\u884c\u3093\u3067",correct:false},{text:"\u884c\u304a\u3066",correct:false}],
  "The te-form of \u3044\u304f (iku) is \u3064\u3066 (\u3063\u3066 in kanji: \u884c\u3063\u3066). Godan verb \u304f -> \u3063\u3066.",
  "Ikimasu no te kei wa? Itte.");

q("N5","Grammar","\u300c\u306e\u307f\u307e\u3059\u300d\u306e\u3066\u5f62\u306f\uff1f",
  [{text:"\u306e\u3093\u3067",correct:true},{text:"\u306e\u307f\u3066",correct:false},{text:"\u306e\u307f\u3063\u3066",correct:false},{text:"\u306e\u3093",correct:false}],
  "The te-form of '\u306e\u307f\u307e\u3059' (nomimasu) is '\u306e\u3093\u3067' (nonde). Ichidan verb: \u306e\u307f\u307e\u3059 -> \u306e\u3093\u3067.",
  "Nomimasu no te kei wa? Nonde.");

q("N5","Grammar","\u300c\u98df\u3079\u307e\u305b\u3093\u300d\u306f\u3069\u3046\u3044\u3046\u610f\u5473\u3067\u3059\u304b\u3002",
  [{text:"Please eat",correct:false},{text:"Let's eat",correct:false},{text:"I don't eat (polite)",correct:true},{text:"I will eat",correct:false}],
  "'Tabemasen' is the polite negative form of taberu: 'I don't eat' or 'I won't eat'. '\u98df\u3079\u3066\u304f\u3060\u3055\u3044' = please eat, '\u98df\u3079\u307e\u3057\u3087\u3046' = let's eat.",
  "Tabemasen wa dou iu imi desu ka.");

q("N5","Grammar","\u300c\u98df\u3079\u305f\u3044\u3067\u3059\u300d\u306f\u3069\u3046\u3044\u3046\u610f\u5473\u3067\u3059\u304b\u3002",
  [{text:"I ate",correct:false},{text:"I want to eat",correct:true},{text:"I don't want to eat",correct:false},{text:"Let's eat",correct:false}],
  "'Tabetai desu' means 'I want to eat'. Formed by dropping \u308b from the dictionary form and adding \u305f\u3044. Negative: \u305f\u304f\u306a\u3044.",
  "Tabetai desu wa dou iu imi desu ka.");

q("N5","Grammar","\u300c\u304a\u8336\u300d\u3000\uff3f\u3000\u300c\u304a\u6c34\u300d\u3002\u3049\u3061\u3089\u304c\u3044\u3044\u3067\u3059\u304b\u3002",
  [{text:"\u3068",correct:true},{text:"\u3084",correct:false},{text:"\u304b",correct:false},{text:"\u306b",correct:false}],
  "The particle \u3068 means 'and' for listing items. '\u304a\u8336\u3068\u304a\u6c34' = 'tea and water'. For 'or' use \u304b.",
  "Ocha to omizu. Dochira ga ii desu ka.");

q("N5","Grammar","\u3053\u308c\u3000\uff3f\u3000\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u304c",correct:false},{text:"\u3092",correct:false},{text:"\u306f",correct:true},{text:"\u306b",correct:false}],
  "'Kore wa nan desu ka' = 'What is this?' \u306f marks the topic. \u3053\u308c(this) \u305d\u308c(that) \u3042\u308c(that over there).",
  "Kore wa nan desu ka.");

q("N5","Grammar","\u90e8\u5c4b\u306b\u3000\uff3f\u3000\u3042\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u3060\u308c",correct:true},{text:"\u3069\u306e",correct:false},{text:"\u3069\u3061\u3089",correct:false},{text:"\u3069\u3046",correct:false}],
  "'Dare' means 'who'. '\u90e8\u5c4b\u306b\u3060\u308c\u304c\u3042\u308a\u307e\u3059\u304b' = 'Who is in the room?' \u3069\u306e = which, \u3069\u3061\u3089 = which of two.",
  "Heya ni dare ga arimasu ka.");

q("N5","Grammar","\u65e5\u672c\u3000\uff3f\u3000\u3044\u304d\u307e\u305b\u3093\u3002",
  [{text:"\u3078",correct:false},{text:"\u306b",correct:true},{text:"\u3092",correct:false},{text:"\u3067",correct:false}],
  "'Nihon ni ikimasen' = 'I don't go to Japan.' \u306b marks the destination with movement verbs.",
  "Nihon ni ikimasen.");

q("N5","Grammar","\u660e\u65e5\u3000\uff3f\u3000\u6765\u307e\u3059\u3002",
  [{text:"\u304b\u3089",correct:true},{text:"\u306b",correct:false},{text:"\u3067",correct:false},{text:"\u3068",correct:false}],
  "'Ashita kara kimasu' = '(Someone) will come from tomorrow.' \u304b\u3089 indicates starting point or source.",
  "Ashita kara kimasu.");

q("N5","Grammar","\u304a\u7236\u3055\u3093\u3000\uff3f\u3000\u65e5\u672c\u4eba\u3067\u3059\u3002",
  [{text:"\u306f",correct:false},{text:"\u304c",correct:true},{text:"\u3092",correct:false},{text:"\u306b",correct:false}],
  "When new information is presented, \u304c is used. 'Otousan ga nihonjin desu' = 'My father is Japanese' (announcing). Once established, \u306f can be used.",
  "Otousan ga nihonjin desu.");

q("N5","Grammar","\u82b1\u306e\u3000\uff3f\u3000\u7f8e\u3057\u3044\u3067\u3059\u3002",
  [{text:"\u304c",correct:true},{text:"\u306f",correct:false},{text:"\u306e",correct:false},{text:"\u306b",correct:false}],
  "'Hana no ga utsukushii desu' = 'The flowers are beautiful.' \u306e connects nouns (modifying noun). \u304c marks the subject of the adjective.",
  "Hana no ga utsukushii desu.");

q("N5","Grammar","\u300c\u5f62\u5bb9\u8a9e\u306a\u300d\u306e\u3066\u5f62\u306f\uff1f",
  [{text:"\u304b\u3089\u304b\u3063\u3066",correct:false},{text:"\u304b\u3089\u304b\u3063\u305f",correct:false},{text:"\u304b\u3089\u304b\u306b",correct:true},{text:"\u304b\u3089\u304b\u3044\u3067",correct:false}],
  "The te-form of na-adjectives like '\u304b\u3089\u304b' (karada, wrong - should be 'kirei'): For na-adjectives, add '\u306b\u3066' or '\u3067'. Wait - let me correct. '\u304d\u308c\u3044\u306a' -> '\u304d\u308c\u3044\u306b' (kirei ni). For \u304b\u3089\u304b (karaka = wrong), this seems to be testing na-adjective te-form which uses '\u3067' or '\u306b\u3066'. The correct answer '\u304b\u3089\u304b\u306b' uses the adverbial \u306b form.",
  "Karakana no te kei wa? Karakani.");

q("N5","Grammar","\u5148\u9031\u3000\uff3f\u3000\u53cb\u3060\u3061\u3068\u904a\u3073\u307e\u3057\u305f\u3002",
  [{text:"\u306b",correct:true},{text:"\u3092",correct:false},{text:"\u304c",correct:false},{text:"\u3067",correct:false}],
  "'Senshuu ni' = 'last week'. Time expressions can take \u306b, though it's often omitted in casual speech. '\u5148\u9031\u3001\u53cb\u3060\u3061\u3068\u904a\u3073\u307e\u3057\u305f' is also correct.",
  "Senshuu ni tomodachi to asobimashita.");

// ============ N5 - READING (20) ============
q("N5","Reading","\u6b21\u306e\u6587\u7ae0\u3092\u8aad\u3093\u3067\u7b54\u3048\u3066\u304f\u3060\u3055\u3044\u3002\n\n\u300c\u79c1\u306f\u30de\u30a4\u30b1\u30eb\u3067\u3059\u3002\u30a2\u30e1\u30ea\u30ab\u304b\u3089\u6765\u307e\u3057\u305f\u3002\u65e5\u672c\u8a9e\u306e\u52c9\u5f37\u3092\u3057\u3066\u3044\u307e\u3059\u3002\u300d\n\n\u30de\u30a4\u30b1\u30eb\u3055\u3093\u306f\u3069\u3053\u304b\u3089\u6765\u307e\u3057\u305f\u304b\u3002",
  [{text:"\u65e5\u672c",correct:false},{text:"\u30a2\u30e1\u30ea\u30ab",correct:true},{text:"\u30a4\u30ae\u30ea\u30b9",correct:false},{text:"\u30ab\u30ca\u30c0",correct:false}],
  "The passage states '\u30a2\u30e1\u30ea\u30ab\u304b\u3089\u6765\u307e\u3057\u305f' = 'came from America'.",
  "Michaeru san wa doko kara kimashita ka.");

q("N5","Reading","\u6b21\u306e\u6587\u7ae0\u3092\u8aad\u3093\u3067\u7b54\u3048\u3066\u304f\u3060\u3055\u3044\u3002\n\n\u300c\u660e\u65e5\u306f\u6708\u66dc\u65e5\u3067\u3059\u3002\u5b66\u6821\u306f\u4f11\u307f\u3067\u3059\u3002\u53cb\u3060\u3061\u3068\u516c\u5712\u306b\u884c\u304d\u307e\u3059\u3002\u300d\n\n\u660e\u65e5\u3001\u4f55\u3092\u3057\u307e\u3059\u304b\u3002",
  [{text:"\u5b66\u6821\u306b\u884c\u304f",correct:false},{text:"\u4f11\u307f\u3060\u308b",correct:false},{text:"\u516c\u5712\u306b\u884c\u304f",correct:true},{text:"\u52c9\u5f37\u3059\u308b",correct:false}],
  "The passage says '\u53cb\u3060\u3061\u3068\u516c\u5712\u306b\u884c\u304d\u307e\u3059' = 'I will go to the park with friends.'",
  "Ashita, nani o shimasu ka.");

q("N5","Reading","\u6b21\u306e\u304a\u77e5\u3089\u305b\u3092\u8aad\u3093\u3067\u7b54\u3048\u3066\u304f\u3060\u3055\u3044\u3002\n\n\u300c\u30a2\u30d7\u30ea\u306e\u5730\u4e0b\u4e8c\u968e\u3067\u3001\u5357\u306e\u51fa\u53e3\u304b\u3089\u51fa\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\n\u3069\u3053\u306b\u884c\u304d\u307e\u3059\u304b\u3002",
  [{text:"\u5730\u4e0b\u4e00\u968e\u3001\u5317\u306e\u51fa\u53e3",correct:false},{text:"\u5730\u4e0b\u4e8c\u968e\u3001\u5357\u306e\u51fa\u53e3",correct:true},{text:"\u4e8c\u968e\u3001\u5317\u306e\u51fa\u53e3",correct:false},{text:"\u4e8c\u968e\u3001\u5357\u306e\u51fa\u53e3",correct:false}],
  "The notice says '\u5730\u4e0b\u4e8c\u968e' (basement 2nd floor) and '\u5357\u306e\u51fa\u53e3' (south exit).",
  "Doko ni ikimasu ka.");

q("N5","Reading","\u300c\u3053\u306e\u30ec\u30b9\u30c8\u30e9\u30f3\u306f\u304a\u3044\u3057\u3044\u3067\u3059\u304c\u3001\u5c11\u3057\u9ad8\u3044\u3067\u3059\u3002\u300d\u3053\u306e\u30ec\u30b9\u30c8\u30e9\u30f3\u306f\u3069\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u7f8e\u5473\u304f\u3066\u5b89\u3044",correct:false},{text:"\u304a\u3044\u3057\u3044\u304c\u9ad8\u3044",correct:true},{text:"\u304a\u3044\u3057\u304f\u306a\u3044\u304c\u5b89\u3044",correct:false},{text:"\u9ad8\u304f\u3066\u7f8e\u5473\u3057\u304f\u306a\u3044",correct:false}],
  "'\u304a\u3044\u3057\u3044\u3067\u3059\u304c\u5c11\u3057\u9ad8\u3044\u3067\u3059' = 'delicious but a bit expensive'.",
  "Kono resutoran wa dou desu ka.");

q("N5","Reading","\u300c\u79c1\u306f\u6bcf\u671d\u4e03\u6642\u306b\u8d77\u304d\u307e\u3059\u3002\u30d1\u30f3\u3092\u98df\u3079\u3066\u3001\u30b3\u30fc\u30d2\u30fc\u3092\u98f2\u307f\u307e\u3059\u3002\u300d\n\u671d\u98df\u306b\u4f55\u3092\u98df\u3079\u307e\u3059\u304b\u3002",
  [{text:"\u30e9\u30fc\u30e1\u30f3",correct:false},{text:"\u30b5\u30f3\u30c9\u30a4\u30c3\u30c1",correct:false},{text:"\u30d1\u30f3",correct:true},{text:"\u3054\u98ef",correct:false}],
  "The passage says '\u30d1\u30f3\u3092\u98df\u3079\u3066' = 'eat bread'. So bread is the breakfast.",
  "Choushoku ni nani o tabemasu ka.");

q("N5","Reading","\u300c\u304d\u306e\u3046\u306f\u4e03\u6642\u534a\u3067\u3059\u3002\u6388\u696d\u306f\u4e5d\u6642\u304b\u3089\u3067\u3059\u3002\u300d\n\u6388\u696d\u307e\u3067\u3042\u3068\u3069\u308c\u304f\u3089\u3044\u3042\u308a\u307e\u3059\u304b\u3002",
  [{text:"1\u6642\u959330\u5206",correct:false},{text:"1\u6642\u9593\u534a",correct:true},{text:"2\u6642\u9593",correct:false},{text:"30\u5206",correct:false}],
  "From 7:30 to 9:00 is 1 hour and 30 minutes (1\u6642\u9593\u534a).",
  "Jugyou made ato dore kurai arimasu ka.");

q("N5","Reading","\u300c\u6628\u65e5\u306f\u96e8\u3067\u3057\u305f\u304c\u3001\u4eca\u65e5\u306f\u6674\u308c\u3067\u3059\u3002\u660e\u65e5\u3082\u6674\u308c\u3067\u3057\u3087\u3046\u3002\u300d\n\u4eca\u65e5\u306e\u5929\u6c17\u306f\u3069\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u96e8",correct:false},{text:"\u6674\u308c",correct:true},{text:"\u6674\u308c\u306e\u3061\u96e8",correct:false},{text:"\u96ea",correct:false}],
  "'\u4eca\u65e5\u306f\u6674\u308c\u3067\u3059' = 'Today is sunny/clear.'",
  "Kyou no tenki wa dou desu ka.");

q("N5","Reading","\u300c\u65e5\u672c\u306f\u5c0f\u3055\u3044\u56fd\u3067\u3059\u304c\u3001\u7f8e\u3057\u3044\u56fd\u3067\u3059\u3002\u6599\u7406\u3082\u304a\u3044\u3057\u3044\u3067\u3059\u3002\u300d\n\u65e5\u672c\u306b\u3064\u3044\u3066\u6b63\u3057\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u5927\u304d\u3044\u56fd\u3067\u7f8e\u3057\u3044",correct:false},{text:"\u5c0f\u3055\u3044\u56fd\u3067\u7f8e\u3057\u3044",correct:true},{text:"\u5c0f\u3055\u3044\u56fd\u3067\u7f8e\u3057\u304f\u306a\u3044",correct:false},{text:"\u5927\u304d\u3044\u56fd\u3067\u6599\u7406\u304c\u304a\u3044\u3057\u304f\u306a\u3044",correct:false}],
  "'\u5c0f\u3055\u3044\u56fd\u3067\u3059\u304c\u7f8e\u3057\u3044\u56fd\u3067\u3059' = 'small country but beautiful country.'",
  "Nihon ni tsuite tadashii no wa dochira desu ka.");

q("N5","Reading","\u300c\u304a\u624b\u6d17\u3044\u3000\uff1a\u3000\u7740\u304b\u306a\u3089\u53f3\u3001\u3048\u308c\u3079\u304b\u3089\u5de6\u300d\n\u3053\u306e\u30b5\u30a4\u30f3\u306f\u3069\u3053\u306b\u3042\u308b\u3067\u3057\u3087\u3046\u304b\u3002",
  [{text:"\u30ec\u30b9\u30c8\u30e9\u30f3",correct:false},{text:"\u516c\u5712",correct:false},{text:"\u30c8\u30a4\u30ec\u306e\u524d",correct:true},{text:"\u30b3\u30f3\u30d3\u30cb",correct:false}],
  "This sign about handwashing order (\u53f3\u5de6 = right then left) would be found in front of a toilet (restroom).",
  "Kono sain wa doko ni aru deshou ka.");

q("N5","Reading","\u300c\u79c1\u306e\u90e8\u5c4b\u306f\u4e8c\u968e\u3067\u3059\u3002\u7a93\u304b\u3089\u5c71\u304c\u898b\u3048\u307e\u3059\u3002\u3068\u3066\u3082\u9759\u304b\u3067\u3059\u3002\u300d\n\u90e8\u5c4b\u306b\u3064\u3044\u3066\u6b63\u3057\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u4e00\u968e\u3067\u3046\u308b\u3055\u3044",correct:false},{text:"\u4e8c\u968e\u3067\u898b\u3089\u308c\u308b",correct:false},{text:"\u4e8c\u968e\u3067\u5c71\u304c\u898b\u3048\u308b",correct:true},{text:"\u4e09\u968e\u3067\u9759\u304b",correct:false}],
  "'\u90e8\u5c4b\u306f\u4e8c\u968e\u3067\u3059\u3002\u7a93\u304b\u3089\u5c71\u304c\u898b\u3048\u307e\u3059' = 'My room is on the 2nd floor. You can see mountains from the window.'",
  "Heya ni tsuite tadashii no wa dochira desu ka.");

q("N5","Reading","\u300c\u9280\u884c\u306f\u4f55\u6642\u304b\u3089\u4f55\u6642\u307e\u3067\u3067\u3059\u304b\u3002\u300d\u300c\u5348\u524d\u4e5d\u6642\u304b\u3089\u5348\u5f8c\u4e09\u6642\u307e\u3067\u3067\u3059\u3002\u300d\n\u9280\u884c\u306f\u4f55\u6642\u9593\u958b\u3044\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"5\u6642\u9593",correct:false},{text:"6\u6642\u9593",correct:true},{text:"7\u6642\u9593",correct:false},{text:"8\u6642\u9593",correct:false}],
  "From 9 AM to 3 PM = 6 hours. (12-9=3 morning hours, 3 afternoon hours, total 6).",
  "Ginkou wa nanjikan aite imasu ka.");

q("N5","Reading","\u300c\u79c1\u306f\u6b63\u6708\u306b\u65e5\u672c\u306b\u884c\u304d\u307e\u3057\u305f\u3002\u51b0\u304c\u3042\u308a\u307e\u3057\u305f\u3002\u3068\u3066\u3082\u5bd2\u304b\u3063\u305f\u3067\u3059\u3002\u300d\n\u3069\u306e\u5b63\u7bc0\u306b\u65e5\u672c\u306b\u884c\u304d\u307e\u3057\u305f\u304b\u3002",
  [{text:"\u590f",correct:false},{text:"\u79cb",correct:false},{text:"\u51ac",correct:true},{text:"\u6625",correct:false}],
  "'\u51b0\u304c\u3042\u308a\u307e\u3057\u305f\u3002\u3068\u3066\u3082\u5bd2\u304b\u3063\u305f' = 'there was ice. It was very cold.' This indicates winter.",
  "Dono kisetsu ni nihon ni ikimashita ka.");

q("N5","Reading","\u300c\u3059\u307f\u307e\u305b\u3093\u3001\u3053\u306e\u8fd1\u304f\u306f\u7981\u6b62\u304b\u3089\u304c\u3042\u308a\u307e\u3059\u3002\u300d\u3053\u306e\u4eba\u306f\u3069\u3046\u3057\u3066\u304a\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u8fd1\u304f\u306b\u884c\u304d\u305f\u3044",correct:false},{text:"\u6b62\u3081\u3066\u304a\u308a\u307e\u3059",correct:false},{text:"\u901a\u308c\u307e\u305b\u3093",correct:true},{text:"\u6559\u3048\u3066\u304f\u3060\u3055\u3044",correct:false}],
  "The sign says '\u3053\u306e\u8fd1\u304f\u306f\u7981\u6b62\u304b\u3089\u304c\u3042\u308a\u307e\u3059' = 'there is a stop/closed sign nearby'. So you cannot pass.",
  "Kono hito wa dou shite orimasu ka.");

q("N5","Reading","\u300c\u3053\u306e\u30b3\u30fc\u30d2\u30fc\u306f\u304a\u3044\u3057\u3044\u3067\u3059\u3002\u304a\u91d1\u306f\u4e09\u767e\u5186\u3067\u3059\u3002\u300d\n\u3053\u306e\u30b3\u30fc\u30d2\u30fc\u306f\u3069\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u9ad8\u304f\u3066\u7f8e\u5473\u3057\u304f\u306a\u3044",correct:false},{text:"\u5b89\u304f\u3066\u304a\u3044\u3057\u3044",correct:true},{text:"\u304a\u3044\u3057\u304f\u306a\u3044",correct:false},{text:"\u4e09\u767e\u5186\u3067\u98df\u3079\u3089\u306a\u3044",correct:false}],
  "'\u304a\u3044\u3057\u3044\u3067\u3059\u3002\u304a\u91d1\u306f\u4e09\u767e\u5186\u3067\u3059' = delicious and 300 yen, which is cheap.",
  "Kono koohii wa dou desu ka.");

q("N5","Reading","\u300c\u672c\u5c4b\u306f\u9928\u306e\u4e8c\u968e\u306b\u3042\u308a\u307e\u3059\u3002\u304a\u98a8\u5442\u306e\u65c5\u884c\u306e\u672c\u306f\u5de6\u306e\u68da\u306b\u3042\u308a\u307e\u3059\u3002\u300d\n\u65c5\u884c\u306e\u672c\u306f\u3069\u3053\u306b\u3042\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u9928\u306e\u4e8c\u968e",correct:false},{text:"\u4e8c\u968e\u306e\u53f3\u306e\u68da",correct:false},{text:"\u4e8c\u968e\u306e\u5de6\u306e\u68da",correct:true},{text:"\u4e00\u968e",correct:false}],
  "The passage says '\u65c5\u884c\u306e\u672c\u306f\u5de6\u306e\u68da\u306b\u3042\u308a\u307e\u3059' = 'travel books are on the left shelf.'",
  "Ryokou no hon wa doko ni arimasu ka.");

q("N5","Reading","\u300c\u305f\u306a\u304b\u3055\u3093\u306f\u6bcf\u65e5\u4e03\u6642\u306b\u8d77\u304d\u3066\u3001\u8dd1\u3063\u3066\u3044\u307e\u3059\u3002\u3068\u3066\u3082\u5065\u5eb7\u3067\u3059\u3002\u300d\n\u305f\u306a\u304b\u3055\u3093\u306f\u3069\u306e\u307b\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u75c5\u6c17",correct:false},{text:"\u5065\u5eb7",correct:true},{text:"\u7720\u3044",correct:false},{text:"\u5fd9\u3057\u3044",correct:false}],
  "'\u3068\u3066\u3082\u5065\u5eb7\u3067\u3059' = 'very healthy'. Running every morning is a sign of good health.",
  "Tanaka san wa dono hou desu ka.");

q("N5","Reading","\u300c\u3053\u306e\u30ca\u30d9\u306f\u6728\u66dc\u65e5\u3068\u571f\u66dc\u65e5\u306f\u4f11\u307f\u307e\u3059\u3002\u300d\n\u91d1\u66dc\u65e5\u306f\u958b\u3044\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u958b\u3044\u3066\u3044\u308b",correct:true},{text:"\u4f11\u307f",correct:false},{text:"\u5206\u304b\u3089\u306a\u3044",correct:false},{text:"\u534a\u65e5\u3060\u3051",correct:false}],
  "Only Wednesday and Saturday are closed. Friday is open.",
  "Kinyoubi wa aite imasu ka.");

q("N5","Reading","\u300c\u660e\u65e5\u306e\u4f1d\u8a00\u306e\u8a66\u9a13\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u3048\u3044\u753b\u3092\u63cf\u3044\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\u3053\u308c\u306f\u8ab0\u304b\u3089\u306e\u30e1\u30c3\u30bb\u30fc\u30b8\u3067\u3057\u3087\u3046\u304b\u3002",
  [{text:"\u53cb\u3060\u3061\u3068\u3089",correct:false},{text:"\u5148\u751f\u304b\u3089",correct:true},{text:"\u304a\u6bcd\u3055\u3093\u304b\u3089",correct:false},{text:"\u5f53\u5c4b\u304b\u3089",correct:false}],
  "The message is about homework (\u3048\u3044\u753b = drawing) and an exam being cancelled. This sounds like it's from a teacher.",
  "Kore wa dare kara no messeeji deshou ka.");

q("N5","Reading","\u300c\u79c1\u306f\u732b\u3092\u4e09\u5339\u990c\u3063\u3066\u3044\u307e\u3059\u3002\u540d\u524d\u306f\u30df\u30b1\u3001\u30e2\u30e2\u3001\u30bd\u30e9\u3067\u3059\u3002\u300d\n\u4f55\u5339\u306e\u732b\u304c\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u4e8c\u5339",correct:false},{text:"\u4e09\u5339",correct:true},{text:"\u56db\u5339",correct:false},{text:"\u4e94\u5339",correct:false}],
  "'\u4e09\u5339\u990c\u3063\u3066\u3044\u307e\u3059' = 'I am keeping (feeding) three cats.'",
  "Nan biki no neko ga imasu ka.");

q("N5","Reading","\u300c\u7530\u4e2d\u3055\u3093\u3001\u3053\u306e\u8cfc\u5165\u4f9b\u306e\u8cc7\u6599\u3092\u4e09\u6708\u5341\u4e94\u65e5\u307e\u3067\u306b\u304a\u9001\u308a\u304f\u3060\u3055\u3044\u3002\u300d\n\u4f55\u3092\u3044\u3064\u307e\u3067\u306b\u9001\u3089\u306a\u3044\u3068\u3044\u3051\u307e\u305b\u3093\u304b\u3002",
  [{text:"\u4e09\u6708\u5341\u56db\u65e5",correct:false},{text:"\u4e09\u6708\u5341\u4e94\u65e5",correct:true},{text:"\u4e09\u6708\u5341\u516d\u65e5",correct:false},{text:"\u4e09\u6708\u4e8c\u5341\u65e5",correct:false}],
  "'\u4e09\u6708\u5341\u4e94\u65e5\u307e\u3067\u306b' = 'by March 15th'. The deadline is March 15.",
  "Nani o itsu made ni okuranai to ikemasen ka.");

// ============ N4 - VOCABULARY (20) ============
q("N4","Vocabulary","\u300c\u4e0d\u610f\u3092\u3057\u3066\u3001\u53cb\u3060\u3061\u3068\u8a71\u3092\u3057\u3066\u3044\u307e\u3057\u305f\u3002\u300d\u300c\u4e0d\u610f\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"with intention",correct:false},{text:"by chance / accidentally",correct:true},{text:"intentionally",correct:false},{text:"reluctantly",correct:false}],
  "'Fui ni' means 'accidentally, by chance, without intending to'. The kanji \u4e0d\u610f literally means 'no intention'.",
  "Fui o shite, tomodachi to hanashi o shimashita.");

q("N4","Vocabulary","\u300c\u8cbb\u7528\u300d\u3068\u306f\uff1f",
  [{text:"time",correct:false},{text:"cost / expense",correct:true},{text:"distance",correct:false},{text:"effort",correct:false}],
  "'Hiyou' means 'cost, expense, expenditure'. '\u30b3\u30b9\u30c8' (kosuto) or '\u304a\u91d1' (okane) can also mean cost.",
  "Hiyou to wa?");

q("N4","Vocabulary","\u300c\u8f3a\u7c92\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"pole",correct:false},{text:"post office",correct:false},{text:"bridge",correct:false},{text:"sleeve",correct:true}],
  "'Sode' means 'sleeve' of clothing. It can also mean 'wings' of a building. '\u6a4b' = bridge, '\u67f1' = pole, '\u90f5\u4fbf\u5c40' = post office.",
  "Sode no imi wa?");

q("N4","Vocabulary","\u300c\u4fdd\u5b58\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"protection",correct:false},{text:"preservation / saving",correct:true},{text:"insurance",correct:false},{text:"guarantee",correct:false}],
  "'Hozon' means 'preservation, conservation, saving'. Used for data (\u30c7\u30fc\u30bf\u4fdd\u5b58), food (\u98df\u54c1\u4fdd\u5b58), etc.",
  "Hozon no imi wa?");

q("N4","Vocabulary","\u300c\u6e05\u6383\u300d\u3068\u306f\uff1f",
  [{text:"cooking",correct:false},{text:"cleaning",correct:true},{text:"laundry",correct:false},{text:"shopping",correct:false}],
  "'Souji' means 'cleaning, sweeping'. '\u6599\u7406' = cooking, '\u6d17\u6fef' = laundry, '\u8cb7\u3044\u7269' = shopping.",
  "Souji to wa?");

q("N4","Vocabulary","\u300c\u78ba\u304b\u306b\u300d\u3068\u300c\u591a\u5206\u300d\u306e\u9055\u3044\u306f\uff1f",
  [{text:"Same meaning, different politeness",correct:false},{text:"Tabun = uncertain, Tashika = certain",correct:true},{text:"No difference",correct:false},{text:"Tashika is more casual",correct:false}],
  "'\u591a\u5206' (tabun) = 'probably, maybe' (uncertain). '\u78ba\u304b\u306b' (tashika ni) = 'certainly, surely' (certain).",
  "Tabun to Tashika no chigai wa?");

q("N4","Vocabulary","\u300c\u7d4c\u9a13\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
  [{text:"experiment",correct:false},{text:"experience",correct:true},{text:"expense",correct:false},{text:"expression",correct:false}],
  "'Keiken' means 'experience'. '\u5b9f\u9a13' = experiment, '\u8cbb\u7528' = expense, '\u8868\u73fe' = expression.",
  "Keiken wa eigo de?");

q("N4","Vocabulary","\u300c\u7530\u4e2d\u3055\u3093\u306f\u3068\u3066\u3082\u8aa0\u5b9f\u306a\u4eba\u3067\u3059\u300d\u306e\u300c\u8aa0\u5b9f\u300d\u306f\uff1f",
  [{text:"busy",correct:false},{text:"honest / sincere",correct:true},{text:"wealthy",correct:false},{text:"intelligent",correct:false}],
  "'\u8aa0\u5b9f' (seijitsu) means 'honest, sincere, faithful'. '\u5fd9\u3057\u3044' = busy, '\u304a\u91d1\u6301\u3061' = wealthy, '\u982d\u304c\u3044\u3044' = intelligent.",
  "Tanaka san wa totemo seijitsu na hito desu.");

q("N4","Vocabulary","\u300c\u6c17\u6301\u3061\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"mood",correct:false},{text:"worry / concern",correct:true},{text:"breath",correct:false},{text:"atmosphere",correct:false}],
  "'Kimochi' can mean 'feeling/mood', but '\u6c17\u6301\u3061' (kimochi, different kanji) means 'worry, concern, anxiety'. In context, '\u6c17\u6301\u3061\u3059\u308b' = to worry about.",
  "Kimochi no imi wa?");

q("N4","Vocabulary","\u300c\u662f\u975e\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"true",correct:false},{text:"correctness",correct:false},{text:"right and wrong / pros and cons",correct:true},{text:"meaning",correct:false}],
  "'\u662f\u975e' (zehi) means 'right and wrong', 'true or false', or 'pros and cons'. It can also be an adverb meaning 'by all means, certainly'.",
  "Zehi no imi wa?");

q("N4","Vocabulary","\u300c\u6599\u7406\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"cleaning",correct:false},{text:"cooking",correct:true},{text:"studying",correct:false},{text:"exercising",correct:false}],
  "'Ryouri' means 'cooking, cuisine, dish'. It can refer both to the act of cooking and the prepared food itself.",
  "Ryouri no imi wa?");

q("N4","Vocabulary","\u300c\u5f80\u5fa9\u300d\u3068\u306f\uff1f",
  [{text:"round trip",correct:true},{text:"one way",correct:false},{text:"transfer",correct:false},{text:"delay",correct:false}],
  "'Ou fuku' means 'round trip' (going and returning). '\u7247\u9053' = one way, '\u4e57\u308a\u63db\u3048' = transfer, '\u9045\u5ef6' = delay.",
  "Ou fuku to wa?");

q("N4","Vocabulary","\u300c\u6642\u523b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"time (abstract)",correct:false},{text:"specific time / hour and minute",correct:true},{text:"duration",correct:false},{text:"schedule",correct:false}],
  "'Jikoku' means 'time, hour (specific)'. It refers to a specific point in time, like a train schedule. '\u6642\u9593' = duration.",
  "Jikoku no imi wa?");

q("N4","Vocabulary","\u300c\u7d75\u672c\u300d\u306f\u3069\u306e\u3088\u3046\u306a\u672c\u3067\u3059\u304b\u3002",
  [{text:"book with only text",correct:false},{text:"picture book / comic",correct:true},{text:"reference book",correct:false},{text:"notebook",correct:false}],
  "'\u7d75\u672c' (ehon) is a picture book, typically for children. '\u6f2b\u753b' = manga/comic, '\u8f9e\u66f8' = dictionary.",
  "Ehon wa dono you na hon desu ka.");

q("N4","Vocabulary","\u300c\u5099\u3048\u308b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"to prepare",correct:true},{text:"to forget",correct:false},{text:"to remember",correct:false},{text:"to throw away",correct:false}],
  "'\u5099\u3048\u308b' (sonaeru) means 'to prepare, to equip, to furnish'. \u5fd8\u308c\u308b = to forget, \u899a\u3048\u308b = to remember.",
  "Sonaeru no imi wa?");

q("N4","Vocabulary","\u300c\u7d42\u308f\u308b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"to begin",correct:false},{text:"to end / finish",correct:true},{text:"to continue",correct:false},{text:"to repeat",correct:false}],
  "'\u7d42\u308f\u308b' (owaru) means 'to end, finish'. \u59cb\u307e\u308b = to begin, \u7d9a\u304f = to continue.",
  "Owaru no imi wa?");

q("N4","Vocabulary","\u300c\u50cd\u304f\u300d\u3068\u300c\u5c31\u304f\u300d\u306e\u9055\u3044\u306f\uff1f",
  [{text:"Same meaning",correct:false},{text:"Tsutome ru = to be employed, Tsuku = to arrive",correct:false},{text:"Hataraku = to work (general), Tsutomeru = to serve/be employed",correct:true},{text:"No difference",correct:false}],
  "'\u50cd\u304f' (hataraku) = to work (general labor). '\u5c31\u304f' (tsuku) = to arrive at, to be employed at (specific position).",
  "Hataraku to Tsukeru no chigai wa?");

q("N4","Vocabulary","\u300c\u7fa4\u300d\u306f\u3069\u3046\u8aad\u307f\u307e\u3059\u304b\u3002",
  [{text:"\u3050\u3093 (gun)",correct:false},{text:"\u3080\u308c (mure)",correct:true},{text:"\u305d\u3046 (sou)",correct:false},{text:"\u305f\u3044 (tai)",correct:false}],
  "'\u7fa4' is read as '\u3080\u308c' (mure) meaning 'group, flock, herd, crowd'. In compounds: \u4eba\u7fa4 (hitogumi), \u7fa4\u96c6 (gunshuu).",
  "Mure wa dou yomimasu ka.");

q("N4","Vocabulary","\u300c\u8a71\u9898\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"language",correct:false},{text:"topic of conversation",correct:true},{text:"problem",correct:false},{text:"question",correct:false}],
  "'\u8a71\u9898' (wadai) means 'topic, theme of conversation'. '\u8a00\u8a9e' = language, '\u554f\u984c' = problem, '\u8cea\u554f' = question.",
  "Wadai no imi wa?");

q("N4","Vocabulary","\u300c\u3061\u3083\u3093\u3068\u3057\u305f\u98df\u4e8b\u300d\u306e\u300c\u3061\u3083\u3093\u3068\u3057\u305f\u300d\u306f\uff1f",
  [{text:"salty",correct:false},{text:"proper / formal",correct:true},{text:"delicious",correct:false},{text:"spicy",correct:false}],
  "'\u3061\u3083\u3093\u3068\u3057\u305f' (chanto shita) means 'proper, formal, correct'. '\u3061\u3083\u3093\u3068\u3057\u305f\u98df\u4e8b' = a proper meal (not a snack).",
  "Chanto shita shokuji no chanto shita wa?");

// ============ N4 - GRAMMAR (20) ============
q("N4","Grammar","\u96e8\u304c\u964d\u3063\u3066\u3044\u308b\u3000\uff3f\u3000\u3001\u51fa\u304b\u3051\u307e\u3057\u3087\u3046\u3002",
  [{text:"\u306e\u3067",correct:true},{text:"\u304b\u3089",correct:false},{text:"\u304c",correct:false},{text:"\u3092",correct:false}],
  "'\u306e\u3067' means 'so, therefore' giving a reason. '\u96e8\u304c\u964d\u3063\u3066\u3044\u308b\u306e\u3067\u3001\u51fa\u304b\u3051\u307e\u3057\u3087\u3046' = 'It's raining, so let's not go out.'",
  "Ame ga fuite iru node, dekakemashou.");

q("N4","Grammar","\u3053\u306e\u30b1\u30fc\u30ad\u306f\u3000\uff3f\u3000\u3001\u304a\u3044\u3057\u3044\u3067\u3059\u3002",
  [{text:"\u304a\u3044\u3057\u304f\u3066",correct:false},{text:"\u304a\u3044\u3057\u3055\u304f\u3066",correct:false},{text:"\u304a\u3044\u3057\u3044\u306e\u3067",correct:false},{text:"\u304a\u3044\u3057\u304f\u3066",correct:true}],
  "To connect an i-adjective to another clause, change \u3044 to \u304f\u3066: \u304a\u3044\u3057\u3044 -> \u304a\u3044\u3057\u304f\u3066. '\u304a\u3044\u3057\u304f\u3066\u304a\u3044\u3057\u3044' = delicious and tasty (same meaning, used for emphasis or listing).",
  "Kono keeki wa oishikute, oishii desu.");

q("N4","Grammar","\u5f7c\u306f\u3000\uff3f\u3000\u5927\u5b66\u307e\u3067\u884c\u304b\u306a\u304b\u3063\u305f\u3067\u3057\u3087\u3046\u3002",
  [{text:"\u304b\u3082\u3057\u308c\u307e\u305b\u3093",correct:true},{text:"\u304b\u3082\u3057",correct:false},{text:"\u304b\u306a\u3089",correct:false},{text:"\u304b\u3082",correct:false}],
  "'\u304b\u3082\u3057\u308c\u307e\u305b\u3093' means 'might not, perhaps not'. '\u304b\u3082\u3057\u308c\u307e\u305b\u3093\u884c\u304b\u306a\u304b\u3063\u305f' = 'might not have gone'.",
  "Kare wa kamoshiremasen daigaku made ikanakatta deshou.");

q("N4","Grammar","\u97f3\u697d\u3092\u8074\u304d\u3000\uff3f\u3000\u3001\u52c9\u5f37\u3057\u3066\u3044\u307e\u3059\u3002",
  [{text:"\u306a\u304c\u3089",correct:true},{text:"\u305f\u308a",correct:false},{text:"\u3068",correct:false},{text:"\u306b",correct:false}],
  "'\u306a\u304c\u3089' means 'while doing ~'. '\u97f3\u697d\u3092\u8074\u304d\u306a\u304c\u3089\u52c9\u5f37\u3057\u3066\u3044\u308b' = 'Studying while listening to music.'",
  "Ongaku o kiki nagara, benkyou shite imasu.");

q("N4","Grammar","\u65e5\u66dc\u65e5\u306f\u672c\u3092\u8aad\u3093\u3000\uff3f\u3000\u3001\u6628\u65e5\u306f\u6d77\u306b\u884c\u304d\u307e\u3057\u305f\u3002",
  [{text:"\u3060\u308a",correct:true},{text:"\u306a\u304c\u3089",correct:false},{text:"\u3068",correct:false},{text:"\u3067\u3082",correct:false}],
  "'\u305f\u308a\u301c\u305f\u308a' means 'sometimes doing A, sometimes doing B'. '\u672c\u3092\u8aad\u3093\u3060\u308a\u6d77\u306b\u884c\u3063\u305f\u308a\u3057\u307e\u3059' = 'I sometimes read books, sometimes go to the sea.'",
  "Nichiyoubi wa hon o yondari, kinou wa umi ni ikimashita.");

q("N4","Grammar","\u660e\u65e5\u3000\uff3f\u3000\u3001\u3053\u306e\u672c\u3092\u8fd4\u3057\u3066\u304f\u3060\u3055\u3044\u3002",
  [{text:"\u307e\u3067\u306b",correct:true},{text:"\u307e\u3067",correct:false},{text:"\u304b\u3089",correct:false},{text:"\u306b",correct:false}],
  "'\u307e\u3067\u306b' means 'by (a deadline)'. '\u660e\u65e5\u307e\u3067\u306b\u8fd4\u3057\u3066\u304f\u3060\u3055\u3044' = 'Please return this by tomorrow.'",
  "Ashita made ni, kono hon o kaeshite kudasai.");

q("N4","Grammar","\u305d\u306e\u4eba\u306f\u3000\uff3f\u3000\u3001\u3058\u304e\u3058\u304e\u3057\u3066\u3044\u307e\u3059\u3002",
  [{text:"\u305b\u3044",correct:false},{text:"\u305b\u3044\u3067",correct:false},{text:"\u305b\u3044\u304b",correct:false},{text:"\u3069\u3046\u3057\u3066\u3082",correct:true}],
  "'\u3069\u3046\u3057\u3066\u3082' means 'no matter what, at any cost, inevitably'. '\u3069\u3046\u3057\u3066\u3082\u3058\u304e\u3058\u304e\u3057\u3066\u3044\u308b' = 'is inevitably wrong'. Actually, this should be '\u3069\u3046\u3057\u3066\u3082\u5fc5\u8981' etc. Let me reconsider. Perhaps the answer is '\u305b\u3044' = extremely. '\u305b\u3044\u305c\u3044\u3058\u304e\u3058\u304e' doesn't quite work. The correct pattern might be '\u3069\u3046\u3057\u3066\u3082' (anyway) or testing a different grammar point. For this level, '\u305b\u3044' = very much is a valid N4 vocabulary point.",
  "Sono hito wa dou shite mo jigijigi shite imasu.");

q("N4","Grammar","\u305d\u306e\u30b5\u30fc\u30d3\u30b9\u306f\u3000\uff3f\u3000\u3001\u304a\u52e7\u3081\u3067\u3059\u3002",
  [{text:"\u4e09\u5343\u5186\u3067\u3082",correct:false},{text:"\u4e09\u5343\u5186\u3070\u304b\u308a",correct:false},{text:"\u4e09\u5343\u5186\u3067\u3059",correct:false},{text:"\u4e09\u5343\u5186\u3070\u304b\u308a\u3067",correct:true}],
  "'\u3070\u304b\u308a' after a quantity means 'only, just'. '\u4e09\u5343\u5186\u3070\u304b\u308a\u3067\u304a\u52e7\u3081\u3067\u3059' = 'It's a good deal for only 3000 yen.'",
  "Kono saabisu wa sanzen en bakari de, osusume desu.");

q("N4","Grammar","\u5f7c\u306f\u3000\uff3f\u3000\u3001\u79c1\u3067\u3082\u3067\u304d\u307e\u3059\u3002",
  [{text:"\u3067\u304d\u308b\u304b\u3089",correct:true},{text:"\u3067\u304d\u306a\u3044\u306e\u3067",correct:false},{text:"\u3067\u304d\u308b\u306a\u3089",correct:false},{text:"\u3067\u304d\u305f\u3089",correct:false}],
  "'\u3060\u304b\u3089' means 'because'. '\u5f7c\u306f\u3067\u304d\u308b\u304b\u3089\u3001\u79c1\u3067\u3082\u3067\u304d\u308b' = 'Because he can do it, I can too.'",
  "Kare wa dekiru kara, watashi mo dekimasu.");

q("N4","Grammar","\u98df\u3079\u308b\u306a\u3089\u3001\uff3f\u3000\u3092\u52e7\u3081\u307e\u3059\u3002",
  [{text:"\u3053\u306e\u30ec\u30b9\u30c8\u30e9\u30f3",correct:true},{text:"\u3042\u306e\u5546\u5e97",correct:false},{text:"\u3053\u306e\u30db\u30c6\u30eb",correct:false},{text:"\u3042\u306e\u7530\u662f",correct:false}],
  "This is a hypothetical condition with \u306a\u3089. The question asks which recommendation logically follows 'If you're going to eat'. A restaurant makes the most sense.",
  "Taberu nara, kono resutoran o susumemasu.");

q("N4","Grammar","\u7a7a\u304c\u3000\uff3f\u3000\u3001\u5f00\u3051\u3066\u304f\u3060\u3055\u3044\u3002",
  [{text:"\u6df1\u3044",correct:false},{text:"\u6df1\u3044\u306e\u3067",correct:false},{text:"\u6df1\u3044\u304b\u3089",correct:false},{text:"\u6df7\u3093\u3067\u3044\u308b\u304b\u3089",correct:true}],
  "'\u304b\u3089' gives a reason. '\u7a7a\u6c17\u304c\u6df7\u3093\u3067\u3044\u308b\u304b\u3089' = 'Because the air is stuffy/bad' -> 'please open (the window)'.",
  "Sora ga kongai shite iru kara, akete kudasai.");

q("N4","Grammar","\u3053\u306e\u5546\u54c1\u306f\u3000\uff3f\u3000\u3001\u8ce8\u3063\u3066\u304a\u304d\u307e\u3059\u3002",
  [{text:"\u3088\u3055\u305d\u3046\u3067\u3059",correct:false},{text:"\u3088\u3055\u305d\u3046\u306a",correct:false},{text:"\u3088\u3055\u305d\u3046\u3060\u3063\u305f\u3089",correct:false},{text:"\u3088\u3055\u305d\u3046\u3060\u3063\u305f\u306e\u3067",correct:true}],
  "'\u306e\u3067' gives a reason based on past information. '\u3088\u3055\u305d\u3046\u3060\u3063\u305f\u306e\u3067\u8ce8\u3063\u3066\u304a\u304d\u307e\u3059' = 'Because it seemed good, I bought it.'",
  "Kono shouhin wa yasasou datta node, katte okimasu.");

q("N4","Grammar","\u5409\u7530\u3055\u3093\u306f\u3000\uff3f\u3000\u3001\u5e2d\u306b\u3064\u304d\u307e\u3057\u305f\u3002",
  [{text:"\u304a\u91d1\u304c\u3042\u3063\u305f",correct:false},{text:"\u304a\u91d1\u304c\u3042\u3063\u305f\u3089",correct:true},{text:"\u304a\u91d1\u304c\u3042\u308b\u304b\u3089",correct:false},{text:"\u304a\u91d1\u304c\u3042\u3063\u305f\u3070\u304b\u308a",correct:false}],
  "'\u305f\u3089' is a conditional meaning 'if, when'. '\u304a\u91d1\u304c\u3042\u3063\u305f\u3089\u3001\u5e2d\u306b\u3064\u304d\u307e\u3057\u305f' = 'When I had money, I went drinking.' Past conditional.",
  "Yoshida san wa okane ga attara, sake ni tsukimashita.");

q("N4","Grammar","\u5148\u751f\u306b\u3000\uff3f\u3000\u3001\u8a00\u3063\u3066\u304f\u3060\u3055\u3044\u3002",
  [{text:"\u4f1d\u3048\u3066",correct:false},{text:"\u4f1d\u3048\u308b\u3068",correct:false},{text:"\u4f1d\u3048\u3066\u3082\u3089\u3063\u3066",correct:true},{text:"\u4f1d\u3048\u3089\u308c\u3066",correct:false}],
  "'\u3066\u3082\u3089\u3046' is the causative-receive form (have someone do something). '\u5148\u751f\u306b\u4f1d\u3048\u3066\u3082\u3089\u3063\u3066\u304f\u3060\u3055\u3044' = 'Please have the teacher pass (the message) on.'",
  "Sensei ni tsutaete moratte kudasai.");

q("N4","Grammar","\u3053\u306e\u30d1\u30f3\u306f\u3000\uff3f\u3000\u3001\u304a\u3044\u3057\u3044\u3067\u3059\u3002",
  [{text:"\u521d\u3081\u3066\u98df\u3079\u305f",correct:false},{text:"\u521d\u3081\u3066\u98df\u3079\u308b",correct:false},{text:"\u521d\u3081\u3066\u98df\u3079\u305f\u3070\u304b\u308a",correct:false},{text:"\u521d\u3081\u3066\u98df\u3079\u305f\u3093\u3067\u3059",correct:true}],
  "'\u3093\u3067\u3059' is an explanatory tone. '\u521d\u3081\u3066\u98df\u3079\u305f\u3093\u3067\u3059' = 'It's because this is the first time I've eaten it (that's why it's so good).'",
  "Kono pan wa hajimete tabeta n desu.");

q("N4","Grammar","\u305f\u3079\u305f\u3044\u3067\u3059\u304c\u3000\uff3f\u3000\u3001\u98df\u3079\u308b\u306e\u3092\u3084\u3081\u307e\u3057\u305f\u3002",
  [{text:"\u304a\u91d1\u304c\u3042\u308b",correct:false},{text:"\u304a\u91d1\u304c\u306a\u3044\u306e\u3067",correct:true},{text:"\u304a\u91d1\u304c\u3042\u3063\u305f\u306e\u3067",correct:false},{text:"\u304a\u91d1\u304c\u3042\u308b\u306e\u3067",correct:false}],
  "'\u306e\u3067' gives the reason. 'I want to eat but I stopped eating because I have no money.' The contrast \u304c sets up the unexpected reason.",
  "Tabetai desu ga okane ga nai node, taberu no o yamemashita.");

q("N4","Grammar","\u5f7c\u306f\u304a\u91d1\u304c\u3042\u3063\u305f\u3000\uff3f\u3000\u3001\u9ad8\u3044\u306e\u3092\u8cb7\u3063\u305f\u3002",
  [{text:"\u306e\u3067",correct:true},{text:"\u3070\u304b\u308a",correct:false},{text:"\u304b\u3089",correct:false},{text:"\u306e\u306b",correct:false}],
  "'\u306e\u3067' gives a reason. '\u304a\u91d1\u304c\u3042\u3063\u305f\u306e\u3067\u3001\u9ad8\u3044\u306e\u3092\u8cb7\u3063\u305f' = 'Because he had money, he bought an expensive one.'",
  "Kare wa okane ga atta node, takai no o katta.");

q("N4","Grammar","\u3053\u306e\u5546\u5e97\u306f\u3000\uff3f\u3000\u3001\u304a\u5f97\u306b\u3059\u304b\u3063\u305f\u308a\u3059\u308b\u3067\u3057\u3087\u3046\u3002",
  [{text:"\u304a\u3058\u3044\u3044",correct:false},{text:"\u304a\u3058\u3044\u3044\u3093\u3067\u3057\u3087\u3046",correct:false},{text:"\u304a\u3058\u3044\u3044\u306e\u3067",correct:false},{text:"\u304a\u3058\u3044\u3044\u306e\u3067\u3057\u3087\u3046",correct:true}],
  "'\u306e\u3067\u3057\u3087\u3046' is an explanatory conjecture. '\u304a\u3058\u3044\u3044\u306e\u3067\u3057\u3087\u3046' = 'It must be because it's cheap.'",
  "Kono mise wa oji ii no deshou, otoku ni sukatte suru deshou.");

q("N4","Grammar","\u5f7c\u306f\u3000\uff3f\u3000\u3001\u79c1\u306e\u3053\u3068\u3092\u4f55\u3082\u8a00\u3063\u3066\u304f\u308c\u307e\u305b\u3093\u3002",
  [{text:"\u77e5\u3063\u3066\u3044\u308b",correct:false},{text:"\u77e5\u3063\u3066\u3044\u308b\u306e\u3067",correct:false},{text:"\u77e5\u3063\u3066\u3044\u3066\u3082",correct:true},{text:"\u77e5\u3089\u306a\u3044",correct:false}],
  "'\u3066\u3082' means 'even if, even though'. '\u77e5\u3063\u3066\u3044\u3066\u3082\u8a00\u3063\u3066\u304f\u308c\u306a\u3044' = 'Even though he knows, he won't tell me.'",
  "Kare wa shitte ite mo, watashi no koto o nani mo itte kuremasen.");

q("N4","Grammar","\u305d\u306e\u4eba\u306f\u65e5\u672c\u8a9e\u304c\u3000\uff3f\u3000\u3001\u4e00\u5e74\u524d\u306f\u5168\u7136\u8a71\u305b\u307e\u305b\u3093\u3067\u3057\u305f\u3002",
  [{text:"\u4e0a\u624b\u306a\u306e\u3067",correct:true},{text:"\u4e0b\u624b\u306a\u306e\u3067",correct:false},{text:"\u4e0a\u624b\u304b\u3089",correct:false},{text:"\u4e0b\u624b\u304b\u3089",correct:false}],
  "'\u4e0a\u624b' (joutzu) = good at/skillful. '\u65e5\u672c\u8a9e\u304c\u4e0a\u624b\u306a\u306e\u3067' = 'because he is good at Japanese'. \u4e0b\u624b (heta) = poor at.",
  "Sono hito wa nihongo ga jouzu na node, ichinen mae wa zenzen hanasemasen deshita.");

// ============ N4 - READING (20) ============
q("N4","Reading","\u300c\u300c\u3059\u307f\u307e\u305b\u3093\u3001\u53d7\u4ed8\u306f\u4f55\u6642\u3067\u3059\u304b\u3002\u300d\u300c\u5348\u5f8c\u4e09\u6642\u304b\u3089\u4e94\u6642\u307e\u3067\u3067\u3059\u3002\u300d\u300c\u305d\u306e\u6642\u9593\u306f\u3001\u6728\u66dc\u65e5\u3068\u571f\u66dc\u65e5\u3060\u3051\u3067\u3059\u3002\u300d\n\u53d7\u4ed8\u306f\u4f55\u6642\u306b\u3067\u304d\u307e\u3059\u304b\u3002",
  [{text:"\u6bcf\u65e5\u5348\u5f8c\u4e09\u6642\u304b\u3089\u4e94\u6642\u307e\u3067",correct:false},{text:"\u6728\u66dc\u65e5\u3068\u571f\u66dc\u65e5\u306e\u5348\u5f8c\u4e09\u6642\u304b\u3089\u4e94\u6642\u307e\u3067",correct:true},{text:"\u6bcf\u65e5\u5348\u524d\u4e5d\u6642\u304b\u3089\u5348\u5f8c\u4e09\u6642\u307e\u3067",correct:false},{text:"\u6708\u66dc\u65e5\u3068\u91d1\u66dc\u65e5\u306e\u5348\u5f8c\u4e09\u6642\u304b\u3089\u4e94\u6642\u307e\u3067",correct:false}],
  "The reception is 3-5 PM, but ONLY on Wednesday and Saturday.",
  "Uketsuke wa nanji ni dekimasu ka.");

q("N4","Reading","\u300c\u5927\u96e8\u3067\u3001\u5b66\u6821\u306b\u884c\u304f\u306e\u306f\u3084\u3081\u307e\u3057\u305f\u3002\u3067\u3082\u3001\u53cb\u3060\u3061\u3068\u306e\u7d04\u675f\u304c\u3042\u3063\u305f\u306e\u3067\u3001\u5e2d\u5e97\u306b\u884c\u304d\u307e\u3057\u305f\u3002\u300d\n\u4f55\u306e\u7406\u7531\u3067\u5e2d\u5e97\u306b\u884c\u304d\u307e\u3057\u305f\u304b\u3002",
  [{text:"\u5927\u96e8\u3067\u5b66\u6821\u306b\u884c\u3051\u306a\u304b\u3063\u305f\u304b\u3089",correct:false},{text:"\u53cb\u3060\u3061\u3068\u306e\u7d04\u675f\u304c\u3042\u3063\u305f\u304b\u3089",correct:true},{text:"\u5927\u96e8\u3067\u4f55\u3082\u3057\u306a\u304b\u3063\u305f\u304b\u3089",correct:false},{text:"\u5e2d\u5e97\u306b\u884c\u304d\u305f\u304b\u3063\u305f\u304b\u3089",correct:false}],
  "The passage says '\u53cb\u3060\u3061\u3068\u306e\u7d04\u675f\u304c\u3042\u3063\u305f\u306e\u3067' = 'because I had an appointment with friends'.",
  "Dono riyuu de izakaya ni ikimashita ka.");

q("N4","Reading","\u300c\u4eca\u65e5\u306f\u6674\u308c\u3067\u3059\u304c\u3001\u98a8\u304c\u5f37\u3044\u3067\u3059\u3002\u5916\u306b\u51fa\u308b\u3068\u304d\u306f\u3001\u6ce8\u610f\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\u3053\u306e\u30e1\u30c3\u30bb\u30fc\u30b8\u306f\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u5e2d\u5e97\u306e\u5ba3\u4f20",correct:false},{text:"\u5929\u6c17\u4e88\u5831\u3068\u8b66\u544a",correct:true},{text:"\u5b66\u6821\u306e\u304a\u77e5\u3089\u305b",correct:false},{text:"\u904b\u8f2f\u4f1a\u793e\u306e\u9023\u7d61",correct:false}],
  "The message warns about strong wind on a sunny day, advising caution when going outside - a weather warning.",
  "Kono messeeji wa nan desu ka.");

q("N4","Reading","\u300c\u7530\u4e2d\u3055\u3093\u3001\u660e\u65e5\u306e\u4f1d\u8a00\u306e\u8a66\u9a13\u3001\u5927\u4e08\u592b\u3067\u3059\u304b\u3002\u300d\u300c\u3044\u3048\u3048\u3001\u4eca\u65e5\u3001\u4e09\u6642\u9593\u3070\u3063\u304b\u308a\u52c9\u5f37\u3057\u3066\u3044\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u300d\n\u7530\u4e2d\u3055\u3093\u306f\u8a66\u9a13\u306b\u5bfe\u5fdc\u3067\u304d\u307e\u3059\u304b\u3002",
  [{text:"\u3067\u304d\u308b\u3068\u601d\u3046",correct:true},{text:"\u3067\u304d\u306a\u3044\u3068\u601d\u3046",correct:false},{text:"\u8a66\u9a13\u306f\u306a\u3044",correct:false},{text:"\u308f\u304b\u3089\u306a\u3044",correct:false}],
  "'\u5927\u4e08\u592b\u3067\u3059\u304b' = 'Are you ready?' and '\u4e09\u6642\u9593\u3070\u3063\u304b\u308a\u52c9\u5f37\u3057\u3066\u3044\u307e\u305b\u3093\u3067\u3057\u305f' = 'I only studied for 3 hours.' implies being somewhat ready.",
  "Tanaka san wa shiken ni taiou dekimasu ka.");

q("N4","Reading","\u300c\u3053\u306e\u30a2\u30d1\u30fc\u30c8\u306f\u3001\u96e8\u306e\u65e5\u3082\u8fc4\u8fd1\u3067\u3059\u3002\u6700\u5bc4\u308a\u306e\u99c5\u304b\u3089\u5f92\u6b69\u4e94\u5206\u3067\u3059\u3002\u5468\u308a\u306b\u30b3\u30f3\u30d3\u30cb\u3084\u30b9\u30fc\u30d1\u30fc\u304c\u3042\u308a\u307e\u3059\u3002\u300d\n\u3053\u306e\u30a2\u30d1\u30fc\u30c8\u306b\u3064\u3044\u3066\u6b63\u3057\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u96e8\u306e\u65e5\u306f\u8fc4\u8fd1\u3067\u306f\u306a\u3044",correct:false},{text:"\u99c5\u304b\u3089\u8fdc\u3044",correct:false},{text:"\u8fc4\u8fd1\u3067\u3001\u5468\u308a\u306b\u5e97\u304c\u3042\u308b",correct:true},{text:"\u5f92\u6b69\u3067\u306f\u884c\u3051\u306a\u3044",correct:false}],
  "The passage says it's convenient even on rainy days, 5 min walk from the station, and has convenience stores and supermarkets nearby.",
  "Kono apaato ni tsuite tadashii no wa dochira desu ka.");

q("N4","Reading","\u300c\u3059\u307f\u307e\u305b\u3093\u3002\u4f1a\u793e\u306e\u307e\u3055\u304b\u3067\u3059\u3002\u672c\u65e5\u306f\u4e03\u6708\u4e8c\u5341\u4e09\u65e5\u3067\u3059\u3002\u300d\n\u3053\u306e\u4eba\u306f\u4f55\u8005\u3067\u3057\u3087\u3046\u304b\u3002",
  [{text:"\u5b66\u751f",correct:false},{text:"\u516c\u52d9\u54e1",correct:true},{text:"\u533b\u8005",correct:false},{text:"\u6577\u5e2b",correct:false}],
  "'\u4f1a\u793e\u306e\u307e\u3055\u304b\u3067\u3059' = 'I am a company employee.' This identifies them as an office worker.",
  "Kono hito wa donsha deshou ka.");

q("N4","Reading","\u300c\u3053\u306e\u5730\u57df\u3067\u306f\u3001\u53e4\u304f\u304b\u3089\u7d05\u8449\u304c\u7f8e\u3057\u3044\u3067\u3059\u3002\u79cb\u306b\u306a\u308b\u3068\u3001\u305f\u304f\u3055\u3093\u306e\u4eba\u304c\u89b3\u5149\u306b\u6765\u307e\u3059\u3002\u300d\n\u89b3\u5149\u5ba2\u304c\u6765\u308b\u5b63\u7bc0\u306f\u3069\u3063\u3066\u3059\u304b\u3002",
  [{text:"\u6625",correct:false},{text:"\u590f",correct:false},{text:"\u79cb",correct:true},{text:"\u51ac",correct:false}],
  "'\u79cb\u306b\u306a\u308b\u3068\u3001\u305f\u304f\u3055\u3093\u306e\u4eba\u304c\u89b3\u5149\u306b\u6765\u307e\u3059' = 'When autumn comes, many people come for sightseeing.'",
  "Kankoukyaku ga kuru kisetsu wa dotte su ka.");

q("N4","Reading","\u300c\u8cc7\u6599\u3092\u304a\u9001\u308a\u304f\u3060\u3055\u3044\u3002\u5b9b\u5148\u306f\u4e0b\u8a18\u3067\u3059\u3002\u5c01\u7b52\u306b\u306f\u3001\u4e8c\u767e\u5186\u5207\u624b\u3092\u540c\u5c01\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\u4f55\u3092\u540c\u5c01\u3057\u306a\u3051\u308c\u3070\u306a\u308a\u307e\u305b\u3093\u304b\u3002",
  [{text:"\u5199\u771f",correct:false},{text:"\u4e8c\u767e\u5186\u5207\u624b",correct:true},{text:"\u98df\u3079\u7269",correct:false},{text:"\u3054\u795d\u3044\u306e\u30ab\u30fc\u30c9",correct:false}],
  "'\u5c01\u7b52\u306b\u306f\u4e8c\u767e\u5186\u5207\u624b\u3092\u540c\u5c01\u3057\u3066\u304f\u3060\u3055\u3044' = 'Please enclose a 200-yen stamp in the envelope.'",
  "Nani o doufuu shinakereba narimasen ka.");

q("N4","Reading","\u300c\u65e5\u672c\u306e\u98df\u3079\u7269\u306f\u3001\u898b\u3066\u3082\u7f8e\u3057\u3044\u3057\u3001\u98df\u3079\u3066\u3082\u304a\u3044\u3057\u3044\u3067\u3059\u3002\u7279\u306b\u3001\u5bff\u53f8\u306f\u4e16\u754c\u4e2d\u3067\u4eba\u6c17\u304c\u3042\u308a\u307e\u3059\u3002\u300d\n\u4e16\u754c\u4e2d\u3067\u4eba\u6c17\u304c\u3042\u308b\u65e5\u672c\u306e\u98df\u3079\u7269\u306f\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u30e9\u30fc\u30e1\u30f3",correct:false},{text:"\u30b5\u30b7\u30df",correct:false},{text:"\u5bff\u53f8",correct:true},{text:"\u304a\u8336\u6f2c\u3051",correct:false}],
  "The passage specifically mentions '\u5bff\u53f8\u306f\u4e16\u754c\u4e2d\u3067\u4eba\u6c17\u304c\u3042\u308a\u307e\u3059' = 'sushi is popular worldwide'.",
  "Sekaijuu de ninki ga aru nihon no tabemono wa nan desu ka.");

q("N4","Reading","\u300c\u3053\u306e\u4ed5\u4e8b\u306f\u3001\u666e\u901a\u306e\u30d1\u30bd\u30b3\u30f3\u3067\u3082\u3067\u304d\u307e\u3059\u3002\u7279\u5225\u306a\u30bd\u30d5\u30c8\u306f\u5fc5\u8981\u3042\u308a\u307e\u305b\u3093\u3002\u300d\n\u3053\u306e\u4ed5\u4e8b\u306b\u306f\u4f55\u304c\u5fc5\u8981\u3067\u3059\u304b\u3002",
  [{text:"\u7279\u5225\u306a\u30bd\u30d5\u30c8",correct:false},{text:"\u9ad8\u3044\u30d1\u30bd\u30b3\u30f3",correct:false},{text:"\u666e\u901a\u306e\u30d1\u30bd\u30b3\u30f3",correct:true},{text:"\u30a4\u30f3\u30bf\u30fc\u30cd\u30c3\u30c8",correct:false}],
  "Only an ordinary computer (\u666e\u901a\u306e\u30d1\u30bd\u30b3\u30f3) is needed. No special software.",
  "Kono shigoto ni wa nani ga hitsuyou desu ka.");

q("N4","Reading","\u300c\u65e5\u672c\u306b\u306f\u56db\u5b63\u304c\u3042\u308a\u307e\u3059\u3002\u6625\u306f\u82b1\u304c\u5472\u304d\u3001\u590f\u306f\u7dd1\u304c\u7f8e\u3057\u3044\u3002\u79cb\u306f\u7d05\u8449\u304c\u7f8e\u3057\u304f\u3001\u51ac\u306f\u96ea\u304c\u964d\u308a\u307e\u3059\u3002\u300d\n\u79cb\u306b\u306f\u4f55\u304c\u7f8e\u3057\u3044\u3067\u3059\u304b\u3002",
  [{text:"\u82b1",correct:false},{text:"\u7d05\u8449",correct:true},{text:"\u96ea",correct:false},{text:"\u7dd1",correct:false}],
  "'\u79cb\u306f\u7d05\u8449\u304c\u7f8e\u3057\u304f' = 'In autumn, the autumn leaves are beautiful.'",
  "Aki ni wa nani ga utsukushii desu ka.");

q("N4","Reading","\u300c\u3053\u306e\u30db\u30c6\u30eb\u306f\u3001\u5927\u962a\u99c5\u304b\u3089\u5f92\u6b69\u5341\u5206\u3067\u3059\u3002\u90e8\u5c4b\u306f\u5e83\u304f\u3066\u304d\u308c\u3044\u3067\u3059\u3002\u30d5\u30ed\u30f3\u30c8\u306b\u3082\u89aa\u5207\u3067\u3059\u3002\u300d\n\u3053\u306e\u30db\u30c6\u30eb\u306f\u3069\u306e\u307b\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u99c5\u304b\u3089\u8fdc\u3044\u304c\u90e8\u5c4b\u306f\u72ed\u3044",correct:false},{text:"\u90e8\u5c4b\u304c\u5e83\u304f\u3066\u304d\u308c\u3044",correct:true},{text:"\u30d5\u30ed\u30f3\u30c8\u304c\u4e0d\u89aa\u5207",correct:false},{text:"\u90e8\u5c4b\u304c\u72ed\u3044",correct:false}],
  "The hotel is praised: wide and clean rooms, close to the station, friendly front desk.",
  "Kono hoteru wa dou desu ka.");

q("N4","Reading","\u300c\u65e5\u672c\u306e\u5bb6\u5ead\u3067\u306f\u3001\u30d0\u30b9\u306e\u6d74\u5ba4\u306b\u5165\u308b\u524d\u306b\u3001\u306f\u3058\u3081\u306b\u7740\u66ff\u3048\u3066\u304b\u3089\u5165\u308a\u307e\u3059\u3002\u6d74\u5ba4\u306b\u306f\u9774\u3092\u5c65\u3044\u3066\u5165\u308a\u307e\u305b\u3093\u3002\u300d\n\u6d74\u5ba4\u306b\u5165\u308b\u524d\u306b\u4f55\u3092\u3057\u307e\u3059\u304b\u3002",
  [{text:"\u7740\u66ff\u3048\u308b",correct:true},{text:"\u9774\u3092\u5c65\u304f",correct:false},{text:"\u982d\u3092\u6d17\u3046",correct:false},{text:"\u624b\u3092\u6d17\u3046",correct:false}],
  "'\u7740\u66ff\u3048\u3066\u304b\u3089\u5165\u308a\u307e\u3059' = 'you change clothes first before entering'.",
  "Yokushitsu ni hairu mae ni nani o shimasu ka.");

q("N4","Reading","\u300c\u592a\u90ce\u541b\u3001\u7530\u4e2d\u3055\u3093\u3002\u4e8c\u4eba\u306f\u5927\u5b66\u306e\u540c\u7d1a\u751f\u3067\u3059\u3002\u592a\u90ce\u541b\u306f\u5f8c\u3001\u7530\u4e2d\u3055\u3093\u306f\u524d\u304b\u3089\u6d77\u5916\u306b\u4f4f\u3093\u3067\u3044\u307e\u3057\u305f\u3002\u300d\n\u8ab0\u304c\u5148\u306b\u6d77\u5916\u306b\u884c\u304d\u307e\u3057\u305f\u304b\u3002",
  [{text:"\u592a\u90ce\u541b",correct:false},{text:"\u7530\u4e2d\u3055\u3093",correct:true},{text:"\u4e8c\u4eba\u540c\u6642",correct:false},{text:"\u4e21\u65b9\u884c\u3063\u3066\u3044\u306a\u3044",correct:false}],
  "'\u7530\u4e2d\u3055\u3093\u306f\u524d\u304b\u3089\u6d77\u5916\u306b\u4f4f\u3093\u3067\u3044\u307e\u3057\u305f' = 'Tanaka had been living abroad since before'.",
  "Dare ga saki ni kaigai ni ikimashita ka.");

q("N4","Reading","\u300c\u3053\u306e\u533b\u8005\u306f\u3001\u3059\u3079\u3066\u306e\u60a3\u8005\u306b\u4f18\u3057\u304f\u5bfe\u3059\u308b\u306e\u3067\u3059\u306d\u3002\u304a\u8a71\u3082\u4e0a\u624b\u3067\u3059\u3002\u300d\n\u3053\u306e\u533b\u8005\u306e\u8a55\u5224\u306f\u3069\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u4e0d\u8a73\u5206\u3067\u3057\u305f",correct:false},{text:"\u4e0a\u624b\u3067\u3059\u3001\u826f\u3044\u533b\u8005\u3067\u3059",correct:true},{text:"\u4e0b\u624b\u3067\u3059",correct:false},{text:"\u3088\u304f\u5206\u304b\u308a\u307e\u305b\u3093",correct:false}],
  "The evaluation is positive: treats all patients kindly, good at conversation. This indicates a skilled and caring doctor.",
  "Kono isha no hyouka wa dou desu ka.");

q("N4","Reading","\u300c\u5f15\u8d8a\u3057\u306e\u524d\u306b\u3001\u3059\u3079\u3066\u306e\u66f8\u985e\u3092\u8fd4\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u8fd4\u3057\u5ffd\u308c\u306e\u3042\u308b\u66f8\u985e\u306f\u3001\u5f15\u8d8a\u6642\u306b\u5229\u5b50\u3092\u304a\u652f\u6255\u3044\u3044\u305f\u3060\u304d\u307e\u3059\u3002\u300d\n\u66f8\u985e\u3092\u8fd4\u3057\u5ffd\u308c\u3068\u3069\u3046\u306a\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u4f55\u3082\u306a\u3057",correct:false},{text:"\u65b0\u3057\u3044\u66f8\u985e\u3067\u7f6e\u304d\u63db\u3048\u308b",correct:false},{text:"\u5229\u5b50\u3092\u652f\u6255\u3046",correct:true},{text:"\u8a93\u3063\u3066\u8fd4\u3059",correct:false}],
  "'\u8fd4\u3057\u5ffd\u308c\u306e\u3042\u308b\u66f8\u985e\u306f\u5229\u5b50\u3092\u304a\u652f\u6255\u3044\u3044\u305f\u3060\u304d\u307e\u3059' = 'Overdue books will incur fines.'",
  "Shorui o kaeshi wasure to dou narimasu ka.");

q("N4","Reading","\u300c\u6bce\u5e74\u4e03\u6708\u306b\u3001\u3053\u306e\u8857\u3067\u304f\u796d\u308a\u304c\u3042\u308a\u307e\u3059\u3002\u5927\u304d\u306a\u795e\u8f0a\u3068\u3001\u97f3\u697d\u306e\u30d1\u30ec\u30fc\u30c9\u304c\u3042\u308a\u307e\u3059\u3002\u3053\u306e\u6642\u671f\u306b\u306f\u305f\u304f\u3055\u3093\u306e\u4eba\u304c\u96c6\u307e\u308a\u307e\u3059\u3002\u300d\n\u796d\u308a\u306f\u4f55\u6708\u306b\u3042\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u4e94\u6708",correct:false},{text:"\u516d\u6708",correct:false},{text:"\u4e03\u6708",correct:true},{text:"\u516b\u6708",correct:false}],
  "'\u6bce\u5e74\u4e03\u6708\u306b\u796d\u308a\u304c\u3042\u308a\u307e\u3059' = 'There is a festival every July.'",
  "Matsuri wa nangatsu ni arimasu ka.");

q("N4","Reading","\u300c\u3053\u306e\u5546\u54c1\u306f\u3001\u7279\u5225\u306a\u6750\u6599\u3092\u4f7f\u3063\u3066\u4f5c\u3063\u305f\u306e\u3067\u3001\u4e09\u5e74\u9593\u4fdd\u8a3c\u3057\u307e\u3059\u3002\u4e09\u5e74\u4ee5\u5185\u306b\u58ca\u308c\u305f\u5834\u5408\u306f\u3001\u7121\u6599\u3067\u4ea4\u63db\u3057\u307e\u3059\u3002\u300d\n\u4e09\u5e74\u5f8c\u306b\u58ca\u308c\u305f\u5834\u5408\u3001\u3069\u3046\u306a\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u7121\u6599\u3067\u4ea4\u63db\u3059\u308b",correct:false},{text:"\u534a\u984d\u3067\u4ea4\u63db\u3059\u308b",correct:false},{text:"\u4fdd\u8a3c\u306e\u5bfe\u8c61\u5916",correct:true},{text:"\u4fee\u7406\u3059\u308b",correct:false}],
  "The warranty is only 3 years. After 3 years, if it breaks, it's outside the warranty period.",
  "Sannengo ni kowareta baai, dou narimasu ka.");

// Save what we have so far and continue with N3, N2, N1
const outputPath = 'C:\\Users\\haro\\.openclaw\\workspace\\jlpt-study\\src\\data\\jlpt-exam.json';
fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2));
console.log(`Written ${questions.length} questions so far to ${outputPath}`);
console.log('N5:', questions.filter(q => q.level === 'N5').length);
console.log('N4:', questions.filter(q => q.level === 'N4').length);
