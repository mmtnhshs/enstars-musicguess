// あんスタ楽曲当てゲーム本体（質問の定義・推定・画面表示・シェア）
const SONGS = DATA.songs;

/* ---------- シート確定版の決め打ち質問（sheet_final.json 338件） ---------- */
const CQ_SHEET = {"BRAND NEW STARS!!": ["あんスタ！！の看板曲？", "はい", "いいえ"], "Walk with your smile": ["コロナ禍に公開された曲？", "はい", "いいえ"], "Rebellion Star": ["冒頭は北斗のパートから始まる？", "はい", "いいえ"], "CHERRY HAPPY STREAM": ["真の「先生も」の振付が可愛い？", "はい", "いいえ", "go"], "Joyful×Box*": ["ワンダーランドが始まる？", "はい", "いいえ"], "野うさぎマーチ♪": ["バトンを振りかざす？", "はい", "いいえ"], "シュガー・スパイス方程式": ["お砂糖とスパイスの奇跡のコラボレーション？", "はい", "いいえ"], "歓迎☆トゥ・ウィンク雑技団": ["雑技団がお出迎えする？", "はい", "いいえ"], "夢ノ咲流星隊歌": ["流星隊の伝統曲？", "はい", "いいえ"], "天下無敵☆メテオレンジャー！": ["メテオレンジャーが出動する？", "はい", "いいえ"], "百花繚乱、紅月夜": ["紅染まれ夕月夜？", "サァサァサァ", "いいえ"], "百花繚乱、紅月夜（2025 ver.）": ["剣舞がかっこよすぎる？", "はい", "いいえ", "go"], "花燈の恋文": ["花燈に寄せた恋文？", "はい", "いいえ"], "終わらないシンフォニア": ["感じて聞いて生まれて響く？", "はい", "いいえ"], "RAINBOW CIRCUS": ["子猫がダンスする？", "はい", "いいえ"], "Voice of Sword": ["目を醒ませ？", "重なる旋律", "重ならない旋律"], "Checkmate Knights": ["色褪せない？", "Star Knights", "Star Knightsではない"], "Melody in the Dark": ["コーレスが楽しい？", "はい", "いいえ", "go"], "ハニーミルクはお好みで": ["ハニーミルクは？", "お好みで", "お好みでない"], "HEART→BEATER!!!!": ["Yes! we are？", "teammate", "人命", "go"], "虹色のSeasons": ["季節が虹色にめぐる？", "はい", "いいえ"], "羽ばたきのフォルティシモ": ["この瞳-め-に焼き付けたい？", "はい", "いいえ"], "Neo Sanctuary": ["あんさんぶるノーツが消える？", "はい", "いいえ"], "Temptation Magic": ["キミをとらえて離さない？", "はい", "いいえ"], "Knockin' Fantasy": ["たのしいって顔だね？", "はい", "いいえ"], "魅惑劇": ["アリプロの提供曲？", "はい", "いいえ"], "砂上ノ楼閣": ["ボーイソプラノの美しい声が儚い？", "はい", "いいえ"], "Hoppin' Season♪": ["泣ける？", "はい", "いいえ", "go"], "Love Ra*bits Party!!": ["さぁSing for joy？", "歌おう", "歌わない"], "五色のShooting☆Star!!!!!": ["前山田健一（ヒャダイン）の提供曲？", "はい", "いいえ"], "流星花火": ["ハッ! ハッ! ハッ!？", "ワッショイ!", "ワッショイではない"], "想ひ出綴り": ["英智との想ひ出を綴ってる？", "はい", "いいえ"], "斬 ー決意ノ刃ー": ["剣捌きがカッコイイ？", "はい", "いいえ", "go"], "Silent Oath": ["Dear Moon Light？", "照らし出さないで欲しい", "照らし出して欲しい"], "Fight for Judge": ["気高キック？", "はい", "いいえ"], "ハートプリズム・シンメトリー": ["どんなコタエを探してる？", "傷つかないで my soul", "傷ついてmy soul"], "2winkle Star Beat☆": ["２倍に飛べるジャンプが可愛い？", "はい", "いいえ", "go"], "DESTRUCTION ROAD": ["絶体絶命を派手に乗りこなす？", "はい", "いいえ"], "Darkness 4": ["親の声より聞いた？", "はい", "いいえ", "go"], "Blooming World": ["マイクスタンドを使う？", "はい", "いいえ"], "Festive!": ["一度の人生だから？", "薔薇色に咲き誇る", "薔薇色に咲き誇らない"], "BREAKTHROUGH!": ["アプリのイベントBGMと同じメロディ？", "はい", "いいえ"], "DIAMOND SUMMER": ["掴み取ったチケットのスタート地点にいる？", "はい", "いいえ"], "イースター・カーニバル": ["掛け声が可愛い？", "はい", "いいえ", "go"], "Galaxy Destiny": ["「迷い星＊揺れる光、プレアデスの夜」がテーマの楽曲？", "はい", "いいえ"], "剣戟の舞": ["スタライ2ndでしか披露されていない？", "はい", "いいえ"], "祭夜絵巻": ["道楽も極めれは？", "伝統", "伝統ではない"], "Milky Starry Charm": ["ドキドキがきらめく？", "はい", "いいえ"], "Dream Collection": ["弾けるキミの笑顔が大好き？", "はい", "いいえ"], "Gate of the Abyss": ["畏れるなら目を閉じればいい？", "はい", "いいえ"], "Break the Prison": ["投げやりなRuleに騙されない？", "はい", "いいえ"], "Death Game Holic": ["タフなやつだけがWinner？", "はい", "いいえ"], "TRICK with TREAT!!（with UNDEAD）": ["UNDEADモンスターがガヤをしている？", "はい", "いいえ"], "WONDER WONDER TOY LAND": ["fineと合同イベントをテーマにした楽曲？", "はい", "いいえ"], "礼賛歌": ["礼賛？", "はい", "いいえ"], "Last Lament": ["神話を創る？", "はい", "いいえ"], "Miracle Dream Traveler": ["君に見せてあげたい景色がある？", "はい", "いいえ"], "Tryst of Stars": ["世界は美しい？", "はい", "いいえ", "go"], "Article of Faith": ["スタライだと間奏が可愛い？", "はい", "いいえ", "go"], "Knights the Phantom Thief": ["怪盗に扮したナイツが登場する？", "はい", "いいえ"], "Crush of Judgment": ["ユニット名は英智のネーミング？", "はい", "いいえ"], "SUPER NOVA REVOLU5TAR": ["愛っていう波動送る？", "はい", "いいえ"], "GROWING STARRY DAYS": ["ぶつかるたび強くなれる？", "はい", "いいえ"], "Crazy Roulette": ["アッケナイ？", "でもカエガタイ", "カエガタくはない"], "Be The Party Bee!": ["月曜は憂鬱の代名詞？", "はい", "いいえ"], "RISKY VENUS": ["サビの振付がやばい？", "はい", "いいえ", "go"], "Kiss of Life": ["スタライでスモークがすごい？", "はい", "いいえ", "go"], "翼モラトリアム": ["泣ける？", "はい", "いいえ", "go"], "You’re Speculation": ["譜面が難しい？", "はい", "いいえ", "go"], "Rainbow Stairway": ["そして遥かな未来目指せ？", "はい", "いいえ"], "Sentimental Liars": ["エイプリルフールの楽曲？", "はい", "いいえ"], "THE GENESIS": ["間奏の振付がやばい？", "はい", "いいえ", "go"], "Ruler’s Truth": ["強さこそが真実を創る？", "はい", "いいえ"], "Trap For You": ["冒頭の振付がヤバい？", "はい", "いいえ", "go"], "Dance in the Apocalypse": ["堕とされたいんだろ？", "はい", "いいえ"], "Welcome to the Trickstar Night☆": ["メンバー紹介曲？", "はい", "いいえ"], "Infinite Star": ["SS決勝をテーマにした楽曲？", "はい", "いいえ"], "ONLY YOUR STARS!": ["あんスタ!の看板曲？", "はい", "いいえ"], "2wink Introduction": ["歌詞にメンバーの名前が入っている？", "はい", "いいえ"], "Play “Tag”": ["節分祭がテーマの楽曲？", "はい", "いいえ"], "Holy Angel's Carol": ["MVがクリスマス付近に公開された？", "はい", "いいえ"], "Genuine Revelation": ["選ばれた者だけが物語を紡ぐべき？", "はい", "いいえ"], "Mémoire Antique": ["それは無数に咲く記憶という花の色を纏い踊る音符の仮面舞踏会？", "はい", "いいえ"], "今宵月の館にて": ["甘いパイでもてなす？", "はい", "いいえ"], "聖少年遊戯": ["君の名前は繰り返す旋律ｰメロディｰ？", "はい", "いいえ"], "君印 Be Ambitious!!": ["冒頭で斑に合わせて手をクラップしたくなる？", "はい", "いいえ", "go"], "辻風に吹かれて": ["花吹雪＊皐月の藤紫のメンバーで歌う楽曲？", "はい", "いいえ"], "RevolTrad～維新伝心～": ["題名よりもTraditional spirit makes Revolutionで覚えがち？", "はい", "いいえ", "go"], "エメラルドプラネット": ["Special譜面が面白い？", "はい", "いいえ"], "I “Witch” You A Happy Halloween!": ["MVでは箒に乗って空を飛ぶ？", "はい", "いいえ"], "Eccentric Party Night!!": ["作中世界では存在するか怪しい楽曲？", "はい", "いいえ", "go"], "Valentine Eve’s Nightmare": ["スタステ2ndで多くの観客が膝から崩れ落ちたことで有名？", "はい", "いいえ", "go"], "薄紅色の約束": ["シドのメンバーが提供した楽曲？", "はい", "いいえ"], "Grateful allegiance": ["愛を込めて？", "Shine! Shine! Shine!", "Shine! Shine! Shine!ではない"], "メルティ♡キッチン": ["Ra*bitsは本気を出すとウサギになっちゃう？", "はい", "いいえ"], "アンリミテッド☆パワー!!!!!": ["ビックリマークの数がメンバーの数になっている？", "はい", "いいえ"], "キセキ": ["アニメのOP楽曲？", "はい", "いいえ"], "Promise Swords": ["どんなことが待ち受けていようと？", "大丈夫", "……大丈夫です、とは言えない状況ですが"], "Awakening Myth": ["差し伸べられた救い導いてく？", "新世界", "新世界ではない"], "愉快痛快 That's alright!": ["ナオトインティライミが提供している？", "はい", "いいえ"], "凱旋歌": ["「ピグマリオン」のみかの動きがヤバい？", "はい", "いいえ", "go"], "メテオ・スクランブル☆流星隊!": ["アニメ１３話のEDの入り方が神？", "はい", "いいえ"], "Magic for your “Switch”": ["シンデレラがモチーフ？", "はい", "いいえ"], "Mischievous Party Time!!": ["フルサイズを知っているとアプリのゲームサイズで戸惑う？", "はい", "いいえ", "go"], "始まりのファンタジア": ["君を連れていく？", "はい", "いいえ"], "メイド・イン・トキメキ♪": ["ボクらはみんなきっとトキメキでできてる？", "できてる", "できてない"], "月下無双、紅の舞": ["歌詞に「敬」「紅」「颯」が入っている？", "はい", "いいえ"], "1st SING-ALONG☆": ["出会うキミとハモリたい？", "はい", "いいえ"], "IMMORAL WORLD": ["MUSICで時間が無いけれどBP消費したいときにお世話になりがち？", "はい", "いいえ"], "Stars' Ensemble!": ["アニメのOP楽曲？", "はい", "いいえ"], "楽園追放 -Faith Conquest-": ["日和の高音がすごい？", "はい", "いいえ", "go"], "The Tempest Night": ["紛れもないほど？", "愛", "愛ではない"], "あんさんぶる体操!!": ["体操をする？", "はい", "いいえ"], "輝きの中で": ["もっと聴かれるべき？", "はい", "いいえ", "go"], "BIGBANG REFLECTION!!": ["あんスタ！！最初のイベント曲？", "はい", "いいえ"], "=EYE=": ["この手を決して緩めはしない？", "はい", "いいえ"], "Love it Love it": ["タイトルがRa*bitsとかかって韻を踏んでいる？", "はい", "いいえ"], "デートプランA to Z": ["ハートがキュンキュン？", "急接近", "急離反"], "Eternal Weaving": ["光よ！貴方は何故、創り出すことを止めないのか？", "それは君が求め続ける故、それは君が人たる故", "それは君が求め続ける故、それは君が人たる故ではない"], "Honeycomb Summer": ["暑い夏のせいにしちゃえばいい？", "はい", "いいえ"], "Stippling": ["セピア色しか描けないと気付く？", "はい", "いいえ"], "Secret of Metropolis": ["闇に潜んでいるんだ 気づいてるかい？", "はい", "いいえ"], "Living on the edge": [" 降りる気もさらさら無い？", "はい", "いいえ"], "Nightless World": ["生きることの意味がお前を連れ去るだろう？", "はい", "いいえ"], "PARANOIA STREET": ["メンバー紹介パートがある？", "はい", "いいえ"], "Distorted Heart": ["ニつ折りにしたいのに重ならない？", "はい", "いいえ"], "Midnight Butlers": ["白亜の館は？", "昼の顔", "昼の顔ではない"], "Sweet Sweet White Song": ["英智がこのMVを繰り返し見ている？", "はい", "いいえ"], "彗星HALATION": ["MVで怪獣が出てくる？", "はい", "いいえ"], "Fighting Dreamer": ["Match Make？ Mashup？", "Showtime！", "Showtimeではない"], "紅月いろは唄": ["色は匂へど散る気もない？", "はい", "いいえ"], "Little Romance": ["剣を持って踊る？", "はい", "いいえ"], "オモイノカケラ": ["泣ける？", "はい", "いいえ", "go"], "恋はプリマヴェーラ！": ["片思い分？", "ビターだったかも", "ビターじゃなかったかも"], "Never-ending Stage!!!!": ["名前をコーレスする？", "はい", "いいえ"], "Majestic Magic": ["MVでドローンが飛ぶ？", "はい", "いいえ"], "FUSIONIC STARS!!": ["ユニット毎のアレンジが存在する？", "はい", "いいえ"], "エンドレスヴィーデ": ["ロボットで戦う？", "はい", "いいえ"], "FALLIN’ LOVE=IT’S WONDERLAND": ["おいで？", "はい", "いいえ"], "うさぎの森の音楽会": ["この曲の収録で楽器が燃えた？", "はい", "いいえ", "go"], "指先のアリアドネ": ["手繰り寄せる赤い糸は今も繋がっている？", "はい", "いいえ"], "Noisy:Beep": ["最大音量でアラートを鳴らす？", "はい", "いいえ"], "ポケットに宇宙": ["ベレー帽が可愛い？", "はい", "いいえ"], "Mystic Fragrance": ["あんスタチャンネル（notハピエレチャンネル）で初めて1000万再生を超えたMV？", "はい", "いいえ"], "Castle of my Heart": ["冒頭の司の英語が印象的？", "はい", "いいえ"], "Artistic Partisan": ["槍を持って踊る？", "はい", "いいえ"], "Aisle, be with you": ["君の瞳が映すものはトクベツじゃなきゃダメだよね？", "はい", "いいえ"], "ムーンライトディスコ": ["良い日和？", "はい", "いいえ", "go"], "Crossing×Heart": ["MVの気球が印象的？", "はい", "いいえ"], "PERFECTLY-IMPERFECT": ["草野華余子の提供曲？", "はい", "いいえ"], "EXCEED": ["ジュンのソロダンスがかっこいい？", "はい", "いいえ", "go"], "月光奇譚": ["MVで敬人が眼鏡を外している？", "はい", "いいえ"], "夜空、然りとて鵲は": ["「鵲」の読みをこの楽曲で覚えた？", "はい", "いいえ", "go"], "FORBIDDEN RAIN": ["これ以上は決して許されない？", "Ah,", "Ah,ではない"], "Savage Love Affair": ["野蛮な愛で縛りつけたい？", "はい", "いいえ"], "青春Emergency": ["10人で歌う？", "はい", "いいえ"], "LEMON SQUASH CHEERS!": ["乾杯に使うのはレモンスカッシュ？", "はい", "いいえ"], "熱血☆流星忍法帖": ["忍者をテーマにした楽曲？", "はい", "いいえ"], "Heart Heat Beat": ["心臓の鼓動がテーマ？", "はい", "いいえ"], "Noir Neige": ["朔間兄弟が歌っている？", "はい", "いいえ"], "Deep Eclipse": ["SS決勝をテーマにした楽曲？", "はい", "いいえ"], "Feathers of Ark": ["SS決勝をテーマにした楽曲？", "はい", "いいえ"], "Finder Girl": ["見つめあって独り占めしたい今だけはいいよね？", "はい", "いいえ"], "Unstoppable Love!": ["ヤバいヤバいこれ、マジ？", "はい", "いいえ"], "Believe 4 leaves": ["一切見えやしない果てなんて本当にあるか？", "はい", "いいえ"], "Hysteric Humanoid": ["Why？", "右倣えぶったLie", "右倣えぶったLieではない"], "Swee2wink Love Letter": ["この\"好き\"はなんと？", "育つのです", "育ちません"], "POLYPHONIC WORLD": ["トクベツじゃないそう思ってた日々がきっと違って見える？", "はい", "いいえ"], "Brilliant Smile": ["ホントの輝き手に入れたら？", "もう二度ときっと傷つかない", "また傷つく"], "A little bit UP!!": ["ときめいちゃう？", "はい", "いいえ"], "Life is so Dramatic!!": ["映画のEDテーマ曲？", "はい", "いいえ"], "Acanthe": ["最後のロングトーンが美しい？", "はい", "いいえ", "go"], "麗しのナイチンゲール": ["力強い歌声が印象的？", "はい", "いいえ", "go"], "No name yet": ["名付けるならきっとこれは？", "No name yet", "No name yetではない"], "Sleeper Mystery Train": ["その瞳に映った猫はいるかい？", "はい", "いいえ", "go"], "パラダイム・リバーシ!": ["MVでタマゴを大砲として扱う？", "はい", "いいえ"], "Surprising Thanks!!": ["MVで衣装替えがある？", "はい", "いいえ"], "Daydream×Reality": ["夢より刺激的な 現実-リアル-をくれる？", "はい", "いいえ"], "Sustain Memories": ["白い衣装が印象的？", "はい", "いいえ"], "夏鳥の詩 -サマーバード-": ["三光鳥がテーマ？", "はい", "いいえ"], "Romancing Cruise": ["アテにならないコンパスは海の底？", "はい", "いいえ"], "Coruscate Breeze": ["夏みたいな感情だった？", "はい", "いいえ"], "FIST OF SOUL": ["MVで踊らない？", "はい", "いいえ"], "VERMILION": ["無印よ、お前に価値はあるのか？", "はい", "いいえ", "go"], "Ghostic Treat House": ["他愛ない遊びに興じる夜？", "はい", "いいえ"], "Helter-Spider": ["捕らわれたらもう帰れない？", "はい", "いいえ"], "Heart aid Cafeteria": ["いらっしゃいませ 本日は何になさいますか？", "今日の気分ぴったりのブレンド", "今日の気分ぴったりのブレンドではない"], "Have you been naughty or nice?": ["全然違った価値観で騒いでみない？", "トクベツな夜ならなおさらさ", "遠慮します"], "HELLO，NEW YEAR!": ["MVは歌唱していないキャラも出てくる？", "はい", "いいえ"], "ハレノヒSugar Wave": ["MVで持っている和傘は22万円？", "はい", "いいえ", "go"], "Colors Arise": ["MVで鉄虎以外の４人が捕らわれる？", "はい", "いいえ"], "Melting Rouge Soul": ["絡めとってしまう？", "はい", "いいえ"], "Ruby Love": ["そのお眼鏡にかなう一粒は？", "運命のRuby", "運命のRubyではない"], "迷宮電子回廊": ["禁断の救いとか弱き群れに注ぐ奏こそ光？", "はい", "いいえ"], "Turbulent Storm": ["打ち寄せる呼び声が聴こえたろ？", "はい", "いいえ"], "あんさんぶるトレーニング": ["これをこなせば筋肉がつく？", "はい", "いいえ", "go"], "Twilight Pentagram": ["これが真実-ほんとう-かどうかとか？", "どうでもいいでしょ?", "どうでもよくない"], "Dawning Angels": ["新世界の夜明けを歌う？", "はい", "いいえ"], "One with One": ["SPPで特別なファンサが見れる？", "はい", "いいえ"], "Or the Beautiful Golden Drop": ["どうしたい？", "Choose your life!", "Choose your life!ではない"], "Crazy Anthem": ["MVで燐音が車を運転する？", "はい", "いいえ"], "パラレルメイズ": ["MVに出てくるぬいぐるみが可愛い？", "はい", "いいえ"], "RELAX PARADISE": ["MVに南国トロっぴ～ずが出てくる？", "はい", "いいえ"], "NA NA NA SUMMER NIGHT BeeAT": ["ORANGE RANGEのメンバーの提供曲？", "はい", "いいえ"], "Bye-Bye Buddy": ["MVでこはくが斑を蹴る？", "はい", "いいえ"], "Dreaming Ocean": ["MVで578匹の魚と1匹のクラゲが出てくる？", "はい", "いいえ", "go"], "ヒカリスペクトル": ["aio（大塚愛）の提供曲？", "はい", "いいえ"], "Angelic Grace": ["神前 暁の提供曲？", "はい", "いいえ"], "ネビュラ": ["MUCCのメンバーの提供曲？", "はい", "いいえ"], "ハンズクラフト": ["差し伸べるその手はきっと？", "僕だから", "僕ではない"], "祝福のLibrary": ["志方あきこの提供曲？", "はい", "いいえ"], "Le temps des fleurs": ["荒唐無稽な 祈りに縋っていても救いの無い想いは消えはしないでしょう？", "はい", "いいえ"], "トゥウィンクル空中戦": ["ナユタン星人の提供曲？", "はい", "いいえ"], "Love×me⇄monsteR": ["深掘り自分ってこんななんだ？", "えーもっと! ", "もっとではない"], "Black Out See Saw": ["凛として時雨のメンバーの提供曲？", "はい", "いいえ"], "UNDYING HOLY LOVE": ["呪われ彷徨ったって今宵は大丈夫？", "はい", "いいえ"], "罪の底": ["シドのメンバーが提供した楽曲？", "はい", "いいえ"], "Resurrection of Soul": ["Melody in the Darkを超える楽曲として制作された？", "はい", "いいえ"], "絲": ["和楽器バンドのメンバーの提供曲？", "はい", "いいえ"], "金色千夜夢舞台": ["「固く契る合いの言葉に」の敬人がメロい？", "はい", "いいえ", "go"], "ROCK ROAR": ["生き様を刻む？", "はい", "いいえ"], "幸せの歌": ["HoneyWorksの提供曲？", "はい", "いいえ"], "Romantic Xday!": ["鳴り響いてるのはクリスマスベルじゃなく？", "アラーム", "アラームではない"], "NEW DAYBREAK": ["影山 ヒロノブの提供曲？", "はい", "いいえ"], "僕らのステラ": ["僕らは最初から同じ光のなか？", "はい", "いいえ"], "Seven Days “Prismagic”": ["八木沼 悟志の提供曲？", "はい", "いいえ"], "Chocola-Tic After School": ["ドキドキと君を追いかけたい？", "はい", "いいえ"], "KEEP OUT": ["Reolの提供曲？", "はい", "いいえ"], "Absolute Perfection": ["望む世界見せてくれる？", "はい", "いいえ"], "Wonderful Happiness": ["HIKARIの提供曲？", "はい", "いいえ"], "We’ll be “Knights”": ["追憶時代の曲？", "はい", "いいえ"], "Luminous Crown": ["スタフォニでめっちゃ泣ける？", "はい", "いいえ"], "両片思いの交差点で、君にまた逢いたくて": ["六叉路で運命的な出会いをする？", "はい", "いいえ"], "LIMIT BREAK DREAMERS": ["アイドルランクによって演出が変わる？", "はい", "いいえ"], "Ringing evil phone": ["震える声で切り出せずにいるの？", "はい", "いいえ"], "SWINGIN' PARONIRIA": ["常識もしがらみも全て投げ出してしまったなら残る気持ちがどんなものか 試してみるかい？", "はい", "いいえ"], "Twin Wedding Vows": ["MVでは2番が採用されている？", "はい", "いいえ"], "SAKE OF LOVE": ["願いは変わらないだろ？", "はい", "いいえ"], "Across the universe": ["遠い空を疾っていった 一瞬の光をずっとずっと僕らは忘れない？", "はい", "いいえ"], "Foolish Alien": ["知ったこっちゃないボーダー？", "はい", "いいえ"], "プリティのススメ♡": ["YES!! プリティ？", "YES", "No"], "SunnyTrip Summer": ["僕らは永遠を手に入れる？", "はい", "いいえ"], "喪失寓意 -LOST BALLADE-": ["見えはしないモノの存在の痛み永遠に還す？", "はい", "いいえ"], "おんみつ！忍術音頭": ["マヨイがうるさい？", "はい", "いいえ", "go"], "UTAKATA DANCE FLOOR": ["誰だってOK？", "OK", "NG"], "Let’s！キラキラアドベンチャー☆": ["朝から晩まで？", "ブーンブーン", "ブーンブーンではない"], "WILDLAND SURVIVOR": ["信じてた常識も守ってはくれない？", "はい", "いいえ"], "OWN": ["モデル組が歌っている？", "はい", "いいえ"], "Fairy Tale Library": ["MVの英智は髪が長い？", "はい", "いいえ"], "ハロウィン・ランデブー": ["MVで狼の着ぐるみが登場する？", "はい", "いいえ"], "Venus in my eyes～離さない、今夜～": ["曲調が昭和？", "はい", "いいえ"], "しょーがいゼッタイそーあい宣言♥": ["宣言しなきゃね？", "スキ！スキ！", "スキ！スキ！ではない"], "スキスキハンター♡": ["ん？あれ？あれ？", "審議！", "審議ではない"], "ワチャガナドゥ？": ["トキメクほうを正解にする？", "はい", "いいえ"], "風早先輩の懺悔室！〜迷えるＥＳアイドル版〜": ["ぶっちゃけ歌なのか怪しい？", "はい", "いいえ"], "ベリイ・ベリイ・スイート・ホワイト♡": ["世界一かわいいって言っちゃって？", "かわいい", "かわいい", "go"], "JUMPIN' LUCK BEAT": ["ほんと素敵で無敵なんじゃない？", "はい", "いいえ"], "天翔KAGETSU": ["今宵も天高く駆け抜ける？", "はい", "いいえ"], "Dancin’ Celebrity Party!": ["御曹司が歌っている？", "はい", "いいえ"], "星の鳴動響きし時に": ["楽曲の長さがフルで6分以上ある？", "はい", "いいえ"], "YeeeeES! JUKEBOX": ["ラップバトル？", "はい", "いいえ"], "Heart Collector": ["愛で愛を振り向かせたい？", "はい", "いいえ"], "Be My Princess♡": ["これが恋なのか？", "恋なのだ", "恋ではない"], "Wish upon a MUSIC!!": ["つむぎの髪の毛が短い？", "はい", "いいえ"], "今日も推しが推しで尊い": ["尊い？", "はい", "いいえ"], "堕天使たちの晩餐会": ["甘いお菓子好きに愉しむ？", "はい", "いいえ"], "円環のRefraction": ["MVで茨が舌を出す？", "はい", "いいえ"], "BRIGHTEST STARS!!": ["今のあんスタ！！といえばこの曲？", "はい", "いいえ"], "CELEBRATE!!": ["お祝いがテーマ？", "はい", "いいえ"], "Switching Journey": ["旅がテーマ？", "はい", "いいえ"], "ハニートラップ・マリアージュ": ["ブライダルがテーマ？", "はい", "いいえ"], "来来☆2winkイリュージョン": ["中華風の衣装が可愛い？", "はい", "いいえ"], "Wanderlust Sailing": ["謎解きイベントと連動した歌詞？", "はい", "いいえ"], "君恋志願": ["君だけの特別になりたい？", "はい", "いいえ"], "RaRaRa＊Station!": ["ラジオがテーマ？", "はい", "いいえ"], "メランコリーを駆け抜けろ♥": ["デタラメでイジワルな世界は？", "蹴散らしちゃう", "蹴散らさない"], "LOUDEST BUGS": ["颯馬が髪を下ろしている？", "はい", "いいえ"], "Dear World": ["愛し合うのさ？", "はい", "いいえ"], "Mellow Addiction": ["君と曖昧な境界で出会う？", "はい", "いいえ"], "大いなる愛の前に全ては巡り来る": ["大いなる愛の前に全てが巡り来る？", "はい", "いいえ", "score"], "明鏡流水": ["そっちの水は甘いか？", "どっちの水も同じさ", "はい"], "クマクマレスＱ": ["ベスト尽くしてready？", "先・手・必・勝!", "先手必勝ではない"], "炎纏焰踊千変万火": ["タイトルをスラスラと言える？", "いいえ", "はい", "go"], "ハナニナレ！": ["美しさに惹かれるほど蝶は夢を舞う？", "はい", "いいえ"], "UNFADING": ["そろそろ出番だ？", "Hi!", "いいえ"], "OVERFLOW LIGHT UP!!!!!": ["この宇宙を照らしだす？", "はい", "いいえ"], "パンダちっくコミュニケイション♥": ["デ･デ･デ･デンジャラスな世界線で？", "暴れパンダ", "暴れパンダではない"], "The Bible of The \"Eden\"": ["体感3曲分？", "はい", "いいえ"], "幸福論": ["MVのペンラ制御がすごい？", "はい", "いいえ", "go"], "Musica Vita! -ムジカ・ヴィータ-": ["アプリMVでは楽器を演奏する？", "はい", "いいえ"], "コトノハカンタービレ": ["とっくにアナタは見抜いていた？", "はい", "いいえ"], "Light on the Orbit": ["泣ける？", "はい", "いいえ", "go"], "Secret Masquerade": ["MVの後半で仮面を着ける？", "はい", "いいえ"], "BUBBLE GUM DANCE": ["LUCKY LUCKY？", "膨らんだ", "膨らまない"], "Femme fatale": ["どんな術さえもかわし放しはしない？", "はい", "いいえ"], "I wanna show the gritty glitter": ["悪いか往生際？", "はい", "いいえ"], "Aquarium": ["どんな結末だとしてもここにいる？", "はい", "いいえ"], "CALL YOUR NAME!!": ["組み合わせによって掛け合いが変わる？", "はい", "いいえ"], "CIVIL WAR": ["ラップを取り入れたストリートサウンド？", "はい", "いいえ"], "RED GARDEN": ["MVで踏まれる？", "はい", "いいえ"], "Unbalanced Triangle": ["誰のため？", "俺", "お前", "go"], "EMBRACE": ["2026年に公開されたMVの中で制作が特に大変だったMVの1位？", "はい", "いいえ"], "The・プリティカルパレード♪": ["キミはどんなお姫ひめさま気分？", "エスプリ", "Ra*bits", "both go"], "SPLASHING WHIRLPOOL!!": ["最前列にいたら水でびしゃびしゃになる？", "はい", "いいえ", "go"], "Stranger's Sun": ["サーカスで出会った２人がセンターの曲？", "はい", "いいえ"], "BREAK THE NORM": ["画面が白黒になる？", "はい", "いいえ"], "E.V.O.L.U.T.I.O.N.": ["月スタ公開時に音が出なかった？", "はい", "いいえ"], "RAMBLING MOON": ["真昼の月だってお前はお前のまま？", "はい", "いいえ"], "狂怪ノ怨黙-キョウカイノエンモク-": ["リーダー同士の仲が悪い？", "はい", "いいえ"], "Nightmare Syndrome♡": ["バグのぬいぐるみがかわいい？", "はい", "いいえ"], "ペルソナアビス": ["Vtuberの楽曲？", "はい", "いいえ"], "BUKUBU NEW STARS!!": ["悪いのはハッピーエレメンツ？", "はい", "いいえ"], "Psyche’s Butterfly": ["ジュンの脚力がやばい？", "はい", "いいえ"], "ラスト・ページ": ["MVの最後で泡になって消えてしまう？", "はい", "いいえ"], "HAO♡RABI": ["可愛いを極めちゃう？", "はい", "いいえ"], "Ludus Purgatorii": ["MVで零が茨の顎を触る？", "はい", "いいえ"], "GET THE WIN": ["MVで汗を流す？", "はい", "いいえ"], "The Beast of the End": ["奪い取ったその希望は？", "美しい", "美しくない"], "Sunlit Smile!": ["刺激的ってこういう感じ？", "Yeah！", "Yeah！ではない"], "瞬きSign☆": ["Flash eyes on me! わかるだろう？", "はい", "いいえ"], "セツナDrops": ["欲張りな本音聞きいてくれるかな？", "はい", "いいえ"], "LOCK YOUR GAZE": ["ピントを合わせる？", "はい", "いいえ"], "僕のウィーク・ポイント": ["月曜日の電車のタイミング偶然装う？", "Ah!", "いいえ"], "Graceful Punishment": ["Who is Knocking?", "聞こえない", "聞こえる"], "Deep into you": ["二人きりだね？", "7人いる気がする", "いいえ", "go"], "らびゅ&ピース伝説": ["キミ生まれ？", "マジめ···ぁﾚ)ｶゞ`⊂♡", "ありがたくない"], "Ai☆$!!": ["他人がつけた評価点はとっくに超えて向こうだけど？", "Ha?", "いいえ", "go"], "It's (k)not lov?": ["スタフォニで音圧がすごかった？", "はい", "いいえ"], "それは残像の消失点": ["癒えきった痛みに裏切られた気分だ？", "はい", "いいえ"], "催花雨の片道切符": ["通り雨って思っていた？", "はい", "いいえ"], "Fight Is Only Fate": ["MVでカメラが犠牲になる？", "はい", "いいえ"], "プロローグのそのあとへ": ["最高の日々をキミと生きる？", "はい", "いいえ"], "ONLY YOUR STARS!（10th Anniversary Mix）": ["輝きたかったんだ？", "はい", "いいえ"], "ONLY YOUR STARS!（スバル・真ver.）": ["リリース当初を思い出す？", "はい", "いいえ", "go"], "きみはおんりぃ、わんっ♡": ["犬を飼いたくなる？", "はい", "いいえ"], "聖夜のギフトは欲張りに♥": ["それっていわばピュアじゃない？", "無邪気な♥見つめてジャッジして", "ジャッジしない"], "ハピ・ム・CHU♡": ["キミのプリンスは？", "…返事して！", "…………"], "白銀の誓願": ["MVで私にネックレスをつけてくれる？", "はい", "いいえ"], "Gratitude Resonance": ["2026年リリース楽曲の中で、一番高音だったパートが含まれている楽曲？", "はい", "いいえ"], "Spin": ["フル音源とMVで違う箇所がある？", "はい", "いいえ"]};
for (const s of SONGS){
  const cq = CQ_SHEET[s.t];
  if (cq){ const fl = cq[3] || ""; s.cq = cq[0]; s.cqYes = cq[1]; s.cqNo = cq[2]; s.cqSheet = true; if (fl.includes("score")){ s.cqScore = true; } else { s.cqFree = true; } if (fl.includes("both")){ s.cqBoth = true; s.cqLast = true; } if (fl.includes("go")){ s.cqGo = true; } }
  else { delete s.cq; delete s.cqinv; }
}

