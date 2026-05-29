/* ===========================================
   quiz.js  -  阪大外語 25言語診断エンジン
   =========================================== */

// ===== 25 言語データ =====
const LANGUAGES = {
  chinese: {
    name: "中国語",
    nativeName: "中文 (Zhōngwén)",
    flag: "🇨🇳",
    region: "中国・東アジア",
    description: "世界最多の話者数を誇る言語。ビジネス・文化・歴史あらゆる面で存在感抜群。漢字文化圏のあなたには親しみやすいはず。",
    traits: ["実用主義者", "スケール好き", "ビジネス志向"],
    careers: "ビジネス、外交、観光、メディア",
    difficulty: "中級",
    speakers: "13億人以上",
    scores: {}
  },
  korean: {
    name: "朝鮮語",
    nativeName: "한국어 / 조선말",
    flag: "🇰🇷",
    region: "中国・東アジア",
    description: "K-POP・ドラマ・食文化で世界を席巻。論理的な構造で日本語話者が学びやすく、近隣文化への深い理解につながる。",
    traits: ["トレンドセンサー", "感情豊か", "文化オタク"],
    careers: "エンタメ、観光、IT、外交",
    difficulty: "初中級",
    speakers: "8000万人",
    scores: {}
  },
  mongolian: {
    name: "モンゴル語",
    nativeName: "Монгол хэл",
    flag: "🇲🇳",
    region: "中国・東アジア",
    description: "草原と自由の言語。希少価値が高く、研究者・外交官・冒険家に選ばれる。独特のキリル文字と伝統文字が魅力的。",
    traits: ["開拓者精神", "希少好き", "自由人"],
    careers: "外交、学術研究、資源ビジネス",
    difficulty: "上級",
    speakers: "600万人",
    scores: {}
  },
  indonesian: {
    name: "インドネシア語",
    nativeName: "Bahasa Indonesia",
    flag: "🇮🇩",
    region: "東南アジア",
    description: "世界4位の人口大国の公用語。学びやすいローマ字表記で習得しやすく、多様な島々の文化と自然が待っている。",
    traits: ["フレンドリー", "多様性を愛す", "楽観主義"],
    careers: "ASEAN外交、観光、貿易、NGO",
    difficulty: "初級",
    speakers: "2.7億人",
    scores: {}
  },
  filipino: {
    name: "フィリピン語",
    nativeName: "Filipino / Tagalog",
    flag: "🇵🇭",
    region: "東南アジア",
    description: "陽気でオープンな南国の言語。英語の影響も強く、グローバルに活躍できる。海と笑顔の文化がバックグラウンド。",
    traits: ["陽気", "コミュニケーション上手", "国際的"],
    careers: "観光、医療・福祉、NGO、教育",
    difficulty: "初中級",
    speakers: "9000万人",
    scores: {}
  },
  thai: {
    name: "タイ語",
    nativeName: "ภาษาไทย",
    flag: "🇹🇭",
    region: "東南アジア",
    description: "微笑みの国の声調言語。美しい文字と仏教文化が融合した世界。観光・食・エンタメ産業でのキャリアが広がる。",
    traits: ["穏やか", "美的センス", "スピリチュアル"],
    careers: "観光、ホテル業、食品産業、NGO",
    difficulty: "上級",
    speakers: "6000万人",
    scores: {}
  },
  vietnamese: {
    name: "ベトナム語",
    nativeName: "Tiếng Việt",
    flag: "🇻🇳",
    region: "東南アジア",
    description: "急成長する経済大国の言語。日本と深い経済的つながりがあり、ビジネスでの需要が急増中の注目言語。",
    traits: ["勤勉", "戦略家", "成長志向"],
    careers: "製造業、IT、外交、教育",
    difficulty: "上級",
    speakers: "1億人",
    scores: {}
  },
  burmese: {
    name: "ビルマ語",
    nativeName: "မြန်မာဘာသာ",
    flag: "🇲🇲",
    region: "東南アジア",
    description: "円形文字が美しいミャンマーの言語。学術的希少価値と、変動する社会に深く関わるチャンスがある。",
    traits: ["学術的", "社会貢献志向", "独自路線"],
    careers: "NGO、外交、学術、ジャーナリズム",
    difficulty: "上級",
    speakers: "4000万人",
    scores: {}
  },
  hindi: {
    name: "ヒンディー語",
    nativeName: "हिन्दी",
    flag: "🇮🇳",
    region: "南アジア・中東・アフリカ",
    description: "世界で最も話者が増えている言語の一つ。ITと映画（ボリウッド）の大国インドへの扉を開く。",
    traits: ["スケール好き", "エンタメ好き", "テック志向"],
    careers: "IT、映画、外交、ビジネス",
    difficulty: "中級",
    speakers: "6億人以上",
    scores: {}
  },
  urdu: {
    name: "ウルドゥー語",
    nativeName: "اردو",
    flag: "🇵🇰",
    region: "南アジア・中東・アフリカ",
    description: "アラビア文字で書かれる詩的な言語。パキスタンの公用語で、ヒンディー語との親戚関係も面白い。",
    traits: ["詩的センス", "歴史探究心", "異文化好き"],
    careers: "外交、学術、ジャーナリズム、NGO",
    difficulty: "上級",
    speakers: "2.3億人",
    scores: {}
  },
  arabic: {
    name: "アラビア語",
    nativeName: "العربية",
    flag: "🌙",
    region: "南アジア・中東・アフリカ",
    description: "国連公用語の一つで、22カ国で話される。イスラム文化・石油経済・中東外交の核心に触れる言語。",
    traits: ["戦略家", "歴史好き", "グローバリスト"],
    careers: "外交、国際機関、エネルギー産業、学術",
    difficulty: "超上級",
    speakers: "4億人",
    scores: {}
  },
  persian: {
    name: "ペルシア語",
    nativeName: "فارسی (Fārsi)",
    flag: "🇮🇷",
    region: "南アジア・中東・アフリカ",
    description: "3000年の歴史を持つ詩と哲学の言語。イラン・アフガニスタン・タジキスタンで話され、文化的深みが魅力。",
    traits: ["詩人気質", "哲学的", "文化探求者"],
    careers: "外交、学術、文化交流、ジャーナリズム",
    difficulty: "上級",
    speakers: "1.1億人",
    scores: {}
  },
  turkish: {
    name: "トルコ語",
    nativeName: "Türkçe",
    flag: "🇹🇷",
    region: "南アジア・中東・アフリカ",
    description: "東西文明の交差点に位置するトルコの言語。EU・中東・中央アジアをつなぐ橋渡し的ポジションが面白い。",
    traits: ["橋渡し役", "歴史好き", "グルメ"],
    careers: "外交、観光、ビジネス、学術",
    difficulty: "中上級",
    speakers: "1億人",
    scores: {}
  },
  swahili: {
    name: "スワヒリ語",
    nativeName: "Kiswahili",
    flag: "🌍",
    region: "南アジア・中東・アフリカ",
    description: "アフリカ最多の話者を持つ言語。急成長するアフリカ大陸の可能性と、豊かな自然・文化を探求できる。",
    traits: ["フロンティア精神", "社会変革志向", "自然好き"],
    careers: "NGO、外交、ビジネス、開発援助",
    difficulty: "中級",
    speakers: "2億人",
    scores: {}
  },
  russian: {
    name: "ロシア語",
    nativeName: "Русский язык",
    flag: "🇷🇺",
    region: "ロシア・東欧",
    description: "宇宙・文学・クラシック音楽の言語。キリル文字をマスターすれば広大なユーラシアが見えてくる。",
    traits: ["知識欲旺盛", "芸術家気質", "大局観"],
    careers: "外交、学術、エネルギー、文化",
    difficulty: "上級",
    speakers: "2.6億人",
    scores: {}
  },
  hungarian: {
    name: "ハンガリー語",
    nativeName: "Magyar",
    flag: "🇭🇺",
    region: "ロシア・東欧",
    description: "ヨーロッパの異端児的存在。印欧語族に属さない独特の構造を持ち、言語マニアを虜にする謎多き言語。",
    traits: ["変わり者（褒め言葉）", "論理好き", "独自路線"],
    careers: "外交、EU関連、学術、観光",
    difficulty: "超上級",
    speakers: "1500万人",
    scores: {}
  },
  german: {
    name: "ドイツ語",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    region: "ヨーロッパ・アメリカ",
    description: "哲学・科学・工学の言語。EU最大の経済大国のパートナー言語で、学術・ビジネスで圧倒的な存在感。",
    traits: ["論理的", "几帳面", "深掘り好き"],
    careers: "工学、学術、EU、ビジネス",
    difficulty: "中上級",
    speakers: "1億人",
    scores: {}
  },
  swedish: {
    name: "スウェーデン語",
    nativeName: "Svenska",
    flag: "🇸🇪",
    region: "ヨーロッパ・アメリカ",
    description: "福祉・デザイン・イノベーションの国の言語。IKEAやSpotifyを生んだ北欧文化に憧れるなら迷わず選択。",
    traits: ["ミニマリスト", "環境意識高い", "デザイン好き"],
    careers: "デザイン、IT、福祉、環境",
    difficulty: "初中級",
    speakers: "1300万人",
    scores: {}
  },
  danish: {
    name: "デンマーク語",
    nativeName: "Dansk",
    flag: "🇩🇰",
    region: "ヨーロッパ・アメリカ",
    description: "世界幸福度ランキング常連国の言語。「ヒュッゲ」という居心地の良さを追求するライフスタイルが魅力。",
    traits: ["幸福志向", "コージー好き", "バランス重視"],
    careers: "デザイン、福祉、建築、食品",
    difficulty: "初中級",
    speakers: "600万人",
    scores: {}
  },
  english: {
    name: "英語",
    nativeName: "English",
    flag: "🇬🇧",
    region: "ヨーロッパ・アメリカ",
    description: "国際語の王様。しかし阪大外語の英語専攻は深い文学・言語学的アプローチで、一般英語とは一線を画す。",
    traits: ["国際人", "実用主義", "リーダーシップ"],
    careers: "あらゆる分野でグローバルに活躍",
    difficulty: "中級（深み追求）",
    speakers: "15億人以上",
    scores: {}
  },
  french: {
    name: "フランス語",
    nativeName: "Français",
    flag: "🇫🇷",
    region: "ヨーロッパ・アメリカ",
    description: "国連公用語・外交の言語。ファッション・美食・哲学・アートの香りが漂う、エレガントな世界が広がる。",
    traits: ["美意識高い", "議論好き", "国際人"],
    careers: "外交、ファッション、国際機関、学術",
    difficulty: "中級",
    speakers: "3.2億人",
    scores: {}
  },
  italian: {
    name: "イタリア語",
    nativeName: "Italiano",
    flag: "🇮🇹",
    region: "ヨーロッパ・アメリカ",
    description: "ルネサンス・オペラ・デザインの母語。「美しく生きる（La dolce vita）」を追求する人のための言語。",
    traits: ["情熱家", "美的センス抜群", "グルメ"],
    careers: "ファッション、デザイン、音楽、観光",
    difficulty: "初中級",
    speakers: "6800万人",
    scores: {}
  },
  spanish: {
    name: "スペイン語",
    nativeName: "Español",
    flag: "🇪🇸",
    region: "ヨーロッパ・アメリカ",
    description: "世界21カ国の公用語で話者数世界2位。中南米をはじめ広大なスペイン語圏は多様な文化の宝庫。",
    traits: ["情熱的", "社交的", "スケール好き"],
    careers: "ビジネス、外交、観光、国際機関",
    difficulty: "初中級",
    speakers: "5億人以上",
    scores: {}
  },
  portuguese: {
    name: "ポルトガル語",
    nativeName: "Português",
    flag: "🇧🇷",
    region: "ヨーロッパ・アメリカ",
    description: "ブラジル・ポルトガル・アフリカ諸国の言語。ボサノバ・サッカー・急成長する経済大国ブラジルへの扉。",
    traits: ["情熱と哀愁", "スポーツ好き", "陽気"],
    careers: "ビジネス、観光、外交、文化",
    difficulty: "初中級",
    speakers: "2.5億人",
    scores: {}
  },
  japanese: {
    name: "日本語専攻",
    nativeName: "日本語（外国語として）",
    flag: "🇯🇵",
    region: "その他",
    description: "日本語を外国語として深く研究。日本文化・文学・言語学の視点から母語を見つめ直す知的な探求。",
    traits: ["分析家", "文化オタク", "深掘り好き"],
    careers: "日本語教育、文化交流、翻訳、学術",
    difficulty: "母語話者向け深化",
    speakers: "1.3億人",
    scores: {}
  }
};

