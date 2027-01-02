// 楽曲データ（曲名・歌唱名義・種類・歌唱キャラ・MV・スタライ・YouTube動画ID など）
const DATA = {
 "songs": [
  {
   "t": "BRAND NEW STARS!!",
   "a": "ESオールスターズ",
   "y": "es",
   "s": "ALL",
   "u": "ALL",
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "mQLLr-PBhp8",
   "fw": "https://fwinc.lnk.to/QGmKvV",
   "id": "7c4d91f0",
   "cq": "あんスタ！！の看板曲？",
   "r": "ぶらんどにゅーすたーず"
  },
  {
   "t": "Walk with your smile",
   "a": "ESオールスターズ",
   "y": "es",
   "s": "ALL",
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "-SzjxI3XnuM",
   "fw": "https://fwinc.lnk.to/QGmKvV",
   "id": "1bdb68b7",
   "cq": "コロナ禍に公開された曲？",
   "r": "うぉーくうぃずゆあすまいる"
  },
  {
   "t": "Rebellion Star",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "n1rBcszDmWg",
   "fw": "https://fwinc.lnk.to/Pe5Ldc",
   "id": "3a51861e",
   "cq": "冒頭は北斗のパートから始まる？",
   "r": "りべりおんすたー"
  },
  {
   "t": "CHERRY HAPPY STREAM",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "2ZPq0MPvKqc",
   "fw": "https://fwinc.lnk.to/Pe5Ldc",
   "id": "e3e6d12d",
   "cq": "真の「先生も」の振付が可愛い？",
   "r": "ちぇりーはっぴーすとりーむ"
  },
  {
   "t": "Joyful×Box*",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Mj6nVLipVqU",
   "fw": "https://fwinc.lnk.to/s2CixC",
   "id": "ada71e54",
   "cq": "ワンダーランドが始まる？",
   "r": "じょいふるぼっくす"
  },
  {
   "t": "野うさぎマーチ♪",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "D1CHKP-Rw9Y",
   "fw": "https://fwinc.lnk.to/s2CixC",
   "id": "952fef04",
   "cq": "バトンを振りかざす？",
   "r": "のうさぎまーち"
  },
  {
   "t": "シュガー・スパイス方程式",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "2NxfMs3yyKg",
   "fw": "https://fwinc.lnk.to/15PCxk",
   "id": "d3d69c4d",
   "cq": "お砂糖とスパイスの奇跡のコラボレーション？",
   "r": "しゅがーすぱいすほうていしき"
  },
  {
   "t": "歓迎☆トゥ・ウィンク雑技団",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "-Z-hgUnoR_s",
   "fw": "https://fwinc.lnk.to/15PCxk",
   "id": "4c3e507d",
   "cq": "雑技団がお出迎えする？",
   "r": "かんげいとぅういんくざつぎだん"
  },
  {
   "t": "夢ノ咲流星隊歌",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "2tgxgX_mLq8",
   "fw": "https://fwinc.lnk.to/RcBT8O",
   "id": "d80d9227",
   "cq": "流星隊の伝統曲？",
   "r": "ゆめのさきりゅうせいたいか"
  },
  {
   "t": "天下無敵☆メテオレンジャー！",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "jI-ooGSKNQQ",
   "fw": "https://fwinc.lnk.to/RcBT8O",
   "id": "084c8bfd",
   "cq": "メテオレンジャーが出動する？",
   "r": "てんかむてきめておれんじゃー"
  },
  {
   "t": "百花繚乱、紅月夜",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "rTgVWlNAqoI",
   "fw": "https://fwinc.lnk.to/xZrijR",
   "id": "572a8a7a",
   "cq": "百花繚乱の紅月夜だ？",
   "r": "ひゃっかりょうらんあかつきよ"
  },
  {
   "t": "百花繚乱、紅月夜（2025 ver.）",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "-o_GHje_9fc",
   "fw": "https://fwinc.lnk.to/CMJ56f",
   "id": "c182a65d",
   "cq": "剣舞がかっこよすぎる？",
   "r": "ひゃっかりょうらんあかつきよ"
  },
  {
   "t": "花燈の恋文",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/xZrijR",
   "id": "2d3d3985",
   "cq": "花燈に寄せた恋文？",
   "r": "はなあかりのこいふみ"
  },
  {
   "t": "終わらないシンフォニア",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "47PVDkCyyeI",
   "fw": "https://fwinc.lnk.to/gmJqLa",
   "id": "b81a58e8",
   "r": "おわらないしんふぉにあ"
  },
  {
   "t": "RAINBOW CIRCUS",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "sZzpjGKaIjE",
   "fw": "https://fwinc.lnk.to/gmJqLa",
   "id": "a04ea2c0",
   "cq": "子猫がダンスする？",
   "r": "れいんぼーさーかす"
  },
  {
   "t": "Voice of Sword",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "LKm2hdLNVxw",
   "fw": "https://fwinc.lnk.to/30OCio",
   "id": "482a47de",
   "r": "ぼいすおぶそーど"
  },
  {
   "t": "Checkmate Knights",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/30OCio",
   "id": "51383225",
   "r": "ちぇっくめいとないつ"
  },
  {
   "t": "Melody in the Dark",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "zNc6xrd6ydE",
   "fw": "https://fwinc.lnk.to/8JkLLO",
   "id": "ede3f55c",
   "cq": "コーレスが楽しい？",
   "r": "めろでぃーいんざだーく"
  },
  {
   "t": "ハニーミルクはお好みで",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "5mDmPRol_rI",
   "fw": "https://fwinc.lnk.to/8JkLLO",
   "id": "08e1371d",
   "r": "はにーみるくはおこのみで"
  },
  {
   "t": "HEART→BEATER!!!!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "x358hbFHzqw",
   "fw": "https://fwinc.lnk.to/quSsAB",
   "id": "6707be29",
   "r": "はーとびーたー"
  },
  {
   "t": "虹色のSeasons",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "zGg3-f-ImKE",
   "fw": "https://fwinc.lnk.to/quSsAB",
   "id": "26c26920",
   "cq": "季節が虹色にめぐる？",
   "r": "にじいろのしーずんず"
  },
  {
   "t": "羽ばたきのフォルティシモ",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Kq8tPKrbTL4",
   "fw": "https://fwinc.lnk.to/EgXkXa",
   "id": "4f9a15b1",
   "r": "はばたきのふぉるてぃしも"
  },
  {
   "t": "Neo Sanctuary",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "1u6DYkxkyOc",
   "fw": "https://fwinc.lnk.to/EgXkXa",
   "id": "dd734d7c",
   "cq": "あんさんぶるノーツが消える？",
   "r": "ねおさんくちゅあり"
  },
  {
   "t": "Temptation Magic",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "gG65q0HT7zs",
   "fw": "https://fwinc.lnk.to/co8ipz",
   "id": "5aa8ca7f",
   "r": "てんぷてーしょんまじっく"
  },
  {
   "t": "Knockin' Fantasy",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "DTqaPqVLY9A",
   "fw": "https://fwinc.lnk.to/co8ipz",
   "id": "b340dcab",
   "r": "のっきんふぁんたじー"
  },
  {
   "t": "魅惑劇",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "3jMYNA47bvs",
   "fw": "https://fwinc.lnk.to/H4PwAo",
   "id": "38333e25",
   "cq": "アリプロの提供曲？",
   "r": "みわくげき"
  },
  {
   "t": "砂上ノ楼閣",
   "a": "旧Valkyrie",
   "y": "shuffle",
   "s": [
    "斎宮宗",
    "影片みか",
    "仁兎なずな"
   ],
   "u": [
    "Valkyrie",
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/H4PwAo",
   "id": "42803152",
   "cq": "ボーイソプラノの美しい声が儚い？",
   "r": "さじょうのろうかく"
  },
  {
   "t": "Hoppin' Season♪",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/Yz6lS0",
   "id": "60fbe7a8",
   "cq": "泣ける？",
   "r": "ほっぴんしーずん"
  },
  {
   "t": "Love Ra*bits Party!!",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "xzDVd8XqEQc",
   "fw": "https://fwinc.lnk.to/Yz6lS0",
   "id": "c4c3ac3e",
   "r": "らぶらびっつぱーてぃ"
  },
  {
   "t": "五色のShooting☆Star!!!!!",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dpZ3Hu",
   "id": "c005944a",
   "cq": "前山田健一（ヒャダイン）の提供曲？",
   "r": "ごしょくのしゅーてぃんぐすたー"
  },
  {
   "t": "流星花火",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "svlc4bEAU1A",
   "fw": "https://fwinc.lnk.to/dpZ3Hu",
   "id": "5ce36535",
   "r": "りゅうせいはなび"
  },
  {
   "t": "想ひ出綴り",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/M59EwO",
   "id": "33171141",
   "cq": "英智との想ひ出を綴ってる？",
   "r": "おもいでつづり"
  },
  {
   "t": "斬 ー決意ノ刃ー",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "J5FNODMnwv0",
   "fw": "https://fwinc.lnk.to/M59EwO",
   "id": "54780272",
   "cq": "剣捌きがカッコイイ？",
   "r": "ざんけついのやいば"
  },
  {
   "t": "Silent Oath",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "KRdFr8Xpb08",
   "fw": "https://fwinc.lnk.to/lI7DPL",
   "id": "723bc577",
   "r": "さいれんとおーす"
  },
  {
   "t": "Fight for Judge",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "7LskYTvBIFU",
   "fw": "https://fwinc.lnk.to/lI7DPL",
   "id": "2bab8104",
   "r": "ふぁいとふぉーじゃっじ"
  },
  {
   "t": "ハートプリズム・シンメトリー",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "5aaGi5O0LjU",
   "fw": "https://fwinc.lnk.to/2qCLTF",
   "id": "7d202e61",
   "r": "はーとぷりずむしんめとりー"
  },
  {
   "t": "2winkle Star Beat☆",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "_9mo_j8jA8s",
   "fw": "https://fwinc.lnk.to/2qCLTF",
   "id": "2a4e2cf6",
   "cq": "２倍に飛べるジャンプが可愛い？",
   "r": "とぅいんくるすたーびーと"
  },
  {
   "t": "DESTRUCTION ROAD",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "GHWOxOEa5jk",
   "fw": "https://fwinc.lnk.to/60eaTc",
   "id": "04914db1",
   "r": "でぃすとらくしょんろーど"
  },
  {
   "t": "Darkness 4",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "h5_n2Ea63Vc",
   "fw": "https://fwinc.lnk.to/60eaTc",
   "id": "aa25d7a2",
   "cq": "親の声より聞いた？",
   "r": "だーくねすふぉー"
  },
  {
   "t": "Blooming World",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "JRU-DOyObwk",
   "fw": "https://fwinc.lnk.to/EYgCEL",
   "id": "6341e7ea",
   "cq": "マイクスタンドを使う？",
   "r": "ぶるーみんぐわーるど"
  },
  {
   "t": "Festive!",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "TJpmA_3RuqE",
   "fw": "https://fwinc.lnk.to/EYgCEL",
   "id": "6dedc2d5",
   "r": "ふぇすてぃぶ"
  },
  {
   "t": "BREAKTHROUGH!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "IR7JEJUcM4w",
   "fw": "https://fwinc.lnk.to/yvz1Gv",
   "id": "af06fe28",
   "cq": "アプリのイベントBGMと同じメロディ？",
   "r": "ぶれいくするー"
  },
  {
   "t": "DIAMOND SUMMER",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/yvz1Gv",
   "id": "a088f4cf",
   "r": "だいやもんどさまー"
  },
  {
   "t": "イースター・カーニバル",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "ZBDQN6TTh1Q",
   "fw": "https://fwinc.lnk.to/74cYUX",
   "id": "7ebf2524",
   "cq": "掛け声が可愛い？",
   "r": "いーすたーかにばる"
  },
  {
   "t": "Galaxy Destiny",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "CzZ62I6-HDA",
   "fw": "https://fwinc.lnk.to/74cYUX",
   "id": "91d09486",
   "cq": "「迷い星＊揺れる光、プレアデスの夜」がテーマの楽曲？",
   "r": "ぎゃらくしーでぃすてぃにー"
  },
  {
   "t": "剣戟の舞",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "NusQ1bXunQo",
   "fw": "https://fwinc.lnk.to/Rs353t",
   "id": "cd4ff316",
   "cq": "スタライ2ndでしか披露されていない？",
   "r": "けんげきのまい"
  },
  {
   "t": "祭夜絵巻",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "6JGrysl7flQ",
   "fw": "https://fwinc.lnk.to/Rs353t",
   "id": "bf8cd32e",
   "r": "まつりよえまき"
  },
  {
   "t": "Milky Starry Charm",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "mitnw-U90vI",
   "fw": "https://fwinc.lnk.to/ienurv",
   "id": "5bb39ebd",
   "r": "みるきーすたーりーちゃーむ"
  },
  {
   "t": "Dream Collection",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "-DywZ1O0TNs",
   "fw": "https://fwinc.lnk.to/ienurv",
   "id": "92c2f338",
   "r": "どりーむこれくしょん"
  },
  {
   "t": "Gate of the Abyss",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "7vSYWExt784",
   "fw": "https://fwinc.lnk.to/qcca6t",
   "id": "ed7290fd",
   "r": "げーとおぶじあびす"
  },
  {
   "t": "Break the Prison",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/qcca6t",
   "id": "80ee998d",
   "r": "ぶれいくざぷりずん"
  },
  {
   "t": "Death Game Holic",
   "a": "デッドマンズ",
   "y": "shuffle",
   "s": [
    "朔間零",
    "蓮巳敬人",
    "大神晃牙",
    "鬼龍紅郎"
   ],
   "u": [
    "UNDEAD",
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "hYw8ioBkdvs",
   "fw": "https://fwinc.lnk.to/qcca6t",
   "id": "cab9d26d",
   "r": "ですげーむほりっく"
  },
  {
   "t": "TRICK with TREAT!!（with UNDEAD）",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "mc": {
    "朔間零": 0.75,
    "羽風薫": 0.75,
    "大神晃牙": 0.75,
    "乙狩アドニス": 0.75
   },
   "yt": "045j86hondk",
   "fw": "https://fwinc.lnk.to/JlCgmv",
   "id": "7bd8de99",
   "cq": "UNDEADモンスターがガヤをしている？",
   "r": "とりっくうぃずとりーと"
  },
  {
   "t": "WONDER WONDER TOY LAND",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/JlCgmv",
   "id": "f599567f",
   "cq": "fineと合同イベントをテーマにした楽曲？",
   "r": "わんだーわんだーといらんど"
  },
  {
   "t": "礼賛歌",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "JHslLn0U1Pc",
   "fw": "https://fwinc.lnk.to/B6BqE4",
   "id": "e83983b4",
   "cq": "礼賛？",
   "r": "らいさんか"
  },
  {
   "t": "Last Lament",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "jY90DU1I7yQ",
   "fw": "https://fwinc.lnk.to/B6BqE4",
   "id": "101b78b2",
   "r": "らすとらめんと"
  },
  {
   "t": "Miracle Dream Traveler",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "8xNLtBXaqy4",
   "fw": "https://fwinc.lnk.to/GvIHI2",
   "id": "569b7c0f",
   "r": "みらくるどりーむとらべらー"
  },
  {
   "t": "Tryst of Stars",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/GvIHI2",
   "id": "82b04e4c",
   "r": "とりすとおぶすたーず"
  },
  {
   "t": "Article of Faith",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "ZEmCRamTTVk",
   "fw": "https://fwinc.lnk.to/0oxhWv",
   "id": "2aa12fed",
   "cq": "スタライだと間奏が可愛い？",
   "r": "あーてぃくるおぶふぇいす"
  },
  {
   "t": "Knights the Phantom Thief",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "GywsA6UU__Y",
   "fw": "https://fwinc.lnk.to/0oxhWv",
   "id": "5117a002",
   "cq": "怪盗に扮したナイツが登場する？",
   "r": "ないつざふぁんとむしーふ"
  },
  {
   "t": "Crush of Judgment",
   "a": "ナイトキラーズ",
   "y": "shuffle",
   "s": [
    "月永レオ",
    "天祥院英智",
    "鬼龍紅郎",
    "仁兎なずな"
   ],
   "u": [
    "Knights",
    "fine",
    "紅月",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "zwjmq5YXXRM",
   "fw": "https://fwinc.lnk.to/0oxhWv",
   "id": "7c53d410",
   "cq": "ユニット名は英智のネーミング？",
   "r": "くらっしゅおぶじゃっじめんと"
  },
  {
   "t": "SUPER NOVA REVOLU5TAR",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "4SOK8YoAmv0",
   "fw": "https://fwinc.lnk.to/f5gv8P",
   "id": "12c84f86",
   "r": "すーぱーのばれぼるすたー"
  },
  {
   "t": "GROWING STARRY DAYS",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "8k_3inSsL08",
   "fw": "https://fwinc.lnk.to/f5gv8P",
   "id": "27e0489c",
   "r": "ぐろーいんぐすたーりーでいず"
  },
  {
   "t": "Crazy Roulette",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "oBajiA-6rwo",
   "fw": "https://fwinc.lnk.to/QCOFs8",
   "id": "fe8dce17",
   "r": "くれいじーるーれっと"
  },
  {
   "t": "Be The Party Bee!",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "qmdlxh3xNs8",
   "fw": "https://fwinc.lnk.to/QCOFs8",
   "id": "7e934e87",
   "r": "びーざぱーてぃーびー"
  },
  {
   "t": "RISKY VENUS",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "AjPZJERYP0c",
   "fw": "https://fwinc.lnk.to/QCOFs8",
   "id": "0d663c3b",
   "cq": "サビの振付がやばい？",
   "r": "りすきーびーなす"
  },
  {
   "t": "Kiss of Life",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "BOCiyNaqxxM",
   "fw": "https://fwinc.lnk.to/2BcW8F",
   "id": "784c4d2b",
   "cq": "スタライでスモークがすごい？",
   "r": "きすおぶらいふ"
  },
  {
   "t": "翼モラトリアム",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "CrVIEFM791Y",
   "fw": "https://fwinc.lnk.to/2BcW8F",
   "id": "51807d96",
   "cq": "泣ける？",
   "r": "つばさもらとりあむ"
  },
  {
   "t": "You’re Speculation",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Xb99pd4m5zQ",
   "fw": "https://fwinc.lnk.to/2BcW8F",
   "id": "3e9405e7",
   "cq": "譜面が難しい？",
   "r": "ゆーあーすぺきゅれーしょん"
  },
  {
   "t": "Rainbow Stairway",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "T8CjsXshGtE",
   "id": "6a5f1a0d",
   "cq": "虹の階段を上っていく？",
   "r": "れいんぼーすてあうぇい"
  },
  {
   "t": "Sentimental Liars",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WrZElX",
   "id": "d2d9dd93",
   "cq": "エイプリルフールの楽曲？",
   "r": "せんちめんたるらいあーず"
  },
  {
   "t": "微熱カルナバル",
   "a": "佐賀美陣",
   "y": "solo",
   "s": [
    "佐賀美陣"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WrZElX",
   "id": "dfd166b1",
   "r": "びねつかるなばる"
  },
  {
   "t": "BUTTERFLY EFFECT",
   "a": "椚章臣",
   "y": "solo",
   "s": [
    "椚章臣"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WrZElX",
   "id": "b251b546",
   "r": "ばたふらいえふぇくと"
  },
  {
   "t": "THE GENESIS",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "jhz4PRRG2Q8",
   "fw": "https://fwinc.lnk.to/mRb0Hz",
   "id": "aea89bad",
   "cq": "間奏の振付がやばい？",
   "r": "ざじぇねしす"
  },
  {
   "t": "Ruler’s Truth",
   "a": "Adam",
   "y": "unit",
   "s": [
    "乱凪砂",
    "七種茨"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Fc-8UqMlqKg",
   "fw": "https://fwinc.lnk.to/mRb0Hz",
   "id": "a0daf570",
   "r": "るーらーずとぅるーす"
  },
  {
   "t": "Trap For You",
   "a": "Eve",
   "y": "unit",
   "s": [
    "巴日和",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "GDEafa64Gng",
   "fw": "https://fwinc.lnk.to/mRb0Hz",
   "id": "01b527f5",
   "cq": "冒頭の振付がヤバい？",
   "r": "とらっぷふぉーゆー"
  },
  {
   "t": "Dance in the Apocalypse",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Byvauh-xmxI",
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "583041e7",
   "r": "だんすいんざあぽかりぷす"
  },
  {
   "t": "The Beast of the End",
   "a": "Adam",
   "y": "unit",
   "s": [
    "乱凪砂",
    "七種茨"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "IBpr_hIw_xg",
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "6f87f57b",
   "r": "ざびーすとおぶえんど"
  },
  {
   "t": "Sunlit Smile!",
   "a": "Eve",
   "y": "unit",
   "s": [
    "巴日和",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "cc_C_8DcKIc",
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "514681e8",
   "r": "さんりっとすまいる"
  },
  {
   "t": "生まれ堕ちたこの世界で",
   "a": "乱凪砂",
   "y": "solo",
   "s": [
    "乱凪砂"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "7df77375",
   "r": "うまれおちたこのせかいで"
  },
  {
   "t": "Fantastic Days◎",
   "a": "巴日和",
   "y": "solo",
   "s": [
    "巴日和"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "afd8bdb6",
   "r": "ふぁんたすてぃっくでいず"
  },
  {
   "t": "Poison Strategy",
   "a": "七種茨",
   "y": "solo",
   "s": [
    "七種茨"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "959bc58a",
   "r": "ぽいずんすとらてじー"
  },
  {
   "t": "Back-alley Monologue",
   "a": "漣ジュン",
   "y": "solo",
   "s": [
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3r51pK",
   "id": "8c6b276e",
   "r": "ばっくあれいものろーぐ"
  },
  {
   "t": "Welcome to the Trickstar Night☆",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "E-tGdi8HDIY",
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "e0147978",
   "cq": "メンバー紹介曲？",
   "r": "うぇるかむとぅざとりっくすたーないと"
  },
  {
   "t": "Infinite Star",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "DGWLMyTNQZE",
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "83ca7d48",
   "cq": "SS決勝をテーマにした楽曲？",
   "r": "いんふぃにっとすたー"
  },
  {
   "t": "ONLY YOUR STARS!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "PdH0BHKK0g8",
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "7dcb7c36",
   "cq": "あんスタ!の看板曲？",
   "r": "おんりーゆあすたーず"
  },
  {
   "t": "STARSEEK WAYFARER",
   "a": "氷鷹北斗",
   "y": "solo",
   "s": [
    "氷鷹北斗"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "8f8edcec",
   "r": "すたーしーくうぇいふぇあらー"
  },
  {
   "t": "My Starry Point",
   "a": "明星スバル",
   "y": "solo",
   "s": [
    "明星スバル"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "3d314d18",
   "r": "まいすたーりーぽいんと"
  },
  {
   "t": "Walking On My Sunny Road",
   "a": "遊木真",
   "y": "solo",
   "s": [
    "遊木真"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "1a0d4098",
   "r": "うぉーきんぐおんまいさにーろーど"
  },
  {
   "t": "MAGICIAN’S PLAY!",
   "a": "衣更真緒",
   "y": "solo",
   "s": [
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/8j5sTD",
   "id": "45de2214",
   "r": "まじしゃんずぷれい"
  },
  {
   "t": "2wink Introduction",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": true,
   "inf": false,
   "fw": "https://fwinc.lnk.to/vagGbO",
   "id": "4af5ef5c",
   "cq": "歌詞にメンバーの名前が入っている？",
   "r": "とぅうぃんくいんとろだくしょん"
  },
  {
   "t": "Play “Tag”",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "-f4gvmbpTwk",
   "fw": "https://fwinc.lnk.to/vagGbO",
   "id": "058e104c",
   "cq": "節分祭がテーマの楽曲？",
   "r": "ぷれいたっぐ"
  },
  {
   "t": "SwEeT MeLlOw MeLoDy",
   "a": "葵ひなた",
   "y": "solo",
   "s": [
    "葵ひなた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/vagGbO",
   "id": "ae734d15",
   "r": "すうぃーとめろうめろでぃー"
  },
  {
   "t": "SPICY BREEZE",
   "a": "葵ゆうた",
   "y": "solo",
   "s": [
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/vagGbO",
   "id": "6042a7f0",
   "r": "すぱいしーぶりーず"
  },
  {
   "t": "Holy Angel's Carol",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "pLrfBepCDAE",
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "8c6da90d",
   "cq": "MVがクリスマス付近に公開された？",
   "r": "ほーりーえんじぇるずきゃろる"
  },
  {
   "t": "Genuine Revelation",
   "a": "旧fine",
   "y": "shuffle",
   "s": [
    "天祥院英智",
    "青葉つむぎ",
    "乱凪砂",
    "巴日和"
   ],
   "u": [
    "fine",
    "Switch",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "5F2jwMJO82A",
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "3fb9e2e3",
   "r": "じぇぬいんりべれーしょん"
  },
  {
   "t": "SHINING STAR",
   "a": "天祥院英智",
   "y": "solo",
   "s": [
    "天祥院英智"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "0d082168",
   "r": "しゃいにんぐすたー"
  },
  {
   "t": "Amazing☆World",
   "a": "日々樹渉",
   "y": "solo",
   "s": [
    "日々樹渉"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "1cf2d880",
   "r": "あめいじんぐわーるど"
  },
  {
   "t": "Little Little Prince Star",
   "a": "姫宮桃李",
   "y": "solo",
   "s": [
    "姫宮桃李"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "247441be",
   "r": "りとるりとるぷりんすすたー"
  },
  {
   "t": "ずっと そばで...",
   "a": "伏見弓弦",
   "y": "solo",
   "s": [
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/S2UIAv",
   "id": "e8d08d34",
   "r": "ずっとそばで"
  },
  {
   "t": "Mémoire Antique",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "LmzwWIaLP8M",
   "fw": "https://fwinc.lnk.to/3ownqg",
   "id": "b7f72dd3",
   "r": "めもわーるあんてぃーく"
  },
  {
   "t": "今宵月の館にて",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "I48D23VrA0M",
   "fw": "https://fwinc.lnk.to/3ownqg",
   "id": "ab62debf",
   "r": "こよいつきのやかたにて"
  },
  {
   "t": "聖少年遊戯",
   "a": "旧Valkyrie",
   "y": "shuffle",
   "s": [
    "斎宮宗",
    "影片みか",
    "仁兎なずな"
   ],
   "u": [
    "Valkyrie",
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "edufWkhNzig",
   "fw": "https://fwinc.lnk.to/3ownqg",
   "id": "7909aecd",
   "r": "せいしょうねんゆうぎ"
  },
  {
   "t": "Cloth Waltz",
   "a": "斎宮宗",
   "y": "solo",
   "s": [
    "斎宮宗"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3ownqg",
   "id": "da9cc9a7",
   "r": "くろすわるつ"
  },
  {
   "t": "琥珀ト瑠璃ノ輪舞曲",
   "a": "影片みか",
   "y": "solo",
   "s": [
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/3ownqg",
   "id": "c513c493",
   "r": "こはくとるりのろんど"
  },
  {
   "t": "君印 Be Ambitious!!",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "P_u-kx8r5fc",
   "fw": "https://fwinc.lnk.to/n1pXBS",
   "id": "0afd7d4c",
   "cq": "冒頭で斑に合わせて手をクラップしたくなる？",
   "r": "きみじるしびーあんぶしゃす"
  },
  {
   "t": "辻風に吹かれて",
   "a": "MaM with team 牛若丸",
   "y": "shuffle",
   "s": [
    "三毛縞斑",
    "深海奏汰",
    "神崎颯馬",
    "天満光"
   ],
   "u": [
    "MaM",
    "流星隊",
    "紅月",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "_imMdrtt29Y",
   "fw": "https://fwinc.lnk.to/n1pXBS",
   "id": "8eeed600",
   "cq": "花吹雪＊皐月の藤紫のメンバーで歌う楽曲？",
   "r": "つじかぜにふかれて"
  },
  {
   "t": "RevolTrad～維新伝心～",
   "a": "MaM with 紅月",
   "y": "collab",
   "s": [
    "三毛縞斑",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "MaM",
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/n1pXBS",
   "id": "ffc3645d",
   "r": "れぼるとらっどいしんでんしん"
  },
  {
   "t": "See You Again",
   "a": "三毛縞斑",
   "y": "solo",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/n1pXBS",
   "id": "62eceb7a",
   "r": "しーゆーあげいん"
  },
  {
   "t": "エメラルドプラネット",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "riab1PINrDM",
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "b4144410",
   "cq": "Special譜面が面白い？",
   "r": "えめらるどぷらねっと"
  },
  {
   "t": "I “Witch” You A Happy Halloween!",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "EtSvzhD4XCA",
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "a3baa80f",
   "cq": "MVでは箒に乗って空を飛ぶ？",
   "r": "あいうぃっちゆーあはっぴーはろうぃん"
  },
  {
   "t": "Eccentric Party Night!!",
   "a": "五奇人",
   "y": "shuffle",
   "s": [
    "朔間零",
    "日々樹渉",
    "深海奏汰",
    "斎宮宗",
    "逆先夏目"
   ],
   "u": [
    "UNDEAD",
    "fine",
    "流星隊",
    "Valkyrie",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "gilzPc_H_SU",
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "5fb0a5bd",
   "cq": "作中世界では存在するか怪しい楽曲？",
   "r": "えきせんとりっくぱーてぃないと"
  },
  {
   "t": "Secret Gravity",
   "a": "逆先夏目",
   "y": "solo",
   "s": [
    "逆先夏目"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "40db8d09",
   "r": "しーくれっとぐらびてぃ"
  },
  {
   "t": "ブルーバード・ハミング♪",
   "a": "青葉つむぎ",
   "y": "solo",
   "s": [
    "青葉つむぎ"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "c3afb89a",
   "r": "ぶるーばーどはみんぐ"
  },
  {
   "t": "VIVID ROLE-PLAYING",
   "a": "春川宙",
   "y": "solo",
   "s": [
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/grptkp",
   "id": "f7e5c4d0",
   "r": "びびっとろーるぷれいんぐ"
  },
  {
   "t": "Valentine Eve’s Nightmare",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "gCJr9BEMV4w",
   "fw": "https://fwinc.lnk.to/WYmo3F",
   "id": "0f3e2ff3",
   "cq": "スタステ2ndで多くの観客が膝から崩れ落ちたことで有名？",
   "r": "ばれんたいんいぶずないとめあ"
  },
  {
   "t": "Bloody Moon Vampire",
   "a": "朔間零",
   "y": "solo",
   "s": [
    "朔間零"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WYmo3F",
   "id": "ae49fd2b",
   "r": "ぶらってぃむーんばんぱいあ"
  },
  {
   "t": "Feather Heartache",
   "a": "羽風薫",
   "y": "solo",
   "s": [
    "羽風薫"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WYmo3F",
   "id": "dbd347b7",
   "r": "ふぇざーはーとえいく"
  },
  {
   "t": "RIOT WOLF",
   "a": "大神晃牙",
   "y": "solo",
   "s": [
    "大神晃牙"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WYmo3F",
   "id": "7e780861",
   "r": "らいおっとうるふ"
  },
  {
   "t": "Saql Faith",
   "a": "乙狩アドニス",
   "y": "solo",
   "s": [
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/WYmo3F",
   "id": "29874140",
   "r": "さーくるふぇいす"
  },
  {
   "t": "薄紅色の約束",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Vqp-YeUTvE0",
   "fw": "https://fwinc.lnk.to/bJiACy",
   "id": "caa305d8",
   "cq": "シドのメンバーが提供した楽曲？",
   "r": "うすべにいろのやくそく"
  },
  {
   "t": "茜路の邂逅",
   "a": "蓮巳敬人",
   "y": "solo",
   "s": [
    "蓮巳敬人"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/bJiACy",
   "id": "85453bad",
   "r": "あかねじのかいこう"
  },
  {
   "t": "Crimson Soul",
   "a": "鬼龍紅郎",
   "y": "solo",
   "s": [
    "鬼龍紅郎"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/bJiACy",
   "id": "0865f790",
   "r": "くりむぞんそうる"
  },
  {
   "t": "謳歌絢爛青春華",
   "a": "神崎颯馬",
   "y": "solo",
   "s": [
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/bJiACy",
   "id": "4fe6dc14",
   "r": "おうかけんらんせいしゅんか"
  },
  {
   "t": "Grateful allegiance",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "74kjpdMIBZA",
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "c1f1d824",
   "r": "ぐれいとふるありーじゃんす"
  },
  {
   "t": "Birthday of Music！",
   "a": "月永レオ",
   "y": "solo",
   "s": [
    "月永レオ"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "c45a2758",
   "r": "ばーすでいおぶみゅーじっく"
  },
  {
   "t": "Ironic Blue",
   "a": "瀬名泉",
   "y": "solo",
   "s": [
    "瀬名泉"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "e78a7b82",
   "r": "あいろにっくぶるー"
  },
  {
   "t": "真夜中のノクターン",
   "a": "朔間凛月",
   "y": "solo",
   "s": [
    "朔間凛月"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "7ecacc4e",
   "r": "まよなかののくたーん"
  },
  {
   "t": "JEWEL STONE",
   "a": "鳴上嵐",
   "y": "solo",
   "s": [
    "鳴上嵐"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "f62a4c41",
   "r": "じゅえるすとーん"
  },
  {
   "t": "With My Honesty",
   "a": "朱桜司",
   "y": "solo",
   "s": [
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/dIxp5V",
   "id": "ed60f206",
   "r": "うぃずまいおねすてぃー"
  },
  {
   "t": "メルティ♡キッチン",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "rYjFjfV0XTU",
   "fw": "https://fwinc.lnk.to/g4GJPV",
   "id": "1e326287",
   "cq": "Ra*bitsは本気を出すとウサギになっちゃう？",
   "r": "めるてぃきっちん"
  },
  {
   "t": "に～ちゃん応援団☆",
   "a": "仁兎なずな",
   "y": "solo",
   "s": [
    "仁兎なずな"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/g4GJPV",
   "id": "a54ffd00",
   "r": "にーちゃんおうえんだん"
  },
  {
   "t": "スタート♪ダッシュダッシュ！",
   "a": "天満光",
   "y": "solo",
   "s": [
    "天満光"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/g4GJPV",
   "id": "71058414",
   "r": "すたーとだっしゅだっしゅ"
  },
  {
   "t": "Higher↑ Higher↑",
   "a": "真白友也",
   "y": "solo",
   "s": [
    "真白友也"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/g4GJPV",
   "id": "f04868e8",
   "r": "はいやーはいやー"
  },
  {
   "t": "Happy Coming＊ティータイム",
   "a": "紫之創",
   "y": "solo",
   "s": [
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/g4GJPV",
   "id": "52a5e942",
   "r": "はっぴーかみんぐてぃーたいむ"
  },
  {
   "t": "アンリミテッド☆パワー!!!!!",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "EebaqB7tse0",
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "d12084c3",
   "cq": "ビックリマークの数がメンバーの数になっている？",
   "r": "あんりみてっどぱわー"
  },
  {
   "t": "ALWAYS HERO!",
   "a": "守沢千秋",
   "y": "solo",
   "s": [
    "守沢千秋"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "0bd8cc75",
   "r": "おーるうぇいずひーろー"
  },
  {
   "t": "まりんぶるう・らんでぶう",
   "a": "深海奏汰",
   "y": "solo",
   "s": [
    "深海奏汰"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "fc30b3b0",
   "r": "まりんぶるうらんでぶう"
  },
  {
   "t": "IRON HEART TIGER!",
   "a": "南雲鉄虎",
   "y": "solo",
   "s": [
    "南雲鉄虎"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "36fa48ec",
   "r": "あいあんはーとたいがー"
  },
  {
   "t": "真昼の残像",
   "a": "高峯翠",
   "y": "solo",
   "s": [
    "高峯翠"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "e7632e03",
   "r": "まひるのざんぞう"
  },
  {
   "t": "疾風迅雷 忍び道",
   "a": "仙石忍",
   "y": "solo",
   "s": [
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KT72SQ",
   "id": "5cc5e436",
   "r": "しっぷうじんらいしのびみち"
  },
  {
   "t": "キセキ",
   "a": "Trickstar × Eden",
   "y": "collab",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Trickstar",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Vi4W5PaBxGQ",
   "fw": "https://fwinc.lnk.to/6kOjPb",
   "id": "2c479f71",
   "cq": "アニメのOP楽曲？",
   "r": "きせき"
  },
  {
   "t": "Promise Swords",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "7Gp40uv10cY",
   "fw": "https://fwinc.lnk.to/IXtRrD",
   "id": "c5317888",
   "r": "ぷろみすそーず"
  },
  {
   "t": "Awakening Myth",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "1lI0wxVB-uQ",
   "fw": "https://fwinc.lnk.to/IXtRrD",
   "id": "a8f3c9a6",
   "r": "あうぇいくにんぐみす"
  },
  {
   "t": "愉快痛快 That's alright!",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "70fY0myPTCQ",
   "fw": "https://fwinc.lnk.to/aGz9y6",
   "id": "10f09713",
   "cq": "ナオトインティライミが提供している？",
   "r": "ゆかいつうかいざっつおーるらいと"
  },
  {
   "t": "凱旋歌",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "LT2Orn0rEnE",
   "fw": "https://fwinc.lnk.to/aGz9y6",
   "id": "55245126",
   "cq": "「ピグマリオン」のみかの動きがヤバい？",
   "r": "がいせんか"
  },
  {
   "t": "メテオ・スクランブル☆流星隊!",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "_WgnJr86g8s",
   "fw": "https://fwinc.lnk.to/qzrXMc",
   "id": "0ce14beb",
   "cq": "アニメ１３話のEDの入り方が神？",
   "r": "めておすくらんぶるりゅうせいたい"
  },
  {
   "t": "Magic for your “Switch”",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "akWUdSerd8g",
   "fw": "https://fwinc.lnk.to/qzrXMc",
   "id": "325e1d5e",
   "cq": "シンデレラがモチーフ？",
   "r": "まじっくふぉーゆあすいっち"
  },
  {
   "t": "Mischievous Party Time!!",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "oLIzhGxEAnQ",
   "fw": "https://fwinc.lnk.to/Ozsu6P",
   "id": "65192b83",
   "cq": "フルサイズを知っているとアプリのゲームサイズで戸惑う？",
   "r": "みすちばすぱーてぃーたいむ"
  },
  {
   "t": "始まりのファンタジア",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "msy2_Uew8pc",
   "fw": "https://fwinc.lnk.to/Ozsu6P",
   "id": "8fd67019",
   "r": "はじまりのふぁんたじあ"
  },
  {
   "t": "メイド・イン・トキメキ♪",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "GppG7jcqCWY",
   "fw": "https://www.fwinc.co.jp/EnsembleStars/lineup/anime_03/",
   "id": "cb272a3c",
   "r": "めいどいんときめき"
  },
  {
   "t": "月下無双、紅の舞",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "fEDUMyTtCZE",
   "fw": "https://www.fwinc.co.jp/EnsembleStars/lineup/anime_03/",
   "id": "03f4f62b",
   "cq": "歌詞に「敬」「紅」「颯」が入っている？",
   "r": "げっかむそうくれないのまい"
  },
  {
   "t": "1st SING-ALONG☆",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "UvhzPCLfUcY",
   "fw": "https://fwinc.lnk.to/jWrg03",
   "id": "99de4de2",
   "r": "ふぁーすとしんぐあろんぐ"
  },
  {
   "t": "IMMORAL WORLD",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "OiQ_7Ae062I",
   "fw": "https://fwinc.lnk.to/jWrg03",
   "id": "21a80bc9",
   "cq": "MUSICで時間が無いけれどBP消費したいときにお世話になりがち？",
   "r": "いんもらるわーるど"
  },
  {
   "t": "Stars' Ensemble!",
   "a": "夢ノ咲ドリームスターズ",
   "y": "es",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "葵ひなた",
    "葵ゆうた",
    "斎宮宗",
    "影片みか",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "三毛縞斑"
   ],
   "u": [
    "fine",
    "Trickstar",
    "流星隊",
    "2wink",
    "Valkyrie",
    "UNDEAD",
    "紅月",
    "Ra*bits",
    "Knights",
    "Switch",
    "MaM"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "h7_Huzn3lk8",
   "fw": "https://fwinc.lnk.to/Qeuy25",
   "id": "b4d6ad51",
   "cq": "アニメのOP楽曲？",
   "r": "すたーずあんさんぶる"
  },
  {
   "t": "楽園追放 -Faith Conquest-",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "NixzrXh8xy0",
   "fw": "https://fwinc.lnk.to/VOGBGv",
   "id": "febf223b",
   "cq": "日和の高音がすごい？",
   "r": "らくえんついほうふぇいすこんくえすと"
  },
  {
   "t": "The Tempest Night",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "P9avQ3nUalg",
   "fw": "https://fwinc.lnk.to/dCKUFS",
   "id": "f76e3245",
   "r": "ざてんぺすとないと"
  },
  {
   "t": "あんさんぶる体操!!",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "bzuIiCEzELo",
   "fw": "https://fwinc.lnk.to/oJREiZ",
   "id": "d13b52d1",
   "cq": "体操をする？",
   "r": "あんさんぶるたいそう"
  },
  {
   "t": "輝きの中で",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/oJREiZ",
   "id": "e70d35eb",
   "cq": "もっと聴かれるべき？",
   "r": "かがやきのなかで"
  },
  {
   "t": "BIGBANG REFLECTION!!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "RuRZGk6nN6s",
   "fw": "https://fwinc.lnk.to/ewArMc",
   "id": "7e9f7167",
   "cq": "あんスタ！！最初のイベント曲？",
   "r": "びっぐばんりふれくしょん"
  },
  {
   "t": "=EYE=",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "kZtovaaG7bc",
   "fw": "https://fwinc.lnk.to/dTAJvy",
   "id": "a085d1ab",
   "r": "あい"
  },
  {
   "t": "Love it Love it",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Tp4xaG6IPrw",
   "fw": "https://fwinc.lnk.to/WtQi1w",
   "id": "8e415e93",
   "cq": "タイトルがRa*bitsとかかって韻を踏んでいる？",
   "r": "らぶいっとらぶいっと"
  },
  {
   "t": "デートプランA to Z",
   "a": "√AtoZ",
   "y": "shuffle",
   "s": [
    "羽風薫",
    "守沢千秋",
    "逆先夏目",
    "椎名ニキ",
    "天満光"
   ],
   "u": [
    "UNDEAD",
    "流星隊",
    "Switch",
    "Crazy:B",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "xzQOScNCmeE",
   "fw": "https://fwinc.lnk.to/PVFxnZ",
   "id": "3eaeb0f7",
   "r": "でーとぷらんえーとぅぜっと"
  },
  {
   "t": "Eternal Weaving",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "u5LKdihgiLs",
   "fw": "https://fwinc.lnk.to/Ypx6H4",
   "id": "5573a36b",
   "r": "えたーなるうぃーびんぐ"
  },
  {
   "t": "Honeycomb Summer",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "4m-CXEpFbB8",
   "fw": "https://fwinc.lnk.to/KVkeB4",
   "id": "685f4695",
   "r": "はにかむさまー"
  },
  {
   "t": "Stippling",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "yJUn9u5-fgA",
   "fw": "https://fwinc.lnk.to/dTAJvy",
   "id": "186e00c2",
   "r": "すてぃっぷりんぐ"
  },
  {
   "t": "Secret of Metropolis",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Tcko06hrylU",
   "fw": "https://fwinc.lnk.to/dTAJvy",
   "id": "36974f7d",
   "r": "しーくれっとおぶめとろぽりす"
  },
  {
   "t": "Living on the edge",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "8Oq0DkU-_PM",
   "fw": "https://fwinc.lnk.to/7Y3VRJ",
   "id": "57c42222",
   "r": "りびんぐおんじえっじ"
  },
  {
   "t": "Nightless World",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "lmcwm77SmCg",
   "fw": "https://fwinc.lnk.to/0zUXMs",
   "id": "f1af27f8",
   "r": "ないとれすわーるど"
  },
  {
   "t": "PARANOIA STREET",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Sjon4P4_i2I",
   "fw": "https://fwinc.lnk.to/KVkeB4",
   "id": "1eb37066",
   "cq": "メンバー紹介パートがある？",
   "r": "ぱらのいあすとりーと"
  },
  {
   "t": "Distorted Heart",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "MPj62Jc-ymc",
   "fw": "https://fwinc.lnk.to/7Y3VRJ",
   "id": "5e63d809",
   "r": "でぃすとーでっどはーと"
  },
  {
   "t": "Midnight Butlers",
   "a": "XXVeil",
   "y": "shuffle",
   "s": [
    "瀬名泉",
    "遊木真",
    "仁兎なずな",
    "HiMERU",
    "神崎颯馬"
   ],
   "u": [
    "Knights",
    "Trickstar",
    "Ra*bits",
    "Crazy:B",
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "uieiY13-ykA",
   "fw": "https://fwinc.lnk.to/PVFxnZ",
   "id": "c102c7bf",
   "r": "みっどないとばとらーず"
  },
  {
   "t": "Sweet Sweet White Song",
   "a": "Branco",
   "y": "shuffle",
   "s": [
    "姫宮桃李",
    "白鳥藍良",
    "春川宙",
    "紫之創"
   ],
   "u": [
    "fine",
    "ALKALOID",
    "Switch",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "0igFnT8mbEo",
   "fw": "https://fwinc.lnk.to/PVFxnZ",
   "id": "fc835f4c",
   "cq": "英智がこのMVを繰り返し見ている？",
   "r": "すいーとすいーとほわいとそんぐ"
  },
  {
   "t": "彗星HALATION",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "5yXAi6lbvIs",
   "fw": "https://fwinc.lnk.to/chp5dH",
   "id": "ac0125e5",
   "cq": "MVで怪獣が出てくる？",
   "r": "すいせいはれーしょん"
  },
  {
   "t": "Fighting Dreamer",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Szbcg9FzXeY",
   "fw": "https://fwinc.lnk.to/hZWVeH",
   "id": "77625ef3",
   "r": "ふぁいてぃんぐどりーまー"
  },
  {
   "t": "紅月いろは唄",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "KzXJ3qDSryY",
   "fw": "https://fwinc.lnk.to/N9Kqhf",
   "id": "9e25aad6",
   "r": "あかつきいろはうた"
  },
  {
   "t": "Little Romance",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "TkU3tEhV6Ys",
   "fw": "https://fwinc.lnk.to/9vHyjZ",
   "id": "5a69bf19",
   "cq": "剣を持って踊る？",
   "r": "りとるろまんす"
  },
  {
   "t": "オモイノカケラ",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Evw3xsIEjCo",
   "fw": "https://fwinc.lnk.to/cFNCiq",
   "id": "8ab8b28e",
   "cq": "泣ける？",
   "r": "おもいのかけら"
  },
  {
   "t": "恋はプリマヴェーラ！",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "-S_-dkWWqGs",
   "fw": "https://fwinc.lnk.to/nVyUJL",
   "id": "91ae22cd",
   "r": "こいはぷりまヴぇーら"
  },
  {
   "t": "Never-ending Stage!!!!",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "G4U9YspbuG0",
   "fw": "https://fwinc.lnk.to/nVyUJL",
   "id": "f547301f",
   "cq": "名前をコーレスする？",
   "r": "ねヴぁーえんでぃんぐすてーじ"
  },
  {
   "t": "Majestic Magic",
   "a": "Switch × Eden",
   "y": "collab",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Switch",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "rah_1V44P-M",
   "fw": "https://fwinc.lnk.to/89R5rM",
   "id": "1c5cf0fe",
   "cq": "MVでドローンが飛ぶ？",
   "r": "まじぇすてぃっくまじっく"
  },
  {
   "t": "FUSIONIC STARS!!",
   "a": "ESオールスターズ",
   "y": "es",
   "s": "ALL",
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "IRuzoIpPUo0",
   "fw": "https://fwinc.lnk.to/3DXe9z",
   "id": "097bc0f5",
   "cq": "ユニット毎のアレンジが存在する？",
   "r": "ふゅーじょにっくすたーず"
  },
  {
   "t": "エンドレスヴィーデ",
   "a": "フラタニティ",
   "y": "shuffle",
   "s": [
    "氷鷹北斗",
    "天城燐音",
    "斎宮宗",
    "朔間零",
    "朱桜司"
   ],
   "u": [
    "Trickstar",
    "Crazy:B",
    "Valkyrie",
    "UNDEAD",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ym-y7CR1gOg",
   "fw": "https://fwinc.lnk.to/3DXe9z",
   "id": "85da9439",
   "cq": "ロボットで戦う？",
   "r": "えんどれすヴぃーで"
  },
  {
   "t": "FALLIN’ LOVE=IT’S WONDERLAND",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "CSPOLJUrEH4",
   "fw": "https://fwinc.lnk.to/SzKfVJ",
   "id": "78f51c37",
   "r": "ふぉーりんらびっついっつわんだーらんど"
  },
  {
   "t": "うさぎの森の音楽会",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "dpHW-0F72AA",
   "fw": "https://fwinc.lnk.to/SzKfVJ",
   "id": "b6f25fc9",
   "cq": "この曲の収録で楽器が燃えた？",
   "r": "うさぎのもりのおんがくかい"
  },
  {
   "t": "指先のアリアドネ",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "FhwWHNZ-u2k",
   "fw": "https://fwinc.lnk.to/sVRX3z",
   "id": "378dec95",
   "r": "ゆびさきのありあどね"
  },
  {
   "t": "Noisy:Beep",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "saui0zjDqco",
   "fw": "https://fwinc.lnk.to/sVRX3z",
   "id": "983dc408",
   "r": "のいじーびーぷ"
  },
  {
   "t": "ポケットに宇宙",
   "a": "Ra*bits × Double Face",
   "y": "collab",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "Ra*bits",
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "fcIWFMFJIjk",
   "fw": "https://fwinc.lnk.to/c8sKtv",
   "id": "08adc75d",
   "cq": "ベレー帽が可愛い？",
   "r": "ぽけっとにうちゅう"
  },
  {
   "t": "Mystic Fragrance",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "kmBXpUjMR1A",
   "fw": "https://fwinc.lnk.to/KJkMo6",
   "id": "cce84f81",
   "cq": "あんスタチャンネル（notハピエレチャンネル）で初めて1000万再生を超えたMV？",
   "r": "みすてぃっくふれぐらんす"
  },
  {
   "t": "Castle of my Heart",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "MHNjuRCRxK8",
   "fw": "https://fwinc.lnk.to/KJkMo6",
   "id": "ba299b51",
   "cq": "冒頭の司の英語が印象的？",
   "r": "きゃっするおぶまいはーと"
  },
  {
   "t": "Artistic Partisan",
   "a": "ALKALOID × Valkyrie",
   "y": "collab",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "ALKALOID",
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "mg7pQL0SOEg",
   "fw": "https://fwinc.lnk.to/SK0tgS",
   "id": "5b2c2f98",
   "cq": "槍を持って踊る？",
   "r": "あーてぃすてぃっくぱるちざん"
  },
  {
   "t": "Aisle, be with you",
   "a": "Ring.A.Bell",
   "y": "shuffle",
   "s": [
    "高峯翠",
    "衣更真緒",
    "蓮巳敬人",
    "月永レオ",
    "天祥院英智"
   ],
   "u": [
    "流星隊",
    "Trickstar",
    "紅月",
    "Knights",
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ISLUkpKUCGg",
   "fw": "https://fwinc.lnk.to/XvY1U7",
   "id": "9a0da1d3",
   "r": "あいるびーうぃずゆー"
  },
  {
   "t": "ムーンライトディスコ",
   "a": "月都スペクタクル",
   "y": "shuffle",
   "s": [
    "巴日和",
    "風早巽",
    "氷鷹北斗",
    "深海奏汰",
    "鳴上嵐"
   ],
   "u": [
    "Eden",
    "ALKALOID",
    "Trickstar",
    "流星隊",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ZLCQSpCJLyk",
   "fw": "https://fwinc.lnk.to/XvY1U7",
   "id": "88c5bec8",
   "r": "むーんらいとでぃすこ"
  },
  {
   "t": "Crossing×Heart",
   "a": "Trickstar × fine",
   "y": "collab",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "Trickstar",
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "fwY6A_MmNlQ",
   "fw": "https://fwinc.lnk.to/Cj1NJp",
   "id": "393ca730",
   "cq": "MVの気球が印象的？",
   "r": "くろっしんぐはーと"
  },
  {
   "t": "PERFECTLY-IMPERFECT",
   "a": "UNDEAD × 紅月",
   "y": "collab",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "UNDEAD",
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "nE4lFyA1h1o",
   "fw": "https://fwinc.lnk.to/VTOAhQ",
   "id": "bc0ea282",
   "cq": "草野華余子の提供曲？",
   "r": "ぱーふぇくとりーいんぱーふぇくと"
  },
  {
   "t": "EXCEED",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "slqYcVx-b0I",
   "fw": "https://fwinc.lnk.to/KJkMo6",
   "id": "4207f6cd",
   "cq": "ジュンのソロダンスがかっこいい？",
   "r": "えくしーど"
  },
  {
   "t": "月光奇譚",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "oix9P668RgU",
   "fw": "https://fwinc.lnk.to/HZjUs5",
   "id": "5fb62988",
   "cq": "MVで敬人が眼鏡を外している？",
   "r": "げっこうきたん"
  },
  {
   "t": "夜空、然りとて鵲は",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HPy9c-Jsoug",
   "fw": "https://fwinc.lnk.to/HZjUs5",
   "id": "e83a3979",
   "cq": "「鵲」の読みをこの楽曲で覚えた？",
   "r": "よぞらさりとてかささぎは"
  },
  {
   "t": "FORBIDDEN RAIN",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "OlLEOBu3niI",
   "fw": "https://fwinc.lnk.to/ylVTSu",
   "id": "f4485766",
   "r": "ふぉーびどぅんれいん"
  },
  {
   "t": "Savage Love Affair",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "V9dQt8MCtVo",
   "fw": "https://fwinc.lnk.to/ylVTSu",
   "id": "9fe4abef",
   "r": "さべーじらぶあふぇあ"
  },
  {
   "t": "青春Emergency",
   "a": "流星隊 × Knights",
   "y": "collab",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "流星隊",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "pll-zpgqmns",
   "fw": "https://fwinc.lnk.to/sDGhR6",
   "id": "d8b05035",
   "cq": "10人で歌う？",
   "r": "せいしゅんえまーじぇんしー"
  },
  {
   "t": "LEMON SQUASH CHEERS!",
   "a": "Crazy:B × 2wink",
   "y": "collab",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "Crazy:B",
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "rghD8RwfhGk",
   "fw": "https://fwinc.lnk.to/ijRncS",
   "id": "1175eeb6",
   "cq": "乾杯に使うのはレモンスカッシュ？",
   "r": "れもんすかっしゅちあーず"
  },
  {
   "t": "熱血☆流星忍法帖",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "WR3I0YhUsLU",
   "fw": "https://nex-tone.link/sWETPDT0wV",
   "id": "04b23bd9",
   "cq": "忍者をテーマにした楽曲？",
   "r": "ねっけつりゅうせいにんぽうちょう"
  },
  {
   "t": "Heart Heat Beat",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "2Wzc_xVC6Gw",
   "fw": "https://nex-tone.link/sWETPDT0wV",
   "id": "f50b4b42",
   "cq": "心臓の鼓動がテーマ？",
   "r": "はーとひーとびーと"
  },
  {
   "t": "Noir Neige",
   "a": "La Mort",
   "y": "shuffle",
   "s": [
    "朔間凛月",
    "朔間零",
    "礼瀬マヨイ",
    "桜河こはく",
    "乱凪砂"
   ],
   "u": [
    "Knights",
    "UNDEAD",
    "ALKALOID",
    "Crazy:B",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "SbbFk-rd1ic",
   "fw": "https://fwinc.lnk.to/XvY1U7",
   "id": "0cf7c2f4",
   "cq": "朔間兄弟が歌っている？",
   "r": "のわーるねーじゅ"
  },
  {
   "t": "Deep Eclipse",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ZhnrSUznud0",
   "fw": "https://fwinc.lnk.to/bvUUXC",
   "id": "dc3fe4a4",
   "cq": "SS決勝をテーマにした楽曲？",
   "r": "でぃーぷえくりぷす"
  },
  {
   "t": "Feathers of Ark",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "tWQwrmupwxo",
   "fw": "https://fwinc.lnk.to/bvUUXC",
   "id": "85d8dbb5",
   "cq": "SS決勝をテーマにした楽曲？",
   "r": "ふぇざーずおぶあーく"
  },
  {
   "t": "Finder Girl",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "7pecvyefTuQ",
   "fw": "https://fwinc.lnk.to/nJolNc",
   "id": "6d6856f5",
   "r": "ふぁいんだーがーる"
  },
  {
   "t": "Unstoppable Love!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "4Rpv8JtN8BU",
   "fw": "https://fwinc.lnk.to/nJolNc",
   "id": "c6acad43",
   "r": "あんすとっぱぶるらぶ"
  },
  {
   "t": "Believe 4 leaves",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "amQWzsFo-7I",
   "fw": "https://fwinc.lnk.to/5AY7bC",
   "id": "b4c8cb4a",
   "r": "びりーぶふぉーりーぶす"
  },
  {
   "t": "Hysteric Humanoid",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "1ZbKh_sp5To",
   "fw": "https://fwinc.lnk.to/5AY7bC",
   "id": "c7e9c2f2",
   "r": "ひすてりっくひゅーまのいど"
  },
  {
   "t": "Swee2wink Love Letter",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "vfl6pSog0uE",
   "fw": "https://fwinc.lnk.to/JYd8Nl",
   "id": "a198bba0",
   "r": "すうぃーとぅいんくらぶれたー"
  },
  {
   "t": "POLYPHONIC WORLD",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "NtZfF257mAI",
   "fw": "https://fwinc.lnk.to/JYd8Nl",
   "id": "ebd3cb0c",
   "r": "ぽりふぉにっくわーるど"
  },
  {
   "t": "Brilliant Smile",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "uGEAwqp5mtw",
   "fw": "https://fwinc.lnk.to/nq0l2x",
   "id": "7d68b93a",
   "r": "ぶりりあんとすまいる"
  },
  {
   "t": "A little bit UP!!",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "XwbZt1kUrCY",
   "fw": "https://fwinc.lnk.to/nq0l2x",
   "id": "d7cca196",
   "r": "ありとるびっとあっぷ"
  },
  {
   "t": "Life is so Dramatic!!",
   "a": "SCREEN10",
   "y": "shuffle",
   "s": [
    "礼瀬マヨイ",
    "桜河こはく",
    "朔間凛月",
    "朔間零",
    "乱凪砂",
    "遊木真",
    "衣更真緒",
    "瀬名泉",
    "葵ひなた",
    "白鳥藍良"
   ],
   "u": [
    "ALKALOID",
    "Crazy:B",
    "Knights",
    "UNDEAD",
    "Eden",
    "Trickstar",
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "qfrKTzTg9y8",
   "id": "c914f150",
   "cq": "映画のEDテーマ曲？",
   "r": "らいふいずそーどらまてぃっく"
  },
  {
   "t": "Acanthe",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "JYScoqpeVDI",
   "fw": "https://fwinc.lnk.to/uGqQs7",
   "id": "2bf5c7de",
   "cq": "最後のロングトーンが美しい？",
   "r": "あこんとぅ"
  },
  {
   "t": "麗しのナイチンゲール",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "O0E4POxKN_s",
   "fw": "https://fwinc.lnk.to/uGqQs7",
   "id": "c1ebfde3",
   "cq": "力強い歌声が印象的？",
   "r": "うるわしのないちんげーる"
  },
  {
   "t": "No name yet",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "r_sHoP_hv5Y",
   "fw": "https://fwinc.lnk.to/633pMO",
   "id": "ed104813",
   "r": "のーねーむいぇっと"
  },
  {
   "t": "Sleeper Mystery Train",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/633pMO",
   "id": "4b7ebc06",
   "r": "すりーぱーみすてりーとれいん"
  },
  {
   "t": "パラダイム・リバーシ!",
   "a": "Puffy☆Bunny",
   "y": "shuffle",
   "s": [
    "日々樹渉",
    "葵ひなた",
    "天城一彩",
    "仙石忍",
    "影片みか"
   ],
   "u": [
    "fine",
    "2wink",
    "ALKALOID",
    "流星隊",
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "0xisMnl91VM",
   "fw": "https://fwinc.lnk.to/KkcsV3",
   "id": "0c57b230",
   "cq": "MVでタマゴを大砲として扱う？",
   "r": "ぱらだいむりばーし"
  },
  {
   "t": "Surprising Thanks!!",
   "a": "ESオールスターズ",
   "y": "es",
   "s": "ALL",
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "yXNrOslbpIM",
   "fw": "https://nex-tone.link/zdc4cg52m2",
   "id": "88be3791",
   "cq": "MVで衣装替えがある？",
   "r": "さぷらいじんぐさんくす"
  },
  {
   "t": "Daydream×Reality",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "y8fsjS-5fNM",
   "fw": "https://fwinc.lnk.to/UGTbvm",
   "id": "b8cc064a",
   "r": "でいどりーむりありてぃ"
  },
  {
   "t": "Sustain Memories",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "kdkD98uA4es",
   "fw": "https://fwinc.lnk.to/1CUBrc",
   "id": "0f68a6d7",
   "cq": "白い衣装が印象的？",
   "r": "さすていんめもりーず"
  },
  {
   "t": "夏鳥の詩 -サマーバード-",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "23zozrVw7TQ",
   "fw": "https://fwinc.lnk.to/y6oUen",
   "id": "1e35c39e",
   "cq": "三光鳥がテーマ？",
   "r": "なつどりのうたさまーばーど"
  },
  {
   "t": "Romancing Cruise",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "G2fHypmzJFY",
   "fw": "https://fwinc.lnk.to/l8KUOG",
   "id": "ef9e4176",
   "r": "ろまんしんぐくるーず"
  },
  {
   "t": "Coruscate Breeze",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "yxTrUK27acA",
   "fw": "https://fwinc.lnk.to/uLfmcH",
   "id": "4d026ffc",
   "r": "こーすけいとぶりーず"
  },
  {
   "t": "FIST OF SOUL",
   "a": "舞闘会",
   "y": "shuffle",
   "s": [
    "鬼龍紅郎",
    "三毛縞斑",
    "南雲鉄虎",
    "乙狩アドニス",
    "漣ジュン"
   ],
   "u": [
    "紅月",
    "MaM",
    "流星隊",
    "UNDEAD",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "KPD2savV7_s",
   "fw": "https://fwinc.lnk.to/KkcsV3",
   "id": "60a23589",
   "cq": "MVで踊らない？",
   "r": "ふぃすとおぶそうる"
  },
  {
   "t": "VERMILION",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "ORqct4DZmNI",
   "fw": "https://fwinc.lnk.to/jSHUBZ",
   "id": "adf5c54d",
   "r": "ばーみりおん"
  },
  {
   "t": "Ghostic Treat House",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "R9Dh9RzgmR0",
   "fw": "https://fwinc.lnk.to/ngk2el",
   "id": "a43eb9c1",
   "r": "ごーすてぃっくとりーとはうす"
  },
  {
   "t": "Helter-Spider",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "9MBtz70jQdc",
   "fw": "https://fwinc.lnk.to/1lHoHN",
   "id": "fe7c9027",
   "r": "へるたーすぱいだー"
  },
  {
   "t": "Heart aid Cafeteria",
   "a": "BLEND+",
   "y": "shuffle",
   "s": [
    "青葉つむぎ",
    "斎宮宗",
    "大神晃牙",
    "朱桜司",
    "葵ゆうた"
   ],
   "u": [
    "Switch",
    "Valkyrie",
    "UNDEAD",
    "Knights",
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "eYpX8ghftpc",
   "fw": "https://fwinc.lnk.to/KkcsV3",
   "id": "3025b2fc",
   "r": "はーとえいどかふぇてりあ"
  },
  {
   "t": "Have you been naughty or nice?",
   "a": "Flambé！",
   "y": "shuffle",
   "s": [
    "天城燐音",
    "真白友也",
    "明星スバル",
    "伏見弓弦",
    "七種茨"
   ],
   "u": [
    "Crazy:B",
    "Ra*bits",
    "Trickstar",
    "fine",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Boxqhhgck0w",
   "fw": "https://fwinc.lnk.to/KkcsV3",
   "id": "0d155908",
   "r": "はぶゆーびーんのーてぃーおあないす"
  },
  {
   "t": "HELLO，NEW YEAR!",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "3IITB6-X1UQ",
   "fw": "https://fwinc.lnk.to/qsFsH4",
   "id": "562f5af7",
   "cq": "MVは歌唱していないキャラも出てくる？",
   "r": "はろーにゅーいやー"
  },
  {
   "t": "ハレノヒSugar Wave",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "DpvdJhjTwmQ",
   "fw": "https://fwinc.lnk.to/MP9IK3",
   "id": "bded79e4",
   "cq": "MVで持っている和傘は22万円？",
   "r": "はれのひしゅがーうぇーぶ"
  },
  {
   "t": "Colors Arise",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "20Jg0tt1pL8",
   "fw": "https://fwinc.lnk.to/3ICtnf",
   "id": "a34bdbb2",
   "cq": "MVで鉄虎以外の４人が捕らわれる？",
   "r": "からーずあらいず"
  },
  {
   "t": "Melting Rouge Soul",
   "a": "Adam",
   "y": "unit",
   "s": [
    "乱凪砂",
    "七種茨"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "iiDo_BWVAnU",
   "fw": "https://fwinc.lnk.to/KkLdCL",
   "id": "8b8f9fcc",
   "r": "めるてぃんぐるーじゅそうる"
  },
  {
   "t": "Ruby Love",
   "a": "Eve",
   "y": "unit",
   "s": [
    "巴日和",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Wdwz2381KDM",
   "fw": "https://fwinc.lnk.to/KkLdCL",
   "id": "ced42f52",
   "r": "るびーらぶ"
  },
  {
   "t": "迷宮電子回廊",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "3KFmyGHm0js",
   "fw": "https://fwinc.lnk.to/3iKt90",
   "id": "d326ea80",
   "r": "めいきゅうでんしかいろう"
  },
  {
   "t": "Turbulent Storm",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "8zgzVLVIAUU",
   "fw": "https://fwinc.lnk.to/AwwH9g",
   "id": "3ae5ab13",
   "r": "たーびゅれんとすとーむ"
  },
  {
   "t": "あんさんぶるトレーニング",
   "a": "STAR TRAINER",
   "y": "shuffle",
   "s": [
    "七種茨",
    "姫宮桃李",
    "瀬名泉",
    "乙狩アドニス",
    "天満光"
   ],
   "u": [
    "Eden",
    "fine",
    "Knights",
    "UNDEAD",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "QFjIS8yokEI",
   "fw": "https://fwinc.lnk.to/NGaJqH",
   "id": "1d0083e8",
   "cq": "これをこなせば筋肉がつく？",
   "r": "あんさんぶるとれーにんぐ"
  },
  {
   "t": "Twilight Pentagram",
   "a": "オルタード",
   "y": "shuffle",
   "s": [
    "朔間零",
    "深海奏汰",
    "斎宮宗",
    "日々樹渉",
    "逆先夏目"
   ],
   "u": [
    "UNDEAD",
    "流星隊",
    "Valkyrie",
    "fine",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "jATxwzlxbDM",
   "fw": "https://fwinc.lnk.to/zbbP0Z",
   "id": "6f834e64",
   "r": "とわいらいとぺんたぐらむ"
  },
  {
   "t": "Dawning Angels",
   "a": "fine-O",
   "y": "shuffle",
   "s": [
    "天祥院英智",
    "青葉つむぎ",
    "乱凪砂",
    "巴日和"
   ],
   "u": [
    "fine",
    "Switch",
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "LX4my-9uCiM",
   "fw": "https://fwinc.lnk.to/zbbP0Z",
   "id": "50c5d929",
   "cq": "新世界の夜明けを歌う？",
   "r": "どーにんぐえんじぇるす"
  },
  {
   "t": "One with One",
   "a": "ESオールスターズ",
   "y": "es",
   "s": "ALL",
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "xJd6aFNqE5k",
   "fw": "https://fwinc.lnk.to/NGaJqH",
   "id": "6ecf16a4",
   "cq": "SPPで特別なファンサが見れる？",
   "r": "わんうぃずわん"
  },
  {
   "t": "Or the Beautiful Golden Drop",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "du-ApKj7kN4",
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "d7b80014",
   "r": "おあざびゅーてぃふるごーるでんどろっぷ"
  },
  {
   "t": "Crazy Anthem",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "T0BWw6_2Hcc",
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "072dbac9",
   "cq": "MVで燐音が車を運転する？",
   "r": "くれいじーあんせむ"
  },
  {
   "t": "パラレルメイズ",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "nK7VPUFgpr8",
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "0895effe",
   "cq": "MVに出てくるぬいぐるみが可愛い？",
   "r": "ぱられるめいず"
  },
  {
   "t": "RELAX PARADISE",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "nwJ7qtWlNgM",
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "32131927",
   "cq": "MVに南国トロっぴ～ずが出てくる？",
   "r": "りらっくすぱらだいす"
  },
  {
   "t": "NA NA NA SUMMER NIGHT BeeAT",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "g4yPBJUYppE",
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "e5debec4",
   "cq": "ORANGE RANGEのメンバーの提供曲？",
   "r": "なななさまーないとびーと"
  },
  {
   "t": "Bye-Bye Buddy",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "H-IQa6pv668",
   "fw": "https://fwinc.lnk.to/trip-doubleface",
   "id": "f24a8a7b",
   "cq": "MVでこはくが斑を蹴る？",
   "r": "ばいばいばでぃ"
  },
  {
   "t": "Dreaming Ocean",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HkEhioVU9Aw",
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "e202214a",
   "cq": "MVで578匹の魚と1匹のクラゲが出てくる？",
   "r": "どりーみんぐおーしゃん"
  },
  {
   "t": "ヒカリスペクトル",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "YbQS1gKqxek",
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "a3af9182",
   "cq": "aio（大塚愛）の提供曲？",
   "r": "ひかりすぺくとる"
  },
  {
   "t": "Angelic Grace",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "7wlWNStt_Hk",
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "51f45683",
   "cq": "神前 暁の提供曲？",
   "r": "えんじぇりっくぐれいす"
  },
  {
   "t": "Crystal Pleasure",
   "a": "天祥院英智",
   "y": "solo",
   "s": [
    "天祥院英智"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "cdde59b4",
   "r": "くりすたるぷれじゃー"
  },
  {
   "t": "Wandering Clown",
   "a": "日々樹渉",
   "y": "solo",
   "s": [
    "日々樹渉"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "7900ef2b",
   "r": "わんだりんぐくらうん"
  },
  {
   "t": "Treasure Memories",
   "a": "姫宮桃李",
   "y": "solo",
   "s": [
    "姫宮桃李"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "b1ab38f6",
   "r": "とれじゃーめもりーず"
  },
  {
   "t": "Welcome back, dear moment",
   "a": "伏見弓弦",
   "y": "solo",
   "s": [
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-fine",
   "id": "0237feb1",
   "r": "うぇるかむばっくでぃあもーめんと"
  },
  {
   "t": "ネビュラ",
   "a": "Double Face",
   "y": "unit",
   "s": [
    "三毛縞斑",
    "桜河こはく"
   ],
   "u": [
    "MaM",
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "32A_g_l6mxM",
   "fw": "https://fwinc.lnk.to/trip-doubleface",
   "id": "691d30f6",
   "cq": "MUCCのメンバーの提供曲？",
   "r": "ねびゅら"
  },
  {
   "t": "ハンズクラフト",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "xKIMM6QFqpk",
   "fw": "https://fwinc.lnk.to/633pMO",
   "id": "259dfb22",
   "r": "はんずくらふと"
  },
  {
   "t": "CROSS SHINE",
   "a": "三毛縞斑",
   "y": "solo",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-doubleface",
   "id": "2e5a2bc0",
   "r": "くろすしゃいん"
  },
  {
   "t": "Centre of the theatre",
   "a": "真白友也",
   "y": "solo",
   "s": [
    "真白友也"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "0ffcbb37",
   "r": "せんたーおぶざしあたー"
  },
  {
   "t": "Hopping on the music notes!",
   "a": "仁兎なずな",
   "y": "solo",
   "s": [
    "仁兎なずな"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "6d63cff5",
   "r": "ほっぴんぐおんざみゅーじっくのーつ"
  },
  {
   "t": "SUPER SPACE STAR☆",
   "a": "天満光",
   "y": "solo",
   "s": [
    "天満光"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "97702306",
   "r": "すーぱーすぺーすすたー"
  },
  {
   "t": "ボクスケッチ",
   "a": "紫之創",
   "y": "solo",
   "s": [
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-rabits",
   "id": "e3804bc0",
   "r": "ぼくすけっち"
  },
  {
   "t": "Thrill Addict",
   "a": "天城燐音",
   "y": "solo",
   "s": [
    "天城燐音"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "7d7db714",
   "r": "すりるあでぃくと"
  },
  {
   "t": "視線Hold me tight",
   "a": "HiMERU",
   "y": "solo",
   "s": [
    "HiMERU"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "bc9c77b5",
   "r": "しせんほーるどみーたいと"
  },
  {
   "t": "Petal's Resolution",
   "a": "桜河こはく",
   "y": "solo",
   "s": [
    "桜河こはく"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "ffc7d65b",
   "r": "ぺたるずれぞりゅーしょん"
  },
  {
   "t": "Yummy・Tummy・LOVE!!",
   "a": "椎名ニキ",
   "y": "solo",
   "s": [
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://nex-tone.link/a3jg8b89wi",
   "id": "cd7cb2e2",
   "r": "やみーたみーらぶ"
  },
  {
   "t": "祝福のLibrary",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "_osG9GauBqg",
   "fw": "https://fwinc.lnk.to/trip-valkyrie",
   "id": "b8cb04a9",
   "cq": "志方あきこの提供曲？",
   "r": "しゅくふくのらいぶらりー"
  },
  {
   "t": "Le temps des fleurs",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "0xdUNS5_JF4",
   "fw": "https://fwinc.lnk.to/trip-valkyrie",
   "id": "3e3b32c2",
   "r": "るたんでふるーる"
  },
  {
   "t": "Amor Vincit Omnia",
   "a": "斎宮宗",
   "y": "solo",
   "s": [
    "斎宮宗"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-valkyrie",
   "id": "1dbb8777",
   "r": "あもるびんちっとおむにあ"
  },
  {
   "t": "夢見るアーキテクチャ",
   "a": "影片みか",
   "y": "solo",
   "s": [
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-valkyrie",
   "id": "f950d35e",
   "r": "ゆめみるあーきてくちゃ"
  },
  {
   "t": "トゥウィンクル空中戦",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "NkwWYoDMDJU",
   "fw": "https://fwinc.lnk.to/trip-2wink",
   "id": "0f2597ca",
   "cq": "ナユタン星人の提供曲？",
   "r": "とぅうぃんくるくうちゅうせん"
  },
  {
   "t": "Love×me⇄monsteR",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "z6aRRd_3X7w",
   "fw": "https://fwinc.lnk.to/trip-2wink",
   "id": "d0426f27",
   "r": "らぶみーもんすたー"
  },
  {
   "t": "GO-AHEAD SIGNAL",
   "a": "葵ひなた",
   "y": "solo",
   "s": [
    "葵ひなた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-2wink",
   "id": "d6d19254",
   "r": "ごーあへっどしぐなる"
  },
  {
   "t": "A WAY OF LIGHT",
   "a": "葵ゆうた",
   "y": "solo",
   "s": [
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-2wink",
   "id": "cffb026a",
   "r": "あうぇいおぶらいと"
  },
  {
   "t": "Black Out See Saw",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "xgX8He5yOuQ",
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "1838cb31",
   "cq": "凛として時雨のメンバーの提供曲？",
   "r": "ぶらっくあうとしーそー"
  },
  {
   "t": "UNDYING HOLY LOVE",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "VYid9qHqVdE",
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "12608839",
   "r": "あんだいんぐほーりーらぶ"
  },
  {
   "t": "SOLID SOUL",
   "a": "天城一彩",
   "y": "solo",
   "s": [
    "天城一彩"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "ec31eb2f",
   "r": "そりっどそうる"
  },
  {
   "t": "I LOVE “LOVE”♡",
   "a": "白鳥藍良",
   "y": "solo",
   "s": [
    "白鳥藍良"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "45ef565a",
   "r": "あいらぶらぶ"
  },
  {
   "t": "Raise the Velvet",
   "a": "礼瀬マヨイ",
   "y": "solo",
   "s": [
    "礼瀬マヨイ"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "516f0bca",
   "r": "れいずざべるべっと"
  },
  {
   "t": "Starlight of Faith",
   "a": "風早巽",
   "y": "solo",
   "s": [
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-alkaloid",
   "id": "e4f3ffe7",
   "r": "すたーらいとおぶふぇいす"
  },
  {
   "t": "罪の底",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Lza51wD4Fms",
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "f69b4e71",
   "cq": "シドのメンバーが提供した楽曲？",
   "r": "つみのそこ"
  },
  {
   "t": "Resurrection of Soul",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "GjNjMP5xqVM",
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "e3147213",
   "cq": "Melody in the Darkを超える楽曲として制作された？",
   "r": "れざれくしょんおぶそうる"
  },
  {
   "t": "Fiery Scream",
   "a": "朔間零",
   "y": "solo",
   "s": [
    "朔間零"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "73d0168f",
   "r": "ふぁいありーすくりーむ"
  },
  {
   "t": "SURF ON SMILE",
   "a": "羽風薫",
   "y": "solo",
   "s": [
    "羽風薫"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "f1c809a7",
   "r": "さーふおんすまいる"
  },
  {
   "t": "ENGRAVE LIVES",
   "a": "大神晃牙",
   "y": "solo",
   "s": [
    "大神晃牙"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "2d9c17a1",
   "r": "えんぐれいぶらいぶ"
  },
  {
   "t": "BURNING BODY",
   "a": "乙狩アドニス",
   "y": "solo",
   "s": [
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-undead",
   "id": "b58b21b1",
   "r": "ばーにんぐぼでぃ"
  },
  {
   "t": "絲",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "GcyhRIXHWZU",
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "882ad273",
   "cq": "和楽器バンドのメンバーの提供曲？",
   "r": "いと"
  },
  {
   "t": "金色千夜夢舞台",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "ince3t4_5jw",
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "8f33d46e",
   "r": "こんじきせんやゆめぶたい"
  },
  {
   "t": "ROCK ROAR",
   "a": "デッドマンズ",
   "y": "shuffle",
   "s": [
    "朔間零",
    "蓮巳敬人",
    "大神晃牙",
    "鬼龍紅郎"
   ],
   "u": [
    "UNDEAD",
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "5p3uq7xV8Ws",
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "9bf45f2f",
   "r": "ろっくろあー"
  },
  {
   "t": "Unpredictable Reincarnation",
   "a": "蓮巳敬人",
   "y": "solo",
   "s": [
    "蓮巳敬人"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "a0a7b551",
   "r": "あんぷれでぃくたぶるりいんかーねーしょん"
  },
  {
   "t": "紅返礼歌",
   "a": "鬼龍紅郎",
   "y": "solo",
   "s": [
    "鬼龍紅郎"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "5cc96214",
   "r": "くれないへんれいか"
  },
  {
   "t": "誠心決風録",
   "a": "神崎颯馬",
   "y": "solo",
   "s": [
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-akatsuki",
   "id": "cff3a2c1",
   "r": "せいしんけっぷうろく"
  },
  {
   "t": "幸せの歌",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "5Mue1Vx1ns4",
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "cc43d05b",
   "cq": "HoneyWorksの提供曲？",
   "r": "しあわせのうた"
  },
  {
   "t": "Romantic Xday!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "-V8OKBM7anY",
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "980cb937",
   "r": "ろまんてぃっくえっくすでい"
  },
  {
   "t": "君と未明に、",
   "a": "氷鷹北斗",
   "y": "solo",
   "s": [
    "氷鷹北斗"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "03cc0431",
   "r": "きみとみめいに"
  },
  {
   "t": "EverySing For You",
   "a": "明星スバル",
   "y": "solo",
   "s": [
    "明星スバル"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "18ea5962",
   "r": "えぶりしんぐふぉーゆー"
  },
  {
   "t": "Glasses Hopper!!",
   "a": "遊木真",
   "y": "solo",
   "s": [
    "遊木真"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "84459cdf",
   "r": "ぐっらっしーずほっぱー"
  },
  {
   "t": "トキメキシェア",
   "a": "衣更真緒",
   "y": "solo",
   "s": [
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-trickstar",
   "id": "145e5023",
   "r": "ときめきしぇあ"
  },
  {
   "t": "NEW DAYBREAK",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "LtvUxVxEqPU",
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "cbcbf36c",
   "cq": "影山 ヒロノブの提供曲？",
   "r": "にゅーでいぶれいく"
  },
  {
   "t": "僕らのステラ",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "USpJ_6dGGTg",
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "0961332d",
   "r": "ぼくらのすてら"
  },
  {
   "t": "運命パワーエネルギー！",
   "a": "南雲鉄虎",
   "y": "solo",
   "s": [
    "南雲鉄虎"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "07850098",
   "r": "うんめいぱわーえねるぎー"
  },
  {
   "t": "Green to the sky",
   "a": "高峯翠",
   "y": "solo",
   "s": [
    "高峯翠"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "ae4b276c",
   "r": "ぐりーんとぅざすかい"
  },
  {
   "t": "清正同道応援歌！",
   "a": "仙石忍",
   "y": "solo",
   "s": [
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "337e5531",
   "r": "せいせいどうどうおうえんか"
  },
  {
   "t": "心でぴったり愛になる",
   "a": "守沢千秋",
   "y": "solo",
   "s": [
    "守沢千秋"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "be922c12",
   "r": "こころでぴったりあいになる"
  },
  {
   "t": "はっぴぃ・どろっぷす",
   "a": "深海奏汰",
   "y": "solo",
   "s": [
    "深海奏汰"
   ],
   "u": [
    "流星隊"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-ryuseitai",
   "id": "8301a3a2",
   "r": "はっぴぃどろっぷす"
  },
  {
   "t": "Seven Days “Prismagic”",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "1eGGUIREUqo",
   "fw": "https://fwinc.lnk.to/trip-switch",
   "id": "e24aee28",
   "cq": "八木沼 悟志の提供曲？",
   "r": "せぶんでいずぷりずまじっく"
  },
  {
   "t": "Chocola-Tic After School",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "zO39g9-Yav8",
   "fw": "https://fwinc.lnk.to/trip-switch",
   "id": "375e4b06",
   "r": "しょこらてぃっくあふたーすくーる"
  },
  {
   "t": "What A Kind Echo U Pass",
   "a": "逆先夏目",
   "y": "solo",
   "s": [
    "逆先夏目"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-switch",
   "id": "88134cd7",
   "r": "ほわっとあかいんどえこーゆーぱす"
  },
  {
   "t": "キミを元気にする魔法",
   "a": "春川宙",
   "y": "solo",
   "s": [
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-switch",
   "id": "c6380a07",
   "r": "きみをげんきにするまほう"
  },
  {
   "t": "微睡み銀河",
   "a": "青葉つむぎ",
   "y": "solo",
   "s": [
    "青葉つむぎ"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-switch",
   "id": "763f00d3",
   "r": "まどろみぎんが"
  },
  {
   "t": "KEEP OUT",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Is7ehYtWpPo",
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "343a0054",
   "cq": "Reolの提供曲？",
   "r": "きーぷあうと"
  },
  {
   "t": "Absolute Perfection",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "1pu8_P6QA3g",
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "89a068a9",
   "r": "あぶそりゅーとぱーふぇくしょん"
  },
  {
   "t": "We're all alone",
   "a": "乱凪砂",
   "y": "solo",
   "s": [
    "乱凪砂"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "fd4eadb9",
   "r": "うぃあーおーるあろーん"
  },
  {
   "t": "Accept My Love",
   "a": "巴日和",
   "y": "solo",
   "s": [
    "巴日和"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "7d09190c",
   "r": "あくせぷとまいらぶ"
  },
  {
   "t": "Salute Desire",
   "a": "七種茨",
   "y": "solo",
   "s": [
    "七種茨"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "34d2a0b8",
   "r": "さるーとでざいあ"
  },
  {
   "t": "Unlock the Soul",
   "a": "漣ジュン",
   "y": "solo",
   "s": [
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-eden",
   "id": "5c020d8e",
   "r": "あんろっくざそうる"
  },
  {
   "t": "Wonderful Happiness",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "S3w-1X2CiEc",
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "c37abe8d",
   "cq": "HIKARIの提供曲？",
   "r": "わんだふるはぴねす"
  },
  {
   "t": "We’ll be “Knights”",
   "a": "Knights（レオ・泉）with 凛月・嵐",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "YepMasobuiQ",
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "b954952b",
   "cq": "追憶時代の曲？",
   "r": "うぃるびーないつ"
  },
  {
   "t": "Luminous Crown",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "_fqUnfOuUik",
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "bcdf7c86",
   "cq": "スタフォニでめっちゃ泣ける？",
   "r": "るみなすくらうん"
  },
  {
   "t": "Shall we dance?",
   "a": "朱桜司",
   "y": "solo",
   "s": [
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "0e1742a0",
   "r": "しゃるうぃーだんす"
  },
  {
   "t": "ユニゾンが聞こえる",
   "a": "月永レオ",
   "y": "solo",
   "s": [
    "月永レオ"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "4d73d684",
   "r": "ゆにぞんがきこえる"
  },
  {
   "t": "ALTA MODA -アルタ・モーダ-",
   "a": "瀬名泉",
   "y": "solo",
   "s": [
    "瀬名泉"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "92893562",
   "r": "あるたもーだ"
  },
  {
   "t": "My Sunshine, You’re Moonlight",
   "a": "朔間凛月",
   "y": "solo",
   "s": [
    "朔間凛月"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "2157b68b",
   "r": "まいさんしゃいんゆーあーむーんらいと"
  },
  {
   "t": "KISS YOURSELF",
   "a": "鳴上嵐",
   "y": "solo",
   "s": [
    "鳴上嵐"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/trip-knights",
   "id": "0e0eeece",
   "r": "きすゆあせるふ"
  },
  {
   "t": "両片思いの交差点で、君にまた逢いたくて",
   "a": "Love∞Scramble",
   "y": "shuffle",
   "s": [
    "天祥院英智",
    "逆先夏目",
    "椎名ニキ",
    "三毛縞斑"
   ],
   "u": [
    "fine",
    "Switch",
    "Crazy:B",
    "MaM"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "AJXEvFuFrfo",
   "id": "6980fe4b",
   "cq": "六叉路で運命的な出会いをする？",
   "r": "りょうかたおもいのこうさてんできみにまたあいたくて"
  },
  {
   "t": "LIMIT BREAK DREAMERS",
   "a": "ESオールスターズ",
   "y": "es",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン",
    "斎宮宗",
    "影片みか",
    "葵ひなた",
    "葵ゆうた",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "三毛縞斑",
    "エス",
    "カンナ",
    "ユメ",
    "ライカ",
    "佐賀美陣",
    "椚章臣"
   ],
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "mc": {
    "滝維吹": 0.75
   },
   "yt": "07ddUoobrXo",
   "fw": "https://fwinc.lnk.to/saKylM",
   "id": "459bc7b5",
   "cq": "アイドルランクによって演出が変わる？",
   "r": "りみっとぶれいくどりーまーず"
  },
  {
   "t": "Ringing evil phone",
   "a": "EVIL NUM+",
   "y": "shuffle",
   "s": [
    "逆先夏目",
    "氷鷹北斗",
    "朔間凛月",
    "葵ひなた",
    "紫之創"
   ],
   "u": [
    "Switch",
    "Trickstar",
    "Knights",
    "2wink",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "46uSpBM6Po4",
   "fw": "https://fwinc.lnk.to/3LUPDz",
   "id": "45931540",
   "r": "りんぎんぐいーびるふぉん"
  },
  {
   "t": "SWINGIN' PARONIRIA",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "HGPc9KyIhGQ",
   "fw": "https://fwinc.lnk.to/q5QjB2",
   "id": "c168c137",
   "r": "すうぃんぎんぱろにりあ"
  },
  {
   "t": "Twin Wedding Vows",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "e1h4cPH_wOI",
   "fw": "https://fwinc.lnk.to/FjtePu",
   "id": "05e70aa3",
   "cq": "MVでは2番が採用されている？",
   "r": "とうぃんうぇでぃんぐぼうず"
  },
  {
   "t": "SAKE OF LOVE",
   "a": "ALKALOID × Crazy:B",
   "y": "collab",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "ALKALOID",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "okUYU9kSp4U",
   "fw": "https://fwinc.lnk.to/0ImFzQ",
   "id": "eff48d3d",
   "r": "せいくおぶらぶ"
  },
  {
   "t": "Across the universe",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ZqyViuRUip8",
   "fw": "https://fwinc.lnk.to/0ImFzQ",
   "id": "d225b6d3",
   "r": "あくろーすざゆにばーす"
  },
  {
   "t": "Foolish Alien",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "FSO1owpqjBk",
   "fw": "https://fwinc.lnk.to/0ImFzQ",
   "id": "4bab576e",
   "r": "ふーりっしゅえいりあん"
  },
  {
   "t": "プリティのススメ♡",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "巴日和",
    "影片みか",
    "鳴上嵐",
    "姫宮桃李",
    "白鳥藍良"
   ],
   "u": [
    "Eden",
    "Valkyrie",
    "Knights",
    "fine",
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/KVNjwf",
   "id": "35dfa9da",
   "r": "ぷりてぃのすすめ"
  },
  {
   "t": "SunnyTrip Summer",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "3Chd-f58eDM",
   "fw": "https://fwinc.lnk.to/wwAHxn",
   "id": "7a7e8225",
   "r": "さにーとりっぷさまー"
  },
  {
   "t": "喪失寓意 -LOST BALLADE-",
   "a": "M∀N∀",
   "y": "shuffle",
   "s": [
    "伏見弓弦",
    "椎名ニキ",
    "三毛縞斑",
    "青葉つむぎ",
    "朔間零"
   ],
   "u": [
    "fine",
    "Crazy:B",
    "MaM",
    "Switch",
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ixvZJIT8eTA",
   "fw": "https://fwinc.lnk.to/T7DcOD",
   "id": "b53f3bfe",
   "r": "そうしつぐういろすとばらっど"
  },
  {
   "t": "おんみつ！忍術音頭",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "仙石忍",
    "礼瀬マヨイ"
   ],
   "u": [
    "流星隊",
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/HfcDqg",
   "id": "17c4d358",
   "cq": "マヨイがうるさい？",
   "r": "おんみつにんじゅつおんど"
  },
  {
   "t": "UTAKATA DANCE FLOOR",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "AB3CramkJrg",
   "fw": "https://fwinc.lnk.to/ssyKhh",
   "id": "8e46dc9a",
   "r": "うたかただんすふろあー"
  },
  {
   "t": "Let’s！キラキラアドベンチャー☆",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "明星スバル",
    "椎名ニキ",
    "仁兎なずな",
    "天満光",
    "葵ゆうた"
   ],
   "u": [
    "Trickstar",
    "Crazy:B",
    "Ra*bits",
    "2wink"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/0Udwkw",
   "id": "2575bb2f",
   "r": "れっつきらきらあどべんちゃー"
  },
  {
   "t": "WILDLAND SURVIVOR",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "4kjR1jNWwnc",
   "fw": "https://fwinc.lnk.to/O1ZH4y",
   "id": "18f5da32",
   "r": "わいるどらんどさばいばー"
  },
  {
   "t": "OWN",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "遊木真",
    "瀬名泉",
    "鳴上嵐"
   ],
   "u": [
    "Trickstar",
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/I4pOdS",
   "id": "3f5bd9a4",
   "cq": "モデル組が歌っている？",
   "r": "おうん"
  },
  {
   "t": "Fairy Tale Library",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "__ZQplNBY1A",
   "fw": "https://fwinc.lnk.to/IvIW85",
   "id": "5375aec4",
   "cq": "MVの英智は髪が長い？",
   "r": "ふぇありーているらいぶらりー"
  },
  {
   "t": "ハロウィン・ランデブー",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "z4vxxHOwx88",
   "fw": "https://fwinc.lnk.to/AbY2g3",
   "id": "af986ba5",
   "cq": "MVで狼の着ぐるみが登場する？",
   "r": "はろうぃんらんでぶー"
  },
  {
   "t": "Venus in my eyes～離さない、今夜～",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "氷鷹北斗",
    "高峯翠",
    "朔間零",
    "羽風薫",
    "神崎颯馬"
   ],
   "u": [
    "Trickstar",
    "流星隊",
    "UNDEAD",
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/8g0okQ",
   "id": "af731e5c",
   "cq": "曲調が昭和？",
   "r": "びーなすいんまいあいずはなさないこんや"
  },
  {
   "t": "しょーがいゼッタイそーあい宣言♥",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "VAOhV3spHyw",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "03da98a5",
   "r": "しょーがいぜったいそーあいせんげん"
  },
  {
   "t": "スキスキハンター♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "JwS4ru5dUlM",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "1a7da053",
   "r": "すきすきはんたー"
  },
  {
   "t": "ワチャガナドゥ？",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "hTDCXdyNPY8",
   "fw": "https://fwinc.lnk.to/eylgsA",
   "id": "47a70437",
   "r": "わちゃがなどぅ"
  },
  {
   "t": "風早先輩の懺悔室！〜迷えるＥＳアイドル版〜",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "g": [
    "天城燐音",
    "HiMERU",
    "大神晃牙",
    "紫之創",
    "朔間凛月"
   ],
   "fw": "https://fwinc.lnk.to/5PNEyi",
   "id": "d10d08a5",
   "cq": "ぶっちゃけ歌なのか怪しい？",
   "r": "かぜはやせんぱいのざんげしつまよえるいーえすあいどるばん"
  },
  {
   "t": "ベリイ・ベリイ・スイート・ホワイト♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "zWTCDWtjlvk",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "778dc778",
   "r": "べりいべりいすいーとほわいと"
  },
  {
   "t": "JUMPIN' LUCK BEAT",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Wg9ehdwJYno",
   "fw": "https://fwinc.lnk.to/dwI4Uc",
   "id": "a147a51d",
   "r": "じゃんぴんらっくびーと"
  },
  {
   "t": "天翔KAGETSU",
   "a": "紅月（with 滝維吹）",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "S15PHcuskAg",
   "fw": "https://fwinc.lnk.to/U9jQol",
   "id": "de9f20c8",
   "r": "てんしょうかげつ"
  },
  {
   "t": "Dancin’ Celebrity Party!",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "天祥院英智",
    "姫宮桃李",
    "巴日和",
    "朱桜司"
   ],
   "u": [
    "fine",
    "Eden",
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/gEfG2u",
   "id": "fd881282",
   "cq": "御曹司が歌っている？",
   "r": "だんしんせれぶりてぃぱーてぃー"
  },
  {
   "t": "星の鳴動響きし時に",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "SREBxKqPe9w",
   "fw": "https://fwinc.lnk.to/gl38zP",
   "id": "446a7bac",
   "cq": "楽曲の長さがフルで6分以上ある？",
   "r": "ほしのめいどうひびきしときに"
  },
  {
   "t": "Longing Identity",
   "a": "滝維吹",
   "y": "solo",
   "s": [
    "滝維吹"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/21P9gY",
   "id": "b05c871b",
   "r": "ろんぎんぐあいでんてぃてぃー"
  },
  {
   "t": "YeeeeES! JUKEBOX",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "七種茨",
    "逆先夏目",
    "南雲鉄虎",
    "HiMERU",
    "春川宙",
    "蓮巳敬人",
    "伏見弓弦",
    "影片みか",
    "天城一彩",
    "白鳥藍良"
   ],
   "u": [
    "Eden",
    "Switch",
    "流星隊",
    "Crazy:B",
    "紅月",
    "fine",
    "Valkyrie",
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://fwinc.lnk.to/20i1sB",
   "id": "ed09f5b8",
   "cq": "ラップバトル？",
   "r": "いえすじゅーくぼっくす"
  },
  {
   "t": "Heart Collector",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "Pc_HP-EfWgo",
   "fw": "https://fwinc.lnk.to/xt3jap",
   "id": "837c79e7",
   "r": "はーとこれくたー"
  },
  {
   "t": "瞬きSign☆",
   "a": "PIKAPIKA",
   "y": "shuffle",
   "s": [
    "日々樹渉",
    "葵ひなた",
    "天満光",
    "春川宙"
   ],
   "u": [
    "fine",
    "2wink",
    "Ra*bits",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "vZFeqyFYX04",
   "fw": "https://fwinc.lnk.to/zS0BlM",
   "id": "f4766c6c",
   "r": "まばたきさいん"
  },
  {
   "t": "Be My Princess♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "GYfx8wOm7Xc",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "3e34aebb",
   "r": "びーまいぷりんせす"
  },
  {
   "t": "MAGNETIC LOVE",
   "a": "エス",
   "y": "solo",
   "s": [
    "エス"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "21fee4b4",
   "r": "まぐねてぃっくらぶ"
  },
  {
   "t": "ミエナイミタイ",
   "a": "カンナ",
   "y": "solo",
   "s": [
    "カンナ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "55645461",
   "r": "みえないみたい"
  },
  {
   "t": "Make Sweet Dream",
   "a": "ユメ",
   "y": "solo",
   "s": [
    "ユメ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "776d8752",
   "r": "めいくすうぃーとどりーむ"
  },
  {
   "t": "キミの理想ってどんなだろ？",
   "a": "ライカ",
   "y": "solo",
   "s": [
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "6608cff9",
   "r": "きみのりそうってどんなだろ"
  },
  {
   "t": "Wish upon a MUSIC!!",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "or6y0pd0iJY",
   "fw": "https://fwinc.lnk.to/lUQxrU",
   "id": "6b12d542",
   "cq": "つむぎの髪の毛が短い？",
   "r": "ういっしゅあぽんあみゅーじっく"
  },
  {
   "t": "今日も推しが推しで尊い",
   "a": "究極の9曲",
   "y": "shuffle",
   "s": [
    "白鳥藍良",
    "真白友也"
   ],
   "u": [
    "ALKALOID",
    "Ra*bits",
    "fine",
    "流星隊",
    "Trickstar",
    "Eden",
    "Valkyrie",
    "2wink",
    "Crazy:B",
    "UNDEAD",
    "紅月",
    "Knights",
    "Switch",
    "MaM",
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "g": [
    "日々樹渉",
    "深海奏汰",
    "衣更真緒",
    "乱凪砂",
    "斎宮宗",
    "葵ひなた",
    "桜河こはく",
    "乙狩アドニス",
    "鬼龍紅郎",
    "月永レオ",
    "青葉つむぎ",
    "三毛縞斑",
    "エス"
   ],
   "fw": "https://fwinc.lnk.to/DAHOuR",
   "id": "05868327",
   "cq": "尊い？",
   "r": "きょうもおしがおしでとうとい"
  },
  {
   "t": "セツナDrops",
   "a": "TearS",
   "y": "shuffle",
   "s": [
    "瀬名泉",
    "漣ジュン",
    "天城一彩"
   ],
   "u": [
    "Knights",
    "Eden",
    "ALKALOID"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "qrx2arl-ixc",
   "fw": "https://fwinc.lnk.to/L5OVqq",
   "id": "5e8325e0",
   "r": "せつなどろっぷす"
  },
  {
   "t": "堕天使たちの晩餐会",
   "a": "Ha/Lo",
   "y": "shuffle",
   "s": [
    "仙石忍",
    "朱桜司",
    "真白友也",
    "ユメ"
   ],
   "u": [
    "流星隊",
    "Knights",
    "Ra*bits",
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "9Hhp0-eTGeU",
   "fw": "https://fwinc.lnk.to/AjueL3",
   "id": "716f59be",
   "r": "だてんしたちのばんさんかい"
  },
  {
   "t": "円環のRefraction",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "5Gkj5aoZYrc",
   "fw": "https://fwinc.lnk.to/3egZXL",
   "id": "38de796a",
   "cq": "MVで茨が舌を出す？",
   "r": "えんかんのりふらくしょん"
  },
  {
   "t": "LOCK YOUR GAZE",
   "a": "MODE/D",
   "y": "shuffle",
   "s": [
    "守沢千秋",
    "巴日和",
    "衣更真緒",
    "月永レオ"
   ],
   "u": [
    "流星隊",
    "Eden",
    "Trickstar",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ODrfdLdIiCg",
   "fw": "https://fwinc.lnk.to/JmRYz9",
   "id": "a244a86a",
   "r": "ろっくゆあげいず"
  },
  {
   "t": "BRIGHTEST STARS!!",
   "a": "ESオールスターズ",
   "y": "es",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン",
    "斎宮宗",
    "影片みか",
    "葵ひなた",
    "葵ゆうた",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "三毛縞斑",
    "エス",
    "カンナ",
    "ユメ",
    "ライカ",
    "佐賀美陣",
    "椚章臣"
   ],
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "mc": {
    "滝維吹": 0.75
   },
   "yt": "InzSJ6v7Nrw",
   "fw": "https://bio.to/Ulcnlx",
   "id": "ebd63ebf",
   "cq": "今のあんスタ！！といえばこの曲？",
   "r": "ぶらいてすとすたーず"
  },
  {
   "t": "CELEBRATE!!",
   "a": "Trickstar",
   "y": "unit",
   "s": [
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "Q7yIxugo958",
   "fw": "https://bio.to/Wf0eED",
   "id": "32f796b1",
   "cq": "お祝いがテーマ？",
   "r": "せれぶれいと"
  },
  {
   "t": "僕のウィーク・ポイント",
   "a": "SPRINT・ING!",
   "y": "shuffle",
   "s": [
    "姫宮桃李",
    "高峯翠",
    "仙石忍",
    "白鳥藍良",
    "葵ひなた",
    "真白友也",
    "春川宙"
   ],
   "u": [
    "fine",
    "流星隊",
    "ALKALOID",
    "2wink",
    "Ra*bits",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "M4_93Y6x1so",
   "fw": "https://bio.to/VXy0lk",
   "id": "587a1179",
   "r": "ぼくのうぃーくぽいんと"
  },
  {
   "t": "Switching Journey",
   "a": "Switch",
   "y": "unit",
   "s": [
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "W-Co4lubUkE",
   "fw": "https://bio.to/fliqfa",
   "id": "b92bb9f6",
   "cq": "旅がテーマ？",
   "r": "すうぃっちんぐじゃーにー"
  },
  {
   "t": "Graceful Punishment",
   "a": "Cascade of…",
   "y": "shuffle",
   "s": [
    "伏見弓弦",
    "乱凪砂",
    "影片みか",
    "朔間零",
    "瀬名泉"
   ],
   "u": [
    "fine",
    "Eden",
    "Valkyrie",
    "UNDEAD",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "3yaHpk2RVRo",
   "fw": "https://bio.to/2Mdp8a",
   "id": "6a093b64",
   "r": "ぐれいすふるぱにっしゅめんと"
  },
  {
   "t": "ハニートラップ・マリアージュ",
   "a": "Crazy:B",
   "y": "unit",
   "s": [
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "7MAl15om-jQ",
   "fw": "https://bio.to/68Bvws",
   "id": "e3e2e80a",
   "cq": "ブライダルがテーマ？",
   "r": "はにーとらっぷまりあーじゅ"
  },
  {
   "t": "来来☆2winkイリュージョン",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "hdRLMeJiBDk",
   "fw": "https://bio.to/UwwCxx",
   "id": "9af468a5",
   "cq": "中華風の衣装が可愛い？",
   "r": "らいらいとぅういんくいりゅーじょん"
  },
  {
   "t": "Deep into you",
   "a": "Neptu",
   "y": "shuffle",
   "s": [
    "遊木真",
    "深海奏汰",
    "巴日和",
    "乙狩アドニス",
    "神崎颯馬",
    "月永レオ",
    "青葉つむぎ"
   ],
   "u": [
    "Trickstar",
    "流星隊",
    "Eden",
    "UNDEAD",
    "紅月",
    "Knights",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ITaBSFiHvWs",
   "fw": "https://bio.to/8KygFD",
   "id": "056c8926",
   "r": "でぃーぷいんとぅーゆー"
  },
  {
   "t": "Wanderlust Sailing",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "qLUCoPtJBWc",
   "fw": "https://bio.to/0h7Z7u",
   "id": "99b3a42d",
   "cq": "謎解きイベントと連動した歌詞？",
   "r": "わんだーらすとせいりんぐ"
  },
  {
   "t": "君恋志願",
   "a": "瑠璃茉莉",
   "y": "shuffle",
   "s": [
    "深海奏汰",
    "礼瀬マヨイ",
    "葵ゆうた",
    "瀬名泉",
    "明星スバル"
   ],
   "u": [
    "流星隊",
    "ALKALOID",
    "2wink",
    "Knights",
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "PF5Oe8o1SKc",
   "fw": "https://bio.to/aLH8NY",
   "id": "a43679f8",
   "r": "きみこいしがん"
  },
  {
   "t": "らびゅ&ピース伝説",
   "a": "PM6:∞",
   "y": "shuffle",
   "s": [
    "日々樹渉",
    "椎名ニキ",
    "仁兎なずな",
    "紫之創",
    "三毛縞斑",
    "ユメ"
   ],
   "u": [
    "fine",
    "Crazy:B",
    "Ra*bits",
    "MaM",
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "obCRcvmt2-E",
   "fw": "https://bio.to/JqNgGO",
   "id": "92fca4a4",
   "r": "らびゅあんどぴーすでんせつ"
  },
  {
   "t": "SCAB",
   "a": "大神晃牙",
   "y": "solo",
   "s": [
    "大神晃牙"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HFze2-gSEco",
   "ytm": true,
   "fw": "https://bio.to/bHZ3Vu",
   "id": "7da5d7cb",
   "r": "すきゃぶ"
  },
  {
   "t": "ESCAPE",
   "a": "伏見弓弦",
   "y": "solo",
   "s": [
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HFze2-gSEco",
   "ytm": true,
   "fw": "https://bio.to/ODnohI",
   "id": "ac47189c",
   "r": "えすけーぷ"
  },
  {
   "t": "RaRaRa＊Station!",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "UWX4I4RJtco",
   "fw": "https://bio.to/PzuHrQ",
   "id": "b91a51d1",
   "cq": "ラジオがテーマ？",
   "r": "らららすてーしょん"
  },
  {
   "t": "Ai☆$!!",
   "a": "GODASH",
   "y": "shuffle",
   "s": [
    "明星スバル",
    "天城一彩",
    "葵ゆうた",
    "天城燐音",
    "エス"
   ],
   "u": [
    "Trickstar",
    "ALKALOID",
    "2wink",
    "Crazy:B",
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "1_tzQ70i-wk",
   "fw": "https://bio.to/UDi89M",
   "id": "cc1f4d04",
   "r": "あいどる"
  },
  {
   "t": "桜色のクレーム",
   "a": "桜河こはく",
   "y": "solo",
   "s": [
    "桜河こはく"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HFze2-gSEco",
   "ytm": true,
   "fw": "https://bio.to/L1eadD",
   "id": "8846d4a1",
   "r": "さくらいろのくれーむ"
  },
  {
   "t": "メランコリーを駆け抜けろ♥",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "cgxuPnaiuKU",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "e74c10a6",
   "cq": "メランコリー＝憂鬱を吹き飛ばして駆け抜ける？",
   "r": "めらんこりーをかけぬけろ"
  },
  {
   "t": "ステップアップ進化論",
   "a": "仙石忍",
   "y": "solo",
   "s": [
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "HFze2-gSEco",
   "ytm": true,
   "fw": "https://bio.to/Uo0KhQ",
   "id": "ea8f875a",
   "r": "すてっぷあっぷしんかろん"
  },
  {
   "t": "LOUDEST BUGS",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "n24AxtUvg4E",
   "fw": "https://bio.to/DpvXxc",
   "id": "3890b69d",
   "cq": "颯馬が髪を下ろしている？",
   "r": "らうですとばぐす"
  },
  {
   "t": "It's (k)not lov?",
   "a": "B・O・W",
   "y": "shuffle",
   "s": [
    "礼瀬マヨイ",
    "斎宮宗",
    "HiMERU",
    "蓮巳敬人",
    "鳴上嵐"
   ],
   "u": [
    "ALKALOID",
    "Valkyrie",
    "Crazy:B",
    "紅月",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "xXyqwTM0V8I",
   "fw": "https://bio.to/9fiF8P",
   "id": "a2fbf473",
   "r": "いっつのっとらぶ"
  },
  {
   "t": "Smiling Flower's Season!",
   "a": "春川宙",
   "y": "solo",
   "s": [
    "春川宙"
   ],
   "u": [
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "2A2Fq4OLaYY",
   "ytm": true,
   "fw": "https://bio.to/UmrkgR",
   "id": "ba2ca84f",
   "r": "すまいりんぐふらわーずしーずん"
  },
  {
   "t": "I believe \"My Confidence\"",
   "a": "衣更真緒",
   "y": "solo",
   "s": [
    "衣更真緒"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "2A2Fq4OLaYY",
   "ytm": true,
   "fw": "https://bio.to/ODgpc7",
   "id": "e9eb9a23",
   "r": "あいびりーぶまいこんふぃでんす"
  },
  {
   "t": "Dear World",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "cPi_Vnfu7Lg",
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "60effc9f",
   "r": "でぃあーわーるど"
  },
  {
   "t": "Mellow Addiction",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "pmew0vdogLo",
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "5925442f",
   "r": "めろうあでぃくしょん"
  },
  {
   "t": "大いなる愛の前に全ては巡り来る",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "AzHc2HVvJDk",
   "fw": "https://bio.to/9QTSoF",
   "id": "1a27b957",
   "cq": "大いなる愛の前に全てが巡り来る？",
   "r": "おおいなるあいのまえにすべてはめぐりくる"
  },
  {
   "t": "それは残像の消失点",
   "a": "null",
   "y": "shuffle",
   "s": [
    "風早巽",
    "漣ジュン",
    "羽風薫",
    "逆先夏目",
    "カンナ"
   ],
   "u": [
    "ALKALOID",
    "Eden",
    "UNDEAD",
    "Switch",
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "oLHXfAft-SI",
   "fw": "https://bio.to/HIczFT",
   "id": "a8f6afe6",
   "r": "それはざんぞうのしょうしつてん"
  },
  {
   "t": "明鏡流水",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/qBlch7",
   "id": "f14dc367",
   "r": "めいきょうりゅうすい"
  },
  {
   "t": "Far Away Song",
   "a": "乙狩アドニス",
   "y": "solo",
   "s": [
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "2A2Fq4OLaYY",
   "ytm": true,
   "fw": "https://bio.to/fqXzI5",
   "id": "9eafbe3a",
   "r": "ふぁーあうぇいそんぐ"
  },
  {
   "t": "クマクマレスＱ",
   "a": "レスQベアズ",
   "y": "shuffle",
   "s": [
    "月永レオ",
    "仁兎なずな",
    "姫宮桃李",
    "カンナ",
    "遊木真"
   ],
   "u": [
    "Knights",
    "Ra*bits",
    "fine",
    "Special for Princess!",
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "pfL0X-emPfs",
   "fw": "https://bio.to/jf8HsB",
   "id": "8a59b192",
   "cq": "クマたちが助けに駆けつける？",
   "r": "くまくまれすきゅー"
  },
  {
   "t": "炎纏焰踊千変万火",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "O8EEpgMhvnw",
   "fw": "https://bio.to/OyHsPM",
   "id": "685ac7b9",
   "cq": "タイトルをスラスラと言える？",
   "cqinv": true,
   "r": "えんてんえんようせんぺんばんか"
  },
  {
   "t": "ハナニナレ！",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "mQDAc4Q1Y_w",
   "fw": "https://bio.to/19PuBV",
   "id": "44c31470",
   "r": "はなになれ"
  },
  {
   "t": "UNFADING",
   "a": "Jin & Akiomi",
   "y": "shuffle",
   "s": [
    "佐賀美陣",
    "椚章臣"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/2zO8nO",
   "id": "7bcf7b2e",
   "r": "あんふぇーでぃんぐ"
  },
  {
   "t": "OVERFLOW LIGHT UP!!!!!",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "8ubZutxEbMo",
   "fw": "https://bio.to/CCc5Qe",
   "id": "76ce47e5",
   "r": "おーばーふろーらいとあっぷ"
  },
  {
   "t": "パンダちっくコミュニケイション♥",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "24bb15f7",
   "r": "ぱんだちっくこみゅにけいしょん"
  },
  {
   "t": "The Bible of The \"Eden\"",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/wgmweX",
   "id": "76b542d6",
   "cq": "体感3曲分？",
   "r": "ざばいぶるおぶじえでん"
  },
  {
   "t": "ポラリスになりたい",
   "a": "葵ゆうた",
   "y": "solo",
   "s": [
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "2A2Fq4OLaYY",
   "ytm": true,
   "fw": "https://bio.to/rBBMml",
   "id": "8818d7f1",
   "r": "ぽらりすになりたい"
  },
  {
   "t": "幸福論",
   "a": "Valkyrie",
   "y": "unit",
   "s": [
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ISuu54xHbkI",
   "fw": "https://bio.to/7Gjssc",
   "id": "33841bda",
   "cq": "MVのペンラ制御がすごい？",
   "r": "こうふくろん"
  },
  {
   "t": "世界の片隅から君へ",
   "a": "風早巽",
   "y": "solo",
   "s": [
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "dYkQDTfJQhE",
   "ytm": true,
   "fw": "https://bio.to/3rE9Dh",
   "id": "5c5ed579",
   "r": "せかいのかたすみからきみへ"
  },
  {
   "t": "STILL FLAME",
   "a": "朔間零",
   "y": "solo",
   "s": [
    "朔間零"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "dYkQDTfJQhE",
   "ytm": true,
   "fw": "https://bio.to/LAw0EL",
   "id": "6d2dcd19",
   "r": "すてぃるふれいむ"
  },
  {
   "t": "旅するユリシス",
   "a": "深海奏汰",
   "y": "solo",
   "s": [
    "深海奏汰"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "dYkQDTfJQhE",
   "ytm": true,
   "fw": "https://bio.to/ZLVHeK",
   "id": "5942338a",
   "r": "たびするゆりしす"
  },
  {
   "t": "Musica Vita! -ムジカ・ヴィータ-",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "AB0jePjdmjI",
   "fw": "https://bio.to/BEBBs9",
   "id": "377cca99",
   "cq": "アプリMVでは楽器を演奏する？",
   "r": "むじかゔぃーた"
  },
  {
   "t": "Noble Breath",
   "a": "巴日和",
   "y": "solo",
   "s": [
    "巴日和"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "dYkQDTfJQhE",
   "ytm": true,
   "fw": "https://bio.to/3FOpym",
   "id": "309bc5a0",
   "r": "のーぶるぶれす"
  },
  {
   "t": "コトノハカンタービレ",
   "a": "ALKALOID",
   "y": "unit",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "IOOkYRQ1aGE",
   "fw": "https://bio.to/xaObX9",
   "id": "04fdbca7",
   "r": "ことのはかんたーびれ"
  },
  {
   "t": "Poison Ribbon",
   "a": "ユメ",
   "y": "solo",
   "s": [
    "ユメ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "YJlQDCNeEHE",
   "ytm": true,
   "fw": "https://bio.to/lkelZt",
   "id": "e5b875cc",
   "r": "ぽいずんりぼん"
  },
  {
   "t": "Light on the Orbit",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "yjB-zuXm4os",
   "fw": "https://bio.to/OvEkvZ",
   "id": "31203c0f",
   "cq": "泣ける？",
   "r": "らいとおんじおーびっと"
  },
  {
   "t": "Spicy Smoothie",
   "a": "椎名ニキ",
   "y": "solo",
   "s": [
    "椎名ニキ"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "YJlQDCNeEHE",
   "ytm": true,
   "fw": "https://bio.to/ad8UFO",
   "id": "cc4365d2",
   "r": "すぱいしーすむーじー"
  },
  {
   "t": "Secret Masquerade",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "C1GYVPsKa94",
   "fw": "https://bio.to/rMeXBD",
   "id": "d32f69ed",
   "cq": "MVの後半で仮面を着ける？",
   "r": "しーくれっとますかれーど"
  },
  {
   "t": "BUBBLE GUM DANCE",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": true,
   "sl": true,
   "inf": false,
   "yt": "EXM5sNqN5rA",
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "d256bb20",
   "r": "ばぶるがむだんす"
  },
  {
   "t": "Femme fatale",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "893c3371",
   "r": "ふぁむふぁたーる"
  },
  {
   "t": "I wanna show the gritty glitter",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "c9d6089a",
   "r": "あいわなしょうざぐりてぃぐりったー"
  },
  {
   "t": "Aquarium",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "bc89ab2a",
   "r": "あくありうむ"
  },
  {
   "t": "ボクはキャンディポット",
   "a": "ライカ",
   "y": "solo",
   "s": [
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "YJlQDCNeEHE",
   "ytm": true,
   "fw": "https://bio.to/HxqNDC",
   "id": "0dac810c",
   "r": "ぼくはきゃんでぃぽっと"
  },
  {
   "t": "CALL YOUR NAME!!",
   "a": "ESオールスターズ",
   "y": "es",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン",
    "斎宮宗",
    "影片みか",
    "葵ひなた",
    "葵ゆうた",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "三毛縞斑",
    "エス",
    "カンナ",
    "ユメ",
    "ライカ",
    "佐賀美陣",
    "椚章臣",
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": "ALL",
   "mv": true,
   "sl": false,
   "inf": false,
   "mc": {
    "滝維吹": 0.75
   },
   "yt": "iuG-c9JMIyM",
   "fw": "https://bio.to/cvhc0f",
   "id": "00038322",
   "cq": "組み合わせによって掛け合いが変わる？",
   "r": "こーるゆあねーむ"
  },
  {
   "t": "CIVIL WAR",
   "a": "紅月 VS Crazy:B",
   "y": "vs",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "滝維吹"
   ],
   "u": [
    "紅月",
    "Crazy:B"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "0rFErpcTRv4",
   "fw": "https://bio.to/u47VuQ",
   "id": "645503ad",
   "cq": "ラップを取り入れたストリートサウンド？",
   "r": "しびるうぉー"
  },
  {
   "t": "エヴリシング・エヴリウェア！",
   "a": "天満光",
   "y": "solo",
   "s": [
    "天満光"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "YJlQDCNeEHE",
   "ytm": true,
   "fw": "https://bio.to/bqs1WM",
   "id": "fcb1df79",
   "r": "えぶりしんぐえぶりうぇあ"
  },
  {
   "t": "RED GARDEN",
   "a": "fine",
   "y": "unit",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "uCk8YQLWzZ0",
   "fw": "https://bio.to/wmEpqO",
   "id": "3b569a06",
   "cq": "MVで踏まれる？",
   "r": "れっどがーでん"
  },
  {
   "t": "唯我雅の花道を",
   "a": "神崎颯馬",
   "y": "solo",
   "s": [
    "神崎颯馬"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/ZSOAsm",
   "id": "735eec0e",
   "r": "ゆいがみやびのはなみちを"
  },
  {
   "t": "Unbalanced Triangle",
   "a": "Knights VS Trickstar",
   "y": "vs",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒"
   ],
   "u": [
    "Knights",
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "mfJN1L0KbVE",
   "fw": "https://bio.to/xJlJRW",
   "id": "b4ab3888",
   "r": "あんばらんすどとらいあんぐる"
  },
  {
   "t": "Di Di Da Da Di Di Da Da",
   "a": "青葉つむぎ",
   "y": "solo",
   "s": [
    "青葉つむぎ"
   ],
   "u": [
    "Switch"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/bmUgma",
   "id": "79fac8b6",
   "r": "でぃでぃだだでぃでぃだだ"
  },
  {
   "t": "EMBRACE",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "9vrZDGQDg6Y",
   "fw": "https://bio.to/POBcZM",
   "id": "24a646c3",
   "cq": "ひまわりを投げる？",
   "r": "えんぶれいす"
  },
  {
   "t": "Sanctuaire du Lys Noir",
   "a": "斎宮宗",
   "y": "solo",
   "s": [
    "斎宮宗"
   ],
   "u": [
    "Valkyrie"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/XisMci",
   "id": "b63ebb4f",
   "r": "さんくちゅえーるでゅりすのわーる"
  },
  {
   "t": "The・プリティカルパレード♪",
   "a": "Special for Princess! VS Ra*bits",
   "y": "vs",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Special for Princess!",
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "DvbhRbc7xkk",
   "id": "426434db",
   "cq": "プリティカルパレードが可愛く行進する？",
   "r": "ざぷりてぃかるぱれーど"
  },
  {
   "t": "ココロベクトル",
   "a": "白鳥藍良",
   "y": "solo",
   "s": [
    "白鳥藍良"
   ],
   "u": [
    "ALKALOID"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/VEdiCN",
   "id": "9496e5d6",
   "r": "こころべくとる"
  },
  {
   "t": "SPLASHING WHIRLPOOL!!",
   "a": "2wink",
   "y": "unit",
   "s": [
    "葵ひなた",
    "葵ゆうた"
   ],
   "u": [
    "2wink"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "nnFB3p1dw88",
   "fw": "https://bio.to/JLcbSv",
   "id": "271125bb",
   "cq": "最前列にいたら水でびしゃびしゃになる？",
   "r": "すぷらっしんぐわーるぷーる"
  },
  {
   "t": "FACES",
   "a": "蓮巳敬人",
   "y": "solo",
   "s": [
    "蓮巳敬人"
   ],
   "u": [
    "紅月"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/TShZbu",
   "id": "489552d0",
   "r": "ふぇいせず"
  },
  {
   "t": "Stranger's Sun",
   "a": "MELLOW DEAR US VS Valkyrie",
   "y": "vs",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ",
    "斎宮宗",
    "影片みか"
   ],
   "u": [
    "MELLOW DEAR US",
    "Valkyrie"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "FD0dkuLEzcU",
   "id": "7f6ae373",
   "cq": "サーカスで出会った２人がセンターの曲？",
   "r": "すとれんじゃーずさん"
  },
  {
   "t": "Kitten Homie",
   "a": "朔間凛月",
   "y": "solo",
   "s": [
    "朔間凛月"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/T0Ud2M",
   "id": "6ee58d17",
   "r": "きってんほーみー"
  },
  {
   "t": "BREAK THE NORM",
   "a": "流星隊",
   "y": "unit",
   "s": [
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "i1IeH3mpxP0",
   "fw": "https://bio.to/9nGovB",
   "id": "c23a4211",
   "cq": "画面が白黒になる？",
   "r": "ぶれいくざのーむ"
  },
  {
   "t": "WAGAMAMA→DADAISM",
   "a": "三毛縞斑",
   "y": "solo",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/3BbUOD",
   "id": "980fb2c9",
   "r": "わがままだだいずむ"
  },
  {
   "t": "E.V.O.L.U.T.I.O.N.",
   "a": "ALKALOID VS Switch",
   "y": "vs",
   "s": [
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙"
   ],
   "u": [
    "ALKALOID",
    "Switch"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ZwFEtvdpo0U",
   "id": "388fe2ce",
   "cq": "月スタ公開時に音が出なかった？",
   "r": "えゔぉりゅーしょん"
  },
  {
   "t": "熱視線DAZZLING☆",
   "a": "明星スバル",
   "y": "solo",
   "s": [
    "明星スバル"
   ],
   "u": [
    "Trickstar"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/3SbKWs",
   "id": "331b8ad4",
   "r": "ねつしせんだずりんぐ"
  },
  {
   "t": "RAMBLING MOON",
   "a": "UNDEAD",
   "y": "unit",
   "s": [
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "M8optlgC83k",
   "fw": "https://bio.to/UZ4tLn",
   "id": "60f57810",
   "r": "らんぶりんぐむーん"
  },
  {
   "t": "夢想のDesert Wine",
   "a": "HiMERU",
   "y": "solo",
   "s": [
    "HiMERU"
   ],
   "u": [
    "Crazy:B"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/eYpUK7",
   "id": "89aa150b",
   "r": "むそうのでざーとわいん"
  },
  {
   "t": "狂怪ノ怨黙-キョウカイノエンモク-",
   "a": "MaM VS fine",
   "y": "vs",
   "s": [
    "三毛縞斑",
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦"
   ],
   "u": [
    "MaM",
    "fine"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "O51MHo_ih0o",
   "id": "fca9de8c",
   "cq": "リーダー同士の仲が悪い？",
   "r": "きょうかいのえんもく"
  },
  {
   "t": "Escort You",
   "a": "朱桜司",
   "y": "solo",
   "s": [
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/N5AHTa",
   "id": "df29415e",
   "r": "えすこーとゆー"
  },
  {
   "t": "Nightmare Syndrome♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "oXZvmsHx8gE",
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "1d0386b4",
   "cq": "バグのぬいぐるみがかわいい？",
   "r": "ないとめあしんどろーむ"
  },
  {
   "t": "催花雨の片道切符",
   "a": "Lancetta",
   "y": "shuffle",
   "s": [
    "桜河こはく",
    "朔間凛月"
   ],
   "u": [
    "Crazy:B",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "61ImbqYJ8oQ",
   "fw": "https://bio.to/qEIKPt",
   "id": "f089b2bf",
   "r": "さいかうのかたみちきっぷ"
  },
  {
   "t": "Fight Is Only Fate",
   "a": "下天衆",
   "y": "shuffle",
   "s": [
    "南雲鉄虎",
    "七種茨",
    "大神晃牙",
    "天満光",
    "鬼龍紅郎",
    "滝維吹",
    "ライカ"
   ],
   "u": [
    "流星隊",
    "Eden",
    "UNDEAD",
    "Ra*bits",
    "紅月",
    "Special for Princess!"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "pqMDHP-Uu-Q",
   "fw": "https://bio.to/cfz3z8",
   "id": "4a421fb0",
   "r": "ふぁいといずおんりーふぇいと"
  },
  {
   "t": "プロローグのそのあとへ",
   "a": "Dream Diary",
   "y": "shuffle",
   "s": [
    "天祥院英智",
    "氷鷹北斗",
    "衣更真緒",
    "守沢千秋",
    "朱桜司"
   ],
   "u": [
    "fine",
    "Trickstar",
    "流星隊",
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "U_d-WrpSHBo",
   "fw": "https://bio.to/m7ewvD",
   "id": "414bce84",
   "r": "ぷろろーぐのそのあとへ"
  },
  {
   "t": "Betting on U",
   "a": "小鹿ジュイス",
   "y": "solo",
   "s": [
    "小鹿ジュイス"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "9d5135d7",
   "r": "べってぃんぐおんゆー"
  },
  {
   "t": "Sugar Rush",
   "a": "円果望見",
   "y": "solo",
   "s": [
    "円果望見"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "095ab1ba",
   "r": "しゅがーらっしゅ"
  },
  {
   "t": "In the Mood of Moon Light",
   "a": "久遠舞珠",
   "y": "solo",
   "s": [
    "久遠舞珠"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "82c72ca5",
   "r": "いんざむーどおぶむーんらいと"
  },
  {
   "t": "Bittersweet Kiss",
   "a": "甘楽チトセ",
   "y": "solo",
   "s": [
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "640252da",
   "r": "びたーすいーときす"
  },
  {
   "t": "ペルソナアビス",
   "a": "海底クイーンラビリンス",
   "y": "shuffle",
   "s": [
    "礼瀬マヨイ",
    "円果望見",
    "深海奏汰"
   ],
   "u": [
    "ALKALOID",
    "MELLOW DEAR US",
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "I9WCAAFWB3A",
   "fw": "https://bio.to/T6cFem",
   "id": "8bb93acd",
   "cq": "Vtuberの楽曲？",
   "r": "ぺるそなあびす"
  },
  {
   "t": "BUKUBU NEW STARS!!",
   "a": "バンド『BkuB』",
   "y": "shuffle",
   "s": [
    "大神晃牙",
    "葵ひなた",
    "葵ゆうた",
    "朔間零",
    "衣更真緒"
   ],
   "u": [
    "UNDEAD",
    "2wink",
    "Trickstar"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "baO4j9d4Iu8",
   "fw": "https://nex-tone.link/zdc4cg52m2",
   "id": "c5a5e185",
   "cq": "悪いのはハッピーエレメンツ？",
   "r": "ぶくぶにゅーすたーず"
  },
  {
   "t": "Psyche’s Butterfly",
   "a": "Eden",
   "y": "unit",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン"
   ],
   "u": [
    "Eden"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "5uUbb7qZhMU",
   "fw": "https://fwinc.lnk.to/KJkMo6",
   "id": "49f2c41a",
   "cq": "ジュンの脚力がやばい？",
   "r": "さいけーずばたふらい"
  },
  {
   "t": "ラスト・ページ",
   "a": "MaM",
   "y": "unit",
   "s": [
    "三毛縞斑"
   ],
   "u": [
    "MaM"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "uFqyNx_Y5fM",
   "fw": "https://bio.to/jhrQxQ",
   "id": "f1a523a2",
   "cq": "MVの最後で泡になって消えてしまう？",
   "r": "らすとぺーじ"
  },
  {
   "t": "HAO♡RABI",
   "a": "Ra*bits",
   "y": "unit",
   "s": [
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創"
   ],
   "u": [
    "Ra*bits"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "V4zVQFftb4M",
   "fw": "https://bio.to/Ek40y1",
   "id": "341754cb",
   "r": "はおらび"
  },
  {
   "t": "Dandelion",
   "a": "鳴上嵐",
   "y": "solo",
   "s": [
    "鳴上嵐"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/InBFIO",
   "id": "18154403",
   "r": "だんでらいおん"
  },
  {
   "t": "FLOWERY ERA",
   "a": "乱凪砂",
   "y": "solo",
   "s": [
    "乱凪砂"
   ],
   "u": [
    "Eden"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/mkE6qC",
   "id": "454f1637",
   "r": "ふらわりーえら"
  },
  {
   "t": "雨音のpirouette",
   "a": "瀬名泉",
   "y": "solo",
   "s": [
    "瀬名泉"
   ],
   "u": [
    "Knights"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/74oqH4",
   "id": "6d2c2dd2",
   "r": "あまおとのぴるえっと"
  },
  {
   "t": "ONLY YOUR STARS!（10th Anniversary Mix）",
   "a": "ESオールスターズ",
   "y": "es",
   "s": [
    "天祥院英智",
    "日々樹渉",
    "姫宮桃李",
    "伏見弓弦",
    "氷鷹北斗",
    "明星スバル",
    "遊木真",
    "衣更真緒",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍",
    "天城一彩",
    "白鳥藍良",
    "礼瀬マヨイ",
    "風早巽",
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン",
    "斎宮宗",
    "影片みか",
    "葵ひなた",
    "葵ゆうた",
    "天城燐音",
    "HiMERU",
    "桜河こはく",
    "椎名ニキ",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス",
    "仁兎なずな",
    "真白友也",
    "天満光",
    "紫之創",
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹",
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司",
    "逆先夏目",
    "青葉つむぎ",
    "春川宙",
    "三毛縞斑",
    "エス",
    "カンナ",
    "ユメ",
    "ライカ",
    "佐賀美陣",
    "椚章臣",
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": "ALL",
   "mv": true,
   "sl": true,
   "inf": false,
   "mc": {
    "滝維吹": 0.75
   },
   "yt": "FyWAL7BHZFk",
   "fw": "https://bio.to/dkZNzq",
   "id": "eb9ccb7e",
   "r": "おんりーゆあすたーず"
  },
  {
   "t": "ONLY YOUR STARS!（スバル・真ver.）",
   "a": "明星スバル・遊木真",
   "y": "shuffle",
   "s": [
    "明星スバル",
    "遊木真"
   ],
   "u": [],
   "mv": false,
   "sl": false,
   "inf": false,
   "yamb": true,
   "id": "019bde26",
   "r": "おんりーゆあすたーず"
  },
  {
   "t": "Ludus Purgatorii",
   "a": "Eden VS UNDEAD",
   "y": "vs",
   "s": [
    "乱凪砂",
    "巴日和",
    "七種茨",
    "漣ジュン",
    "朔間零",
    "羽風薫",
    "大神晃牙",
    "乙狩アドニス"
   ],
   "u": [
    "Eden",
    "UNDEAD"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "I2CmewrZDCY",
   "id": "fa47c2bd",
   "cq": "MVで零が茨の顎を触る？",
   "r": "るーどぅすぷるがとーりー"
  },
  {
   "t": "GET THE WIN",
   "a": "2wink VS 流星隊",
   "y": "vs",
   "s": [
    "葵ひなた",
    "葵ゆうた",
    "守沢千秋",
    "深海奏汰",
    "南雲鉄虎",
    "高峯翠",
    "仙石忍"
   ],
   "u": [
    "2wink",
    "流星隊"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "4XjnjYKM8EY",
   "id": "8d18c354",
   "cq": "MVで汗を流す？",
   "r": "げっとざうぃん"
  },
  {
   "t": "きみはおんりぃ、わんっ♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "df159170",
   "r": "きみはおんりぃわんっ"
  },
  {
   "t": "聖夜のギフトは欲張りに♥",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "7fcca070",
   "r": "せいやのぎふとはよくばりに"
  },
  {
   "t": "ハピ・ム・CHU♡",
   "a": "Special for Princess!",
   "y": "unit",
   "s": [
    "エス",
    "カンナ",
    "ユメ",
    "ライカ"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://www.sonymusic.co.jp/artist/SpecialforPrincess/",
   "id": "4219550a",
   "r": "はぴむちゅ"
  },
  {
   "t": "non Stop non Step!",
   "a": "エス",
   "y": "solo",
   "s": [
    "エス"
   ],
   "u": [
    "Special for Princess!"
   ],
   "mv": false,
   "sl": false,
   "inf": false,
   "fw": "https://bio.to/NsfZzV",
   "id": "3a5168ae",
   "r": "のんすとっぷのんすてっぷ"
  },
  {
   "t": "白銀の誓願",
   "a": "紅月",
   "y": "unit",
   "s": [
    "蓮巳敬人",
    "鬼龍紅郎",
    "神崎颯馬",
    "滝維吹"
   ],
   "u": [
    "紅月"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "M8Or2AaIO1k",
   "fw": "https://bio.to/zGwCud",
   "id": "4bf34e75",
   "r": "はくぎんのせいがん"
  },
  {
   "t": "Gratitude Resonance",
   "a": "Knights",
   "y": "unit",
   "s": [
    "月永レオ",
    "瀬名泉",
    "朔間凛月",
    "鳴上嵐",
    "朱桜司"
   ],
   "u": [
    "Knights"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "ERoBJH6z5l8",
   "fw": "https://lnk.to/K_GR_ESWTS",
   "id": "134fb23e",
   "r": "ぐらてぃちゅーどれぞなんす"
  },
  {
   "t": "Spin",
   "a": "MELLOW DEAR US",
   "y": "unit",
   "s": [
    "小鹿ジュイス",
    "円果望見",
    "久遠舞珠",
    "甘楽チトセ"
   ],
   "u": [
    "MELLOW DEAR US"
   ],
   "mv": true,
   "sl": false,
   "inf": false,
   "yt": "M1nP9pheR_E",
   "fw": "https://www.sonymusic.co.jp/artist/MELLOWDEARUS/",
   "id": "4a6c11ab",
   "r": "すぴん"
  }
 ],
 "units": {
  "fine": [
   "天祥院英智",
   "日々樹渉",
   "姫宮桃李",
   "伏見弓弦"
  ],
  "Trickstar": [
   "氷鷹北斗",
   "明星スバル",
   "遊木真",
   "衣更真緒"
  ],
  "流星隊": [
   "守沢千秋",
   "深海奏汰",
   "南雲鉄虎",
   "高峯翠",
   "仙石忍"
  ],
  "ALKALOID": [
   "天城一彩",
   "白鳥藍良",
   "礼瀬マヨイ",
   "風早巽"
  ],
  "Eden": [
   "乱凪砂",
   "巴日和",
   "七種茨",
   "漣ジュン"
  ],
  "Valkyrie": [
   "斎宮宗",
   "影片みか"
  ],
  "2wink": [
   "葵ひなた",
   "葵ゆうた"
  ],
  "Crazy:B": [
   "天城燐音",
   "HiMERU",
   "桜河こはく",
   "椎名ニキ"
  ],
  "UNDEAD": [
   "朔間零",
   "羽風薫",
   "大神晃牙",
   "乙狩アドニス"
  ],
  "Ra*bits": [
   "仁兎なずな",
   "真白友也",
   "天満光",
   "紫之創"
  ],
  "紅月": [
   "蓮巳敬人",
   "鬼龍紅郎",
   "神崎颯馬",
   "滝維吹"
  ],
  "Knights": [
   "月永レオ",
   "瀬名泉",
   "朔間凛月",
   "鳴上嵐",
   "朱桜司"
  ],
  "Switch": [
   "逆先夏目",
   "青葉つむぎ",
   "春川宙"
  ],
  "MaM": [
   "三毛縞斑"
  ],
  "MELLOW DEAR US": [
   "小鹿ジュイス",
   "円果望見",
   "久遠舞珠",
   "甘楽チトセ"
  ],
  "Special for Princess!": [
   "エス",
   "カンナ",
   "ユメ",
   "ライカ"
  ]
 },
 "agency": {
  "STARMAKER PRODUCTION": [
   "fine",
   "Trickstar",
   "流星隊",
   "ALKALOID"
  ],
  "COSMIC PRODUCTION": [
   "Eden",
   "Valkyrie",
   "Crazy:B",
   "2wink"
  ],
  "Rhythm Link": [
   "UNDEAD",
   "Ra*bits",
   "紅月",
   "MELLOW DEAR US"
  ],
  "NEW DIMENSION": [
   "Knights",
   "Switch",
   "MaM",
   "Special for Princess!"
  ]
 },
 "chars": [
  "天祥院英智",
  "日々樹渉",
  "姫宮桃李",
  "伏見弓弦",
  "氷鷹北斗",
  "明星スバル",
  "遊木真",
  "衣更真緒",
  "守沢千秋",
  "深海奏汰",
  "南雲鉄虎",
  "高峯翠",
  "仙石忍",
  "天城一彩",
  "白鳥藍良",
  "礼瀬マヨイ",
  "風早巽",
  "乱凪砂",
  "巴日和",
  "七種茨",
  "漣ジュン",
  "斎宮宗",
  "影片みか",
  "葵ひなた",
  "葵ゆうた",
  "天城燐音",
  "HiMERU",
  "桜河こはく",
  "椎名ニキ",
  "朔間零",
  "羽風薫",
  "大神晃牙",
  "乙狩アドニス",
  "仁兎なずな",
  "真白友也",
  "天満光",
  "紫之創",
  "蓮巳敬人",
  "鬼龍紅郎",
  "神崎颯馬",
  "月永レオ",
  "瀬名泉",
  "朔間凛月",
  "鳴上嵐",
  "朱桜司",
  "逆先夏目",
  "青葉つむぎ",
  "春川宙",
  "三毛縞斑",
  "小鹿ジュイス",
  "円果望見",
  "久遠舞珠",
  "甘楽チトセ",
  "エス",
  "カンナ",
  "ユメ",
  "ライカ",
  "佐賀美陣",
  "椚章臣",
  "滝維吹"
 ]
};