const UNITS = DATA.units;
const AGENCY = DATA.agency;
const MAIN_CHARS = new Set(Object.entries(UNITS).filter(([u])=>!["MELLOW DEAR US","Special for Princess!"].includes(u)).flatMap(([,m])=>m));

document.getElementById("songCount").textContent = SONGS.length;

/* ---------- attribute functions: probability (0..1) that the statement is true for a song ---------- */
const JP = /[\u3041-\u309F\u30A1-\u30FA\u30FC-\u30FF\u4E00-\u9FFF\u3005]/;  // 中黒「・」だけでは日本語扱いにしない
const SYM = /[☆★♡♥♪!！?？◎＊*→⇄∞×↑＆&]/;
function hasChar(s, c){
  if (s.mc && c in s.mc) return s.mc[c];
  if (s.s === "ALL") return ((MAIN_CHARS.has(c) && c!=="滝維吹") || c==="佐賀美陣" || c==="椚章臣") ? 0.75 : 0.25;
  if (s.s === null) return 0.15;
  if (!s.s.includes(c)) return 0;
  return s.inf ? 0.85 : 1;
}
function hasUnitMember(s, u){
  if (s.s === "ALL") return (u==="MELLOW DEAR US"||u==="Special for Princess!") ? 0.4 : 0.9;
  if (s.s === null) return 0.3;
  if (s.s.some(c => UNITS[u].includes(c))) return 1;
  if (s.mc) { const m = Math.max(0, ...UNITS[u].map(c => s.mc[c] || 0)); if (m) return m; }
  return 0;
}
function count(s){ return Array.isArray(s.s) ? s.s.length : null; }