// ===== 診断質問 12問 =====
// 各選択肢が言語スコアに加点する形式
const QUESTIONS = [
  {
    id: 1,
    category: "旅・世界観",
    emoji: "✈️",
    text: "旅するなら、どのエリアに一番惹かれる？",
    choices: [
      {
        emoji: "🏯",
        text: "東アジア・東南アジア（日本・中国・韓国・東南アジア）",
        scores: { chinese: 4, korean: 4, mongolian: 2, indonesian: 3, filipino: 3, thai: 3, vietnamese: 3, burmese: 2, japanese: 2 }
      },
      {
        emoji: "🕌",
        text: "中東・南アジア・アフリカ（インド・アラブ・イラン）",
        scores: { hindi: 4, urdu: 3, arabic: 4, persian: 4, turkish: 3, swahili: 3 }
      },
      {
        emoji: "🎭",
        text: "ヨーロッパ（フランス・ドイツ・イタリア・北欧）",
        scores: { german: 3, swedish: 3, danish: 3, english: 2, french: 4, italian: 4, spanish: 2, portuguese: 2 }
      },
      {
        emoji: "🌎",
        text: "南北アメリカ・カリブ（ブラジル・メキシコ・キューバ）",
        scores: { spanish: 4, portuguese: 4, english: 3, french: 2 }
      }
    ]
  },
  {
    id: 2,
    category: "文化・エンタメ",
    emoji: "🎬",
    text: "どんなカルチャーにときめく？",
    choices: [
      {
        emoji: "🎵",
        text: "K-POP・韓国ドラマ・アニメ・J-POP",
        scores: { korean: 5, japanese: 4, chinese: 2 }
      },
      {
        emoji: "🎬",
        text: "ハリウッド映画・洋楽・ヨーロッパ映画",
        scores: { english: 4, french: 4, italian: 3, german: 3, spanish: 3 }
      },
      {
        emoji: "🎺",
        text: "ボリウッド・アラビア音楽・アフリカンビート",
        scores: { hindi: 5, arabic: 4, swahili: 4, urdu: 3, persian: 2 }
      },
      {
        emoji: "🌟",
        text: "北欧デザイン・ロシア文学・クラシック音楽",
        scores: { swedish: 5, danish: 4, russian: 5, german: 3, hungarian: 3 }
      }
    ]
  },
  {
    id: 3,
    category: "性格・個性",
    emoji: "🧠",
    text: "自分の性格に一番近いのは？",
    choices: [
      {
        emoji: "🔥",
        text: "情熱的で感情豊か。喜怒哀楽をハッキリ表現する",
        scores: { spanish: 5, italian: 5, korean: 4, portuguese: 4, arabic: 3 }
      },
      {
        emoji: "🧊",
        text: "冷静で論理的。データと根拠で物事を考える",
        scores: { german: 5, russian: 4, hungarian: 4, swedish: 3, danish: 3, english: 3 }
      },
      {
        emoji: "🌸",
        text: "穏やか・調和重視。争いより和を大切にする",
        scores: { japanese: 5, thai: 5, indonesian: 4, filipino: 4, vietnamese: 3 }
      },
      {
        emoji: "🦋",
        text: "好奇心旺盛で変わり者。マイナー好き・独自路線",
        scores: { mongolian: 5, burmese: 5, hungarian: 5, swahili: 4, persian: 4, urdu: 3 }
      }
    ]
  },
  {
    id: 4,
    category: "学習スタイル",
    emoji: "📚",
    text: "言語を学ぶとしたら、どんなアプローチが好き？",
    choices: [
      {
        emoji: "💬",
        text: "とにかく話す！会話で覚えるのが好き",
        scores: { spanish: 4, indonesian: 5, filipino: 4, english: 4, portuguese: 4, french: 3, swahili: 3 }
      },
      {
        emoji: "📖",
        text: "文法や構造を体系的に理解してから進む",
        scores: { german: 5, russian: 4, hungarian: 5, arabic: 3, turkish: 4 }
      },
      {
        emoji: "🎵",
        text: "音楽・映画・ドラマで楽しみながら覚える",
        scores: { korean: 5, french: 4, italian: 4, spanish: 3, portuguese: 3, japanese: 3 }
      },
      {
        emoji: "🔍",
        text: "文化や歴史を深掘りしながら言語を理解したい",
        scores: { persian: 5, arabic: 4, russian: 4, chinese: 4, hindi: 3, turkish: 4, burmese: 4, mongolian: 4 }
      }
    ]
  },
  {
    id: 5,
    category: "将来のキャリア",
    emoji: "💼",
    text: "将来どんな形で活躍したい？",
    choices: [
      {
        emoji: "🌐",
        text: "国際機関・外交・政府機関でグローバルに",
        scores: { french: 5, english: 5, arabic: 5, spanish: 4, russian: 4, chinese: 4, swahili: 3 }
      },
      {
        emoji: "📈",
        text: "グローバルビジネス・投資・企業の海外展開",
        scores: { chinese: 5, english: 4, spanish: 4, indonesian: 4, vietnamese: 5, hindi: 4, portuguese: 4 }
      },
      {
        emoji: "🎨",
        text: "ファッション・デザイン・アート・エンタメ",
        scores: { french: 5, italian: 5, korean: 4, spanish: 3, swedish: 4, japanese: 3 }
      },
      {
        emoji: "🔬",
        text: "学術研究・言語学・文化人類学・NGO",
        scores: { mongolian: 5, burmese: 5, urdu: 5, persian: 4, hungarian: 4, thai: 3, hindi: 3 }
      }
    ]
  },
  {
    id: 6,
    category: "フード・グルメ",
    emoji: "🍽️",
    text: "食の好みで一番近いのは？",
    choices: [
      {
        emoji: "🍜",
        text: "ラーメン・餃子・タコス・パッタイ…アジア飯最高",
        scores: { chinese: 4, thai: 5, vietnamese: 4, korean: 3, indonesian: 4, burmese: 3 }
      },
      {
        emoji: "🍕",
        text: "パスタ・ピザ・クロワッサン・シュニッツェル",
        scores: { italian: 5, french: 4, german: 4, spanish: 3, portuguese: 3 }
      },
      {
        emoji: "🫕",
        text: "カレー・ケバブ・フムス…スパイス料理に目がない",
        scores: { hindi: 5, urdu: 4, turkish: 5, arabic: 4, persian: 4, swahili: 3 }
      },
      {
        emoji: "🐟",
        text: "シンプルで素材を活かした料理（北欧・和食系）",
        scores: { swedish: 5, danish: 5, japanese: 5, norwegian: 2 }
      }
    ]
  },
  {
    id: 7,
    category: "文字・視覚",
    emoji: "✍️",
    text: "どんな文字や文章スタイルに惹かれる？",
    choices: [
      {
        emoji: "漢",
        text: "漢字・ハングル・日本語のような文字文化",
        scores: { chinese: 5, korean: 5, japanese: 4 }
      },
      {
        emoji: "𐰄",
        text: "アラビア文字・キリル文字など独特のアルファベット",
        scores: { arabic: 5, urdu: 5, persian: 4, russian: 5, mongolian: 4, burmese: 4 }
      },
      {
        emoji: "A",
        text: "ローマ字ベースでシンプルに読める文字",
        scores: { indonesian: 5, filipino: 4, spanish: 4, italian: 4, french: 4, german: 4, english: 4, swahili: 4, vietnamese: 3, turkish: 4 }
      },
      {
        emoji: "ก",
        text: "タイ文字・ビルマ文字のような曲線美ある文字",
        scores: { thai: 5, burmese: 5, hindi: 4 }
      }
    ]
  },
  {
    id: 8,
    category: "価値観",
    emoji: "💡",
    text: "あなたが一番大切にする価値観は？",
    choices: [
      {
        emoji: "💪",
        text: "成長・挑戦・可能性の拡大",
        scores: { chinese: 4, hindi: 4, vietnamese: 5, indonesian: 4, spanish: 3, portuguese: 4 }
      },
      {
        emoji: "🕊️",
        text: "平和・調和・人との繋がり",
        scores: { japanese: 4, thai: 4, filipino: 5, swahili: 4, danish: 4, swedish: 4 }
      },
      {
        emoji: "🎓",
        text: "知識・学術・深い理解",
        scores: { german: 5, russian: 4, arabic: 4, persian: 5, hungarian: 5, mongolian: 4 }
      },
      {
        emoji: "✨",
        text: "美・創造性・感性",
        scores: { french: 5, italian: 5, korean: 4, portuguese: 4, persian: 4, japanese: 3 }
      }
    ]
  },
  {
    id: 9,
    category: "スポーツ・アクティビティ",
    emoji: "⚽",
    text: "どんなアクティビティが好き？",
    choices: [
      {
        emoji: "⚽",
        text: "サッカー・格闘技・スポーツ全般",
        scores: { spanish: 4, portuguese: 5, french: 3, german: 4, arabic: 3, korean: 3 }
      },
      {
        emoji: "🏔️",
        text: "アウトドア・登山・冒険・バックパッカー",
        scores: { mongolian: 5, swahili: 4, hindi: 3, burmese: 4, norwegian: 3, swedish: 3, danish: 3 }
      },
      {
        emoji: "🎮",
        text: "ゲーム・eスポーツ・テクノロジー",
        scores: { korean: 5, english: 4, chinese: 4, japanese: 4, swedish: 3 }
      },
      {
        emoji: "🧘",
        text: "ヨガ・瞑想・マインドフルネス",
        scores: { hindi: 5, thai: 5, japanese: 4, arabic: 3, persian: 3 }
      }
    ]
  },
  {
    id: 10,
    category: "言語の難易度",
    emoji: "🏋️",
    text: "学習の難しさについてどう思う？",
    choices: [
      {
        emoji: "🚀",
        text: "チャレンジ大好き！超難しい言語ほど燃える",
        scores: { arabic: 5, hungarian: 5, chinese: 4, thai: 4, burmese: 5, russian: 4, japanese: 3, vietnamese: 4 }
      },
      {
        emoji: "⚖️",
        text: "程よい難しさがいい。難しすぎず簡単すぎず",
        scores: { french: 4, italian: 4, german: 4, korean: 4, turkish: 4, hindi: 4, swahili: 4 }
      },
      {
        emoji: "🌱",
        text: "学びやすい言語から入って、着実に積み上げたい",
        scores: { indonesian: 5, spanish: 5, filipino: 4, portuguese: 4, swedish: 4, danish: 4, english: 3 }
      },
      {
        emoji: "🔮",
        text: "難易度より「その言語でしか表現できないもの」が大事",
        scores: { persian: 5, mongolian: 5, urdu: 4, burmese: 4, russian: 4, arabic: 4 }
      }
    ]
  },
  {
    id: 11,
    category: "人間関係",
    emoji: "🤝",
    text: "コミュニティへの関わり方は？",
    choices: [
      {
        emoji: "🎉",
        text: "大人数でワイワイ。みんなと盛り上がるのが好き",
        scores: { spanish: 5, italian: 4, portuguese: 4, filipino: 5, korean: 4, arabic: 3, swahili: 4 }
      },
      {
        emoji: "☕",
        text: "少人数で深く。一人ひとりと丁寧に関わる",
        scores: { japanese: 4, german: 4, danish: 5, swedish: 4, french: 4, russian: 3 }
      },
      {
        emoji: "🌏",
        text: "オンラインでグローバルなコミュニティに参加",
        scores: { english: 5, korean: 4, chinese: 4, spanish: 3, arabic: 3 }
      },
      {
        emoji: "🏘️",
        text: "地域コミュニティ・NGO・社会課題への参加",
        scores: { swahili: 5, hindi: 4, indonesian: 4, burmese: 5, mongolian: 4, urdu: 4, thai: 3 }
      }
    ]
  },
  {
    id: 12,
    category: "理想の自分",
    emoji: "🌠",
    text: "10年後、言語を使ってどんな自分でいたい？",
    choices: [
      {
        emoji: "🌐",
        text: "国際社会でリーダーとして活躍する外交官・国連職員",
        scores: { french: 5, english: 5, arabic: 5, spanish: 4, russian: 4, chinese: 4 }
      },
      {
        emoji: "📚",
        text: "その言語の文化・文学・歴史を研究する学者",
        scores: { persian: 5, arabic: 4, russian: 4, hungarian: 5, mongolian: 5, urdu: 4, burmese: 4 }
      },
      {
        emoji: "💰",
        text: "その言語圏でビジネスを展開する起業家",
        scores: { chinese: 5, vietnamese: 5, hindi: 4, indonesian: 4, portuguese: 4, spanish: 4, english: 3 }
      },
      {
        emoji: "🌸",
        text: "その言語・文化を愛し、現地の人々と共に生きる",
        scores: { thai: 5, italian: 5, korean: 4, french: 4, japanese: 4, swahili: 4, danish: 4, swedish: 4 }
      }
    ]
  }
];

