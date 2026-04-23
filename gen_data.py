#!/usr/bin/env python3
"""Generate vocab.json and grammar.json for JLPT study app.
Uses compact word lists with template-based example generation."""
import json, os, sys

V = []
G = []

# Template-based example generator
def _ex(w, r, m, p):
    if p == 'v':
        return [
            {'jp': w+'します。', 'en': f'I will {m}.', 'romaji': f'{r} shimasu.'},
            {'jp': w+'ましたか。', 'en': f'Did you {m}?', 'romaji': f'{r} mashita ka.'},
            {'jp': w+'たいです。', 'en': f'I want to {m}.', 'romaji': f'{r} tai desu.'},
        ]
    elif p == 'n':
        return [
            {'jp': w+'が好きです。', 'en': f'I like {m}.', 'romaji': f'{r} ga suki desu.'},
            {'jp': w+'はどこですか。', 'en': f'Where is the {m}?', 'romaji': f'{r} wa doko desu ka.'},
            {'jp': w+'を見ました。', 'en': f'I saw the {m}.', 'romaji': f'{r} o mimashita.'},
        ]
    else:
        return [
            {'jp': w+'ですね。', 'en': f'It is {m}, is it not.', 'romaji': f'{r} desu ne.'},
            {'jp': w+'は大切です。', 'en': f'{m.capitalize()} is important.', 'romaji': f'{r} wa taisetsu desu.'},
            {'jp': 'あまり'+w+'ではありません。', 'en': f'It is not very {m}.', 'romaji': f'Amari {r} dewa arimasen.'},
        ]

# Compact format: w, r, m, p, rm (level passed separately)
# p = v(erb), n(oun), a(djective), i(intransitive), t(transitive)
def A(w, r, m, p, rm):
    V.append({'word':w,'reading':r,'meaning':m,'level':L,'pos':{'v':'verb','n':'noun','a':'adjective','i':'intransitive verb','t':'transitive verb','adv':'adverb'}[p],
        'romaji':rm,'examples':_ex(w,r,m,p)})

def GP(pat, mean, form, ex, exEn, con=''):
    G.append({'pattern':pat,'meaning':mean,'level':L,'formation':form,'example':ex,'exampleEn':exEn,'contrast':con})