const QUESTIONS = [];
// 曲ごとの手動判定（キーワードの誤判定や、どちらとも取れる曲の調整）
const OVERRIDE_Q = {
  th_begin:  {"スタート♪ダッシュダッシュ！":0.5},
  th_end:    {"終わらないシンフォニア":0.5, "エンドレスヴィーデ":0.5},
  th_music:  {"Crossing×Heart":0, "Surprising Thanks!!":0, "Gratitude Resonance":0.5},
  th_flower: {"麗しのナイチンゲール":0, "Green to the sky":0.5},
  th_light:  {"SPLASHING WHIRLPOOL!!":0, "JEWEL STONE":0.5, "CELEBRATE!!":0.5},
  th_color:  {"Unpredictable Reincarnation":0},
  th_sky:    {"虹色のSeasons":0, "Hoppin' Season♪":0, "Smiling Flower's Season!":0, "Sleeper Mystery Train":0, "風早先輩の懺悔室！〜迷えるＥＳアイドル版〜":0},
  th_sweet:  {"SAKE OF LOVE":0},
  th_dance:  {"Spin":0.5},
  th_journey:{"ALWAYS HERO!":0, "Wandering Clown":0.5},
  th_event:  {"聖夜のギフトは欲張りに♥":0.75},
  th_smile:  {"ハピ・ム・CHU♡":0.75},
  th_unitname:{"天下無敵☆メテオレンジャー！":0.5, "Mellow Addiction":0.5, "Be My Princess♡":0.5},
};
function Q(id, text, f){
  const ov = OVERRIDE_Q[id];
  QUESTIONS.push({id, text, f: ov ? (s => (s.t in ov) ? ov[s.t] : f(s)) : f});
}
Q("solo","キャラ個人名義の曲？（1人歌唱でもMaMなどユニット名義はいいえ）", s => s.y==="solo" ? 1 : 0);
const MAIN_UNIT_NAMES = Object.keys(UNITS);
const OLD_SAME_NAME = new Set(["旧fine","旧Valkyrie"]);
const PAST_UNITS = new Set(["Double Face","Jin & Akiomi"]);
Q("unit","ソロ・シャッフル・合同曲・OB歌唱ではなく、歌唱名義が現存するユニット名そのもの？（fine・Eden・Knightsなど）", s => {
  if (s.yamb) return 0.25;                           // Trickstar結成前のスバル・真版
  if (OLD_SAME_NAME.has(s.a)) return 0.5;          // 旧fineなど：同じユニットとも別とも取れる
  if (s.a==="Adam" || s.a==="Eve") return 0.5;      // Edenのサブユニット
  if (s.y==="collab" || s.y==="vs") return 0.5;    // 合同曲・VS曲：現存ユニット同士なので判定が分かれる
  if (s.y!=="unit") return 0;
  return (MAIN_UNIT_NAMES.some(u => s.a===u || s.a.startsWith(u+"（"))) ? 1 : 0;
});
Q("subunit","EdenのAdam・Eve名義の曲？", s => (s.a==="Adam"||s.a==="Eve") ? 1 : 0);
Q("shuffle","シャッフル・臨時ユニット、今は活動していないユニット（五奇人・旧fine・Double Faceなど）、企画曲（究極の9曲・Jin & Akiomiなど）の曲？", s =>
  (s.y==="es" || s.yamb) ? 0.5 : ((s.y==="shuffle" || PAST_UNITS.has(s.a)) ? 1 : 0));