// ===== STATE =====
let currentQ = 0;
let scores = {};
let answers = [];

// Initialize scores
function initScores() {
  scores = {};
  answers = [];
  Object.keys(LANGUAGES).forEach(k => scores[k] = 0);
}

// ===== FLOATING CHARS =====
function initFloatingChars() {
  const container = document.getElementById("floatingChars");
  const chars = [
    "中", "한", "А", "ع", "あ", "ก", "မ", "हि", "Ü", "Ñ", "Ж",
    "فا", "বা", "Ω", "語", "말", "кой", "Abc", "الع", "中文",
    "Русск", "Swahi", "Magyar", "Tagal", "Việt", "Mon"
  ];
  for (let i = 0; i < 25; i++) {
    const el = document.createElement("span");
    el.className = "float-char";
    el.textContent = chars[i % chars.length];
    el.style.left = Math.random() * 100 + "%";
    el.style.animationDuration = (12 + Math.random() * 16) + "s";
    el.style.animationDelay = (Math.random() * 15) + "s";
    el.style.fontSize = (10 + Math.random() * 20) + "px";
    container.appendChild(el);
  }
}

// ===== GLOBE TAGS =====
function initGlobe() {
  const globe = document.getElementById("langGlobe");
  const langs = ["中国語", "한국어", "Русский", "العربية", "Français", "Deutsch", "Español", "日本語", "Kiswahili", "Magyar", "हिन्दी", "Tagalog"];
  const angles = langs.map((_, i) => (i / langs.length) * 2 * Math.PI);
  langs.forEach((lang, i) => {
    const el = document.createElement("div");
    el.className = "globe-tag";
    el.textContent = lang;
    const r = 130;
    const x = 190 + r * Math.cos(angles[i]) - 40;
    const y = 190 + r * 0.55 * Math.sin(angles[i]) - 12;
    el.style.left = x + "px";
    el.style.top  = y + "px";
    el.style.opacity = (0.6 + 0.4 * Math.sin(angles[i])).toFixed(2);
    globe.appendChild(el);
  });
}

