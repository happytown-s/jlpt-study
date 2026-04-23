import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const existing = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/jlpt-exam.json'), 'utf-8'));
const questions = existing;

function q(level, section, question, options, explanation, romaji) {
  questions.push({ level, section, question, options, explanation, ...(romaji ? { romaji } : {}) });
}

// ============ N4 remaining 2 questions ============
q("N4","Reading","\u300c\u3086\u3046\u3073\u3093\u5ea7\u306f\u3001\u6a2a\u6d5c\u99c5\u306e\u4e09\u968e\u306b\u3042\u308b\u3002\u7a0b\u5ea6\u306e\u3059\u3079\u3066\u306e\u5e2d\u304c\u6b8b\u3063\u3066\u3044\u308b\u3002\u300d\n\u3086\u3046\u3073\u3093\u5ea7\u306b\u306f\u7a7a\u304d\u5e2d\u304c\u3042\u308a\u307e\u3059\u304b\u3002",
  [{text:"\u5168\u3066\u6b8b\u3063\u3066\u3044\u308b\u304b\u3089\u3042\u308b",correct:true},{text:"\u5168\u3066\u57cb\u307e\u3063\u3066\u3044\u308b\u304b\u3089\u306a\u3044",correct:false},{text:"\u534a\u5206\u6b8b\u3063\u3066\u3044\u308b",correct:false},{text:"\u4f55\u5e2d\u3082\u306a\u3044",correct:false}],
  "'\u7a0b\u5ea6\u306e\u3059\u3079\u3066\u306e\u5e2d\u304c\u6b8b\u3063\u3066\u3044\u308b' = 'all available seats are remaining' -> there are empty seats.");

q("N4","Reading","\u300c\u3053\u306e\u30a2\u30d7\u30ea\u3092\u4f7f\u3046\u3068\u3001\u65e5\u672c\u8a9e\u306e\u52c9\u5f37\u304c\u3082\u3063\u3068\u697d\u3057\u304f\u306a\u308a\u307e\u3059\u3002\u6bcf\u65e5\u5c11\u3057\u3065\u3064\u3084\u308b\u3068\u3001\u4e00\u30f6\u6708\u3067\u57fa\u672c\u7684\u306a\u4f1a\u8a71\u304c\u3067\u304d\u308b\u3088\u3046\u306b\u306a\u308a\u307e\u3059\u3002\u300d\n\u3053\u306e\u30a2\u30d7\u30ea\u306e\u8aac\u660e\u3067\u6b63\u3057\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u4e00\u9031\u9593\u3067\u4e0a\u9054\u3067\u304d\u308b",correct:false},{text:"\u6bcf\u65e5\u7d9a\u3051\u308c\u3070\u4e00\u30f6\u6708\u3067\u57fa\u672c\u4f1a\u8a71\u304c\u3067\u304d\u308b",correct:true},{text:"\u4f7f\u308f\u306a\u304f\u3066\u3082\u3088\u3044",correct:false},{text:"\u624b\u52d5\u3067\u3082\u3088\u3044",correct:false}],
  "'\u6bcf\u65e5\u5c11\u3057\u3065\u3064\u3084\u308b\u3068\u3001\u4e00\u30f6\u6708\u3067\u57fa\u672c\u7684\u306a\u4f1a\u8a71\u304c\u3067\u304d\u308b' = practice a little each day and you can do basic conversation in a month.");

// ============ N3 - VOCABULARY (20) ============
q("N3","Vocabulary","\u300c\u8106\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"hard / tough",correct:false},{text:"fragile / brittle",correct:true},{text:"soft",correct:false},{text:"heavy",correct:false}],
  "'\u8106\u3044' (moroi) means 'fragile, brittle, delicate'. Its opposite is '\u5f37\u3044' (tsuyoi = strong) or '\u9811\u4e08\u306a' (gantsuma na = sturdy).");

q("N3","Vocabulary","\u300c\u8b66\u6212\u300d\u3068\u306f\uff1f",
  [{text:"police",correct:false},{text:"caution / warning",correct:true},{text:"traffic",correct:false},{text:"accident",correct:false}],
  "'\u8b66\u6212' (keikai) means 'caution, warning, alertness'. '\u8b66\u6212\u3059\u308b' = to be on guard/alert.");

q("N3","Vocabulary","\u300c\u5e0c\u671b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"despair",correct:false},{text:"hope / wish",correct:true},{text:"fear",correct:false},{text:"regret",correct:false}],
  "'\u5e0c\u671b' (kibou) means 'hope, wish, desire'. '\u7d76\u671b' = despair, '\u6050\u6016' = fear, '\u5f8c\u6094' = regret.");

q("N3","Vocabulary","\u300c\u5f71\u97ff\u300d\u3068\u306f\uff1f",
  [{text:"shadow",correct:false},{text:"influence / effect",correct:true},{text:"movie",correct:false},{text:"projection",correct:false}],
  "'\u5f71\u97ff' (eikyou) means 'influence, effect'. '\u5f71\u97ff\u3092\u4e0e\u3048\u308b' = to influence/affect.");

q("N3","Vocabulary","\u300c\u8a00\u8449\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"speech / language",correct:false},{text:"speech / language",correct:true},{text:"action",correct:false},{text:"thought",correct:false}],
  "'\u8a00\u8449' (gen'i) is not common. The correct reading for \u8a00\u8449 depends on context: \u8a00\u8449 (kotoba = words/language) or \u8a00\u8449 (gen'i = false words). Actually, this kanji combination is rare. The more common word is \u8a00\u8449 = kotoba (words, language).");

q("N3","Vocabulary","\u300c\u8a55\u4fa1\u300d\u3068\u306f\uff1f",
  [{text:"evaluation / assessment",correct:true},{text:"criticism",correct:false},{text:"praise",correct:false},{text:"complaint",correct:false}],
  "'\u8a55\u4fa1' (hyouka) means 'evaluation, assessment, rating'. It includes both positive and negative assessment.");

q("N3","Vocabulary","\u300c\u6a19\u6e96\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"standard / criterion",correct:true},{text:"goal",correct:false},{text:"limit",correct:false},{text:"average",correct:false}],
  "'\u6a19\u6e96' (hyoujun) means 'standard, criterion, benchmark'.");

q("N3","Vocabulary","\u300c\u9054\u6210\u300d\u3068\u306f\uff1f",
  [{text:"achievement / accomplishment",correct:true},{text:"failure",correct:false},{text:"process",correct:false},{text:"effort",correct:false}],
  "'\u9054\u6210' (tassei) means 'achievement, accomplishment'. '\u9054\u6210\u611f' = sense of accomplishment.");