Q("es","ESオールスターズなどの全体曲？", s => s.y==="es" ? 1 : 0);
Q("vs","「〇〇 VS 〇〇」のVS曲？", s => s.y==="vs" ? 1 : 0);
Q("collab","2つのユニットが一緒に歌う合同曲？（VS曲以外）", s => s.y==="collab" ? 1 : 0);
Q("mv","あんスタMusicでMVが見られる？", s => s.mv==null ? 0.5 : (s.mv ? 1 : 0));
Q("sl","スタライ（DREAM LIVE）で披露されたことがある？", s => s.sl==null ? 0.5 : (s.sl ? 1 : 0));
Q("jp","曲名にひらがな・カタカナ・漢字が入っている？", s => JP.test(s.t) ? 1 : 0);
Q("sym","曲名に「☆」「♡」「!」などの記号が入っている？", s => SYM.test(s.t) ? 1 : 0);
const firstCh = s => s.t.normalize("NFKC").replace(/^[=√(（「『\s]+/,"").charAt(0);
const isLatin = s => /[A-Za-z0-9]/.test(firstCh(s));
const KW = (re) => s => re.test(s.t.normalize("NFKC")) ? 1 : 0;
Q("az","曲名がアルファベットで始まり、最初の文字がA〜Mのどれか？", s => isLatin(s) && /[A-Ma-m]/.test(firstCh(s)) ? 1 : 0);
Q("kana","曲名が日本語で始まり、読みが「あ行〜さ行」のどれかで始まる？", s => {
  if (isLatin(s)) return 0;
  if (!s.r) return 0.5;
  return /^[ぁ-ぞゔ]/.test(s.r) ? 1 : 0;
});
/* 頭文字（英字はアルファベット1文字ごと、日本語は読みの行ごと） */
for (const L of "ABCDEFGHIJKLMNOPQRSTUVWXYZ"){
  if (!SONGS.some(s => isLatin(s) && firstCh(s).toUpperCase()===L)) continue;
  Q("first:"+L, "曲名が「"+L+"」で始まる？", s => isLatin(s) && firstCh(s).toUpperCase()===L ? 1 : 0);
}
{
  const ROWS = [["あ","ぁ-おゔ"],["か","か-ご"],["さ","さ-ぞ"],["た","た-ど"],["な","な-の"],["は","は-ぽ"],["ま","ま-も"],["や","ゃ-よ"],["ら","ら-ろ"],["わ","ゎ-ん"]];
  for (const [name, range] of ROWS){
    const re = new RegExp("^["+range+"]");
    if (!SONGS.some(s => !isLatin(s) && s.r && re.test(s.r))) continue;
    Q("row:"+name, "曲名が日本語で始まり、読みが「"+name+"行」で始まる？", s => {
      if (isLatin(s)) return 0;
      if (!s.r) return 0.1;
      return re.test(s.r) ? 1 : 0;
    });
  }
}
Q("kw_star","曲名に「Star」「星」「スター」が入っている？", KW(/star|星|スター/i));
Q("kw_love","曲名に「Love」「恋」「愛」「Kiss」「Romance」が入っている？", KW(/love|恋|愛|romance|ロマンス|kiss|ラブ|らびゅ/i));
Q("kw_night","曲名に「Night」「夜」「月」「Moon」「Dark」が入っている？", KW(/night|夜|月|moon|dark/i));
Q("kw_kanji","曲名に漢字が入っている？", KW(/[一-鿿]/));
Q("kw_space","曲名が2語以上の英語（「Melody in the Dark」のように空白で区切られている）？", s => !JP.test(s.t) && /\s/.test(s.t.trim()) ? 1 : 0);
Q("kw_bang","曲名が「!」で終わる？", s => /[!！]$/.test(s.t.trim()) ? 1 : (/[!！]（with [^）]+）$/.test(s.t.trim()) ? 0.5 : 0));
/* 曲名のテーマ（曲名を知っていれば直感で答えられるもの） */
Q("th_begin","曲名に「始まり」「1st」「New」「Start」のどれかが入っている？",
  KW(/始まり|1st|\bnew\b|start/i));
Q("th_end","曲名に「終わり」「End」「Last」「ラスト」のどれかが入っている？",
  KW(/終わり|end|last|ラスト/i));
Q("th_wing","曲名に「羽」「翼」「蝶」「Feather」「Wing」など、羽ばたくものに関する言葉が入っている？",
  KW(/羽|翼|蝶|feather|\bwings?\b|bird|バード|鳥|butterfly|バタフライ|はばた|天使|angel|鵲|ナイチンゲール/i));
Q("th_music","曲名に「シンフォニア」「メロディ」「Song」「歌」など、音楽に関する言葉が入っている？",
  KW(/シンフォニア|フォルティシモ|ノクターン|輪舞曲|ワルツ|waltz|melody|メロディ|song|ソング|歌|唄|謳|music|ミュージック|ハミング|carol|anthem|sing|ユニゾン|harmony|symphony|ballad|jukebox|音楽|音頭|beat|ビート|disco|ディスコ|音/i));
Q("th_flower","曲名に花や植物に関する言葉（花・桜・Flower・Petal など）が入っている？",
  KW(/花|cherry|flower|フラワー|bloom|petal|桜|lys|rose|ローズ|dandelion|茉莉|acanthe|fleur|leaves|green|ナイチンゲール/i));
const LIGHT_KW = KW(/光|輝|shin|light|ライト|brilliant|bright|ひかり|ヒカリ|glitter|dazzl|crystal|jewel|halation|キラキラ|ピカ|pika|sunlit|sunny|sunshine|celebrat|radiant/i);
const STAR_KW = s => /star|星|スター/i.test(s.t.normalize("NFKC").replace(/イースター|スタート|trickstar/gi,""));
Q("th_light","曲名に光や輝きに関する言葉（光・Shine・Light・Brilliant など。Star・星は含めない）が入っている？",
  s => LIGHT_KW(s) ? 1 : (STAR_KW(s) ? 0.25 : 0));
Q("th_color","曲名に色の言葉（紅・Red・Blue・虹・白・金 など）が入っている？",
  KW(/紅|red|blue|ブルー|rouge|rainbow|虹|white|ホワイト|noir|black|crimson|vermilion|emerald|エメラルド|色|colors|golden|金色|茜|銀|ruby|琥珀|瑠璃|green|ピンク|pink/i));
const SEASON_KW = KW(/summer|サマー|夏|winter|冬|spring|(?<!青)春|autumn|秋|season|シーズン/i);
Q("th_season","曲名に季節が入っている？（夏・Summer・Season など）", SEASON_KW);
const EVENT_KW = KW(/christmas|クリスマス|halloween|ハロウィン|easter|イースター|valentine|バレンタイン|new year|年越|祭|birthday|wedding|treat/i);
Q("th_event","曲名に行事・イベントの言葉（Halloween・イースター・New Year・祭 など）が入っている？",
  s => EVENT_KW(s) ? 1 : (/カルナバル|festive/i.test(s.t) ? 0.5 : 0));  // カルナバル・Festiveはどちらとも取れる
// アプリMVの衣装（分かっている曲だけ。ほかは「どちらとも」なので、この質問は該当曲どうしを分けるときだけ出る）
// 1 = ユニット衣装、0.75 = たぶん、0.5 = どちらとも。載っていないMV曲はイベント・限定衣装（いいえ）。MVなしは「どちらとも」。
const UNIT_COSTUME = {"終わらないシンフォニア": 1, "RAINBOW CIRCUS": 1, "羽ばたきのフォルティシモ": 1, "Neo Sanctuary": 1, "Miracle Dream Traveler": 1, "Holy Angel's Carol": 1, "始まりのファンタジア": 1, "Never-ending Stage!!!!": 1, "Rebellion Star": 1, "CHERRY HAPPY STREAM": 1, "HEART→BEATER!!!!": 1, "虹色のSeasons": 1, "BREAKTHROUGH!": 1, "Welcome to the Trickstar Night☆": 1, "Infinite Star": 1, "ONLY YOUR STARS!": 1, "1st SING-ALONG☆": 1, "Unstoppable Love!": 1, "夢ノ咲流星隊歌": 1, "天下無敵☆メテオレンジャー！": 1, "流星花火": 1, "SUPER NOVA REVOLU5TAR": 1, "GROWING STARRY DAYS": 1, "アンリミテッド☆パワー!!!!!": 1, "メテオ・スクランブル☆流星隊!": 1, "Heart Heat Beat": 1, "Kiss of Life": 1, "翼モラトリアム": 1, "You’re Speculation": 1, "Distorted Heart": 1, "Hysteric Humanoid": 1, "Across the universe": 1, "THE GENESIS": 1, "Dance in the Apocalypse": 1, "Awakening Myth": 1, "Psyche’s Butterfly": 1, "魅惑劇": 1, "礼賛歌": 1, "Last Lament": 1, "Mémoire Antique": 1, "今宵月の館にて": 1, "凱旋歌": 1, "麗しのナイチンゲール": 1, "シュガー・スパイス方程式": 1, "歓迎☆トゥ・ウィンク雑技団": 1, "ハートプリズム・シンメトリー": 1, "2winkle Star Beat☆": 1, "TRICK with TREAT!!（with UNDEAD）": 1, "Play “Tag”": 1, "Mischievous Party Time!!": 1, "POLYPHONIC WORLD": 1, "Crazy Roulette": 1, "Be The Party Bee!": 1, "RISKY VENUS": 1, "PARANOIA STREET": 1, "Noisy:Beep": 1, "Foolish Alien": 1, "Melody in the Dark": 1, "ハニーミルクはお好みで": 1, "DESTRUCTION ROAD": 1, "Darkness 4": 1, "Gate of the Abyss": 1, "Valentine Eve’s Nightmare": 1, "IMMORAL WORLD": 1, "Savage Love Affair": 1, "Joyful×Box*": 1, "野うさぎマーチ♪": 1, "Love Ra*bits Party!!": 1, "Dream Collection": 1, "メルティ♡キッチン": 1, "メイド・イン・トキメキ♪": 1, "うさぎの森の音楽会": 1, "百花繚乱、紅月夜": 1, "百花繚乱、紅月夜（2025 ver.）": 1, "斬 ー決意ノ刃ー": 1, "祭夜絵巻": 1, "薄紅色の約束": 1, "月下無双、紅の舞": 1, "夜空、然りとて鵲は": 1, "炎纏焰踊千変万火": 1, "Voice of Sword": 1, "Silent Oath": 1, "Fight for Judge": 1, "Article of Faith": 1, "Knights the Phantom Thief": 1, "Grateful allegiance": 1, "Promise Swords": 1, "Castle of my Heart": 1, "Temptation Magic": 1, "Knockin' Fantasy": 1, "エメラルドプラネット": 1, "Magic for your “Switch”": 1, "A little bit UP!!": 1, "Blooming World": 1, "Festive!": 1, "君印 Be Ambitious!!": 1, "愉快痛快 That's alright!": 1, "ハンズクラフト": 1, "Dear World": 1, "Mellow Addiction": 1, "しょーがいゼッタイそーあい宣言♥": 1, "スキスキハンター♡": 1, "Be My Princess♡": 1, "BRAND NEW STARS!!": 1, "Ruler’s Truth": 1, "The Beast of the End": 1, "Trap For You": 1, "=EYE=": 1, "Stippling": 1, "Secret of Metropolis": 1, "Genuine Revelation": 1, "聖少年遊戯": 0.75, "Eccentric Party Night!!": 0.5, "Rainbow Stairway": 0.5, "ハナニナレ！": 0.5};
Q("mv_costume","アプリのMVで、ユニット衣装を着ている？", s => (s.t in UNIT_COSTUME) ? UNIT_COSTUME[s.t] : (s.mv ? 0 : 0.5));
Q("th_sky","曲名に海・水・空・宇宙に関する言葉（Ocean・雨・空・宇宙 など）が入っている？",
  KW(/海|水|ocean|sea|まりん|sailing|surf|cruise|aquarium|rain|雨|whirlpool|splash|sky|空|宙|universe|space|宇宙|galaxy|銀河|nebula|ネビュラ|orbit|planet|プラネット|彗星|流星|星の鳴動|stair|breeze|辻風|風|storm|ストーム|cloud/i));
Q("th_heart","曲名に「心」「Heart」「Soul」「ココロ」が入っている？",
  KW(/heart|ハート|心|ココロ|soul/i));
Q("th_fight","曲名に戦いや剣に関する言葉（Sword・Fight・斬・剣・War・Judge など）が入っている？",
  KW(/sword|fight|斬|剣|war\b|judge|battle|闘|戦|crush|strategy|punish|survivor|vs/i));
Q("th_oath","曲名に「誓い」「約束」「Promise」「Faith」など、ちかいや信じる気持ちの言葉が入っている？",
  KW(/oath|promise|約束|誓|faith|allegiance|believe|信|honesty|confidence|決意|vow/i));
Q("th_dance","曲名に「Dance」「舞」「踊り」「ワルツ」など、ダンスに関する言葉が入っている？",
  KW(/dance|dancin|ダンス|舞|踊|waltz|ワルツ|輪舞|ロンド|音頭|pirouette|swing/i));
Q("th_sweet","曲名に食べ物や甘い・香りの言葉（Sweet・ハニー・キッチン・Candy・Fragrance など）が入っている？",
  KW(/sweet|swee|ハニー|honey|sugar|シュガー|スパイス|spicy|キッチン|candy|キャンディ|chocola|lemon|yummy|milk|ミルク|wine|ティータイム|cafeteria|fragrance|香|cherry|bubble gum|smoothie|berry|ベリイ|drops|どろっぷす|sake/i));
Q("th_journey","曲名に旅や道に関する言葉（Road・旅・Journey・Traveler・道 など）が入っている？",
  KW(/road|ロード|旅|journey|travel|trip|道|way|stairway|wayfarer|wander|sailing|cruise|片道|train|トレイン|adventure|アドベンチャー|路/i));
Q("th_world","曲名に「World」「世界」「Universe」が入っている？",
  KW(/world|世界|universe|land|ランド/i));
Q("th_smile","曲名に「Smile」「Happy」「幸せ」など、笑顔や楽しさの言葉が入っている？",
  KW(/smile|happy|ハッピー|はっぴぃ|幸|joy|fun|笑|愉快|wonderful|happiness|thanks|celebrat|party|パーティ|festive|陽|sunny/i));
Q("th_number","曲名に数字や数を表す言葉（1st・Seven・5・十 など）が入っている？",
  KW(/[0-9]|\bone\b|\btwo\b|\bseven\b|\bfirst\b|五色|千|万|十|百|四|\bten\b|∞/i));
Q("th_unitname","曲名に、歌っているユニット名やキャラ名が入っている？（「Magic for your “Switch”」など）",
  KW(/switch|knights|trickstar|ra\*bits|rabits|2wink|トゥ・ウィンク|紅月|流星隊|eden|mellow addiction|princess|メテオレンジャー|風早|valkyrie/i));
Q("th_stage","曲名に「劇」「Stage」「Show」「Circus」など、舞台に関する言葉が入っている？",
  KW(/劇|stage|theatre|theater|show|circus|サーカス|dramatic|screen|夢舞台|play\b|ゲーム|game|遊戯/i));
Q("th_life","曲名に「Life」「Living」「命」「生」など、いのちに関する言葉が入っている？",
  KW(/life|living|命|生|alive|resurrection|reincarnation|engrave/i));
Q("th_secret","曲名に「Secret」「Mystery」「Mystic」など、秘密やなぞに関する言葉が入っている？",
  KW(/secret|mystery|mystic|謎|秘|おんみつ|ミエナイ|masquerade|仮面|phantom|迷宮|maze|メイズ/i));
Q("n2","歌っているのはちょうど2人？", s => { const n=count(s); return n===null ? (s.s==="ALL"?0:0.2) : (n===2?1:0); });
Q("n5","歌っているのは5人以上？", s => { const n=count(s); return n===null ? (s.s==="ALL"?1:0.5) : (n>=5?1:0); });
for (const [ag, units] of Object.entries(AGENCY)){
  const members = units.flatMap(u => UNITS[u]);
  Q("ag:"+ag, ag+"のアイドルが歌っている？", s => {
    if (s.s === "ALL") return 0.95;
    if (s.s === null) return 0.5;
    return s.s.some(c => members.includes(c)) ? 1 : 0;
  });
}
for (const u of Object.keys(UNITS)){
  Q("u:"+u, u+"のメンバーが歌っている？", s => hasUnitMember(s,u));
}
const charSet = new Set();
SONGS.forEach(s => Array.isArray(s.s) && s.s.forEach(c => charSet.add(c)));
for (const c of charSet){
  Q("c:"+c, c+"が歌っている？", s => hasChar(s,c));
}

/* ---------- answer model ---------- */
const ANSWERS = [
  {k:"yes",  label:"はい",       cls:"a-yes", pT:.80, pF:.02},
  {k:"prob", label:"たぶんそう",  cls:"a-yes", pT:.14, pF:.05},
  {k:"dk",   label:"わからない",  cls:"",      pT:.04, pF:.04},
  {k:"pno",  label:"たぶん違う",  cls:"a-no",  pT:.015,pF:.14},
  {k:"no",   label:"いいえ",      cls:"a-no",  pT:.005,pF:.75},
];
const like = (f, a) => f*a.pT + (1-f)*a.pF;
/* 決め打ち質問（シート版）では、選択肢ラベルをその曲の肯定／否定ラベルに差し替える */
function ansLabel(qi, ai){
  const q = QUESTIONS[qi];
  if (q && q.yes != null && q.no != null && q.yes !== "はい")
    return [q.yes, "たぶん"+q.yes, "わからない", "たぶん"+q.no, q.no][ai];
  return ANSWERS[ai].label;
}

/* ---------- precompute attribute matrix ---------- */
// ゲストがいる曲は「メインだけ」と「ゲスト込み」で判定が変わる質問を「どちらとも」にする
// ほぼ確定したときの「決め手」質問：その曲名にしかない単語を1つ選んで「曲名に「◯◯」が入っている？」と聞く
const CONFIRM_STOP = new Set(["the","and","for","you","your","with","love","star","stars","new","all","one","our","not","are","its","dear","song","heart","night","dream","sweet","happy","party","world","smile","light","days","day","moon","magic"]);
const NORM_T = SONGS.map(s => s.t.normalize("NFKC").toLowerCase());
const CONFIRM_Q = SONGS.map((s, si) => {
  if (s.cq){
    // 用意された決め手質問。同じ質問文の曲はまとめて「はい」、ほかの曲は「どちらとも」
    const yes = s.cqinv ? 0 : 1;
    QUESTIONS.push({id:"confirm:"+si, text:s.cq, yes:s.cqYes, no:s.cqNo, f: s.cqFree ? (x => 0.5) : (x => x.cq === s.cq ? yes : 0.5), confirm:true});
    return QUESTIONS.length-1;
  }
  // ソロ曲は決め打ち質問なし（シートでも用意していない）。曲名の単語からの自動生成もしない
  if (s.y === "solo") return -1;
  const nt = s.t.normalize("NFKC");
  const raw = [];
  for (const m of nt.matchAll(/[A-Za-z][A-Za-z'’]{2,}|[0-9]{3,}|[\u4E00-\u9FFF々]{2,}|[\u30A0-\u30FFー]{3,}|[\u3040-\u309F]{3,}/g)){
    let w = m[0].replace(/^・+|・+$/g,"");
    if (w.length < 2) continue;
    if (/^[\u3040-\u309F]+$/.test(w)){
      // ひらがなは、漢字やカタカナに挟まれた送り仮名・助詞の切れ端になりやすいので、前後が区切りのときだけ使う
      const before = nt[m.index-1] || "", after = nt[m.index+m[0].length] || "";
      if (/[\u4E00-\u9FFF々\u30A1-\u30FA\u30FC]/.test(before+after)) continue;
    }
    raw.push(w);
  }
  const toks = [];  // [単語, 優先度（小さいほど優先）]
  for (const w of raw){
    if (CONFIRM_STOP.has(w.toLowerCase())) continue;
    if (/^[\u4E00-\u9FFF々]{5,}$/.test(w)){   // 長い漢字の連なりは、末尾2字→先頭2字→全体の順で区切りの良さそうな所を使う
      toks.push([w.slice(-2),0],[w.slice(0,2),1],[w,3]);
    } else toks.push([w, /^[A-Za-z]/.test(w) ? -w.length/100 : 2]);
  }
  let best=null, bestCnt=Infinity, bestPri=Infinity;
  for (const [w,pri] of toks){
    const lw = w.toLowerCase();
    const cnt = NORM_T.filter(x => x.includes(lw)).length;
    if (cnt < bestCnt || (cnt === bestCnt && pri < bestPri)){ best=w; bestCnt=cnt; bestPri=pri; }
  }
  if (!best) return -1;
  const lw = best.toLowerCase();
  QUESTIONS.push({id:"confirm:"+si, text:"曲名に「"+best+"」が入っている？", f: x => x.t.normalize("NFKC").toLowerCase().includes(lw) ? 1 : 0, confirm:true});
  return QUESTIONS.length-1;
});
const M = QUESTIONS.map(q => Float32Array.from(SONGS, s => {
  const a = q.f(s);
  if (!s.g) return a;
  const b = q.f({...s, s: [...s.s, ...s.g]});
  return a === b ? a : 0.5;
}));

/* ---------- state ---------- */
let state;
function reset(){
  state = { asked:[], rejected:new Set(), phase:"intro", guessIdx:null, guesses:0, qcache:new Map(), cqDown:new Map(), cqDoneGo:new Set() };
}
reset();

function posterior(){
  const p = new Float64Array(SONGS.length).fill(1);
  // 決め手に「わからない／たぶん否定／否定」と答えられた曲（続行なし）は信ぴょう性を下げてある
  if (state.cqDown) for (const [i, info] of state.cqDown) p[i] *= info.f;
  for (const {qi, ai} of state.asked){
    const row = M[qi], a = ANSWERS[ai];
    for (let i=0;i<p.length;i++) p[i] *= like(row[i], a);
  }
  state.rejected.forEach(i => p[i] = 0);
  let sum = 0; for (const v of p) sum += v;
  if (sum === 0) return p;
  for (let i=0;i<p.length;i++) p[i] /= sum;
  return p;
}
function entropy(p){ let h=0; for (const v of p) if (v>1e-12) h -= v*Math.log2(v); return h; }

function bestQuestion(p){
  const askedSet = new Set(state.asked.map(x=>x.qi));
  // restrict to plausible songs for speed
  const idx = []; for (let i=0;i<p.length;i++) if (p[i] > 1e-6) idx.push(i);
  let best=-1, bestScore=Infinity; const scored=[];
  // 「〇行で始まる？」「〇で始まる？」の総当たりを避ける：同じ系統は1ゲーム1問まで。
  // ただし候補が5曲以下まで絞れていて、ほかに区別する方法がないときだけ2問目以降を許す。
  const pSum = p.reduce((x,y)=>x+y,0) || 1;
  const alive = p.filter(v => v/pSum > 0.01).length;
  // 有力な候補（確率1%以上）がみんな同じ答えになる質問は、候補が動かないので出さない
  const plaus = []; for (let i=0;i<p.length;i++) if (p[i]/pSum >= 0.01) plaus.push(i);
  const usedFamily = new Set(state.asked.map(x => QUESTIONS[x.qi].id.split(":")[0]).filter(f => f==="row" || f==="first"));
  // 「Aで始まる？」に はい と答えたあとに「Dで始まる？」のような、答えが決まっている質問は出さない
  const settledFamily = new Set(state.asked.filter(x => x.ai <= 1).map(x => QUESTIONS[x.qi].id.split(":")[0]).filter(f => f==="row" || f==="first"));
  for (let pass=0; pass<2 && best<0; pass++){
  // 1周目は使用済みの系統（〇で始まる？／〇行で始まる？）を出さない。ほかに候補を動かせる質問がないときだけ2周目で許す
  if (pass===1 && alive > 5) break;
  for (let qi=0; qi<QUESTIONS.length; qi++){
    if (askedSet.has(qi) || QUESTIONS[qi].confirm) continue;
    const fam = QUESTIONS[qi].id.split(":")[0];
    if (pass===0 && usedFamily.has(fam)) continue;
    if (settledFamily.has(fam)) continue;
    const row = M[qi];
    if (plaus.length > 1){
      let lo=1, hi=0; for (const i of plaus){ if (row[i]<lo) lo=row[i]; if (row[i]>hi) hi=row[i]; }
      if (hi - lo < 0.5) continue;
    }
    let exp = 0;
    for (const a of [ANSWERS[0], ANSWERS[4], ANSWERS[1], ANSWERS[3]]){
      let pa = 0; const post = [];
      for (const i of idx){ const v = p[i]*like(row[i], a); post.push(v); pa += v; }
      if (pa <= 0) continue;
      let h = 0; for (const v of post){ const q = v/pa; if (q>1e-12) h -= q*Math.log2(q); }
      exp += pa*h;
    }
    // normalize by mass of the 4 answers considered
    scored.push([qi, exp]);
    if (exp < bestScore - 1e-9){ bestScore = exp; best = qi; }
  }
  }
  // 最初の3問は、情報量がほぼ同じくらい良い質問（最良との差0.5bit以内・上位12問）からランダムに選ぶ。
  // 同じ回答の流れでは同じ質問を出す（戻る→同じ質問）ために、回答の並びごとに選んだ結果を覚えておく。
  if (state.asked.length < RANDOM_FIRST && !NO_RANDOM){
    const key = state.asked.map(x=>x.qi+":"+x.ai).join(",");
    if (state.qcache.has(key) && !askedSet.has(state.qcache.get(key))) return state.qcache.get(key);
    const pool = scored.filter(([,s]) => s <= bestScore + 0.5).sort((a,b)=>a[1]-b[1]).slice(0,12);
    const pick = pool[Math.floor(Math.random()*pool.length)][0];
    state.qcache.set(key, pick);
    return pick;
  }
  return best;
}
const RANDOM_FIRST = 3;
const UNIT_QI = QUESTIONS.findIndex(q => q.id==="unit");
const COSTUME_QI = QUESTIONS.findIndex(q => q.id==="mv_costume");
let NO_RANDOM = false;

// 予想する前に、2番手の候補と見分けられる質問が残っていればそれを先に聞く（当てずっぽうの2択予想を避ける）
function separatingQuestion(a, b){
  const asked = new Set(state.asked.map(x=>x.qi));
  // 「〇で始まる？」に はい（たぶんそう含む）と答えた系統は答えが決まっているので、見分け質問でも出さない
  const settled = new Set(state.asked.filter(x => x.ai <= 1).map(x => QUESTIONS[x.qi].id.split(":")[0]).filter(f => f==="row" || f==="first"));
  // 一度使った系統（〇で始まる？／〇行で始まる？）は、ほかに見分けられる質問がないときだけ使う（乱れ打ち防止）
  const used = new Set(state.asked.map(x => QUESTIONS[x.qi].id.split(":")[0]).filter(f => f==="row" || f==="first"));
  let best=-1, bestD=0.49;
  for (let pass=0; pass<2 && best<0; pass++){
    for (let qi=0; qi<QUESTIONS.length; qi++){
      if (asked.has(qi) || QUESTIONS[qi].confirm) continue;
      const fam = QUESTIONS[qi].id.split(":")[0];
      if (settled.has(fam)) continue;
      if (pass===0 && used.has(fam)) continue;
      const d = Math.abs(M[qi][a]-M[qi][b]);
      if (d > bestD){ bestD=d; best=qi; }
    }
  }
  return best;
}
// 決め手で否定された後の精査用：通常の選出で質問が尽きたときでも、
// 有力候補の間で少しでも答えが割れる質問があればそれを出す（追加質問を確実に発生させる）
function fallbackQuestion(p){
  const asked = new Set(state.asked.map(x=>x.qi));
  const pSum = p.reduce((x,y)=>x+y,0) || 1;
  const plaus = []; for (let i=0;i<p.length;i++) if (p[i]/pSum >= 0.01) plaus.push(i);
  if (plaus.length < 2) return -1;
  const used = new Set(state.asked.map(x => QUESTIONS[x.qi].id.split(":")[0]).filter(f => f==="row" || f==="first"));
  let best=-1, bestD=0;
  for (let pass=0; pass<2 && best<0; pass++){
    for (let qi=0; qi<QUESTIONS.length; qi++){
      if (asked.has(qi) || QUESTIONS[qi].confirm) continue;
      if (pass===0 && used.has(QUESTIONS[qi].id.split(":")[0])) continue;
      const row = M[qi];
      let lo=1, hi=0; for (const i of plaus){ if (row[i]<lo) lo=row[i]; if (row[i]>hi) hi=row[i]; }
      if (hi-lo > bestD){ bestD = hi-lo; best = qi; }
    }
  }
  return best;
}
const SURE_TOP = 0.9;
function decide(p){
  let topI = 0; for (let i=1;i<p.length;i++) if (p[i]>p[topI]) topI=i;
  const top = p[topI], n = state.asked.length;
  if (state.guesses >= 4 || n >= 40 || top === 0) return {giveup:true};
  const qi = bestQuestion(p);
  const cq = CONFIRM_Q[topI];
  const cqAsked = cq >= 0 && state.asked.some(x => x.qi === cq);
  // 候補が実質1曲（画面表示の「候補 約1曲」＝2^エントロピーの四捨五入が1）まで絞れたら、
  // 通常質問や見分け質問より先に決め手へ移る。決め手に答えたら即予想する
  const pSum = p.reduce((x,y)=>x+y,0) || 1;
  let ph = 0; for (const v of p){ const q = v/pSum; if (q > 1e-12) ph -= q*Math.log2(q); }
  // 1位の確率が SURE_TOP 以上のときも同じ扱い（前の回答ともう矛盾している曲を消すだけの見分け質問を省く）
  const alive1 = Math.max(1, Math.round(Math.pow(2, ph))) <= 1 || top/pSum >= SURE_TOP;
  // 「決め打ち続行」の曲は、決め手にどう答えても（否定・わからない含む）そのまま推定楽曲を表示する
  if (state.cqDoneGo && state.cqDoneGo.has(topI)) return {guess:topI};
  // 決め手はシート掲載曲すべて（シート外は自動生成）に出す
  const go = !!SONGS[topI].cqGo;
  let sec=-1; for (let i=0;i<p.length;i++) if (i!==topI && (sec<0 || p[i]>p[sec])) sec=i;
  const sepQ = () => (sec >= 0 && p[sec] >= top*0.02 && n < 38) ? separatingQuestion(topI, sec) : -1;
  // 決め手で信ぴょう性が下がった曲（続行なし）は、追加質問3問で精査してからでないと予想しない
  const dInfo = state.cqDown && state.cqDown.get(topI);
  const downed = !!dInfo && (n - dInfo.at) < 3;
  if (alive1){
    if (cq >= 0 && !cqAsked && n < 39) return {ask:cq};
    if (downed && n < 39){
      const sq = sepQ();
      if (sq >= 0) return {ask:sq};
      if (qi >= 0) return {ask:qi};
      const fq = fallbackQuestion(p);
      if (fq >= 0) return {ask:fq};
      // もう区別できる質問が残っていない場合は、決め手を否定された曲ではなく次点を予想する
      // （例：百花繚乱、紅月夜の原曲／2025 ver. は「滝維吹が歌っている？」でしか区別できない）
      let alt=-1; for (let i=0;i<p.length;i++) if (!state.cqDown.has(i) && !state.rejected.has(i) && (alt<0 || p[i]>p[alt])) alt=i;
      if (alt >= 0 && p[alt] >= 0.05) return {guess:alt};
    }
    return {guess:topI};
  }
  const shouldGuess = top >= 0.8 || (n >= 22 && top >= 0.25) || n >= 30 || qi < 0;
  if (!shouldGuess) return {ask:qi};
  if (downed && n < 39){
    const sq = sepQ();
    if (sq >= 0) return {ask:sq};
    if (qi >= 0) return {ask:qi};
    const fq = fallbackQuestion(p);
    if (fq >= 0) return {ask:fq};
  }
  // 見分け質問を先に片付けてから、決め手を「最後の決め打ち」として出す
  if (cq >= 0 && !cqAsked){
    const sq = sepQ();
    if (sq >= 0) return {ask:sq};
    if (n < 39) return {ask:cq};
    return {guess:topI};
  }
  if (cq >= 0 && cqAsked) return {guess:topI};
  const sq2 = sepQ();
  if (sq2 >= 0) return {ask:sq2};
  return {guess:topI};
}

/* ---------- rendering ---------- */
const stage = document.getElementById("stage");
const histEl = document.getElementById("history");
const histPanel = document.getElementById("historyPanel");
const histTitle = document.getElementById("historyTitle");
const extra = document.getElementById("extraPanel");

function el(tag, attrs={}, ...kids){
  const e = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)){
    if (k==="class") e.className=v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k,v);
  }
  for (const k of kids) e.append(k);
  return e;
}