# ====== N5 (120 words) ======
L = 'N5'
A('食べる','たべる','to eat','v','taberu')
A('飲む','のむ','to drink','v','nomu')
A('行く','いく','to go','v','iku')
A('来る','くる','to come','v','kuru')
A('見る','みる','to see/watch','v','miru')
A('読む','よむ','to read','v','yomu')
A('書く','かく','to write','v','kaku')
A('聞く','きく','to listen/ask','v','kiku')
A('話す','はなす','to speak','v','hanasu')
A('買う','かう','to buy','v','kau')
A('使う','つかう','to use','v','tsukau')
A('教える','おしえる','to teach','v','oshieru')
A('勉強する','べんきょうする','to study','v','benkyou suru')
A('遊ぶ','あそぶ','to play','v','asobu')
A('待つ','まつ','to wait','v','matsu')
A('作る','つくる','to make','v','tsukuru')
A('持つ','もつ','to hold','v','motsu')
A('住む','すむ','to live/reside','v','sumu')
A('起きる','おきる','to wake up','v','okiru')
A('寝る','ねる','to sleep','v','neru')
A('歩く','あるく','to walk','v','aruku')
A('走る','はしる','to run','v','hashiru')
A('泳ぐ','およぐ','to swim','v','oyogu')
A('歌う','うたう','to sing','v','utau')
A('飛ぶ','とぶ','to fly','v','tobu')
A('入る','はいる','to enter','v','hairu')
A('出る','でる','to exit/go out','v','deru')
A('帰る','かえる','to return','v','kaeru')
A('分かる','わかる','to understand','v','wakaru')
A('知る','しる','to know','v','shiru')
A('思う','おもう','to think','v','omou')
A('言う','いう','to say','v','iu')
A('会う','あう','to meet','v','au')
A('乗る','のる','to ride/board','v','noru')
A('降りる','おりる','to get off','v','oriru')
A('仕事','しごと','work/job','n','shigoto')
A('学校','がっこう','school','n','gakkou')
A('先生','せんせい','teacher/doctor','n','sensei')
A('学生','がくせい','student','n','gakusei')
A('友達','ともだち','friend','n','tomodachi')
A('家族','かぞく','family','n','kazoku')
A('時間','じかん','time/hour','n','jikan')
A('天気','てんき','weather','n','tenki')
A('写真','しゃしん','photograph','n','shashin')
A('病院','びょういん','hospital','n','byouin')
A('駅','えき','train station','n','eki')
A('電話','でんわ','telephone','n','denwa')
A('電車','でんしゃ','train','n','densha')
A('切符','きっぷ','ticket','n','kippu')
A('部屋','へや','room','n','heya')
A('窓','まど','window','n','mado')
A('庭','にわ','garden/yard','n','niwa')
A('花','はな','flower','n','hana')
A('山','やま','mountain','n','yama')
A('海','うみ','sea/ocean','n','umi')
A('犬','いぬ','dog','n','inu')
A('猫','ねこ','cat','n','neko')
A('魚','さかな','fish','n','sakana')
A('肉','にく','meat','n','niku')
A('野菜','やさい','vegetable','n','yasai')
A('果物','くだもの','fruit','n','kudamono')
A('水','みず','water','n','mizu')
A('お茶','おちゃ','tea','n','ocha')
A('ご飯','ごはん','rice/meal','n','gohan')
A('パン','ぱん','bread','n','pan')
A('卵','たまご','egg','n','tamago')
A('牛乳','ぎゅうにゅう','milk','n','gyuunyuu')
A('名前','なまえ','name','n','namae')
A('料理','りょうり','cooking/dish','n','ryouri')
A('映画','えいが','movie','n','eiga')
A('音楽','おんがく','music','n','ongaku')
A('本','ほん','book','n','hon')
A('新聞','しんぶん','newspaper','n','shinbun')
A('靴','くつ','shoes','n','kutsu')
A('帽子','ぼうし','hat','n','boushi')
A('時計','とけい','clock/watch','n','tokei')
A('傘','かさ','umbrella','n','kasa')
A('地図','ちず','map','n','chizu')
A('外国','がいこく','foreign country','n','gaikoku')
A('日本','にほん','Japan','n','nihon')
A('東京','とうきょう','Tokyo','n','toukyou')
A('今日','きょう','today','n','kyou')
A('明日','あした','tomorrow','n','ashita')
A('昨日','きのう','yesterday','n','kinou')
A('毎日','まいにち','every day','n','mainichi')
A('朝','あさ','morning','n','asa')
A('夜','よる','night','n','yoru')
A('午前','ごぜん','AM/morning','n','gozen')
A('午後','ごご','PM/afternoon','n','gogo')
A('今','いま','now','n','ima')
A('春','はる','spring','n','haru')
A('夏','なつ','summer','n','natsu')
A('秋','あき','autumn','n','aki')
A('冬','ふゆ','winter','n','fuyu')
A('大きい','おおきい','big/large','a','ookii')
A('小さい','ちいさい','small','a','chiisai')
A('高い','たかい','expensive/tall','a','takai')
A('安い','やすい','cheap','a','yasui')
A('新しい','あたらしい','new','a','atarashii')
A('古い','ふるい','old','a','furui')
A('熱い','あつい','hot','a','atsui')
A('寒い','さむい','cold','a','samui')
A('元気','げんき','energetic','a','genki')
A('上手','じょうず','skillful','a','jouzu')
A('下手','へた','unskillful','a','heta')
A('静か','しずか','quiet','a','shizuka')
A('綺麗','きれい','beautiful','a','kirei')
A('好き','すき','to like','a','suki')
A('嫌い','きらい','to dislike','a','kirai')
A('大丈夫','だいじょうぶ','okay','a','daijoubu')
A('赤い','あかい','red','a','akai')
A('白い','しろい','white','a','shiroi')
A('黒い','くろい','black','a','kuroi')
A('青い','あおい','blue','a','aoi')
A('広い','ひろい','wide/spacious','a','hiroi')
A('狭い','せまい','narrow','a','semai')
A('長い','ながい','long','a','nagai')
A('短い','みじかい','short','a','mijikai')
A('近い','ちかい','near','a','chikai')
A('遠い','とおい','far','a','tooi')
A('早い','はやい','early/fast','a','hayai')
A('遅い','おそい','late/slow','a','osoi')
A('多い','おおい','many','a','ooi')
A('少ない','すくない','few','a','sukunai')
A('楽しい','たのしい','fun','a','tanoshii')
A('忙しい','いそがしい','busy','a','isogashii')
A('甘い','あまい','sweet','a','amai')
A('辛い','からい','spicy','a','karai')
A('美味しい','おいしい','delicious','a','oishii')
A('重い','おもい','heavy','a','omoi')
A('軽い','かるい','light','a','karui')
