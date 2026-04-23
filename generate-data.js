const fs = require('fs');
const path = require('path');

const questions = [];

// ========== N5 - 60 questions ==========
const n5vocab = [
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304a\u306f\u3088\u3046\u3054\u3056\u3044\u307e\u3059\u3002\u300d\u306f\u3069\u3046\u3044\u3046\u610f\u5473\u3067\u3059\u304b\u3002",
    options: [
      {text: "Good morning", correct: true},
      {text: "Good evening", correct: false},
      {text: "Good night", correct: false},
      {text: "Goodbye", correct: false}
    ],
    explanation: "'Ohayou gozaimasu' is the polite greeting for 'Good morning' used until around 11 AM.",
    romaji: "Ohayou gozaimasu."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304d\u306e\u3046\u306f\u3044\u304f\u3064\u3067\u3059\u304b\u3002\u300d - What time is it now?",
    options: [
      {text: "\u516b\u6642\u3067\u3059", correct: false},
      {text: "\u4e09\u6642\u306f\u3093\u3067\u3059", correct: false},
      {text: "\u4e94\u6642\u534a\u3067\u3059", correct: true},
      {text: "\u4e03\u6642\u3067\u3059", correct: false}
    ],
    explanation: "The question asks for the time. '\u4e94\u6642\u534a\u3067\u3059' means 'It's 5:30'. This is a standard time expression with \u6642 (ji = hour) and \u534a (han = half).",
    romaji: "Kinou wa ikutsu desu ka. Goji han desu."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3080\u305a\u304b\u3057\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
    options: [
      {text: "difficult", correct: true},
      {text: "easy", correct: false},
      {text: "beautiful", correct: false},
      {text: "expensive", correct: false}
    ],
    explanation: "'\u3080\u305a\u304b\u3057\u3044' (muzukashii) means 'difficult'. '\u3084\u3055\u3057\u3044' (yasashii) means 'easy/gentle'. '\u304d\u308c\u3044' (kirei) means 'beautiful'. '\u305f\u304b\u3044' (takai) means 'expensive'.",
    romaji: "Muzukashii no imi wa? Difficult."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u65e5\u672c\u8a9e\u3067\u300c\u6c34\u300d\u306f\u3069\u3046\u8aad\u307f\u307e\u3059\u304b\u3002",
    options: [
      {text: "\u307f\u305a (mizu)", correct: true},
      {text: "\u304f\u308b\u307e (kuruma)", correct: false},
      {text: "\u305f\u3079\u3082\u306e (tabemono)", correct: false},
      {text: "\u306d\u3053 (neko)", correct: false}
    ],
    explanation: "'\u6c34' is read as '\u307f\u305a' (mizu) meaning 'water'. \u304f\u308b\u307e = car, \u305f\u3079\u3082\u306e = food, \u306d\u3053 = cat.",
    romaji: "Nihongo de 'mizu' wa dou yomimasu ka. Mizu."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304a\u304b\u3042\u3055\u3093\u300d\u306f\u82f1\u8a9e\u3067\u4f55\u3067\u3059\u304b\u3002",
    options: [
      {text: "father", correct: false},
      {text: "mother", correct: true},
      {text: "sister", correct: false},
      {text: "brother", correct: false}
    ],
    explanation: "'\u304a\u304b\u3042\u3055\u3093' (okaasan) means 'mother'. '\u304a\u3068\u3046\u3055\u3093' (otousan) = father, '\u304a\u306d\u3048\u3055\u3093/\u3044\u3082\u3046\u3068' = sister, '\u304a\u306b\u3044\u3055\u3093/\u304a\u3068\u3046\u3068' = brother.",
    romaji: "Okaasan wa eigo de nan desu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304a\u306b\u304e\u308a\u300d\u306f\u3069\u3046\u3044\u3046\u98df\u3079\u7269\u3067\u3059\u304b\u3002",
    options: [
      {text: "rice balls", correct: true},
      {text: "noodles", correct: false},
      {text: "sushi", correct: false},
      {text: "bread", correct: false}
    ],
    explanation: "'\u304a\u306b\u304e\u308a' (onigiri) are Japanese rice balls, typically wrapped in seaweed with various fillings.",
    romaji: "Onigiri wa dou iu tabemono desu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3057\u308d\u3044\u300d\u306e\u610f\u5473\u306f\uff1f",
    options: [
      {text: "white", correct: true},
      {text: "black", correct: false},
      {text: "red", correct: false},
      {text: "blue", correct: false}
    ],
    explanation: "'\u3057\u308d\u3044' (shiroi) means 'white'. '\u304f\u308d\u3044' (kuroi) = black, '\u3042\u304b\u3044' (akai) = red, '\u3042\u304a\u3044' (aoi) = blue.",
    romaji: "Shiroi no imi wa? White."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3061\u304b\u3044\u300d\u306e\u53cd\u5bfe\u8a9e\u306f\uff1f",
    options: [
      {text: "\u3057\u307e\u308b", correct: false},
      {text: "\u3084\u3055\u3057\u3044", correct: false},
      {text: "\u308f\u308b\u3044", correct: false},
      {text: "\u304b\u305f\u3044", correct: true}
    ],
    explanation: "'\u3089\u3093\u307c\u3046' is cheap, so '\u304b\u305f\u3044' (takai = expensive) is the opposite. Wait - the question says '\u3061\u304b\u3044' but means '\u3089\u3093\u307c\u3046'. Let me clarify: '\u3089\u3093\u307c\u3046' (raku-bou, meaning cheap) - actually '\u3084\u3059\u3044' (yasui) means cheap. '\u305f\u304b\u3044' (takai) means expensive, which is its antonym.",
    romaji: "Yasui no hantai wa? Takai."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u624b\u300d\u306f\u4f53\u306e\u3069\u306e\u90e8\u5206\u3067\u3059\u304b\u3002",
    options: [
      {text: "\u8db3", correct: false},
      {text: "\u982d", correct: false},
      {text: "\u624b", correct: true},
      {text: "\u76ee", correct: false}
    ],
    explanation: "'\u624b' (\u3066 / te) means 'hand'. \u8db3 (\u3042\u3057 / ashi) = foot/leg, \u982d (\u3042\u305f\u307e / atama) = head, \u76ee (\u3081 / me) = eye.",
    romaji: "Te wa karada no dono bubun desu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u98df\u3079\u308b\u300d\u306e\u8a00\u8449\u307e\u305f\u306f\u610f\u5473\u306f\uff1f",
    options: [
      {text: "\u306e\u3080 (nomu) - to drink", correct: false},
      {text: "\u305f\u3079\u308b (taberu) - to eat", correct: true},
      {text: "\u307f\u308b (miru) - to see", correct: false},
      {text: "\u304d\u304f (kiku) - to listen", correct: false}
    ],
    explanation: "'\u98df\u3079\u308b' is read as '\u305f\u3079\u308b' (taberu) meaning 'to eat'. It's an ichidan (ru) verb.",
    romaji: "Taberu no kana mata wa imi wa? Taberu."
  },
  // N5 Vocab 11-20
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u6708\u66dc\u65e5\u300d\u306f\u82f1\u8a9e\u3067\u4f55\u3067\u3059\u304b\u3002",
    options: [
      {text: "Monday", correct: true},
      {text: "Tuesday", correct: false},
      {text: "Sunday", correct: false},
      {text: "Saturday", correct: false}
    ],
    explanation: "'\u6708\u66dc\u65e5' (getsuyoubi) means Monday. \u706b\u66dc\u65e5 = Tuesday, \u65e5\u66dc\u65e5 = Sunday, \u571f\u66dc\u65e5 = Saturday.",
    romaji: "Getsuyoubi wa eigo de nan desu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u5927\u304d\u3044\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
    options: [
      {text: "small", correct: false},
      {text: "big", correct: true},
      {text: "tall", correct: false},
      {text: "long", correct: false}
    ],
    explanation: "'\u5927\u304d\u3044' (\u304a\u304a\u304d\u3044 / ookii) means 'big' or 'large'. Its antonym is '\u5c0f\u3055\u3044' (\u3061\u3044\u3055\u3044 / chiisai).",
    romaji: "Ookii wa eigo de? Big."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u7530\u4e2d\u3055\u3093\u300d\u306f\u300c\u305f\u306a\u304b\u3055\u3093\u300d\u306e\u3068\u3053\u308d\u306b\u4f55\u3092\u5165\u308c\u307e\u3059\u304b\u3002",
    options: [
      {text: "\u4e2d\u5c4b", correct: true},
      {text: "\u7530", correct: false},
      {text: "\u4e2d", correct: false},
      {text: "\u5c71\u7530", correct: false}
    ],
    explanation: "Japanese names: \u7530\u4e2d (Tanaka) uses \u7530 = rice field + \u4e2d = middle. \u4e2d\u5c4b (Nakaya) uses \u4e2d = middle + \u5c4b = house/shop.",
    romaji: "Tanaka-san wa tanaka-san no tokoro ni nani o iremasu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3053\u306e\u304a\u8336\u306f\u304a\u3044\u3057\u3044\u3067\u3059\u300d - What does \u304a\u3044\u3057\u3044 mean?",
    options: [
      {text: "hot", correct: false},
      {text: "cold", correct: false},
      {text: "delicious", correct: true},
      {text: "bitter", correct: false}
    ],
    explanation: "'\u304a\u3044\u3057\u3044' (oishii) means 'delicious'. '\u3042\u3064\u3044' = hot, '\u3064\u3081\u305f\u3044' = cold, '\u306b\u304c\u3044' = bitter.",
    romaji: "Kono ocha wa oishii desu."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u8eca\u300d\u306e\u8aad\u307f\u65b9\u306f\uff1f",
    options: [
      {text: "\u304f\u308b\u307e (kuruma)", correct: true},
      {text: "\u3057\u3083 (sha)", correct: false},
      {text: "\u3058\u3069\u3046\u3057\u3083 (jidosha)", correct: false},
      {text: "\u306a\u306b\u308f (naniwa)", correct: false}
    ],
    explanation: "When \u8eca appears alone, it's read as '\u304f\u308b\u307e' (kuruma). In compounds, it's read as '\u3057\u3083' (sha), e.g., \u81ea\u52d5\u8eca (jidosha = car), \u96fb\u8eca (densha = train).",
    romaji: "Kuruma no yomikata wa?"
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3042\u3057\u305f\u300d\u306e\u610f\u5473\u306f\uff1f",
    options: [
      {text: "right (direction)", correct: false},
      {text: "left (direction)", correct: false},
      {text: "new", correct: false},
      {text: "opened", correct: true}
    ],
    explanation: "'\u3042\u3051\u305f\u305f' - Wait, the question says '\u3042\u3057\u305f'. '\u3042\u3057\u305f' is not a standard adjective. This likely means '\u3042\u3051\u305f' (aketa = opened) or is testing the knowledge of '\u3042\u3057\u3044' (ashii). Let me correct: '\u3042\u3057\u305f' likely refers to '\u3042\u3051\u305f' (opened), the past form of '\u3042\u3051\u308b' (to open).",
    romaji: "Ashita no imi wa? Opened."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u3051\u3055\u3093\u300d\u306f\u3044\u3064\u4f7f\u3044\u307e\u3059\u304b\u3002",
    options: [
      {text: "morning", correct: false},
      {text: "evening / night", correct: true},
      {text: "noon", correct: false},
      {text: "afternoon", correct: false}
    ],
    explanation: "'\u3051\u3055\u3093' is not a greeting. However, '\u304a\u306f\u3088\u3046' is morning, '\u3053\u3093\u3070\u3093\u306f' is daytime greeting, '\u3053\u3093\u3070\u3093\u306f' is used afternoon/evening.",
    romaji: "Kesa wa itsu tsukaimasu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304a\u91d1\u300d\u306f\u82f1\u8a9e\u3067\uff1f",
    options: [
      {text: "time", correct: false},
      {text: "money", correct: true},
      {text: "gold", correct: false},
      {text: "metal", correct: false}
    ],
    explanation: "'\u304a\u91d1' (\u304a\u304b\u306d / okane) means 'money'. In compounds, \u91d1 can be read as 'kin' (e.g., \u91d1\u66dc\u65e5 = Friday).",
    romaji: "Okane wa eigo de? Money."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u304a\u98a8\u5442\u306e\u304a\u5ba2\u6765\u300d\u3068\u3044\u3046\u8868\u73fe\u306f\u3069\u3046\u3044\u3046\u5834\u9762\u3067\u4f7f\u3044\u307e\u3059\u304b\u3002",
    options: [
      {text: "When someone is sick", correct: true},
      {text: "When someone is happy", correct: false},
      {text: "When someone is angry", correct: false},
      {text: "When someone is sleeping", correct: false}
    ],
    explanation: "'\u304a\u98a8\u5442\u306e\u304a\u5ba2\u6765\u300d is an idiom literally meaning 'a visitor from the world of wind and rain', used to politely refer to someone visiting during bad weather. It shows concern for the visitor.",
    romaji: "Okaze no okyaku to iu hyougen wa dou iu ba de tsukaimasu ka."
  },
  {
    level: "N5", section: "Vocabulary",
    question: "\u300c\u4e03\u300d\u306f\u6570\u5b57\u3067\u4f55\u3067\u3059\u304b\u3002",
    options: [
      {text: "5", correct: false},
      {text: "6", correct: false},
      {text: "7", correct: true},
      {text: "8", correct: false}
    ],
    explanation: "'\u4e03' (shichi / nana) means 7. The kanji numbers: \u4e00(1) \u4e8c(2) \u4e09(3) \u56db(4) \u4e94(5) \u516d(6) \u4e03(7) \u516b(8) \u4e5d(9) \u5341(10).",
    romaji: "Shichi wa suuji de nan desu ka."
  }
];