// ===== QUIZ FLOW =====
function startQuiz() {
  initScores();
  currentQ = 0;
  document.getElementById("hero").classList.add("hidden");
  document.getElementById("quizSection").classList.remove("hidden");
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  const total = QUESTIONS.length;

  // progress
  document.getElementById("progressFill").style.width = ((currentQ / total) * 100) + "%";
  document.getElementById("progressLabel").textContent = `${currentQ + 1} / ${total}`;

  // back button visibility
  document.getElementById("btnBack").style.visibility = currentQ === 0 ? "hidden" : "visible";

  const area = document.getElementById("questionArea");
  area.innerHTML = `
    <div class="question-card">
      <div class="question-meta">
        <span class="question-num">Q${q.id}</span>
        <span class="question-category">${q.category}</span>
      </div>
      <div class="question-emoji">${q.emoji}</div>
      <div class="question-text">${q.text}</div>
      <div class="choices-grid">
        ${q.choices.map((c, i) => `
          <button class="choice-btn" id="choice-${i}" onclick="selectChoice(${i})">
            <span class="choice-emoji">${c.emoji}</span>
            <span class="choice-text">${c.text}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;
}

function selectChoice(choiceIdx) {
  // highlight
  document.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
  document.getElementById(`choice-${choiceIdx}`).classList.add("selected");

  // record answer
  answers[currentQ] = choiceIdx;

  // add scores
  const c = QUESTIONS[currentQ].choices[choiceIdx];
  Object.entries(c.scores || {}).forEach(([lang, pts]) => {
    if (scores[lang] !== undefined) scores[lang] += pts;
  });

  // advance after brief delay
  setTimeout(() => {
    currentQ++;
    if (currentQ >= QUESTIONS.length) {
      showResult();
    } else {
      renderQuestion();
    }
  }, 320);
}

