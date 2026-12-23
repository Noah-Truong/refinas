import type { Gym, Image } from '@/types/gym';

// ---------------------------------------------------------------------------
// Brand-wide content shared by every store page. Confirmed with the client
// (東元様, 2026-11〜12):
//  - 料金・プログラム・設備は全店共通（設備は渋谷と同じ）
//  - 体験レッスン0円（「通常5,000円」の表記は削除）
//  - 入会金0円・事務手数料2,200円（税込）
//  - フルレンタル：プラチナ・フルアクセス +3,000円/月、シルバー +2,000円/月
//  - 持ち物：裸足で行うためシューズ不要。動きやすい服装と飲み物
//  - 定休日：毎週月曜（祝日の月曜も休館）。最終来館は閉店1時間前（全店共通）
//  - 電話は全店 0120-181-199
//  - ウェアレンタル 300円/回。プログラム8種・FAQの文面は使用OK
//  - 会員様の声は refinas.jp/voice/ の Instagram 投稿を全店に掲載
// ---------------------------------------------------------------------------

export const BRAND_TEL = '0120-181-199';
export const BRAND_INSTAGRAM = 'https://www.instagram.com/refinas_kickboxing_studio/';
export const STORE_COUNT = 37;
/** Brand-level trial booking (store-less pages such as /gym/) — same link as the refinas.jp header CTA. */
export const BRAND_RESERVE_URL = 'https://refinas.net/reservation_system/index.php?_src=hptop';

/** Brand photos (BrandConcept / fallback hero). */
export const brandPhotos = {
  concept: { url: '/photos/refinas2.jpg', width: 5599, height: 3733, alt: 'Refinasのトレーニングフロア' } satisfies Image,
  heroFallback: { url: '/photos/hero-01.jpg', width: 1568, height: 881, alt: 'Refinasのレッスンの様子' } satisfies Image,
};

export const hours: Gym['hours'] = [
  { label: '平日', time: '11:00〜22:00' },
  { label: '土曜', time: '10:00〜20:00' },
  { label: '日祝', time: '10:00〜18:00' },
];

/** ctaUrl is filled per store with its reservation calendar (see gyms.ts). */
export const plans: Gym['plans'] = [
  {
    planName: 'シルバー',
    priceFemale: 9800,
    priceMale: 11800,
    unit: '円/月',
    target: 'まずは週1ペースで通いたい方に',
    sessions: '月4回',
    isRecommended: false,
  },
  {
    planName: 'プラチナ',
    priceFemale: 14800,
    priceMale: 16800,
    unit: '円/月',
    target: 'しっかり結果を出したい方に一番人気',
    sessions: '通い放題',
    isRecommended: true,
  },
  {
    planName: 'フルアクセス',
    priceFemale: 16800,
    priceMale: 18800,
    unit: '円/月',
    target: '職場や外出先でも通いたい方に',
    sessions: '全店舗通い放題',
    isRecommended: false,
  },
];

export const options: Gym['options'] = [
  { name: 'パーソナルトレーニング', price: 5000, note: '+5,000円/回（約50分・要予約）' },
  { name: '水素水飲み放題', price: 1000, note: '+1,000円/月' },
  {
    name: 'フルレンタル',
    price: 3000,
    priceLabel: '+3,000円/月〜',
    note: 'プラチナ・フルアクセス +3,000円/月、シルバー +2,000円/月',
  },
  { name: 'ウェアレンタル', price: 300, priceLabel: '+300円/回' },
];

export const campaign: NonNullable<Gym['campaign']> = {
  active: true,
  title: '無料体験実施中｜体験レッスン0円',
  // banner: 画像を入れる場合は 1200×400（推奨 2400×800）。未設定ならテキストのバナーを表示
};