/* 正解の曲が分かったとき、データと回答が食い違った質問かどうか */
function mismatchOf(qi, ai, songIdx){
  const f = M[qi][songIdx];
  if (f>=0.85 && ai>=3) return "はい";
  if (f<=0.15 && ai<=1) return "いいえ";
  return null;
}
function renderHistory(songIdx = null){
  histEl.replaceChildren(...state.asked.map(({qi,ai}) => {
    const mm = songIdx === null ? null : mismatchOf(qi, ai, songIdx);
    const li = el("li",{class: mm ? "mm" : ""}, el("span",{}, QUESTIONS[qi].text+"　"), el("b",{}, ansLabel(qi, ai)));
    if (mm) li.append(el("em",{class:"mm-tag"}, "データでは「"+mm+"」"));
    return li;
  }));
  const n = songIdx === null ? 0 : state.asked.filter(({qi,ai}) => mismatchOf(qi,ai,songIdx)).length;
  histTitle.textContent = songIdx === null ? "これまでの回答"
    : (n ? "これまでの回答（データと食い違い "+n+"件）" : "これまでの回答（食い違いなし）");
  histPanel.hidden = state.asked.length === 0;
}

function songCard(s, big=true){
  const typeLabel = {unit:"ユニット曲",solo:"ソロ曲",shuffle:"シャッフル・企画曲",es:"全体曲",vs:"VS曲",collab:"合同曲"}[s.y];
  const chips = el("p",{class:"facts"}, [typeLabel, s.mv ? "MVあり" : "MVなし", s.sl ? "スタライ披露あり" : "スタライ披露なし"].join("　/　"));
  return [el(big?"p":"strong",{class: big?"guess-title":""}, s.t),
          el("p",{class:"guess-artist"}, "歌：" + s.a), chips];
}