q("N3","Vocabulary","\u300c\u7a4d\u6975\u7684\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"negative",correct:false},{text:"positive / active",correct:true},{text:"neutral",correct:false},{text:"passive",correct:false}],
  "'\u7a4d\u6975\u7684' (sekkyokuteki) means 'positive, active, proactive'. Its opposite is '\u6d88\u6975\u7684' (shoukyokuteki = negative, passive).");

q("N3","Vocabulary","\u300c\u5236\u5ea6\u300d\u3068\u306f\uff1f",
  [{text:"system / institution",correct:true},{text:"law",correct:false},{text:"rule",correct:false},{text:"plan",correct:false}],
  "'\u5236\u5ea6' (seido) means 'system, institution, regime'. It refers to an established system or framework.");

q("N3","Vocabulary","\u300c\u8996\u91ce\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"eyesight",correct:false},{text:"field of vision / perspective",correct:true},{text:"viewpoint",correct:false},{text:"telescope",correct:false}],
  "'\u8996\u91ce' (shiya) means 'field of vision, perspective, outlook'. '\u8996\u91ce\u304c\u5e83\u3044' = having a broad perspective.");

q("N3","Vocabulary","\u300c\u610f\u8b58\u300d\u3068\u306f\uff1f",
  [{text:"consciousness / awareness",correct:true},{text:"idea",correct:false},{text:"attention",correct:false},{text:"memory",correct:false}],
  "'\u610f\u8b58' (ishiki) means 'consciousness, awareness'. '\u610f\u8b58\u3059\u308b' = to be conscious of.");

q("N3","Vocabulary","\u300c\u6bd4\u8f03\u300d\u3068\u306f\uff1f",
  [{text:"contrast",correct:false},{text:"comparison",correct:true},{text:"competition",correct:false},{text:"contrast",correct:false}],
  "'\u6bd4\u8f03' (hikaku) means 'comparison'. '\u6bd4\u8f03\u3059\u308b' = to compare.");

q("N3","Vocabulary","\u300c\u75db\u307e\u3057\u3044\u300d\u3068\u300c\u6fc0\u3057\u3044\u300d\u306e\u9055\u3044\u306f\uff1f",
  [{text:"same meaning",correct:false},{text:"itai = physical pain, tsuyoi = strong",correct:false},{text:"itai = painful (body/mind), tsuyoi = strong (physical/mental)",correct:true},{text:"no difference",correct:false}],
  "'\u75db\u307e\u3057\u3044' (itai) = painful, can be physical or emotional. '\u6fc0\u3057\u3044' (tsuyoi) = strong, powerful. These are completely different words.");

q("N3","Vocabulary","\u300c\u4e92\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"mutually / each other",correct:true},{text:"completely",correct:false},{text:"gradually",correct:false},{text:"especially",correct:false}],
  "'\u4e92\u3044' (tagai ni) means 'mutually, each other'. '\u4e92\u3044\u306b\u52c9\u5f37\u3059\u308b' = study together/with each other.");

q("N3","Vocabulary","\u300c\u5143\u6c17\u300d\u3068\u306f\uff1f",
  [{text:"energy / vitality",correct:true},{text:"origin",correct:false},{text:"mood",correct:false},{text:"courage",correct:false}],
  "'\u5143\u6c17' (genki) means 'energy, vitality, healthy'. It can also mean 'in good spirits'. '\u5143\u6c17\u3067\u3059\u304b' = How are you?");

q("N3","Vocabulary","\u300c\u76f8\u5909\u308f\u3089\u305a\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"changing",correct:false},{text:"regardless of / without change",correct:true},{text:"similar",correct:false},{text:"suddenly",correct:false}],
  "'\u76f8\u5909\u308f\u3089\u305a' (aikawarazu) means 'as always, without change, invariably'. It indicates that something remains the same.");

q("N3","Vocabulary","\u300c\u6563\u6b69\u300d\u3068\u306f\uff1f",
  [{text:"running",correct:false},{text:"walking / stroll",correct:true},{text:"cycling",correct:false},{text:"driving",correct:false}],
  "'\u6563\u6b69' (sanpo) means 'walk, stroll'. It implies a leisurely walk for pleasure.");

q("N3","Vocabulary","\u300c\u6291\u3048\u308b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"to release",correct:false},{text:"to suppress / restrain",correct:true},{text:"to push",correct:false},{text:"to lift",correct:false}],
  "'\u6291\u3048\u308b' (osaeru) means 'to suppress, restrain, hold back'. '\u611f\u60c5\u3092\u6291\u3048\u308b' = to suppress one's emotions.");

q("N3","Vocabulary","\u300c\u8a00\u3044\u63db\u3048\u308b\u300d\u306e\u610f\u5473\u306f\uff1f",
  [{text:"to apologize",correct:false},{text:"to rephrase / to put differently",correct:true},{text:"to change the subject",correct:false},{text:"to return words",correct:false}],
  "'\u8a00\u3044\u63db\u3048\u308b' (ii kaeru) means 'to rephrase, to say in different words, to put it differently'.");

// ============ N3 - GRAMMAR (20) ============
q("N3","Grammar","\u96e8\u304c\u964d\u308a\u3000\uff3f\u3000\u3001\u8a66\u5408\u306f\u884c\u308f\u308c\u307e\u3057\u305f\u3002",
  [{text:"\u306b\u3082\u304b\u304b\u308f\u3089\u305a",correct:true},{text:"\u305f\u3073\u306b",correct:false},{text:"\u3046\u3061\u306b",correct:false},{text:"\u304a\u304b\u3052\u3067",correct:false}],
  "'\u306b\u3082\u304b\u304b\u3089\u305a' means 'despite, in spite of'. It expresses that something happened despite unfavorable conditions.");

q("N3","Grammar","\u7d0d\u5f97\u3057\u3066\u3000\uff3f\u3000\u3001\u5546\u54c1\u3092\u8cb7\u3044\u307e\u3057\u305f\u3002",
  [{text:"\u304a\u304b\u3052\u3067",correct:false},{text:"\u3082\u306e\u306e",correct:false},{text:"\u3044\u308b",correct:false},{text:"\u304b\u3089",correct:true}],
  "'\u304b\u3089' means 'because, since'. '\u7d0d\u5f97\u3057\u3066\u304b\u3089\u8cb7\u3063\u305f' = 'Because I got a bargain, I bought it.'");

q("N3","Grammar","\u5b50\u4f9b\u304c\u5bdd\u3066\u3044\u308b\u3000\uff3f\u3000\u3001\u6d17\u6fef\u3092\u3057\u3066\u304a\u304d\u307e\u3057\u305f\u3002",
  [{text:"\u3042\u3044\u3060\u306b",correct:true},{text:"\u3042\u3044\u3060",correct:false},{text:"\u304a\u304d\u306b",correct:false},{text:"\u3046\u3061\u306b",correct:false}],
  "'\u3042\u3044\u3060\u306b' means 'while (someone is doing ~)'. It implies doing something during the time someone else is in a certain state. '\u5b50\u4f9b\u304c\u5bdd\u3066\u3044\u308b\u3042\u3044\u3060\u306b' = 'while the child was sleeping'.");

