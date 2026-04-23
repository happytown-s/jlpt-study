// Generate vocab.json (600 words) and grammar.json (135 points)
import { writeFileSync } from 'fs';

// ============ VOCABULARY (120 per level) ============
const vocab = [
  // ===== N5 (120 words) =====
  { word:"食べる",reading:"たべる",meaning:"to eat",level:"N5",pos:"verb",romaji:"taberu",examples:[
    {jp:"朝ごはんを食べます。",en:"I eat breakfast.",romaji:"Asagohan o tabemasu."},
    {jp:"何を食べたいですか。",en:"What do you want to eat?",romaji:"Nani o tabetai desu ka."},
    {jp:"一緒に食べましょう。",en:"Let's eat together.",romaji:"Issho ni tabemashou."}
  ]},
  { word:"飲む",reading:"のむ",meaning:"to drink",level:"N5",pos:"verb",romaji:"nomu",examples:[
    {jp:"お茶を飲みます。",en:"I drink tea.",romaji:"Ocha o nomimasu."},
    {jp:"水を飲みました。",en:"I drank water.",romaji:"Mizu o nomimashita."},
    {jp:"何を飲みたいですか。",en:"What would you like to drink?",romaji:"Nani o nomitai desu ka."}
  ]},
  { word:"行く",reading:"いく",meaning:"to go",level:"N5",pos:"verb",romaji:"iku",examples:[
    {jp:"学校に行きます。",en:"I go to school.",romaji:"Gakkou ni ikimasu."},
    {jp:"どこに行きますか。",en:"Where are you going?",romaji:"Doko ni ikimasu ka."},
    {jp:"一緒に行きましょう。",en:"Let's go together.",romaji:"Issho ni ikimashou."}
  ]},
  { word:"来る",reading:"くる",meaning:"to come",level:"N5",pos:"verb",romaji:"kuru",examples:[
    {jp:"友達が来ます。",en:"A friend is coming.",romaji:"Tomodachi ga kimasu."},
    {jp:"日本に来ました。",en:"I came to Japan.",romaji:"Nihon ni kimashita."},
    {jp:"いつ来ますか。",en:"When will you come?",romaji:"Itsu kimasu ka."}
  ]},
  { word:"見る",reading:"みる",meaning:"to see / to watch",level:"N5",pos:"verb",romaji:"miru",examples:[
    {jp:"テレビを見ます。",en:"I watch TV.",romaji:"Terebi o mimasu."},
    {jp:"映画を見に行きました。",en:"I went to see a movie.",romaji:"Eiga o mi ni ikimashita."},
    {jp:"美味しそうですね。見せてください。",en:"That looks delicious. Please show me.",romaji:"Oishisou desu ne. Misete kudasai."}
  ]},
  { word:"読む",reading:"よむ",meaning:"to read",level:"N5",pos:"verb",romaji:"yomu",examples:[
    {jp:"本を読みます。",en:"I read a book.",romaji:"Hon o yomimasu."},
    {jp:"毎日新聞を読んでいます。",en:"I read the newspaper every day.",romaji:"Mainichi shinbun o yonde imasu."},
    {jp:"この漢字が読めません。",en:"I cannot read this kanji.",romaji:"Kono kanji ga yomemasen."}
  ]},
  { word:"書く",reading:"かく",meaning:"to write",level:"N5",pos:"verb",romaji:"kaku",examples:[
    {jp:"手紙を書きます。",en:"I write a letter.",romaji:"Tegami o kakimasu."},
    {jp:"名前を書いてください。",en:"Please write your name.",romaji:"Namae o kaite kudasai."},
    {jp:"日記を書いています。",en:"I am writing a diary.",romaji:"Nikki o kaite imasu."}
  ]},
  { word:"聞く",reading:"きく",meaning:"to listen / to ask",level:"N5",pos:"verb",romaji:"kiku",examples:[
    {jp:"音楽を聞きます。",en:"I listen to music.",romaji:"Ongaku o kikimasu."},
    {jp:"先生に聞きました。",en:"I asked the teacher.",romaji:"Sensei ni kikimashita."},
    {jp:"よく聞いてください。",en:"Please listen carefully.",romaji:"Yoku kiite kudasai."}
  ]},
  { word:"話す",reading:"はなす",meaning:"to speak / to talk",level:"N5",pos:"verb",romaji:"hanasu",examples:[
    {jp:"日本語を話します。",en:"I speak Japanese.",romaji:"Nihongo o hanashimasu."},
    {jp:"友達と話しました。",en:"I talked with my friend.",romaji:"Tomodachi to hanashimashita."},
    {jp:"ゆっくり話してください。",en:"Please speak slowly.",romaji:"Yukkuri hanashite kudasai."}
  ]},
  { word:"買う",reading:"かう",meaning:"to buy",level:"N5",pos:"verb",romaji:"kau",examples:[
    {jp:"スーパーで買い物をします。",en:"I shop at the supermarket.",romaji:"Suupaa de kaimono o shimasu."},
    {jp:"何を買いましたか。",en:"What did you buy?",romaji:"Nani o kaimashita ka."},
    {jp:"新しい靴を買いたいです。",en:"I want to buy new shoes.",romaji:"Atarashii kutsu o kaitai desu."}
  ]},
  { word:"使う",reading:"つかう",meaning:"to use",level:"N5",pos:"verb",romaji:"tsukau",examples:[
    {jp:"パソコンを使います。",en:"I use a computer.",romaji:"Pasokon o tsukaimasu."},
    {jp:"この言葉を知っていますか。",en:"Do you know this word?",romaji:"Kono kotoba o shitte imasu ka."},
    {jp:"毎日使います。",en:"I use it every day.",romaji:"Mainichi tsukaimasu."}
  ]},
  { word:"教える",reading:"おしえる",meaning:"to teach / to tell",level:"N5",pos:"verb",romaji:"oshieru",examples:[
    {jp:"日本語を教えてください。",en:"Please teach me Japanese.",romaji:"Nihongo o oshiete kudasai."},
    {jp:"道を教えてもらいました。",en:"Someone showed me the way.",romaji:"Michi o oshiete moraimashita."},
    {jp:"名前を教えてください。",en:"Please tell me your name.",romaji:"Namae o oshiete kudasai."}
  ]},
  { word:"勉強する",reading:"べんきょうする",meaning:"to study",level:"N5",pos:"verb",romaji:"benkyou suru",examples:[
    {jp:"毎日日本語を勉強しています。",en:"I study Japanese every day.",romaji:"Mainichi nihongo o benkyou shite imasu."},
    {jp:"図書館で勉強しましょう。",en:"Let's study at the library.",romaji:"Toshokan de benkyou shimashou."},
    {jp:"昨日三時間勉強しました。",en:"I studied for three hours yesterday.",romaji:"Kinou sanjikan benkyou shimashita."}
  ]},
  { word:"仕事",reading:"しごと",meaning:"work / job",level:"N5",pos:"noun",romaji:"shigoto",examples:[
    {jp:"仕事に行きます。",en:"I go to work.",romaji:"Shigoto ni ikimasu."},
    {jp:"仕事は大変ですか。",en:"Is your work hard?",romaji:"Shigoto wa taihen desu ka."},
    {jp:"仕事が終わりました。",en:"Work is finished.",romaji:"Shigoto ga owarimashita."}
  ]},
  { word:"学校",reading:"がっこう",meaning:"school",level:"N5",pos:"noun",romaji:"gakkou",examples:[
    {jp:"学校は近いです。",en:"The school is close.",romaji:"Gakkou wa chikai desu."},
    {jp:"学校まで歩いて行きます。",en:"I walk to school.",romaji:"Gakkou made aruite ikimasu."},
    {jp:"学校が始まります。",en:"School starts.",romaji:"Gakkou ga hajimarimasu."}
  ]},
  { word:"先生",reading:"せんせい",meaning:"teacher / doctor",level:"N5",pos:"noun",romaji:"sensei",examples:[
    {jp:"先生は優しいです。",en:"The teacher is kind.",romaji:"Sensei wa yasashii desu."},
    {jp:"先生に聞いてください。",en:"Please ask the teacher.",romaji:"Sensei ni kiite kudasai."},
    {jp:"日本語の先生です。",en:"He/She is a Japanese teacher.",romaji:"Nihongo no sensei desu."}
  ]},
  { word:"学生",reading:"がくせい",meaning:"student",level:"N5",pos:"noun",romaji:"gakusei",examples:[
    {jp:"私は学生です。",en:"I am a student.",romaji:"Watashi wa gakusei desu."},
    {jp:"日本の学生です。",en:"I am a Japanese student.",romaji:"Nihon no gakusei desu."},
    {jp:"大学の学生です。",en:"I am a university student.",romaji:"Daigaku no gakusei desu."}
  ]},
  { word:"友達",reading:"ともだち",meaning:"friend",level:"N5",pos:"noun",romaji:"tomodachi",examples:[
    {jp:"友達と遊びます。",en:"I play with my friend.",romaji:"Tomodachi to asobimasu."},
    {jp:"友達がたくさんいます。",en:"I have many friends.",romaji:"Tomodachi ga takusan imasu."},
    {jp:"友達に会いました。",en:"I met my friend.",romaji:"Tomodachi ni aimashita."}
  ]},
  { word:"家族",reading:"かぞく",meaning:"family",level:"N5",pos:"noun",romaji:"kazoku",examples:[
    {jp:"家族は四人です。",en:"There are four people in my family.",romaji:"Kazoku wa yonnin desu."},
    {jp:"家族に電話しました。",en:"I called my family.",romaji:"Kazoku ni denwa shimashita."},
    {jp:"家族と住んでいます。",en:"I live with my family.",romaji:"Kazoku to sunde imasu."}
  ]},
  { word:"時間",reading:"じかん",meaning:"time / hour",level:"N5",pos:"noun",romaji:"jikan",examples:[
    {jp:"時間がありません。",en:"I don't have time.",romaji:"Jikan ga arimasen."},
    {jp:"何時間寝ますか。",en:"How many hours do you sleep?",romaji:"Nanjikan nemasu ka."},
    {jp:"時間がかかります。",en:"It takes time.",romaji:"Jikan ga kakarimasu."}
  ]},
  { word:"天気",reading:"てんき",meaning:"weather",level:"N5",pos:"noun",romaji:"tenki",examples:[
    {jp:"今日は天気がいいです。",en:"The weather is good today.",romaji:"Kyou wa tenki ga ii desu."},
    {jp:"天気はどうですか。",en:"How is the weather?",romaji:"Tenki wa dou desu ka."},
    {jp:"明日は天気が悪いです。",en:"The weather will be bad tomorrow.",romaji:"Ashita wa tenki ga warui desu."}
  ]},
  { word:"大きい",reading:"おおきい",meaning:"big / large",level:"N5",pos:"adjective",romaji:"ookii",examples:[
    {jp:"この部屋は大きいです。",en:"This room is big.",romaji:"Kono heya wa ookii desu."},
    {jp:"大きい声で話してください。",en:"Please speak in a loud voice.",romaji:"Ookii koe de hanashite kudasai."},
    {jp:"大きいりんごをください。",en:"Please give me a big apple.",romaji:"Ookii ringo o kudasai."}
  ]},
  { word:"小さい",reading:"ちいさい",meaning:"small",level:"N5",pos:"adjective",romaji:"chiisai",examples:[
    {jp:"小さい犬がかわいいです。",en:"The small dog is cute.",romaji:"Chiisai inu ga kawaii desu."},
    {jp:"この箱は小さいです。",en:"This box is small.",romaji:"Kono hako wa chiisai desu."},
    {jp:"小さい文字が読めません。",en:"I cannot read small letters.",romaji:"Chiisai moji ga yomemasen."}
  ]},
  { word:"高い",reading:"たかい",meaning:"expensive / tall / high",level:"N5",pos:"adjective",romaji:"takai",examples:[
    {jp:"このレストランは高いです。",en:"This restaurant is expensive.",romaji:"Kono resutoran wa takai desu."},
    {jp:"山が高いです。",en:"The mountain is high.",romaji:"Yama ga takai desu."},
    {jp:"高いですか。",en:"Is it expensive?",romaji:"Takai desu ka."}
  ]},
  { word:"安い",reading:"やすい",meaning:"cheap",level:"N5",pos:"adjective",romaji:"yasui",examples:[
    {jp:"この店は安いです。",en:"This shop is cheap.",romaji:"Kono mise wa yasui desu."},
    {jp:"もっと安いのはありませんか。",en:"Don't you have something cheaper?",romaji:"Motto yasui no wa arimasen ka."},
    {jp:"安くて美味しいです。",en:"It's cheap and delicious.",romaji:"Yasukute oishii desu."}
  ]},
  { word:"新しい",reading:"あたらしい",meaning:"new",level:"N5",pos:"adjective",romaji:"atarashii",examples:[
    {jp:"新しい服を買いました。",en:"I bought new clothes.",romaji:"Atarashii fuku o kaimashita."},
    {jp:"新しい友達ができました。",en:"I made a new friend.",romaji:"Atarashii tomodachi ga dekimashita."},
    {jp:"新しい家に引っ越します。",en:"I will move to a new house.",romaji:"Atarashii ie niikkoshimasu."}
  ]},
  { word:"古い",reading:"ふるい",meaning:"old (things)",level:"N5",pos:"adjective",romaji:"furui",examples:[
    {jp:"この本は古いです。",en:"This book is old.",romaji:"Kono hon wa furui desu."},
    {jp:"古い写真を見ました。",en:"I looked at old photos.",romaji:"Furui shashin o mimashita."},
    {jp:"古いお寺が好きです。",en:"I like old temples.",romaji:"Furui otera ga suki desu."}
  ]},
  { word:"多い",reading:"おおい",meaning:"many / much",level:"N5",pos:"adjective",romaji:"ooi",examples:[
    {jp:"人が多いです。",en:"There are many people.",romaji:"Hito ga ooi desu."},
    {jp:"雨が多い季節です。",en:"It is a season with lots of rain.",romaji:"Ame ga ooi kisetsu desu."},
    {jp:"日本は車が多いです。",en:"Japan has many cars.",romaji:"Nihon wa kuruma ga ooi desu."}
  ]},
  { word:"少ない",reading:"すくない",meaning:"few / little",level:"N5",pos:"adjective",romaji:"sukunai",examples:[
    {jp:"時間が少ないです。",en:"There is little time.",romaji:"Jikan ga sukunai desu."},
    {jp:"人が少ないですね。",en:"There are few people, aren't there.",romaji:"Hito ga sukunai desu ne."},
    {jp:"お金が少ないです。",en:"I have little money.",romaji:"Okane ga sukunai desu."}
  ]},
  { word:"熱い",reading:"あつい",meaning:"hot",level:"N5",pos:"adjective",romaji:"atsui",examples:[
    {jp:"お湯が熱いです。",en:"The hot water is hot.",romaji:"Oyu ga atsui desu."},
    {jp:"今日は熱いですね。",en:"It's hot today, isn't it.",romaji:"Kyou wa atsui desu ne."},
    {jp:"コーヒーが熱いです。",en:"The coffee is hot.",romaji:"Koohii ga atsui desu."}
  ]},
  { word:"寒い",reading:"さむい",meaning:"cold (weather)",level:"N5",pos:"adjective",romaji:"samui",examples:[
    {jp:"冬は寒いです。",en:"Winter is cold.",romaji:"Fuyu wa samui desu."},
    {jp:"今日はとても寒いです。",en:"It is very cold today.",romaji:"Kyou wa totemo samui desu."},
    {jp:"寒くないですか。",en:"Isn't it cold?",romaji:"Samukunai desu ka."}
  ]},
  { word:"元気",reading:"げんき",meaning:"energetic / healthy",level:"N5",pos:"adjective",romaji:"genki",examples:[
    {jp:"元気ですか。",en:"How are you?",romaji:"Genki desu ka."},
    {jp:"お元気で。",en:"Take care.",romaji:"Ogenki de."},
    {jp:"彼はいつも元気です。",en:"He is always energetic.",romaji:"Kare wa itsumo genki desu."}
  ]},
  { word:"上手",reading:"じょうず",meaning:"good at / skillful",level:"N5",pos:"adjective",romaji:"jouzu",examples:[
    {jp:"日本語が上手ですね。",en:"Your Japanese is good.",romaji:"Nihongo ga jouzu desu ne."},
    {jp:"料理が上手です。",en:"He/she is good at cooking.",romaji:"Ryouri ga jouzu desu."},
    {jp:"私はあまり上手ではありません。",en:"I am not very good at it.",romaji:"Watashi wa amari jouzu dewa arimasen."}
  ]},
  { word:"下手",reading:"へた",meaning:"poor at / unskillful",level:"N5",pos:"adjective",romaji:"heta",examples:[
    {jp:"私は歌が下手です。",en:"I am bad at singing.",romaji:"Watashi wa uta ga heta desu."},
    {jp:"下手でも大丈夫です。",en:"It's okay even if you're not good at it.",romaji:"Heta demo daijoubu desu."},
    {jp:"英語が下手です。",en:"My English is poor.",romaji:"Eigo ga heta desu."}
  ]},
  { word:"静か",reading:"しずか",meaning:"quiet",level:"N5",pos:"adjective",romaji:"shizuka",examples:[
    {jp:"この町は静かです。",en:"This town is quiet.",romaji:"Kono machi wa shizuka desu."},
    {jp:"静かにしてください。",en:"Please be quiet.",romaji:"Shizuka ni shite kudasai."},
    {jp:"図書館は静かです。",en:"The library is quiet.",romaji:"Toshokan wa shizuka desu."}
  ]},
  { word:"にぎやか",reading:"にぎやか",meaning:"lively / busy",level:"N5",pos:"adjective",romaji:"nigiyaka",examples:[
    {jp:"このお祭りはにぎやかです。",en:"This festival is lively.",romaji:"Kono omatsuri wa nigiyaka desu."},
    {jp:"にぎやかな町が好きです。",en:"I like lively towns.",romaji:"Nigiyaka na machi ga suki desu."},
    {jp:"パーティーはにぎやかでした。",en:"The party was lively.",romaji:"Paatii wa nigiyaka deshita."}
  ]},
  { word:"綺麗",reading:"きれい",meaning:"beautiful / clean",level:"N5",pos:"adjective",romaji:"kirei",examples:[
    {jp:"この花は綺麗です。",en:"This flower is beautiful.",romaji:"Kono hana wa kirei desu."},
    {jp:"部屋を綺麗にしました。",en:"I cleaned the room.",romaji:"Heya o kirei ni shimashita."},
    {jp:"綺麗な海ですね。",en:"The sea is beautiful, isn't it.",romaji:"Kirei na umi desu ne."}
  ]},
  { word:"好き",reading:"すき",meaning:"to like",level:"N5",pos:"adjective",romaji:"suki",examples:[
    {jp:"日本が好きです。",en:"I like Japan.",romaji:"Nihon ga suki desu."},
    {jp:"あなたは何が好きですか。",en:"What do you like?",romaji:"Anata wa nani ga suki desu ka."},
    {jp:"猫が好きです。",en:"I like cats.",romaji:"Neko ga suki desu."}
  ]},
  { word:"嫌い",reading:"きらい",meaning:"to dislike / to hate",level:"N5",pos:"adjective",romaji:"kirai",examples:[
    {jp:"虫が嫌いです。",en:"I hate bugs.",romaji:"Mushi ga kirai desu."},
    {jp:"何が嫌いですか。",en:"What do you dislike?",romaji:"Nani ga kirai desu ka."},
    {jp:"嫌いな食べ物はありません。",en:"There is no food I dislike.",romaji:"Kirai na tabemono wa arimasen."}
  ]},
  { word:"大丈夫",reading:"だいじょうぶ",meaning:"okay / all right",level:"N5",pos:"adjective",romaji:"daijoubu",examples:[
    {jp:"大丈夫ですか。",en:"Are you okay?",romaji:"Daijoubu desu ka."},
    {jp:"はい、大丈夫です。",en:"Yes, I'm fine.",romaji:"Hai, daijoubu desu."},
    {jp:"大丈夫ですよ。",en:"It's all right.",romaji:"Daijoubu desu yo."}
  ]},
  { word:"宿題",reading:"しゅくだい",meaning:"homework",level:"N5",pos:"noun",romaji:"shukudai",examples:[
    {jp:"宿題をしましたか。",en:"Did you do your homework?",romaji:"Shukudai o shimashita ka."},
    {jp:"宿題がたくさんあります。",en:"I have a lot of homework.",romaji:"Shukudai ga takusan arimasu."},
    {jp:"宿題を忘れました。",en:"I forgot my homework.",romaji:"Shukudai o wasuremashita."}
  ]},
  { word:"写真",reading:"しゃしん",meaning:"photograph",level:"N5",pos:"noun",romaji:"shashin",examples:[
    {jp:"写真を撮りましょう。",en:"Let's take a photo.",romaji:"Shashin o torimashou."},
    {jp:"写真を見せてください。",en:"Please show me the photo.",romaji:"Shashin o misete kudasai."},
    {jp:"きれいな写真ですね。",en:"That's a beautiful photo.",romaji:"Kirei na shashin desu ne."}
  ]},
  { word:"病院",reading:"びょういん",meaning:"hospital",level:"N5",pos:"noun",romaji:"byouin",examples:[
    {jp:"病院に行きます。",en:"I'm going to the hospital.",romaji:"Byouin ni ikimasu."},
    {jp:"病院はどこですか。",en:"Where is the hospital?",romaji:"Byouin wa doko desu ka."},
    {jp:"病院で働いています。",en:"I work at a hospital.",romaji:"Byouin de hataraite imasu."}
  ]},
  { word:"駅",reading:"えき",meaning:"train station",level:"N5",pos:"noun",romaji:"eki",examples:[
    {jp:"駅は近いです。",en:"The station is close.",romaji:"Eki wa chikai desu."},
    {jp:"駅までどうやって行きますか。",en:"How do I get to the station?",romaji:"Eki made douyatte ikimasu ka."},
    {jp:"駅の前で待ちましょう。",en:"Let's wait in front of the station.",romaji:"Eki no mae de machimashou."}
  ]},
  { word:"電話",reading:"でんわ",meaning:"telephone / phone call",level:"N5",pos:"noun",romaji:"denwa",examples:[
    {jp:"電話をかけます。",en:"I make a phone call.",romaji:"Denwa o kakemasu."},
    {jp:"電話をもらいました。",en:"I received a phone call.",romaji:"Denwa o moraimashita."},
    {jp:"電話番号は何ですか。",en:"What is your phone number?",romaji:"Denwabangou wa nan desu ka."}
  ]},
  { word:"電車",reading:"でんしゃ",meaning:"train",level:"N5",pos:"noun",romaji:"densha",examples:[
    {jp:"電車に乗ります。",en:"I get on the train.",romaji:"Densha ni norimasu."},
    {jp:"電車で会社に行きます。",en:"I go to work by train.",romaji:"Densha de kaisha ni ikimasu."},
    {jp:"電車が来ました。",en:"The train has come.",romaji:"Densha ga kimashita."}
  ]},
  { word:"切符",reading:"きっぷ",meaning:"ticket",level:"N5",pos:"noun",romaji:"kippu",examples:[
    {jp:"切符を買いました。",en:"I bought a ticket.",romaji:"Kippu o kaimashita."},
    {jp:"切符をなくしました。",en:"I lost my ticket.",romaji:"Kippu o nakushimashita."},
    {jp:"切符はどこで買えますか。",en:"Where can I buy a ticket?",romaji:"Kippu wa doko de kaemasu ka."}
  ]},
  { word:"部屋",reading:"へや",meaning:"room",level:"N5",pos:"noun",romaji:"heya",examples:[
    {jp:"部屋が二つあります。",en:"There are two rooms.",romaji:"Heya ga futatsu arimasu."},
    {jp:"部屋を掃除しました。",en:"I cleaned the room.",romaji:"Heya o souji shimashita."},
    {jp:"明るい部屋です。",en:"It is a bright room.",romaji:"Akarui heya desu."}
  ]},
  { word:"窓",reading:"まど",meaning:"window",level:"N5",pos:"noun",romaji:"mado",examples:[
    {jp:"窓を開けてください。",en:"Please open the window.",romaji:"Mado o akete kudasai."},
    {jp:"窓の外を見ました。",en:"I looked outside the window.",romaji:"Mado no soto o mimashita."},
    {jp:"窓が割れました。",en:"The window broke.",romaji:"Mado ga waremashita."}
  ]},
  { word:"ドア",reading:"どあ",meaning:"door",level:"N5",pos:"noun",romaji:"doa",examples:[
    {jp:"ドアを開けてください。",en:"Please open the door.",romaji:"Doa o akete kudasai."},
    {jp:"ドアを閉めます。",en:"I close the door.",romaji:"Doa o shimemasu."},
    {jp:"ドアの前に立っています。",en:"I'm standing in front of the door.",romaji:"Doa no mae ni tatte imasu."}
  ]},
  { word:"庭",reading:"にわ",meaning:"garden / yard",level:"N5",pos:"noun",romaji:"niwa",examples:[
    {jp:"庭に花が咲いています。",en:"Flowers are blooming in the garden.",romaji:"Niwa ni hana ga saite imasu."},
    {jp:"庭で遊びました。",en:"I played in the yard.",romaji:"Niwa de asobimashita."},
    {jp:"庭が広いです。",en:"The garden is spacious.",romaji:"Niwa ga hiroi desu."}
  ]},
  { word:"花",reading:"はな",meaning:"flower",level:"N5",pos:"noun",romaji:"hana",examples:[
    {jp:"花がきれいです。",en:"The flowers are beautiful.",romaji:"Hana ga kirei desu."},
    {jp:"花を買いました。",en:"I bought flowers.",romaji:"Hana o kaimashita."},
    {jp:"桜の花が咲きました。",en:"Cherry blossoms bloomed.",romaji:"Sakura no hana ga s