function listenLink(s){
  if (!s.fw) return "";
  return el("p",{class:"mvlink"}, el("a",{href:s.fw, target:"_blank", rel:"noopener"}, /sonymusic/.test(s.fw) ? "ソニーミュージックのアーティストページ" : "配信サービスで聴く"));
}
function mvLink(s){
  if (s.yt){
    const url = "https://www.youtube.com/watch?v="+s.yt;
    return el("div",{class:"mvbox"},
      el("div",{class:"mvframe"}, el("iframe",{src:"https://www.youtube-nocookie.com/embed/"+s.yt, title:s.t+" MV", loading:"lazy", allow:"accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen", allowfullscreen:""})),
      el("p",{class:"mvlink"}, el("a",{href:url, target:"_blank", rel:"noopener"}, s.ytm ? "ソロメドレーMVをYouTubeで開く" : "YouTubeで開く")));
  }
  if (!s.mv) return "";
  const q = encodeURIComponent(s.t.replace(/（[^）]*ver\.）$/,"") + " あんスタ MV");
  return el("p",{class:"mvlink"}, el("a",{href:"https://www.youtube.com/results?search_query="+q, target:"_blank", rel:"noopener"}, "YouTubeでMVを検索する"));
}

function renderIntro(){
  extra.hidden = true;
  stage.replaceChildren(
    el("p",{class:"question"}, "あんスタの曲をひとつ思い浮かべてください。"),
    el("p",{class:"lead"}, "予想は4回までです。自信がない質問は「たぶん」や「わからない」を選んでください。"),
    el("div",{class:"row"}, el("button",{class:"primary", id:"startBtn", onclick:()=>{state.phase="ask"; step();}}, "はじめる"))
  );
}