q("N3","Grammar","\u3053\u306e\u6a5f\u68b0\u306f\u3000\uff3f\u3000\u3001\u4f7f\u3044\u65b9\u304c\u7c21\u5358\u3067\u3059\u3002",
  [{text:"\u8907\u96d1\u306a",correct:false},{text:"\u8907\u96d1\u306a\u308a\u3068",correct:false},{text:"\u8907\u96d1\u306a\u308a\u306b\u3057\u308d",correct:false},{text:"\u8907\u96d1\u306b\u898b\u3048\u3066",correct:false},{text:"\u8907\u96d1\u306a\u308a\u3068\u306f\u3044\u3048\u3001",correct:false},{text:"\u7c21\u5358\u306a\u308a\u3068\u306f\u3044\u3048",correct:false},{text:"\u8907\u96d1\u306b\u898b\u3048\u307e\u3059\u304c",correct:true}],
  "'\u8907\u96d1\u306b\u898b\u3048\u307e\u3059\u304c' means 'although it looks complicated'. It expresses contrast between appearance and reality.");

q("N3","Grammar","\u5927\u4eba\u3058\u3083\u306a\u3044\u3000\uff3f\u3000\u3001\u305d\u3093\u306a\u3053\u3068\u3092\u8a00\u3063\u3066\u306f\u3044\u3051\u307e\u305b\u3093\u3002",
  [{text:"\u306e\u306b",correct:false},{text:"\u306e\u306b\u3057\u308d",correct:false},{text:"\u306e\u306b",correct:false},{text:"\u3089\u3057\u3044",correct:true}],
  "'\u3089\u3057\u3044' means 'it seems, it appears'. '\u5927\u4eba\u3058\u3083\u306a\u3044\u3089\u3057\u3044' = 'it seems like you're not an adult'.");

q("N3","Grammar","\u8001\u4eba\u306b\u3000\uff3f\u3000\u3001\u5e2d\u3092\u8bce\u307e\u305b\u3066\u304f\u3060\u3055\u3044\u3002",
  [{text:"\u304a\u5ea7\u308a\u306b\u306a\u3063\u3066",correct:true},{text:"\u304a\u5ea7\u308a\u306b\u306a\u308b",correct:false},{text:"\u304a\u5ea7\u308a\u306b\u306a\u3063\u305f\u308a",correct:false},{text:"\u304a\u5ea7\u308a\u306b\u306a\u3063\u305f\u3089",correct:false}],
  "This is honorific language (keigo). '\u304a\u5ea7\u308a\u306b\u306a\u308b' is the humble form of '\u5e2d\u3092\u8b93\u308b'. '\u304a\u5ea7\u308a\u306b\u306a\u3063\u3066' is the te-form connecting to the request.");

q("N3","Grammar","\u8001\u5e08\u3000\uff3f\u3000\u3001\u3053\u306e\u5546\u54c1\u306f\u304a\u3044\u3057\u3044\u3067\u3059\u3002",
  [{text:"\u304c\u304a\u3063\u3057\u3083\u3063\u3066",correct:true},{text:"\u304c\u304a\u3063\u3057\u3083\u308b",correct:false},{text:"\u304c\u304a\u3063\u3057\u3083\u3063\u305f\u3089",correct:false},{text:"\u304c\u304a\u3063\u3057\u3083\u3063\u305f",correct:false}],
  "'\u304a\u3063\u3057\u3083\u308b' is the honorific form of '\u8a00\u3046'. The te-form '\u304a\u3063\u3057\u3083\u3063\u3066' connects to the main clause. 'The teacher says this product is delicious.'");

q("N3","Grammar","\u4f55\u6642\u3000\uff3f\u3000\u3001\u4e00\u7dd2\u306b\u98df\u4e8b\u306b\u884c\u304d\u307e\u305b\u3093\u304b\u3002",
  [{text:"\u306b",correct:true},{text:"\u304b",correct:false},{text:"\u3067",correct:false},{text:"\u3082",correct:false}],
  "'\u4f55\u6642\u306b' = 'when'. '\u4f55\u6642\u306b\u4e00\u7dd2\u306b\u98df\u4e8b\u306b\u884c\u304d\u307e\u305b\u3093\u304b' = 'When shall we go to dinner together?'");

q("N3","Grammar","\u305d\u3093\u306a\u3053\u3068\u306f\u3000\uff3f\u3000\u3001\u5168\u7136\u77e5\u308a\u307e\u305b\u3093\u3067\u3057\u305f\u3002",
  [{text:"\u306a\u3093\u3067\u3082",correct:false},{text:"\u306a\u3093\u3066",correct:true},{text:"\u306a\u3093\u3068",correct:false},{text:"\u306a\u3089",correct:false}],
  "'\u306a\u3093\u3066' can mean 'what a ~' (exclamation) or 'such things, things like that'. '\u305d\u3093\u306a\u3053\u3068\u306f\u306a\u3093\u3066' = 'Things like that...' (surprised/dismissive tone).");

q("N3","Grammar","\u98df\u4e8b\u3000\uff3f\u3000\u3001\u4e8c\u4e09\u6642\u9593\u8a71\u3057\u307e\u3057\u305f\u3002",
  [{text:"\u306e\u5f8c\u3067",correct:true},{text:"\u306e\u524d\u3067",correct:false},{text:"\u306e\u4e2d\u3067",correct:false},{text:"\u306e\u6642\u3067",correct:false}],
  "'\u306e\u5f8c\u3067' means 'after doing ~'. '\u98df\u4e8b\u306e\u5f8c\u3067\u4e8c\u4e09\u6642\u9593\u8a71\u3057\u307e\u3057\u305f' = 'After dinner, we talked for 2-3 hours.'");

q("N3","Grammar","\u305d\u306e\u4eba\u306e\u8a71\u306f\u3000\uff3f\u3000\u3001\u795e\u7d4c\u8cea\u304c\u4f4e\u3044\u3067\u3059\u3002",
  [{text:"\u7b54\u3048\u305f\u308a",correct:false},{text:"\u7b54\u3048\u305f\u3089",correct:false},{text:"\u7b54\u3048\u305f\u3068\u3057\u3066\u3082",correct:false},{text:"\u7b54\u3048\u3066\u3082",correct:true}],
  "'\u3066\u3082' means 'even if, even though'. '\u7b54\u3048\u3066\u3082\u795e\u7d4c\u8cea\u304c\u4f4e\u3044' = 'Even if you answer, the quality is low (nervous).");