function goBack() {
  if (currentQ === 0) return;

  // undo last score
  const prevChoice = QUESTIONS[currentQ - 1].choices[answers[currentQ - 1]];
  Object.entries(prevChoice.scores || {}).forEach(([lang, pts]) => {
    if (scores[lang] !== undefined) scores[lang] -= pts;
  });

  currentQ--;
  renderQuestion();
}

// ===== RESULT =====
function showResult() {
  document.getElementById("quizSection").classList.add("hidden");
  document.getElementById("resultSection").classList.remove("hidden");

  // sort
  const sorted = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .filter(([k]) => LANGUAGES[k]);

  const [topKey, topScore] = sorted[0];
  const lang = LANGUAGES[topKey];
  const maxPossible = QUESTIONS.reduce((sum, q) => {
    const maxQ = Math.max(...q.choices.map(c => c.scores[topKey] || 0));
    return sum + maxQ;
  }, 0);
  const matchPct = Math.min(99, Math.round((topScore / (maxPossible || 1)) * 100 + 60));

  // badge
  document.getElementById("resultBadge").textContent = lang.flag;

  // lang card
  document.getElementById("resultLangCard").innerHTML = `
    <div class="result-flag">${lang.flag}</div>
    <div class="result-lang-name">${lang.name}</div>
    <div class="result-lang-native">${lang.nativeName}</div>
    <div class="result-region-tag">📍 ${lang.region}</div>
  `;

  // body cards
  document.getElementById("resultBody").innerHTML = `
    <div class="result-card">
      <div class="result-card-title">🎯 マッチ度</div>
      <div class="match-pct">${matchPct}%</div>
      <div class="match-bar-wrap">
        <div class="match-bar">
          <div class="match-fill" id="matchFill" style="width:0%"></div>
        </div>
      </div>
    </div>
    <div class="result-card">
      <div class="result-card-title">🌍 話者数</div>
      <div class="result-card-text" style="font-size:22px;font-weight:700;">${lang.speakers}</div>
      <div class="result-card-text" style="margin-top:6px;font-size:13px;color:var(--text-muted);">難易度: ${lang.difficulty}</div>
    </div>
    <div class="result-card" style="grid-column: 1 / -1;">
      <div class="result-card-title">💬 この言語を選ぶあなたは…</div>
      <div class="result-card-text">${lang.description}</div>
    </div>
    <div class="result-card">
      <div class="result-card-title">✨ あなたのキャラクター</div>
      <div class="tags-wrap">
        ${lang.traits.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="result-card">
      <div class="result-card-title">💼 活躍できるフィールド</div>
      <div class="result-card-text">${lang.careers}</div>
    </div>
  `;

  // animate match bar
  setTimeout(() => {
    document.getElementById("matchFill").style.width = matchPct + "%";
  }, 100);

  // runner-up
  const runners = sorted.slice(1, 5);
  document.getElementById("runnerUpList").innerHTML = runners.map(([k]) => {
    const l = LANGUAGES[k];
    return `<button class="runner-up-pill" onclick="showRunnerUp('${k}')">${l.flag} ${l.name}</button>`;
  }).join("");

  window.sortedResults = sorted;
}