function renderQuestion(qi, p){
  const top = Math.max(...p);
  // 候補数は「確率の散らばり具合」から見た実質的な曲数（2^エントロピー）。最初は全曲、絞れるほど1曲に近づく
  const sum = p.reduce((x,y)=>x+y,0) || 1;
  let h = 0; for (const v of p){ const q = v/sum; if (q > 1e-12) h -= q*Math.log2(q); }
  const alive = Math.max(1, Math.round(Math.pow(2, h)));
  const conf = Math.round(top/sum*100);
  const meter = el("div",{class:"meter", role:"progressbar", "aria-valuenow":String(conf), "aria-valuemin":"0","aria-valuemax":"100","aria-label":"確信度"}, el("i"));
  const answers = el("div",{class:"answers"}, ...ANSWERS.map((a,ai) =>
    el("button",{class:a.cls, id:"ans-"+a.k, onclick:()=>answer(qi,ai)}, ansLabel(qi, ai))));
  stage.replaceChildren(
    el("div",{class:"qmeta"}, el("span",{class:"qno"}, el("b",{}, String(state.asked.length+1)), "問目"),
       el("span",{}, "候補 約"+alive+"曲 ／ 確信度 "+conf+"%")),
    meter,
    el("p",{class:"question"}, QUESTIONS[qi].text),
    answers,
    el("div",{class:"row sub-actions"},
      el("button",{class:"ghost", id:"undoBtn", onclick:undo, ...(state.asked.length?{}:{disabled:""})}, "ひとつ戻る"),
      el("button",{class:"ghost", id:"restartBtn", onclick:restart}, "最初から"))
  );
  requestAnimationFrame(()=> meter.firstChild.style.width = conf+"%");
}