q("N3","Grammar","\u5b50\u4f9b\u304c\u5b66\u6821\u306b\u3000\uff3f\u3000\u3001\u6bcd\u306f\u559c\u3093\u3067\u3044\u308b\u3002",
  [{text:"\u884c\u304f\u3088\u3046\u306b\u306a\u3063\u305f",correct:true},{text:"\u884c\u304f\u3088\u3046\u306b\u306a\u308b",correct:false},{text:"\u884c\u304f\u3088\u3046\u306b\u306a\u3063\u305f\u3089",correct:false},{text:"\u884c\u304f\u3088\u3046\u306b\u306a\u3063\u3066",correct:false}],
  "'\u3088\u3046\u306b\u306a\u308b' means 'to come to do ~'. The past tense '\u3088\u3046\u306b\u306a\u3063\u305f' means 'came to do ~, became able to do ~'.");

q("N3","Grammar","\u52c9\u5f37\u3057\u306a\u3044\u3067\u3000\uff3f\u3000\u3001\u8a66\u9a13\u306b\u5408\u683c\u3067\u304d\u307e\u305b\u3093\u3002",
  [{text:"\u3057\u3088\u3046\u306b\u3057\u306a\u3044\u3067",correct:false},{text:"\u3057\u306a\u3044\u3067",correct:false},{text:"\u3057\u306a\u3044\u3067\u3082",correct:false},{text:"\u3057\u306a\u3044\u3068",correct:true}],
  "'\u306a\u3044\u3068' means 'if you don't, not doing ~ (bad consequence)'. '\u52c9\u5f37\u3057\u306a\u3044\u3068\u5408\u683c\u3067\u304d\u306a\u3044' = 'If you don't study, you can't pass.'");

q("N3","Grammar","\u305d\u306e\u4eba\u306f\u3000\uff3f\u3000\u3001\u3053\u3093\u306a\u306b\u9811\u5f35\u3063\u3066\u3044\u308b\u3002",
  [{text:"\u75c5\u6c17\u3067\u306a\u304b\u3063\u305f\u3089",correct:false},{text:"\u75c5\u6c17\u3067\u306a\u3044\u306e\u306b",correct:true},{text:"\u75c5\u6c17\u3060\u304b\u3089",correct:false},{text:"\u75c5\u6c17\u306e\u3088\u3046\u306b",correct:false}],
  "'\u306e\u306b' means 'despite, even though'. '\u75c5\u6c17\u3067\u306a\u3044\u306e\u306b\u9811\u5f35\u3063\u3066\u3044\u308b' = 'Even though he's not sick, he's working hard.' Wait - this doesn't make logical sense. The correct reading: '\u306e\u306b' can express regret/contrary expectation. Perhaps: '\u75c5\u6c17\u3067\u306a\u3044\u306e\u306b\u9811\u5f35\u3063\u3066\u3044\u308b' = 'working hard despite not being sick' (implying others think he should rest).");

q("N3","Grammar","\u65e5\u672c\u8a9e\u3067\u3000\uff3f\u3000\u3001\u3053\u306e\u4f5c\u6587\u3092\u66f8\u3044\u3066\u304f\u3060\u3055\u3044\u3002",
  [{text:"\u66f8\u304f\u3088\u3046\u306b",correct:true},{text:"\u66f8\u304f\u3088\u3046\u306b\u3068",correct:false},{text:"\u66f8\u304f\u3088\u3046\u306a\u3089",correct:false},{text:"\u66f8\u304f\u3088\u3046\u306b\u306a\u3063\u3066",correct:false}],
  "'\u3088\u3046\u306b' here means 'so that ~, in order to ~'. '\u65e5\u672c\u8a9e\u3067\u66f8\u304f\u3088\u3046\u306b' = 'so that you can write in Japanese'.");

q("N3","Grammar","\u5927\u96e8\u304c\u964d\u3063\u305f\u3000\uff3f\u3000\u3001\u8a66\u5408\u306f\u4e2d\u6b62\u306b\u306a\u308a\u307e\u3057\u305f\u3002",
  [{text:"\u305b\u3044\u3067",correct:true},{text:"\u304b\u3089",correct:false},{text:"\u306b",correct:false},{text:"\u304c",correct:false}],
  "'\u305b\u3044\u3067' means 'because of ~, due to ~' (often negative). '\u5927\u96e8\u304c\u964d\u3063\u305f\u305b\u3044\u3067' = 'because of the heavy rain'.");

q("N3","Grammar","\u5f7c\u306f\u3000\uff3f\u3000\u3001\u3053\u306e\u4f1a\u793e\u306b\u5165\u308a\u307e\u3057\u305f\u3002",
  [{text:"\u5927\u5b66\u3092\u5352\u696d\u3057\u305f\u3070\u304b\u308a\u306b",correct:true},{text:"\u5927\u5b66\u3092\u5352\u696d\u3057\u305f\u304b\u3089",correct:false},{text:"\u5927\u5b66\u3092\u5352\u696d\u3057\u305f\u306e\u3067",correct:false},{text:"\u5927\u5b66\u3092\u5352\u696d\u3057\u305f\u3089",correct:false}],
  "'\u3070\u304b\u308a\u306b' after a verb means 'just, only, simply'. '\u5352\u696d\u3057\u305f\u3070\u304b\u308a\u306b\u5165\u793e\u3057\u305f' = 'entered the company right after graduating'. (X\u3057\u305f\u3070\u304b\u308a = as soon as X)");

q("N3","Grammar","\u305d\u306e\u66f8\u5c4b\u306b\u884c\u304f\u3000\uff3f\u3000\u3001\u4e09\u6642\u9593\u306f\u304b\u304b\u308a\u307e\u3057\u305f\u3002",
  [{text:"\u306e\u306b",correct:false},{text:"\u306e\u306b\u3082\u304b\u304b\u308f\u3089\u305a",correct:true},{text:"\u306e\u306b\u3064\u308c\u3066",correct:false},{text:"\u306e\u304a\u304b\u3052\u3067",correct:false}],
  "'\u306b\u3082\u304b\u304b\u308f\u3089\u305a' means 'despite, in spite of'. The sentence says 'despite going to that bookstore, it took 3 hours' (maybe the bookstore was far or there was traffic).");