function showRunnerUp(key) {
  const lang = LANGUAGES[key];
  const sorted = window.sortedResults;
  const myScore = scores[key];
  const maxPossible = QUESTIONS.reduce((sum, q) => {
    const maxQ = Math.max(...q.choices.map(c => c.scores[key] || 0));
    return sum + maxQ;
  }, 0);
  const matchPct = Math.min(99, Math.round((myScore / (maxPossible || 1)) * 100 + 55));

  document.getElementById("resultBadge").textContent = lang.flag;
  document.getElementById("resultLangCard").innerHTML = `
    <div class="result-flag">${lang.flag}</div>
    <div class="result-lang-name">${lang.name}</div>
    <div class="result-lang-native">${lang.nativeName}</div>
    <div class="result-region-tag">📍 ${lang.region}</div>
  `;
  document.getElementById("resultBody").innerHTML = `
    <div class="result-card">
      <div class="result-card-title">🎯 マッチ度</div>
      <div class="match-pct">${matchPct}%</div>
      <div class="match-bar-wrap">
        <div class="match-bar">
          <div class="match-fill" id="matchFill" style="width:0%"></div>
        </div>
      </div>
    </div>
    <div class="result-card">
      <div class="result-card-title">🌍 話者数</div>
      <div class="result-card-text" style="font-size:22px;font-weight:700;">${lang.speakers}</div>
      <div class="result-card-text" style="margin-top:6px;font-size:13px;color:var(--text-muted);">難易度: ${lang.difficulty}</div>
    </div>
    <div class="result-card" style="grid-column: 1 / -1;">
      <div class="result-card-title">💬 この言語を選ぶあなたは…</div>
      <div class="result-card-text">${lang.description}</div>
    </div>
    <div class="result-card">
      <div class="result-card-title">✨ あなたのキャラクター</div>
      <div class="tags-wrap">
        ${lang.traits.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    </div>
    <div class="result-card">
      <div class="result-card-title">💼 活躍できるフィールド</div>
      <div class="result-card-text">${lang.careers}</div>
    </div>
  `;
  setTimeout(() => {
    document.getElementById("matchFill").style.width = matchPct + "%";
  }, 100);
  document.getElementById("resultSection").scrollTo({ top: 0, behavior: "smooth" });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function retryQuiz() {
  document.getElementById("resultSection").classList.add("hidden");
  document.getElementById("hero").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== SHARE =====
function shareResult(platform) {
  const sorted = window.sortedResults;
  if (!sorted) return;
  const [topKey] = sorted[0];
  const lang = LANGUAGES[topKey];
  const text = `🌐 阪大外語25言語診断の結果\n私にぴったりの言語は「${lang.flag} ${lang.name}」でした！\nあなたもやってみて👇`;
  const url = window.location.href;

  if (platform === "twitter") {
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank");
  } else if (platform === "line") {
    window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, "_blank");
  }
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  initFloatingChars();
  initGlobe();
  initScores();
});
