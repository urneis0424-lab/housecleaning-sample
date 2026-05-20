export type BeforeAfterItem = {
  id: string;
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  imageLabel: string;
  iconLabel?: string;
};

export const troubleItems = [
  ['/images/aircon-dirty-illust.png', 'エアコンのカビや\nニオイが気になる'],
  ['/images/hood-dirty-illust.png', '換気扇の油汚れが\n落ちない'],
  ['/images/bath-dirty-illust.png', '浴室の水アカ・黒カビが\n気になる'],
  ['/images/cleaning-tools.png', '大掃除をまとめて\nお願いしたい'],
  ['/images/child-clean.png', '小さなお子さまがいて\n清潔にしたい'],
  ['/images/confused-woman.png', 'どの業者に頼めばいいか\n分からない'],
] as const;

export const serviceItems: ServiceItem[] = [
  { title: 'エアコン\nクリーニング', description: '内部のカビやホコリを徹底洗浄。嫌なニオイもスッキリ。', imageLabel: '/images/service-aircon.png' },
  { title: 'キッチン\nクリーニング', description: '油汚れや焦げつきもピカピカに。清潔なキッチンへ。', imageLabel: '/images/service-kitchen.png' },
  { title: '換気扇・\nレンジフード', description: '頑固な油汚れを分解・除去。吸引力をしっかり回復。', imageLabel: '/images/hood-after.png' },
  { title: '浴室\nクリーニング', description: 'カビや水アカを徹底除去。清潔で気持ちいい浴室に。', imageLabel: '/images/bath-after.png' },
  { title: 'トイレ\nクリーニング', description: '便器の黄ばみや黒ずみもすっきり。除菌・消臭も対応。', imageLabel: '/images/service-toilet.png' },
  { title: '洗面所\nクリーニング', description: '水アカや石けんカスを除去。清潔な洗面台へ。', imageLabel: '/images/service-sink.png' },
  { title: '窓・サッシ清掃', description: 'ガラスの汚れやサッシのホコリをすっきり除去。', imageLabel: '/images/service-window.png' },
  { title: '空室・引越し前後\nクリーニング', description: 'お部屋をまるごと丁寧に清掃。新生活を気持ちよくスタート。', imageLabel: '/images/room-clean.png' },
];

export const priceItems = [
  ['エアコン\nクリーニング', '9,900'],
  ['キッチン\nクリーニング', '13,200'],
  ['浴室\nクリーニング', '16,500'],
  ['換気扇・\nレンジフード', '14,300'],
] as const;

export const planItems = [
  { title: '水まわり\n5点セット', caption: 'キッチン・浴室・トイレ・\n洗面所・換気扇', price: '49,800' },
  { title: '水まわり\n3点セット', caption: 'キッチン・浴室・トイレ', price: '29,800', popular: true },
  { title: '空室まるごと清掃\n1R', caption: '', price: '22,000' },
];

export const fallbackBeforeAfter: BeforeAfterItem[] = [
  { id: 'bath', title: '浴室の水アカ・カビ', description: '頑固な水アカやカビも、\nスッキリきれいに。', beforeLabel: '/images/bath-dirty-illust.png', afterLabel: '/images/bath-after.png' },
  { id: 'hood', title: '換気扇の油汚れ', description: 'ベタつく油汚れも分解洗浄で、\nピカピカに。', beforeLabel: '/images/hood-dirty-illust.png', afterLabel: '/images/hood-after.png' },
  { id: 'aircon', title: 'エアコン内部洗浄', description: '内部のカビやホコリを徹底洗浄し、\n爽やかな空気に。', beforeLabel: '/images/aircon-before.png', afterLabel: '/images/aircon-after.png' },
];

export const reasons = [
  ['', '明朗会計で安心', '事前見積りで料金を明確にご案内。追加料金は一切ありません。'],
  ['', '丁寧な作業説明', '作業前に内容を丁寧にご説明し、ご納得いただいてから作業します。'],
  ['', '地域密着の迅速対応', '金沢市を中心に、地域密着で素早く対応いたします。'],
  ['', '損害保険加入済み', '万が一の破損や事故にも対応できる損害保険に加入しています。'],
  ['LINE', 'LINEで簡単予約', 'LINEから気軽にご相談・ご予約。画像の送付で見積りもスムーズ。'],
  ['', '土日祝も相談可能', 'お忙しい方にも安心。土日祝もご相談いただけます。'],
] as const;

export const flowItems = [
  ['1', 'お問い合わせ', '電話またはLINEでお気軽にご連絡ください。'],
  ['2', '内容確認・お見積り', 'ご希望内容を確認し、無料でお見積りをご案内します。'],
  ['3', '訪問日時の決定', 'ご都合の良い日時をお伺いし、訪問日を決定します。'],
  ['4', '作業前の説明', '作業内容や注意点をご説明し、作業の準備を行います。'],
  ['5', 'クリーニング作業', '専用の機材と洗剤で丁寧にクリーニングを行います。'],
  ['6', '仕上がり確認・お支払い', '仕上がりをご確認いただき、お支払いとなります。'],
] as const;

export const faqItems = [
  ['作業時間はどれくらいですか？', '内容や汚れ具合によりますが、エアコンは約1〜2時間、浴室は約2〜3時間が目安です。'],
  ['当日追加料金はありますか？', '事前にお見積りした内容以外の追加料金は一切ありません。ご安心ください。'],
  ['駐車場がない場合はどうなりますか？', '近隣のコインパーキングを利用します。駐車料金は当社が負担いたします。'],
  ['土日祝も対応していますか？', 'はい、土日祝も通常通り対応しております。お気軽にご予約ください。'],
  ['LINEで見積もりできますか？', 'はい、可能です。写真を送っていただくだけで簡単にお見積りできます。'],
] as const;