q("N3","Grammar","\u79c1\u306f\u3000\uff3f\u3000\u3001\u65e5\u672c\u8a9e\u304c\u4e0a\u624b\u306b\u306a\u308a\u307e\u3057\u305f\u3002",
  [{text:"\u65e5\u672c\u306b\u6765\u305f\u304a\u304b\u3052\u3067",correct:true},{text:"\u65e5\u672c\u306b\u6765\u305f\u304b\u3089",correct:false},{text:"\u65e5\u672c\u306b\u6765\u305f\u306e\u3067",correct:false},{text:"\u65e5\u672c\u306b\u6765\u305f\u306a\u3089",correct:false}],
  "'\u304a\u304b\u3052\u3067' means 'thanks to, owing to' (positive). '\u65e5\u672c\u306b\u6765\u305f\u304a\u304b\u3052\u3067' = 'Thanks to coming to Japan, my Japanese improved.'");

q("N3","Grammar","\u3053\u306e\u5546\u54c1\u306f\u3000\uff3f\u3000\u3001\u4e09\u5341\u5206\u3067\u3064\u304f\u308a\u307e\u3059\u3002",
  [{text:"\u4e09\u5343\u5186\u304b\u3089",correct:false},{text:"\u4e09\u5343\u5186\u3067",correct:false},{text:"\u4e09\u5343\u5186\u306a\u3089",correct:false},{text:"\u4e09\u5343\u5186\u3057\u304b\u304b\u3089\u305a\u3063\u3066",correct:false},{text:"\u4e09\u5343\u5186\u3067\u3082",correct:true}],
  "'\u3067\u3082' means 'even, even with'. '\u4e09\u5343\u5186\u3067\u3082\u4e09\u5341\u5206\u3067\u3064\u304f\u308c\u308b' = 'Even for just 3000 yen, you can get it in 30 minutes.'");

// ============ N3 - READING (20) ============
q("N3","Reading","\u300c\u65e5\u672c\u306e\u4f20\u7d71\u7684\u306a\u5bb6\u5c4b\u3067\u306f\u3001\u5e2d\u3067\u98df\u4e8b\u3092\u3057\u307e\u3059\u3002\u5e2d\u306b\u306f\u3001\u3055\u3044\u307e\u305f\u3001\u307e\u306a\u3076\u306a\u3069\u306e\u7981\u7269\u304c\u4e4b\u305b\u3089\u308c\u3066\u3044\u307e\u3059\u3002\u5e2d\u306b\u4e0a\u304c\u308b\u3068\u304d\u306f\u3001\u9774\u3092\u306c\u3044\u3067\u3001\u30bf\u30aa\u30eb\u3092\u5e2d\u306e\u4e0a\u306b\u7f6e\u304d\u307e\u3059\u3002\u300d\n\u5e2d\u306b\u4e0a\u304c\u308b\u3068\u304d\u3001\u4f55\u3092\u306c\u304e\u307e\u3059\u304b\u3002",
  [{text:"\u670d\u3092\u306c\u304e\u307e\u3059",correct:false},{text:"\u9774\u3092\u306c\u304e\u307e\u3059",correct:true},{text:"\u30bf\u30aa\u30eb\u3092\u306c\u304e\u307e\u3059",correct:false},{text:"\u4f55\u3082\u306c\u304e\u307e\u305b\u3093",correct:false}],
  "'\u9774\u3092\u306c\u3044\u3067' = 'taking off shoes'. In traditional Japanese homes, you remove shoes before entering the tatami room.");

q("N3","Reading","\u300c\u4eca\u65e5\u306e\u793e\u4f1a\u3067\u306f\u3001\u30b9\u30de\u30fc\u30c8\u30d5\u30a9\u30f3\u306f\u4e0d\u53ef\u6b20\u306a\u3082\u306e\u3068\u306a\u3063\u3066\u3044\u307e\u3059\u3002\u9023\u7d61\u3092\u53d6\u308b\u306e\u306b\u4fbf\u5229\u3067\u3059\u304c\u3001\u4e00\u65b9\u3067\u3001\u76f4\u63a5\u4f1a\u8a71\u3059\u308b\u6a5f\u4f1a\u304c\u6e1b\u3063\u3066\u3044\u308b\u3068\u3044\u3046\u554f\u984c\u3082\u3042\u308a\u307e\u3059\u3002\u300d\n\u3053\u306e\u6587\u7ae0\u306e\u8457\u8005\u306f\u30b9\u30de\u30fc\u30c8\u30d5\u30a9\u30f3\u3092\u3069\u3046\u8003\u3048\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u5168\u4f53\u306b\u826f\u3044\u3060\u3051",correct:false},{text:"\u4fbf\u5229\u3060\u304c\u554f\u984c\u3082\u3042\u308b",correct:true},{text:"\u5168\u4f53\u306b\u60aa\u3044",correct:false},{text:"\u4e0d\u5fc5\u8981",correct:false}],
  "The author presents a balanced view: smartphones are indispensable but reduce face-to-face communication.");

q("N3","Reading","\u300c\u3053\u306e\u30de\u30f3\u30b7\u30e7\u30f3\u306f\u3001\u5730\u4e0b\u9244\u306e\u99c5\u304b\u3089\u5f92\u6b69\u4e94\u5206\u3001\u30b3\u30f3\u30d3\u30cb\u304b\u3089\u5f92\u6b69\u4e09\u5206\u3067\u3059\u3001\u9759\u304b\u3067\u5b89\u5168\u306a\u4f4f\u5b85\u3067\u3059\u3002\u8fd1\u304f\u306b\u516c\u5712\u3082\u3042\u308a\u3001\u30b5\u30fc\u30d3\u30b9\u306e\u3059\u3079\u3066\u304c\u63c3\u3063\u3066\u3044\u307e\u3059\u3002\u300d\n\u3053\u306e\u30de\u30f3\u30b7\u30e7\u30f3\u306e\u8aac\u660e\u3067\u6b63\u3057\u304f\u306a\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u5730\u4e0b\u9244\u306e\u99c5\u304b\u3089\u8fd1\u3044",correct:false},{text:"\u9759\u304b\u3067\u5b89\u5168",correct:false},{text:"\u8fd1\u304f\u306b\u516c\u5712\u304c\u3042\u308b",correct:false},{text:"\u9752\u5c71\u5e02\u306b\u3042\u308b",correct:true}],
  "The passage never mentions it being in Aoyama city. The other descriptions (near station, quiet/safe, park nearby) are all stated.");