export const programs: Gym['programs'] = [
  {
    name: '体験キックボクシング',
    description:
      'はじめての方向けの無料体験プログラム。グローブの付け方から基本のパンチ・キックまで、トレーナーがマンツーマンに近い距離で丁寧にレクチャーします。運動経験ゼロでも45分で「打てる楽しさ」を実感できます。',
    intensity: 2,
    durationMin: 45,
    image: { url: '/photos/action-01.jpg', width: 1500, height: 1000, alt: '体験キックボクシング' },
    trialOk: true,
  },
  {
    name: 'シャドー＆フォーム基礎',
    description:
      '鏡の前でフォームを固める基礎プログラム。構え・ステップ・パンチの軌道をひとつずつ確認しながら、きれいなフォームを身につけます。ケガをしにくい体の使い方が学べるので、入会後最初の1ヶ月に特におすすめです。',
    intensity: 2,
    durationMin: 45,
    image: { url: '/photos/action-03.jpg', width: 1500, height: 1000, alt: 'シャドー＆フォーム基礎' },
    trialOk: true,
  },
  {
    name: 'サンドバッグ・バーンアウト',
    description:
      'サンドバッグを打ち込み続ける高強度プログラム。1ラウンド3分のインターバル形式で、全身を使って一気にカロリーを燃焼します。終わったあとの爽快感とストレス発散効果は当スタジオ随一です。',
    intensity: 4,
    durationMin: 45,
    image: { url: '/photos/interior-02.jpg', width: 1500, height: 999, alt: 'サンドバッグ・バーンアウト' },
    trialOk: true,
  },
  {
    name: 'ミット打ちセッション',
    description:
      'トレーナーが構えるミットに向かってコンビネーションを打ち込むセッション。動くターゲットを追うことで、実戦さながらの反応速度と体幹が鍛えられます。パンチが「決まる」音がクセになると好評です。',
    intensity: 4,
    durationMin: 50,
    image: { url: '/photos/action-02.jpg', width: 1500, height: 1000, alt: 'ミット打ちセッション' },
    trialOk: true,
  },
  {
    name: '筋力トレーニングサーキット',
    description:
      '自重とダンベルを組み合わせたサーキット形式の筋力トレーニング。キックボクシングに必要な下半身・体幹・肩まわりを重点的に強化します。ボディメイク目的の方はキック系プログラムとの組み合わせが効果的です。',
    intensity: 3,
    durationMin: 45,
    image: { url: '/photos/interior-01.jpg', width: 1477, height: 984, alt: '筋力トレーニングサーキット' },
    trialOk: true,
  },
  {
    name: '女性向けボディメイクキック',
    description:
      'くびれ・ヒップアップにフォーカスした女性向けプログラム。キックの動作を中心に、ウエストまわりと下半身を効率よく引き締めます。強度は調整できるので、体力に自信がない方も安心してご参加いただけます。',
    intensity: 3,
    durationMin: 45,
    image: { url: '/photos/action-03.jpg', width: 1500, height: 1000, alt: '女性向けボディメイクキック' },
    trialOk: true,
  },
  {
    name: 'ストレッチ＆クールダウン',
    description:
      'トレーニング後の疲労回復と柔軟性向上のためのプログラム。呼吸に合わせて全身をゆっくり伸ばし、翌日に疲れを残しません。デスクワークで固まった肩・股関節のケアとしてこのプログラムだけ受ける方もいます。',
    intensity: 1,
    durationMin: 45,
    image: { url: '/photos/interior-03.jpg', width: 1500, height: 999, alt: 'ストレッチ＆クールダウン' },
    trialOk: true,
  },
  {
    name: 'パーソナルトレーニング',
    description:
      '完全マンツーマンの約50分プログラム（要予約・+5,000円/回）。目標や体力レベルに合わせてトレーナーが専用メニューを組み立てます。最短で結果を出したい方、大会や撮影など期日が決まっている方に最適です。',
    intensity: 5,
    durationMin: 50,
    image: { url: '/photos/action-02.jpg', width: 1500, height: 1000, alt: 'パーソナルトレーニング' },
    trialOk: false,
  },
];

export const faqs: Gym['faqs'] = [
  {
    q: '体験レッスンの持ち物は何が必要ですか？',
    a: 'トレーニングは裸足で行うため、シューズは必要ありません。動きやすい服装とお飲み物をご持参ください。グローブは無料でお貸しします。',
  },
  {
    q: '運動経験がまったくなくても大丈夫ですか？',
    a: 'はい、格闘技未経験から始める方がほとんどです。トレーナーが構え方から丁寧にお教えしますので、ご自身のペースで無理なく始められます。',
  },
  {
    q: '女性ひとりでも通いやすいですか？',
    a: 'もちろんです。男女別の更衣室とシャワーをご用意しています。スタッフが常にフロアにいるので、わからないことはいつでもご相談いただけます。',
  },
  {
    q: '体験当日はどんな流れですか？',
    a: 'ご来店→カウンセリング→ウォームアップ→シャドー・サンドバッグ・ミット打ちの体験→お着替え→料金プランのご案内、という流れです。全体で約60分を見ていただければ大丈夫です。',
  },
  {
    q: '予約なしで通えますか？',
    a: '通常のトレーニングは予約不要で、営業時間内のお好きな時間にお越しいただけます。最終来館時間は閉店の1時間前です。体験レッスンは予約ページから事前にご予約ください。',
  },
  {
    q: '支払い方法は何が使えますか？',
    a: '月会費は口座振替でのお支払いとなります。入会時の事務手数料（2,200円・税込）は現金またはクレジットカードがご利用いただけます。入会金は0円です。',
  },
  {
    q: '更衣室やシャワーはありますか？',
    a: 'はい、男女別の更衣室とシャワーを完備しています。グローブ・タオル・ウェアのレンタルもございますので、お仕事帰りにも立ち寄りやすい環境です。',
  },
];

/** 全店渋谷と同じ（client 2026-11） */
export const facilities: string[] = [
  'シャワー',
  '男女別更衣室',
  'レンタルグローブ',
  'レンタルタオル',
  'レンタルウェア',
  'パワーラック',
  'リング',
];

/**
 * 会員様の声：refinas.jp/voice/ に掲載の公式Instagram投稿5件（神戸三宮店）。全店共通（client 2026-12）。
 * comment は投稿の『』内の文章（絵文字のみ除去）、tags はその文中の言葉、photo は投稿の写真。
 */