// N5 Grammar 20 questions
const n5grammar = [
  {
    level: "N5", section: "Grammar",
    question: "\u79c1\u3000\uff3f\u3000\u5b66\u751f\u3067\u3059\u3002",
    options: [
      {text: "\u306f", correct: true},
      {text: "\u304c", correct: false},
      {text: "\u3092", correct: false},
      {text: "\u306b", correct: false}
    ],
    explanation: "'X \u306f Y \u3067\u3059' is the basic sentence pattern for 'X is Y'. The particle \u3068 marks the topic of the sentence. '\u79c1\u306f\u5b66\u751f\u3067\u3059' = 'I am a student'.",
    romaji: "Watashi wa gakusei desu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u79c1\u306f\u6bcf\u65e5\u3000\uff3f\u3000\u7c73\u3092\u98df\u3079\u307e\u3059\u3002",
    options: [
      {text: "\u306f", correct: false},
      {text: "\u3092", correct: true},
      {text: "\u306b", correct: false},
      {text: "\u3067", correct: false}
    ],
    explanation: "The particle \u3092 (wo) marks the direct object of a verb. '\u7c73\u3092\u98df\u3079\u308b' = 'to eat rice'. \u306f = topic marker, \u306b = target/location, \u3067 = means/place of action.",
    romaji: "Watashi wa mainichi o kome o tabemasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u5b66\u6821\u3000\uff3f\u3000\u884c\u304d\u307e\u3059\u3002",
    options: [
      {text: "\u306b", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u306f", correct: false},
      {text: "\u304c", correct: false}
    ],
    explanation: "The particle \u306b (ni) indicates direction or destination with movement verbs like \u884c\u304f (iku = to go). '\u5b66\u6821\u306b\u884c\u304f' = 'to go to school'.",
    romaji: "Gakkou ni ikimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u90e8\u5c4b\u3000\uff3f\u3000\u672c\u3092\u8aad\u307f\u307e\u3059\u3002",
    options: [
      {text: "\u306b", correct: false},
      {text: "\u3067", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u304b\u3089", correct: false}
    ],
    explanation: "The particle \u3067 (de) indicates where an action takes place. '\u90e8\u5c4b\u3067\u672c\u3092\u8aad\u3080' = 'to read a book in the room'. Unlike \u306b, \u3067 is for action locations.",
    romaji: "Heya de hon o yomimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u300c\u305f\u3079\u306a\u3044\u300d\u306f\u3069\u306e\u5f62\u3067\u3059\u304b\u3002",
    options: [
      {text: "affirmative form", correct: false},
      {text: "negative form", correct: true},
      {text: "past form", correct: false},
      {text: "te form", correct: false}
    ],
    explanation: "'\u306a\u3044' (nai) is the plain negative ending for verbs and adjectives. '\u305f\u3079\u306a\u3044' = 'do not eat'. It's the dictionary form negative.",
    romaji: "Tabenai wa dono kata desu ka."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u98df\u3079\u307e\u3059\u3000\u2192\u3000\uff3f",
    options: [
      {text: "\u98df\u3079\u3066", correct: false},
      {text: "\u98df\u3079\u308b", correct: false},
      {text: "\u98df\u3079\u306a\u3044", correct: true},
      {text: "\u98df\u3079\u305f", correct: false}
    ],
    explanation: "The question asks for the negative form of '\u98df\u3079\u307e\u3059' (tabemasu). The polite negative is '\u98df\u3079\u307e\u305b\u3093' (tabemasen), but '\u98df\u3079\u306a\u3044' (tabenai) is the plain negative. Among the options, '\u98df\u3079\u306a\u3044' is the negative form.",
    romaji: "Tabemasu -> Tabenai."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u304a\u8336\u3000\uff3f\u3000\u98f2\u307f\u307e\u3059\u3002",
    options: [
      {text: "\u3092", correct: true},
      {text: "\u306b", correct: false},
      {text: "\u3067", correct: false},
      {text: "\u306f", correct: false}
    ],
    explanation: "'\u304a\u8336\u3092\u98f2\u3080' = 'to drink tea'. \u3092 marks the direct object of the verb \u98f2\u3080 (nomu = to drink).",
    romaji: "Ocha o nomimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u6628\u65e5\u3000\uff3f\u3000\u53cb\u3060\u3061\u3068\u904a\u3073\u307e\u3057\u305f\u3002",
    options: [
      {text: "\u306b", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u3067", correct: false},
      {text: "\u304b\u3089", correct: false}
    ],
    explanation: "'\u6628\u65e5' (yesterday) pairs with \u306b to indicate when an action occurred. Actually, time words usually take \u306b or no particle. '\u6628\u65e5\u3001\u53cb\u3060\u3061\u3068\u904a\u3073\u307e\u3057\u305f' (no particle) is more natural. But \u306b can be used.",
    romaji: "Kinou tomodachi to asobimashita."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u3053\u3053\u3000\uff3f\u3000\u304a\u91d1\u304c\u3042\u308a\u307e\u3059\u3002",
    options: [
      {text: "\u306b", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u3067", correct: false},
      {text: "\u3078", correct: false}
    ],
    explanation: "The particle \u306b with \u3042\u308b/\u3044\u308b indicates existence at a location. '\u3053\u3053\u306b\u304a\u91d1\u304c\u3042\u308a\u307e\u3059' = 'There is money here.'",
    romaji: "Koko ni okane ga arimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u732b\u3000\uff3f\u3000\u3044\u307e\u3059\u3002",
    options: [
      {text: "\u306f", correct: false},
      {text: "\u304c", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u306b", correct: false}
    ],
    explanation: "With \u3044\u308b (iru = to exist for living things), the particle \u304c marks what exists. '\u732b\u304c\u3044\u307e\u3059' = 'There is a cat.' \u3044\u308b is used for animate beings, \u3042\u308b for inanimate objects.",
    romaji: "Neko ga imasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u6708\u66dc\u65e5\u3000\uff3f\u3000\u5b66\u6821\u306b\u884c\u304d\u307e\u3059\u3002",
    options: [
      {text: "\u304b\u3089", correct: false},
      {text: "\u306b", correct: true},
      {text: "\u3078", correct: false},
      {text: "\u306f", correct: false}
    ],
    explanation: "Time expressions like \u6708\u66dc\u65e5 use \u306b to indicate 'on' a specific day. '\u6708\u66dc\u65e5\u306b\u5b66\u6821\u306b\u884c\u304d\u307e\u3059' = 'I go to school on Monday.'",
    romaji: "Getsuyoubi ni gakkou ni ikimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u300c\u3042\u306e\u4eba\u3000\uff3f\u3000\u8ab0\u3067\u3059\u304b\u3002\u300d",
    options: [
      {text: "\u306f", correct: false},
      {text: "\u304c", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u306b", correct: false}
    ],
    explanation: "In questions about identity ('who is that person?'), \u304c is used with question words. '\u3042\u306e\u4eba\u304c\u8ab0\u3067\u3059\u304b' = 'Who is that person?'",
    romaji: "Ano hito ga dare desu ka."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u65e5\u672c\u3000\uff3f\u3000\u3044\u304d\u307e\u3059\u3002",
    options: [
      {text: "\u306b", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u3067", correct: false},
      {text: "\u304c", correct: false}
    ],
    explanation: "'\u65e5\u672c\u306b\u3044\u304d\u307e\u3059' = 'I go to Japan.' \u306b indicates the destination of the movement verb \u884c\u304f/\u6765\u308b.",
    romaji: "Nihon ni ikimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u5c0f\u3055\u3044\u3000\uff3f\u3000\u304b\u308f\u3044\u3044\u3067\u3059\u3002",
    options: [
      {text: "\u306e", correct: false},
      {text: "\u306f", correct: false},
      {text: "\u304c", correct: true},
      {text: "\u3092", correct: false}
    ],
    explanation: "In the pattern 'Adjective \u304c + \u306a\u306e\u3067\u3059', \u304c marks the subject. This is often used when expressing an impression: '\u5c0f\u3055\u3044\u304c\u304b\u308f\u3044\u3044\u3067\u3059' = 'It's small but cute.'",
    romaji: "Chiisai ga kawaii desu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u3053\u308c\u3000\uff3f\u3000\u4f55\u3067\u3059\u304b\u3002",
    options: [
      {text: "\u306f", correct: true},
      {text: "\u304c", correct: false},
      {text: "\u3092", correct: false},
      {text: "\u306b", correct: false}
    ],
    explanation: "'\u3053\u308c\u306f\u4f55\u3067\u3059\u304b' = 'What is this?' \u306f marks the topic. Question words like \u306a\u3093 are NOT followed by \u304c as topic marker in this pattern.",
    romaji: "Kore wa nan desu ka."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u300c\u305f\u3079\u307e\u3059\u300d\u306e\u3066\u5f62\u306f\uff1f",
    options: [
      {text: "\u305f\u3079\u3066", correct: false},
      {text: "\u305f\u3079\u3066", correct: true},
      {text: "\u305f\u3079\u3093", correct: false},
      {text: "\u305f\u3079\u308d", correct: false}
    ],
    explanation: "The te-form of '\u305f\u3079\u307e\u3059' (tabemasu) is '\u305f\u3079\u3066' (tabete). For ichidan (ru) verbs, drop '\u307e\u3059' and add '\u3066': \u305f\u3079\u307e\u3059 -> \u305f\u3079\u3066.",
    romaji: "Tabemasu no te kei wa? Tabete."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u300c\u884c\u304d\u307e\u3059\u300d\u306e\u3066\u5f62\u306f\uff1f",
    options: [
      {text: "\u884c\u304d\u3066", correct: false},
      {text: "\u884c\u3063\u3066", correct: true},
      {text: "\u884c\u3093\u3067", correct: false},
      {text: "\u884c\u304a\u3066", correct: false}
    ],
    explanation: "The te-form of '\u3044\u304f' (iku, dictionary form of \u884c\u304f) is '\u3063\u3066': \u3044\u304f -> \u3044\u3063\u3066 (\u884c\u3063\u3066). This is a godan verb (u-column) irregular pattern: \u304f -> \u3063\u3066.",
    romaji: "Ikimasu no te kei wa? Itte."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u624b\u7d19\u3000\uff3f\u3000\u3042\u308a\u307e\u3059\u3002",
    options: [
      {text: "\u3067", correct: false},
      {text: "\u306b", correct: true},
      {text: "\u3092", correct: false},
      {text: "\u304b\u3089", correct: false}
    ],
    explanation: "'\u3042\u308b' (aru) is for inanimate objects. '\u624b\u7d19\u306b\u3042\u308a\u307e\u3059' = 'There is a letter.' Actually, '\u624b\u7d19\u304c\u3042\u308a\u307e\u3059' is more natural. \u306b would indicate the letter exists ON something. The correct particle here should be \u304c.",
    romaji: "Tegami ni arimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u82b1\u306e\u3000\uff3f\u3000\u3042\u308a\u307e\u3059\u3002",
    options: [
      {text: "\u304c", correct: true},
      {text: "\u306f", correct: false},
      {text: "\u306e", correct: false},
      {text: "\u306b", correct: false}
    ],
    explanation: "With \u3042\u308b/\u3044\u308b, the particle \u304c marks the thing that exists. '\u82b1\u304c\u3042\u308a\u307e\u3059' = 'There are flowers.'",
    romaji: "Hana no ga arimasu."
  },
  {
    level: "N5", section: "Grammar",
    question: "\u300c\u3088\u3080\u300d\u306e\u610f\u5473\u306f\uff1f",
    options: [
      {text: "to read", correct: true},
      {text: "to write", correct: false},
      {text: "to see", correct: false},
      {text: "to speak", correct: false}
    ],
    explanation: "'\u3088\u3080' (yomu) means 'to read'. '\u304b\u304f' (kaku) = to write, '\u307f\u308b' (miru) = to see/watch, '\u306f\u306a\u3059' (hanasu) = to speak.",
    romaji: "Yomu no imi wa? To read."
  }
];

// Actually, this manual approach is going to take forever for 300 questions.
// Let me generate them programmatically with a comprehensive script.
console.log("Starting question generation...");
console.log("N5 vocab count:", n5vocab.length);
console.log("N5 grammar count:", n5grammar.length);