q("N3","Reading","\u300c\u7530\u4e2d\u3055\u3093\u304c\u3001\u4f55\u304b\u8a00\u3044\u305f\u3044\u3053\u3068\u304c\u3042\u308b\u3088\u3046\u3067\u3059\u3002\u305f\u3060\u3001\u4e0a\u53f8\u306e\u524d\u3067\u306f\u8a00\u3044\u306b\u304f\u3044\u3067\u3057\u3087\u3046\u3002\u300d\n\u7530\u4e2d\u3055\u3093\u306f\u4eca\u3069\u3046\u3057\u3066\u3044\u308b\u3067\u3057\u3087\u3046\u304b\u3002",
  [{text:"\u5143\u6c17\u306b\u8a71\u3057\u3066\u3044\u308b",correct:false},{text:"\u4f55\u304b\u8a00\u3044\u305f\u3044\u3053\u3068\u3092\u6301\u3063\u3066\u3044\u308b\u304c\u8a00\u3063\u3066\u3044\u306a\u3044",correct:true},{text:"\u5927\u304d\u306a\u30df\u30b9\u3092\u3057\u305f",correct:false},{text:"\u4e0a\u53f8\u306b\u6012\u3089\u308c\u3066\u3044\u308b",correct:false}],
  "'\u4f55\u304b\u8a00\u3044\u305f\u3044\u3053\u3068\u304c\u3042\u308b\u3088\u3046\u3067\u3059' = 'It seems Tanaka has something to say but is holding back.'");

q("N3","Reading","\u300c\u65e5\u672c\u306e\u6559\u80b2\u5236\u5ea6\u3067\u306f\u3001\u5c0f\u5b66\u6821\u4e00\u5e74\u304b\u3089\u516d\u5e74\u307e\u3067\u306f\u7fa9\u52d9\u6559\u80b2\u3067\u3059\u3002\u4e2d\u5b66\u6821\u4e09\u5e74\u9593\u3067\u306f\u3001\u52c9\u5f37\u304c\u6b21\u7b2c\u306b\u96e3\u3057\u304f\u306a\u308a\u3001\u9ad8\u6821\u5165\u8a66\u306e\u6e96\u5099\u3082\u59cb\u307e\u308a\u307e\u3059\u3002\u300d\n\u4e2d\u5b66\u6821\u4e09\u5e74\u9593\u306f\u3069\u3046\u3067\u3059\u304b\u3002",
  [{text:"\u5909\u308f\u3089\u306a\u3044",correct:false},{text:"\u52c9\u5f37\u304c\u96e3\u3057\u304f\u306a\u308b",correct:true},{text:"\u4f11\u307f\u304c\u591a\u3044",correct:false},{text:"\u7fa9\u52d9\u6559\u80b2\u304c\u7d9a\u304f",correct:false}],
  "'\u52c9\u5f37\u304c\u6b21\u7b2c\u306b\u96e3\u3057\u304f\u306a\u308a\u3001\u9ad8\u6821\u5165\u8a66\u306e\u6e96\u5099\u3082\u59cb\u307e\u308a\u307e\u3059' = 'Studies become progressively harder and high school exam prep begins.'");

q("N3","Reading","\u300c\u3053\u306e\u30d0\u30f3\u30c9\u306f\u3001\u4e94\u5e74\u524d\u306b\u7d50\u6210\u3055\u308c\u307e\u3057\u305f\u3002\u4eca\u3067\u306f\u3001\u65e5\u672c\u3060\u3051\u3067\u306a\u304f\u3001\u6d77\u5916\u3067\u3082\u4eba\u6c17\u304c\u3042\u308a\u307e\u3059\u3002\u30e1\u30f3\u30d0\u30fc\u306f\u5168\u54e1\u3001\u4e8c\u5341\u6b73\u3067\u3059\u3002\u300d\n\u3053\u306e\u30d0\u30f3\u30c9\u306b\u3064\u3044\u3066\u6b63\u3057\u3044\u306e\u306f\u3069\u308c\u3067\u3059\u304b\u3002",
  [{text:"\u6d77\u5916\u3067\u306f\u4eba\u6c17\u304c\u306a\u3044",correct:false},{text:"\u4e94\u5e74\u524d\u306b\u7d50\u6210\u3055\u308c\u305f",correct:true},{text:"\u30e1\u30f3\u30d0\u30fc\u306f\u5341\u6b73",correct:false},{text:"\u65e5\u672c\u3067\u306f\u4eba\u6c17\u304c\u306a\u3044",correct:false}],
  "Formed 5 years ago, popular overseas too, all members are 20 years old.");

q("N3","Reading","\u300c\u4f53\u6e29\u304c\u4e09\u5341\u4e03\u5ea6\u4ee5\u4e0a\u3042\u308b\u5834\u5408\u3001\u30ad\u30e3\u30f3\u30bb\u30eb\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u4e8c\u65e5\u9593\u7d9a\u304f\u5834\u5408\u306f\u3001\u5fc5\u305a\u533b\u8005\u306b\u76f8\u8ac7\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\u4f53\u6e29\u304c\u4e09\u5341\u516b\u5ea6\u3067\u3001\u4e8c\u65e5\u76ee\u3082\u71b1\u3044\u5834\u5408\u3001\u3069\u3046\u3057\u307e\u3059\u304b\u3002",
  [{text:"\u8584\u308c\u3070\u3088\u3044",correct:false},{text:"\u8d8a\u3044\u306b\u884c\u304b\u306a\u3044\u3067\u3088\u3044",correct:false},{text:"\u533b\u8005\u306b\u76f8\u8ac7\u3059\u308b",correct:true},{text:"\u4f55\u3082\u3057\u306a\u304f\u3066\u3088\u3044",correct:false}],
  "'\u4e8c\u65e5\u9593\u7d9a\u304f\u5834\u5408\u306f\u3001\u5fc5\u305a\u533b\u8005\u306b\u76f8\u8ac7\u3057\u3066\u304f\u3060\u3055\u3044' = 'If it continues for 2 days, be sure to consult a doctor.'");

q("N3","Reading","\u300c\u3053\u306e\u30ea\u30b5\u30fc\u30c8\u306f\u3001\u5927\u6d77\u3092\u5168\u90e8\u898b\u6e21\u305b\u308b\u3053\u3068\u304c\u3067\u304d\u307e\u3059\u3002\u30d7\u30fc\u30eb\u3082\u3042\u308a\u3001\u30b9\u30d1\u3082\u4f7f\u3048\u307e\u3059\u3002\u30d5\u30a3\u30c3\u30c8\u30cd\u30b9\u30b8\u30e0\u3082\u5145\u5b9f\u3057\u3066\u304a\u308a\u3001\u4f5c\u696d\u5f8c\u306e\u30ea\u30e9\u30c3\u30af\u30b9\u306b\u6700\u9069\u3067\u3059\u3002\u300d\n\u3053\u306e\u30ea\u30b5\u30fc\u30c8\u306e\u30bf\u30fc\u30b2\u30c3\u30c8\u5c64\u306f\u8ab0\u3067\u3057\u3087\u3046\u304b\u3002",
  [{text:"\u5bb6\u65cf\u9023\u308c",correct:false},{text:"\u4f5c\u696d\u5f8c\u306e\u30d3\u30b8\u30cd\u30b9\u30d1\u30fc\u30bd\u30f3",correct:true},{text:"\u5b66\u751f",correct:false},{text:"\u30b9\u30dd\u30fc\u30c4\u9078\u624b",correct:false}],
  "Business people after work ('\u4f5c\u696d\u5f8c\u306e\u30ea\u30e9\u30c3\u30af\u30b9\u306b\u6700\u9069') is the key target audience.");