function renderGuess(i, p){
  const s = SONGS[i];
  state.guessIdx = i;
  stage.replaceChildren(
    el("div",{class:"qmeta"}, el("span",{class:"qno"}, "予想 ", el("b",{}, String(state.guesses+1)), "回目"), el("span",{}, state.asked.length+"問の回答から")),
    el("p",{class:"lead"}, "思い浮かべたのは、この曲ですか？"),
    ...songCard(s),
    el("div",{class:"row"},
      el("button",{class:"primary", id:"rightBtn", onclick:()=>finish(true)}, "この曲で正解"),
      el("button",{id:"wrongBtn", onclick:wrongGuess}, "ちがう曲"),
    )
  );
  renderCandidates(p, i);
}

function renderCandidates(p, exclude){
  const order = [...p.keys()].filter(i=>i!==exclude && p[i]>0.002).sort((a,b)=>p[b]-p[a]).slice(0,5);
  if (!order.length){ extra.hidden = true; return; }
  extra.hidden = false;
  extra.replaceChildren(el("h2",{}, "ほかの候補"),
    el("ul",{class:"cands"}, ...order.map(i => el("li",{}, el("strong",{}, SONGS[i].t+"（"+SONGS[i].a+"）"), el("em",{}, Math.round(p[i]*100)+"%")))));
}

function renderGiveUp(p){
  stage.replaceChildren(
    el("p",{class:"question"}, "4回予想しても当たらなかったので、ここで降参です。"),
    el("p",{class:"lead"}, "正解の曲を選ぶと、どの回答がこちらのデータと食い違っていたか確認できます。"),
    el("input",{type:"search", id:"songSearch", placeholder:"曲名で検索", "aria-label":"正解の曲名で検索"}),
    el("div",{class:"results", id:"results"}),
    el("div",{class:"row"}, el("button",{class:"primary", id:"againBtn", onclick:restart}, "もう一度あそぶ"))
  );
  const input = stage.querySelector("#songSearch"), res = stage.querySelector("#results");
  const norm = t => t.normalize("NFKC").toLowerCase().replace(/\s/g,"");
  const show = () => {
    const q = norm(input.value);
    const list = q ? SONGS.map((s,i)=>[s,i]).filter(([s])=>norm(s.t).includes(q)).slice(0,30) : [];
    res.replaceChildren(...list.map(([s,i]) => el("button",{onclick:()=>reveal(i)}, s.t+"（"+s.a+"）")));
  };
  input.addEventListener("input", show);
  renderCandidates(p, -1);
}

function reveal(i){
  const s = SONGS[i];
  renderHistory(i);
  const mism = state.asked.filter(({qi,ai}) => {
    const f = M[qi][i];
    return (f>=0.85 && ai>=3) || (f<=0.15 && ai<=1);
  });
  extra.hidden = false;
  extra.replaceChildren(
    el("h2",{}, "正解：「"+s.t+"」"),
    ...songCard(s,false).slice(1),
    mvLink(s),
    listenLink(s),
    mism.length
      ? el("div",{}, el("p",{class:"lead"}, "こちらのデータと答えが食い違った質問："),
          el("ul",{class:"mismatch"}, ...mism.map(({qi,ai}) => el("li",{}, QUESTIONS[qi].text+" → 回答「"+ansLabel(qi, ai)+"」／データでは「"+(M[qi][i]>=0.85?"はい":"いいえ")+"」"))))
      : el("p",{class:"lead"}, "回答とデータの食い違いはありませんでした。質問が足りずに絞り込めなかったようです。"),
    shareRow("「"+s.t+"」は当てられませんでした…！あなたの1曲は当てられる？", songShareUrl(s))
  );
}

/* ---------- share ---------- */
// 公開先のURL。空のままなら、今開いているページのURLを使う
const SITE_URL = "https://mmtnhshs.github.io/enstars-musicguess/";
const SHARE_TAG = "ENST楽曲当てゲーム";
function pageUrl(){ return SITE_URL || (location.origin + location.pathname); }
// 曲ごとのシェア用ページ（s/曲ID.html）。そのページに曲ごとのカード画像が設定されている
function songShareUrl(s){ return SITE_URL ? SITE_URL + "s/" + s.id + ".html" : pageUrl(); }
function shareRow(text, url){
  url = url || pageUrl();
  const x = "https://twitter.com/intent/tweet?text="+encodeURIComponent(text)+"&url="+encodeURIComponent(url)+"&hashtags="+encodeURIComponent(SHARE_TAG);
  const line = "https://social-plugins.line.me/lineit/share?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(text);
  const copyBtn = el("button",{class:"share", type:"button"}, "リンクをコピー");
  copyBtn.onclick = async () => {
    try { await navigator.clipboard.writeText(text+" "+url); copyBtn.textContent = "コピーしました"; }
    catch(e){ copyBtn.textContent = "コピーできませんでした"; }
    setTimeout(()=>{ copyBtn.textContent = "リンクをコピー"; }, 2000);
  };
  return el("div",{class:"share-row"},
    el("a",{class:"share", href:x, target:"_blank", rel:"noopener"}, "Xでシェア"),
    el("a",{class:"share", href:line, target:"_blank", rel:"noopener"}, "LINEで送る"),
    copyBtn);
}

function finish(ok){
  extra.hidden = true;
  const s = SONGS[state.guessIdx];
  renderHistory(state.guessIdx);
  stage.replaceChildren(
    el("div",{class:"qmeta"}, el("span",{class:"qno"}, "正解"), el("span",{}, state.asked.length+"問の回答・予想"+(state.guesses+1)+"回目で当たりました")),
    ...songCard(s),
    mvLink(s),
    listenLink(s),
    el("div",{class:"row"}, el("button",{class:"primary", id:"againBtn", onclick:restart}, "もう一度あそぶ")),
    shareRow("「"+s.t+"」を"+state.asked.length+"問の質問で当てられました！", songShareUrl(s))
  );
}

/* ---------- flow ---------- */
function step(){
  renderHistory();
  if (state.phase === "intro"){ renderIntro(); return; }
  extra.hidden = true;
  const p = posterior();
  const d = decide(p);
  if (d.giveup){ renderGiveUp(p); return; }
  if (d.guess !== undefined){ renderGuess(d.guess, p); return; }
  renderQuestion(d.ask, p);
}
function answer(qi, ai){
  state.asked.push({qi, ai});
  // 決め手への回答の扱い：続行ありの曲はどう答えてもそのまま予想へ。
  // 続行なしの曲は「わからない／たぶん否定／否定」なら信ぴょう性を下げて追加質問で精査する
  if (QUESTIONS[qi].confirm){
    const si = CONFIRM_Q.indexOf(qi);
    if (si >= 0){
      if (SONGS[si].cqGo) state.cqDoneGo.add(si);
      else if (ai >= 2) state.cqDown.set(si, {f:0.3, at:state.asked.length});
    }
  }
  step();
}
function undo(){ state.asked.pop(); step(); }
function wrongGuess(){
  state.rejected.add(state.guessIdx); state.guesses++;
  if (state.guesses >= 4){ renderHistory(); renderGiveUp(posterior()); return; }
  step();
}
function restart(){ reset(); state.phase="ask"; step(); }

// 収録曲の検索（曲名・歌唱名義・読み・歌唱キャラで探せる）
(function(){
  const input = document.getElementById("catalogSearch"), list = document.getElementById("catalogList"), count = document.getElementById("catalogCount");
  const norm = x => (x||"").normalize("NFKC").toLowerCase().replace(/[\s・、,.!?！？'’"“”♪☆★♡♥◎＊*~～\-ー]/g,"");
  const typ = {unit:"ユニット曲",solo:"ソロ曲",shuffle:"シャッフル・企画曲",es:"全体曲",vs:"VS曲",collab:"合同曲"};
  const keys = SONGS.map(s => norm(s.t+"|"+s.a+"|"+(s.r||"")+"|"+(Array.isArray(s.s)?s.s.join("|"):"")));
  const show = () => {
    const raw = input.value.trim().normalize("NFKC").toLowerCase();
    const q = norm(input.value);
    if (!raw){ list.replaceChildren(); count.textContent = ""; return; }
    // 「☆」「♡」など記号だけで探したときは、曲名の記号そのものを探す
    const hits = q ? SONGS.filter((s,i) => keys[i].includes(q)) : SONGS.filter(s => s.t.normalize("NFKC").toLowerCase().includes(raw));
    count.textContent = hits.length ? hits.length+"曲見つかりました" : "見つかりませんでした（収録されていない曲かもしれません）";
    list.replaceChildren(...hits.slice(0,50).map(s => el("li",{}, el("strong",{}, s.t), el("span",{}, s.a+"・"+typ[s.y]+(s.mv?"・MVあり":"")+(s.sl?"・スタライ披露あり":"")))));
    if (hits.length > 50) list.append(el("li",{class:"more"}, "ほか"+(hits.length-50)+"曲。もう少し絞り込んでください"));
  };
  input.addEventListener("input", show);
})();
document.getElementById("footerShare").replaceChildren(shareRow("思い浮かべたあんスタの1曲を、質問に答えて当ててもらうゲーム。"));
step();