export const voices: NonNullable<Gym['voices']> = [
  {
    label: '神戸三宮店 会員様',
    comment: 'キックボクシングの技術を身につけながら楽しく、自分磨きができるので半年も続いています。これからも頑張ります。',
    tags: ['自分磨き', '半年継続'],
    photo: { url: '/voices/voice-01.webp', width: 224, height: 224, alt: '' },
    consentConfirmed: true, // 公式サイト・公式Instagramで公開済みの投稿
  },
  {
    label: '神戸三宮店 会員様',
    comment: '駅が近くて通いやすいという事で始めたら楽しかったので続いています。キックボクシングの技術を更に高めていきたいです。',
    tags: ['駅が近い', '通いやすい'],
    photo: { url: '/voices/voice-02.webp', width: 224, height: 224, alt: '' },
    consentConfirmed: true, // 公式サイト・公式Instagramで公開済みの投稿
  },
  {
    label: '神戸三宮店 会員様',
    comment: 'フィットネス感覚で通っている中でも、キックボクシングの細かな技術指導もしてくれて、やりがいを感じ熱くなれます。',
    tags: ['フィットネス感覚', 'やりがい'],
    photo: { url: '/voices/voice-03.webp', width: 224, height: 224, alt: '' },
    consentConfirmed: true, // 公式サイト・公式Instagramで公開済みの投稿
  },
  {
    label: '神戸三宮店 会員様',
    comment: '姉妹揃って引き締まった体を作るために始めました。キックボクシングだからこその爽快感もあり、2人揃って楽しく続けられています。',
    tags: ['姉妹で通う', '爽快感'],
    photo: { url: '/voices/voice-04.webp', width: 224, height: 224, alt: '' },
    consentConfirmed: true, // 公式サイト・公式Instagramで公開済みの投稿
  },
  {
    label: '神戸三宮店 会員様',
    comment: '元々似たようなジムに通っていたこともあり、様々な細かい指導をしてくれる事で、ミット打ちも上達していき、とても楽しく通えています。',
    tags: ['ミット打ち', '細かい指導'],
    photo: { url: '/voices/voice-05.webp', width: 224, height: 224, alt: '' },
    consentConfirmed: true, // 公式サイト・公式Instagramで公開済みの投稿
  },
];

export const paymentMethods: string[] = ['月会費：口座振替', '初期費用：現金・クレジットカード'];

/** Latest three articles on refinas.jp/column (fetched 2026-12-04). */
export const brandColumns: Gym['columns'] = [
  {
    "title": "音楽でトレーニングパフォーマンスは変わる？運動効果を高める音楽のメリットを徹底解説！",
    "url": "https://refinas.jp/column/%e9%9f%b3%e6%a5%bd%e3%81%a7%e3%83%88%e3%83%ac%e3%83%bc%e3%83%8b%e3%83%b3%e3%82%b0%e3%83%91%e3%83%95%e3%82%a9%e3%83%bc%e3%83%9e%e3%83%b3%e3%82%b9%e3%81%af%e5%a4%89%e3%82%8f%e3%82%8b%ef%bc%9f%e9%81%8b",
    "image": {
      "url": "/columns/column-01.webp",
      "width": 800,
      "height": 450,
      "alt": "音楽でトレーニングパフォーマンスは変わる？運動効果を高める音楽のメリットを徹底解説！"
    }
  },
  {
    "title": "キックボクシングにウエイトトレーニングは必要？筋トレを取り入れるべき理由と効果的な方法を徹底解説。",
    "url": "https://refinas.jp/column/%e3%82%ad%e3%83%83%e3%82%af%e3%83%9c%e3%82%af%e3%82%b7%e3%83%b3%e3%82%b0%e3%81%ab%e3%82%a6%e3%82%a8%e3%82%a4%e3%83%88%e3%83%88%e3%83%ac%e3%83%bc%e3%83%8b%e3%83%b3%e3%82%b0%e3%81%af%e5%bf%85%e8%a6%81",
    "image": {
      "url": "/columns/column-02.webp",
      "width": 800,
      "height": 450,
      "alt": "キックボクシングにウエイトトレーニングは必要？筋トレを取り入れるべき理由と効果的な方法を徹底解説。"
    }
  },
  {
    "title": "キックボクシングで効果が出るまでの期間とは？初心者が知っておきたい変化の目安のポイント。",
    "url": "https://refinas.jp/column/%e3%82%ad%e3%83%83%e3%82%af%e3%83%9c%e3%82%af%e3%82%b7%e3%83%b3%e3%82%b0%e3%81%a7%e5%8a%b9%e6%9e%9c%e3%81%8c%e5%87%ba%e3%82%8b%e3%81%be%e3%81%a7%e3%81%ae%e6%9c%9f%e9%96%93%e3%81%a8%e3%81%af%ef%bc%9f",
    "image": {
      "url": "/columns/column-03.webp",
      "width": 800,
      "height": 450,
      "alt": "キックボクシングで効果が出るまでの期間とは？初心者が知っておきたい変化の目安のポイント。"
    }
  }
];