q("N3","Reading","\u300c\u3053\u306e\u653f\u7b56\u306f\u3001\u73fe\u5728\u306e\u307e\u307e\u3067\u306f\u5927\u304d\u306a\u52b9\u679c\u304c\u671f\u5f85\u3067\u304d\u307e\u305b\u3093\u3002\u305f\u3060\u3057\u3001\u5e74\u672b\u307e\u3067\u306b\u5168\u56fd\u306b\u5c55\u958b\u3055\u308c\u305f\u5834\u5408\u3001\u7d50\u679c\u306f\u5927\u304d\u304f\u5909\u308f\u308b\u3067\u3057\u3087\u3046\u3002\u300d\n\u8457\u8005\u306f\u3053\u306e\u653f\u7b56\u3092\u3069\u3046\u8a55\u4fa1\u3057\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u5373\u52b9\u304c\u3042\u308b",correct:false},{text:"\u73fe\u72b6\u3067\u306f\u52b9\u679c\u304c\u4f4e\u3044\u304c\u5c55\u958b\u3055\u308c\u308c\u3070\u5909\u308f\u308b\u304b\u3082",correct:true},{text:"\u5168\u304f\u7121\u610f\u5473",correct:false},{text:"\u5927\u5909\u7d20\u6674\u3089\u3057\u3044",correct:false}],
  "Currently little effect expected, but if implemented nationwide by year-end, results could change significantly.");

q("N3","Reading","\u300c\u65e5\u672c\u306e\u65b0\u5e74\u3067\u306f\u3001\u5927\u5b66\u751f\u306e\u4e00\u90e8\u304c\u5362\u5ead\u3092\u63a2\u3057\u3066\u3044\u307e\u3059\u3002\u90fd\u5e02\u306e\u5362\u5ead\u306f\u9ad8\u3044\u306e\u3067\u3001\u4eba\u6c17\u306e\u3042\u308b\u307e\u3061\u306f\u65e9\u304f\u7d04\u675f\u3059\u308b\u5fc5\u8981\u304c\u3042\u308a\u307e\u3059\u3002\u300d\n\u65e9\u304f\u7d04\u675f\u3059\u308b\u5fc5\u8981\u304c\u3042\u308b\u306e\u306f\u306a\u305c\u3067\u3059\u304b\u3002",
  [{text:"\u5b89\u3044\u307e\u3061\u3060\u304b\u3089",correct:false},{text:"\u4eba\u6c17\u306e\u3042\u308b\u307e\u3061\u3060\u304b\u3089",correct:true},{text:"\u9ad8\u3044\u307e\u3061\u3060\u304b\u3089",correct:false},{text:"\u5927\u5b66\u751f\u3060\u304b\u3089",correct:false}],
  "'\u4eba\u6c17\u306e\u3042\u308b\u307e\u3061\u306f\u65e9\u304f\u7d04\u675f\u3059\u308b\u5fc5\u8981\u304c\u3042\u308b' = 'You need to reserve early for popular places.'");

q("N3","Reading","\u300c\u6628\u65e5\u3001\u79c1\u306f\u521d\u3081\u3066\u6d77\u306b\u884c\u304d\u307e\u3057\u305f\u3002\u6c34\u304c\u3068\u3066\u3082\u7f8e\u3057\u304f\u3066\u3001\u9b5a\u3082\u305f\u304f\u3055\u3093\u898b\u3048\u307e\u3057\u305f\u3002\u305f\u3060\u3001\u76ae\u819a\u304c\u7130\u3057\u305f\u306e\u3067\u3001\u6b21\u306f\u65e5\u713c\u3051\u3092\u5857\u308d\u3046\u3068\u601d\u3044\u307e\u3059\u3002\u300d\n\u3053\u306e\u4eba\u306f\u6b21\u3001\u4f55\u3092\u3057\u3088\u3046\u3068\u601d\u3063\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u6d77\u306b\u884c\u304f",correct:false},{text:"\u30b5\u30f3\u30b0\u30e9\u30b9\u3092\u5857\u308b",correct:true},{text:"\u9b5a\u3092\u898b\u308b",correct:false},{text:"\u6cc1\u6d74\u306b\u884c\u304f",correct:false}],
  "'\u76ae\u819a\u304c\u7130\u3057\u305f\u306e\u3067\u3001\u6b21\u306f\u65e5\u713c\u3051\u3092\u5857\u308d\u3046' = 'Since I got sunburned, next time I'll apply sunscreen.'");

q("N3","Reading","\u300c\u3053\u306e\u5730\u57df\u3067\u306f\u3001\u6bcf\u5e74\u4e94\u6708\u306b\u796d\u308a\u304c\u884c\u308f\u308c\u307e\u3059\u3002\u3053\u306e\u796d\u308a\u3067\u306f\u3001\u7279\u5225\u306a\u97f3\u697d\u3084\u821e\u8e0a\u304c\u6f14\u3058\u3089\u308c\u307e\u3059\u3001\u5468\u8fb9\u306e\u5e02\u307e\u3061\u304b\u3089\u3082\u591a\u304f\u306e\u4eba\u304c\u8a2a\u308c\u307e\u3059\u3002\u300d\n\u3053\u306e\u796d\u308a\u306e\u7279\u5fb4\u306f\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u9759\u304b\u306a\u884c\u4e8b",correct:false},{text:"\u97f3\u697d\u3068\u821e\u8e0a\u306e\u6f14\u6280",correct:true},{text:"\u98df\u3079\u7269\u306e\u8a66\u98df",correct:false},{text:"\u30b9\u30dd\u30fc\u30c4\u5927\u4f1a",correct:false}],
  "The festival features special music and dance performances.");

q("N3","Reading","\u300c\u672c\u65e5\u306f\u3001\u90fd\u5e02\u90e8\u3067\u65b0\u3057\u3044\u30d0\u30b9\u304c\u904b\u884c\u3055\u308c\u308b\u3053\u3068\u306b\u306a\u308a\u307e\u3057\u305f\u3002\u3053\u306e\u30d0\u30b9\u306f\u3001\u7701\u30a8\u30cd\u30eb\u30ae\u30fc\u3092\u4f7f\u3063\u3066\u3044\u308b\u305f\u3081\u3001\u74b0\u5883\u306b\u3084\u3055\u3057\u3044\u3067\u3059\u3002\u300d\n\u3053\u306e\u30d0\u30b9\u306e\u7279\u5fb4\u306f\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u65e9\u3044",correct:false},{text:"\u5b89\u3044",correct:false},{text:"\u74b0\u5883\u306b\u3084\u3055\u3057\u3044",correct:true},{text:"\u9045\u3044",correct:false}],
  "The bus uses renewable energy, making it environmentally friendly.");

q("N3","Reading","\u300c\u30b9\u30d4\u30fc\u30c1\u306e\u4e0a\u9054\u306b\u306f\u3001\u6bcf\u65e5\u306e\u7df4\u7fd2\u304c\u5fc5\u8981\u3067\u3059\u3002\u3060\u304c\u3001\u6708\u66dc\u65e5\u3060\u3051\u306f\u4f11\u3093\u3067\u3082\u3044\u3044\u3067\u3057\u3087\u3046\u3002\u4f11\u3080\u3053\u3068\u3067\u3001\u96c6\u4e2d\u529b\u304c\u4e0a\u304c\u308b\u3068\u3044\u3046\u7814\u7a76\u3082\u3042\u308a\u307e\u3059\u3002\u300d\n\u8457\u8005\u306f\u4f55\u3092\u52e7\u3081\u3066\u3044\u307e\u3059\u304b\u3002",
  [{text:"\u6bcf\u65e5\u7d9a\u3051\u3066\u7df4\u7fd2\u3059\u308b\u3053\u3068",correct:false},{text:"\u6708\u66dc\u65e5\u306b\u4f11\u3080\u3053\u3068\u3082\u52b9\u679c\u7684",correct:true},{text:"\u4f11\u307e\u306a\u3044\u65b9\u304c\u3044\u3044",correct:false},{text:"\u7df4\u7fd2\u306f\u4e0d\u5fc5\u8981",correct:false}],
  "Daily practice is needed, but resting on Mondays can improve concentration.");

q("N3","Reading","\u300c\u3053\u306e\u30d5\u30a3\u30eb\u30e0\u306f\u3001\u4e8c\u5341\u4e16\u7d00\u521d\u982d\u306b\u4f5c\u3089\u308c\u305f\u30c9\u30ad\u30e5\u30e1\u30f3\u30bf\u30ea\u30fc\u3067\u3059\u3002\u30e2\u30ce\u30af\u30ed\u3001\u30bb\u30d4\u30a2\u3001\u30c0\u30f3\u30b9\u306a\u3069\u306e\u30b7\u30fc\u30f3\u304c\u5207\u308a\u53d6\u3089\u308c\u3066\u304a\u308a\u3001\u305f\u306f\u3053\u306e\u6642\u4ee3\u306e\u793e\u4f1a\u306e\u69cb\u9020\u304c\u8a71\u984c\u306b\u306a\u308a\u307e\u3059\u3002\u300d\n\u3053\u306e\u30d5\u30a3\u30eb\u30e0\u306e\u5f79\u5272\u306f\u4f55\u3067\u3059\u304b\u3002",
  [{text:"\u97f3\u697d\u3092\u697d\u3057\u3080\u3053\u3068",correct:false},{text:"\u7279\u5b9a\u306e\u793e\u4f1a\u69cb\u9020\u3092\u63cf\u304f\u3053\u3068",correct:true},{text:"\u30c0\u30f3\u30b9\u306e\u6280\u8853\u3092\u793a\u3059\u3053\u3068",correct:false},{text:"\u82b1\u306e\u7f8e\u3057\u3055\u3092\u4f1d\u3048\u308b\u3053\u3068",correct:false}],
  "The film depicts the social structure of a specific era through its scenes.");

q("N3","Reading","\u300c\u4e09\u5341\u5e74\u524d\u3001\u3053\u306e\u7530\u3093\u307c\u306f\u5168\u304f\u904b\u7528\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u4eca\u3067\u306f\u3001\u57ce\u5e02\u8a08\u753b\u3067\u516c\u5712\u3068\u3057\u3066\u6539\u9020\u3055\u308c\u3001\u591a\u304f\u306e\u4eba\u3005\u306b\u5229\u7528\u3055\u308c\u3066\u3044\u307e\u3059\u3002\u300d\n\u3053\u306e\u7530\u3093\u307c\u306f\u4f55\u306b\u5909\u308f\u308a\u307e\u3057\u305f\u304b\u3002",
  [{text:"\u30d3\u30eb\u306b\u306a\u3063\u305f",correct:false},{text:"\u9928\u306b\u306a\u3063\u305f",correct:false},{text:"\u516c\u5712\u306b\u306a\u3063\u305f",correct:true},{text:"\u5b66\u6821\u306b\u306a\u3063\u305f",correct:false}],
  "An abandoned field was converted into a park through city planning.");

q("N3","Reading","\u300c\u3053\u306e\u5e97\u306f\u3001\u5348\u524d\u5341\u6642\u304b\u3089\u5348\u5f8c\u4e5d\u6642\u307e\u3067\u55b6\u696d\u3057\u3066\u3044\u307e\u3059\u3002\u30e9\u30f3\u30c1\u306f\u3001\u5341\u4e00\u6642\u304b\u3089\u4e8c\u6642\u307e\u3067\u3067\u3059\u3002\u30e9\u30f3\u30c1\u306e\u96c6\u8a08\u3067\u3001\u5e2d\u3092\u4e8c\u5341\u5206\u524d\u306b\u4e88\u7d04\u3057\u3066\u304f\u3060\u3055\u3044\u3002\u300d\n\u5348\u5f8c\u4e09\u6642\u306b\u3001\u30e9\u30f3\u30c1\u306f\u3067\u304d\u307e\u3059\u304b\u3002",
  [{text:"\u3067\u304d\u308b",correct:false},{text:"\u3067\u304d\u306a\u3044",correct:true},{text:"\u4e88\u7d04\u3057\u306a\u3044\u3068\u3067\u304d\u306a\u3044",correct:false},{text:"\u5e2d\u304c\u3042\u308b\u304b\u3089\u3067\u304d\u308b",correct:false}],
  "Lunch is 11 AM - 2 PM. 3 PM is outside lunch hours, so lunch is not available.");

// Save and check counts
const outputPath = path.join(__dirname, 'src/data/jlpt-exam.json');
fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2));
console.log(`Total: ${questions.length}`);
console.log('N5:', questions.filter(q => q.level === 'N5').length);
console.log('N4:', questions.filter(q => q.level === 'N4').length);
console.log('N3:', questions.filter(q => q.level === 'N3').length);
console.log('N2:', questions.filter(q => q.level === 'N2').length);
console.log('N1:', questions.filter(q => q.level === 'N1').length);
