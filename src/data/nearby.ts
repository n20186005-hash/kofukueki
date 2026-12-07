import type { Locale } from '../i18n';
import { nearbyAdvice, nearbyGallery } from './nearby-advice';
import { nakasatsunai, nakasatsunaiFaq, type Place } from './nakasatsunai';
import { southernTokachi } from './southern-tokachi';
import { obihiroPlaces } from './obihiro-places';

const existingSlugs = ['aikoku-station', 'kofuku-shrine', 'midorigaoka-park', 'obihiro-centennial-museum', 'manabe-garden'] as const;
type ExistingSlug = (typeof existingSlugs)[number];
const detailedPlaces = { ...nakasatsunai, ...southernTokachi, ...obihiroPlaces };
type DetailedSlug = keyof typeof detailedPlaces;
type NakasatsunaiSlug = keyof typeof nakasatsunai;
type SouthernSlug = keyof typeof southernTokachi;
const nakasatsunaiSlugs = Object.keys(nakasatsunai) as NakasatsunaiSlug[];
const southernSlugs = Object.keys(southernTokachi) as SouthernSlug[];
type ObihiroSlug = keyof typeof obihiroPlaces;
const obihiroSlugs = Object.keys(obihiroPlaces) as ObihiroSlug[];
export const nearbySlugs = [...existingSlugs, ...nakasatsunaiSlugs, ...southernSlugs, ...obihiroSlugs];
export type NearbySlug = (typeof nearbySlugs)[number];

function isDetailed(slug: NearbySlug): slug is DetailedSlug {
  return Object.hasOwn(detailedPlaces, slug);
}

function isSouthern(slug: NearbySlug): slug is SouthernSlug {
  return Object.hasOwn(southernTokachi, slug);
}

function isObihiro(slug: NearbySlug): slug is ObihiroSlug {
  return Object.hasOwn(obihiroPlaces, slug);
}

export function getNearbyArea(slug: NearbySlug, locale: Locale) {
  if (!isDetailed(slug)) return undefined;
  if (isObihiro(slug)) return { ja: "帯広市", zh: "帶廣市", en: "Obihiro", ko: "오비히로" }[locale];
  if (isSouthern(slug)) {
    const areas = {
      'sarabetsu-roadside-station': { ja: '更別村', zh: '更別村', en: 'Sarabetsu', ko: '사라베쓰' },
      'churui-naumann-elephant-museum': { ja: '幕別町忠類', zh: '幕別町忠類', en: 'Churui, Makubetsu', ko: '마쿠베쓰 주루이' },
      'taiki-sora': { ja: '大樹町', zh: '大樹町', en: 'Taiki', ko: '다이키' },
      'hiroo-santaland': { ja: '広尾町', zh: '廣尾町', en: 'Hiroo', ko: '히로오' },
    };
    return areas[slug][locale];
  }
  return { ja: '中札内村', zh: '中札內村', en: 'Nakasatsunai', ko: '나카사쓰나이' }[locale];
}

export function getRelatedPlaces(slug: NearbySlug): NearbySlug[] {
  const cityLinks: Partial<Record<NearbySlug, NearbySlug[]>> = {
    'obihiro-shrine': ['futaba-kindergarten', 'obihiro-centennial-museum'],
    'futaba-kindergarten': ['obihiro-shrine', 'obihiro-centennial-museum'],
    'sugar-beet-museum': ['manabe-garden', 'aikoku-station'],
    'obihiro-zoo': ['midorigaoka-park', 'obihiro-centennial-museum'],
    'midorigaoka-park': ['obihiro-zoo', 'obihiro-centennial-museum', 'manabe-garden'],
    'obihiro-centennial-museum': ['midorigaoka-park', 'obihiro-zoo', 'futaba-kindergarten'],
    'manabe-garden': ['sugar-beet-museum', 'obihiro-zoo', 'midorigaoka-park'],
  };
  const cityRoute = cityLinks[slug];
  if (cityRoute) return cityRoute;
  const group = isSouthern(slug) ? southernSlugs : nakasatsunaiSlugs;
  const connection = isSouthern(slug) ? 'michi-no-eki-nakasatsunai' : southernSlugs[0];
  return [...group.filter((place) => place !== slug).slice(0, 3), connection];
}

export function getDetailedGuide(slug: NearbySlug, locale: Locale) {
  if (!isDetailed(slug)) return undefined;
  const place = detailedPlaces[slug];
  const faq = isObihiro(slug) || isSouthern(slug) ? detailedPlaces[slug].text[locale].faq : nakasatsunaiFaq[slug][locale];
  return { ...place.text[locale], faq, advice: nearbyAdvice[slug][locale], extraPhoto: nearbyGallery[slug], imageSource: place.imageSource };
}

type Entry = { name: string; tagline: string; about: string; history: string; observation: string; route: string[]; caution: string; faq: [string, string][]; manager: string };
const existingInfo: Record<ExistingSlug, { photo: string; alt: string; address: string; map: string; source: string }> = {
'aikoku-station': { photo: '/images/aikoku-station-photo.jpg', alt: '愛国駅の駅舎と保存蒸気機関車', address: '〒089-1181 北海道帯広市愛国町基線39-40', map: 'https://www.google.com/maps/search/?api=1&query=%E6%84%9B%E5%9B%BD%E9%A7%85%20%E5%8C%97%E6%B5%B7%E9%81%93%E5%B8%AF%E5%BA%83%E5%B8%82%E6%84%9B%E5%9B%BD%E7%94%BA%E5%9F%BA%E7%B7%9A39-40', source: 'https://www.city.obihiro.hokkaido.jp/tourism/kankouchi/koufuku/1003137.html' },
  'kofuku-shrine': { photo: '/images/kofuku-shrine-photo.jpg', alt: '幸福神社の鳥居と社殿', address: '北海道帯広市幸福町基線155', map: 'https://www.google.com/maps/search/?api=1&query=%E5%B9%B8%E7%A6%8F%E7%A5%9E%E7%A4%BE%20%E5%B8%AF%E5%BA%83%E5%B8%82%E5%B9%B8%E7%A6%8F%E7%94%BA%E5%9F%BA%E7%B7%9A155', source: 'https://obikan.jp/post_spot/1493/' },
  'midorigaoka-park': { photo: '/images/midorigaoka-park.jpg', alt: '帯広市緑ヶ丘公園の園内風景', address: '北海道帯広市緑ケ丘2', map: 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('緑ヶ丘公園 北海道帯広市緑ケ丘'), source: 'https://www.city.obihiro.hokkaido.jp/kurashi/kouen/kouen/1013928/mirdorigaoka/1002909.html' },
  'obihiro-centennial-museum': { photo: '/images/obihiro-centennial-museum.jpg', alt: '帯広百年記念館の外観', address: '北海道帯広市緑ケ丘2', map: 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('帯広百年記念館 北海道帯広市緑ケ丘2'), source: 'https://museum-obihiro.jp/occm/?page_id=316' },
  'manabe-garden': { photo: '/images/manabe-garden.jpg', alt: '帯広市真鍋庭園の針葉樹と散策路', address: '北海道帯広市稲田町東2線6', map: 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('真鍋庭園 北海道帯広市稲田町東2線6'), source: 'https://www.manabegarden.jp/' },
};
const existingText: Record<Locale, Record<ExistingSlug, Entry>> = {
  ja: {
    'midorigaoka-park': { name:'緑ヶ丘公園', tagline:'十勝の開拓史と四季が重なる帯広の広い公園', about:'帯広市街に広がる緑ヶ丘公園は、散歩道、彫刻、文化施設を備える市民の憩いの場です。百年記念館とセットで歩くと街の自然と歴史を一度に楽しめます。', history:'かつての十勝監獄の土地を帯広町が取得し、公園として整備した場所です。公園名は町議会議員・小泉碧の名前に由来すると帯広市が紹介しています。', observation:'園内の長いベンチ、白樺の並木、屋外彫刻と木陰の散策路を観察。単一の建物ではなく、ゆるやかな芝生と文化施設をつなぐ公園設計が特徴です。', route:['公園の入口から樹木と彫刻の道を歩く','ベンチと芝生の広がりで休憩','帯広百年記念館の外観・展示へ','季節の樹木を眺めて周回路で戻る'], caution:'園内散策は自由。併設の博物館や美術館は別途開館日・入場条件があります。冬は園路の凍結に注意してください。', faq:[['入園料は必要ですか？','公園の散策は無料です。園内文化施設には個別の料金や休館日があります。'],['幸福駅から歩けますか？','距離があるため徒歩での連絡は現実的ではありません。車などで帯広市街へ移動してください。']], manager:'帯広市が整備・案内する市立公園で、旧十勝監獄の土地を緑地と文化の拠点として活用しています。' },
    'obihiro-centennial-museum': { name:'帯広百年記念館', tagline:'十勝の自然と人の歩みを知る緑ヶ丘公園の博物館', about:'緑ヶ丘公園内にある帯広百年記念館は、十勝の自然、考古、開拓と地域の暮らしを読み解く展示施設です。幸福駅の鉄道史から視野を広げたい旅行者に向きます。', history:'帯広の市制・地域史を記念する博物館として地域の資料を収集・紹介してきました。十勝の先史から近代までをたどり、農業都市としての地域像を考えられます。', observation:'公園の緑に接する公共文化施設の外観、展示室の地形・自然史資料、暮らしの道具に注目。屋内の展示写真撮影は掲示されたルールに従ってください。', route:['緑ヶ丘公園を散策して建物へ','受付で当日の展示と撮影条件を確認','自然・考古・地域史の順で鑑賞','公園の彫刻やベンチへ戻る'], caution:'展示室の開館日時と観覧料は公式サイトで確認。特別展や休館日は変更されることがあります。', faq:[['帯広駅からバスで行けますか？','公共交通で緑ヶ丘6丁目付近まで行き、徒歩約8分という公式案内があります。時刻と系統は出発前に確認してください。'],['公園と同じ入館条件ですか？','いいえ。公園散策と博物館の展示観覧は別の利用条件です。']], manager:'帯広市の公共文化施設です。博物館の展示・利用案内は帯広百年記念館の公式サイトで提供されています。' },
    'manabe-garden': { name:'真鍋庭園', tagline:'針葉樹の造形美を歩いて楽しむ十勝の庭園', about:'真鍋庭園は帯広南部の樹木生産と庭づくりを背景にした庭園です。日本庭園、西洋風の庭、自然風景を生かしたエリアを散策し、十勝らしい樹木の多様さを楽しめます。', history:'真鍋家の樹木育成・造園事業から生まれた庭園で、1960年代から一般来園者にも親しまれています。公共公園ではなく、民間が育て管理する庭園として成り立っています。', observation:'針葉樹の色・樹形、石組みと池、曲がる小道の見通しを観察。庭の各エリアで植栽の密度と人工的な造形の違いが見えます。', route:['入口で当日の散策コースを選ぶ','針葉樹に囲まれた小道を歩く','池と庭園建築を離れた位置から撮影','植物販売や休憩エリアを確認して退出'], caution:'季節営業・有料の庭園です。開園期間、入園料と天候による変更は公式案内で確認してください。', faq:[['冬でも入れますか？','季節営業のため冬期に通常開園しているとは限りません。訪問日の公式営業案内を確認してください。'],['幸福駅からの移動手段は？','公共交通の乗継ぎが限られるため、車・タクシーを使う行程が組みやすいです。']], manager:'真鍋庭園は樹木生産・造園に由来する民間の庭園で、帯広市の公園管理とは別の運営です。' },
    'aikoku-station': { name: '愛国駅跡・交通記念館', tagline: '「愛の国から幸福へ」をたどるもう一つの旧広尾線の駅', about: '帯広市の愛国駅跡は、旧国鉄広尾線の記憶を伝える交通記念館です。幸福駅と組み合わせることで、1970年代の「愛国から幸福ゆき」切符の物語が立体的に見えてきます。', history: '広尾線は帯広から広尾を結んだ旧国鉄の路線で、1987年に廃止されました。駅名の組み合わせは1973年のテレビ紹介をきっかけに全国的な人気を集め、現在も二つの駅跡が訪問先として親しまれています。', observation: '駅舎内の鉄道資料と、屋外に残る蒸気機関車に注目。旧駅の簡素な建築と保存展示が、かつて地域の交通を支えた姿を伝えます。11～3月はSL車が見学できないと案内されています。', route: ['駅舎・交通記念館の展示を見学', '駅名標と旧ホームの配置を観察', '屋外のSL展示を開放状況に応じて見学', '幸福駅跡へ移動して記念切符の物語をたどる'], caution: '交通記念館は9:00～17:00。3～11月は毎日、12～2月は日曜のみ開館と案内されています。入場無料。', faq: [['冬でも入れますか？', '12～2月の館内開館は日曜日のみ。SL車は11～3月見学できません。'], ['幸福駅まで列車で行けますか？', '広尾線は1987年に廃止されたため、列車移動はできません。車や現在の公共交通を利用してください。']], manager: '帯広市が観光情報と開館条件を案内する旧駅の交通記念館です。' },
    'kofuku-shrine': { name: '幸福神社', tagline: '幸福駅跡から足を延ばす、田園の中の小さな神社', about: '幸福神社は旧幸福駅とは別の静かな神社です。駅舎で写真を撮ったあと、十勝の田園風景を感じながら歩いて訪ねる立ち寄り先として紹介されています。', history: '北海道の開拓と地域の暮らしに結びつく場所として、地元の幸福という地名とともに紹介されています。建築年代や祭祀の詳細は、現地説明板や神社関係者の案内で確認してください。', observation: '鳥居から小道の奥に社殿を望む配置に注目。派手な観光設備ではなく、木々と畑に囲まれた素朴な景観が特色です。参拝者の邪魔にならない場所から写真を撮りましょう。', route: ['幸福駅跡を見学', '交通状況に注意しながら徒歩約15分で神社へ', '鳥居の前で一礼し、境内を静かに参拝', '田園風景を見ながら同じ道を戻る'], caution: '参拝は一般に無料ですが、現地の立入表示や地域の慣習を優先してください。冬季は徒歩経路の積雪・路面に注意。', faq: [['駅の敷地内にありますか？', 'いいえ。幸福駅跡から徒歩約15分の別の場所です。'], ['駅と同じ管理者ですか？', '神社の施設については大正神社（0155-64-5457）へお問い合わせください。']], manager: '帯広観光コンベンション協会は施設の問い合わせ先として大正神社を案内しています。' },
  },
  zh: {
    'midorigaoka-park': { name:'綠丘公園', tagline:'將十勝歷史、文化建築與四季綠意串起來的市立公園', about:'帶廣市區的綠丘公園有大片草坪、白樺步道、戶外雕塑和文化設施。可和百年紀念館安排在同一段步行行程中。', history:'這片土地曾屬十勝監獄，後由帶廣町購得並規劃為公園。市府記載其名稱與町議員小泉碧有關，公園也成為城市公共生活的一部分。', observation:'留意長椅、雕塑、白樺林與草地之間的視線；公園特色是由緩坡綠地連結多座文化設施，而非單一地標建築。', route:['由園區入口沿林蔭步道走入','在長椅旁觀察草地和雕塑','步行至帶廣百年紀念館','沿不同樹種與步道返回'], caution:'公園步行參觀免費；館舍各有開館與收費規則。冬季注意結冰。', faq:[['需要門票嗎？','公園免費，博物館或美術館可能另行收費。'],['可從幸福站步行到此嗎？','距離較遠，建議搭車進入帶廣市區。']], manager:'由帶廣市規劃與管理的公共公園，將原有歷史土地轉化為城市綠地與文化空間。' },
    'obihiro-centennial-museum': { name:'帶廣百年紀念館', tagline:'在公園裡認識十勝自然、考古與地方生活', about:'百年紀念館位於綠丘公園內，從十勝的自然與史前文化介紹到近代地方生活，適合在鐵道遺址行程後補足區域背景。', history:'這是收集、展示帶廣與十勝地方資料的公共博物館。館內以地形、考古、開拓與生活器物呈現區域形成的脈絡。', observation:'先觀察與綠地相連的館舍外觀，再看展區中的地形、自然史和生活用具。室內攝影以現場標示為準。', route:['先在綠丘公園散步','進館查詢當日展覽和攝影規定','依自然、考古、地方史順序參觀','回到公園步道休息'], caution:'展廳開放時間、票價及臨時休館請以館方公告為準。', faq:[['帶廣站有巴士嗎？','館方提供搭乘巴士至綠丘6丁目附近、再步行約8分鐘的交通資訊；班次需重新確認。'],['可免費參觀所有展覽嗎？','公園與館內展覽的收費和開放條件不同，請依館方資訊安排。']], manager:'帶廣市的公共文化設施，展覽及參觀資訊由百年紀念館官方管道公布。' },
    'manabe-garden': { name:'真鍋庭園', tagline:'從針葉樹小徑到池畔的十勝私人庭園', about:'真鍋庭園以多樣針葉樹及不同園林風格聞名，結合日式、西式與自然風景式園區，是帶廣南側的散步景點。', history:'園區源自真鍋家培育苗木與造園的事業，自1960年代起發展為對外開放的觀賞庭園，與市立公園的管理性質不同。', observation:'比較各種針葉樹樹形、池畔石組、曲徑和樹蔭形成的景深；不同區域可觀察植物配置的變化。', route:['入園先選擇適合體力的路線','沿針葉樹步道慢走','在池畔取景並留意庭園建築','回到入口的休息及苗木區'], caution:'庭園採季節性開放且需付費。請在出發前確認營業日期、門票及天候公告。', faq:[['冬天會開放嗎？','屬季節性園區，冬季不應假設照常開放。'],['從幸福站如何抵達？','建議以汽車或計程車串連，公共運輸需另外核對。']], manager:'由民間園藝與造園事業營運的庭園，並非帶廣市管理的公共公園。' },
    'aikoku-station': { name: '愛國車站遺跡・交通紀念館', tagline: '串起「從愛之國到幸福」的舊廣尾線車站', about: '愛國車站位於帶廣市，舊站房作為交通紀念館保留，適合與幸福車站一起參觀，理解1970年代紀念車票掀起的旅遊熱潮。', history: '舊國鐵廣尾線曾連接帶廣與廣尾，於1987年停駛。1973年電視節目介紹後，「愛國到幸福」車票受到全日本關注。', observation: '重點是舊站房內鐵道資料、站名牌與屋外蒸汽機車。舊式站舍與展示保留了當年的地方交通記憶；11月至3月SL車不可參觀。', route: ['參觀交通紀念館', '觀察站名牌及月台', '依現場開放情況欣賞SL車', '前往幸福車站完成雙站旅行'], caution: '館內9:00–17:00，3–11月每天開放，12–2月僅週日；免費入場。', faq: [['冬天能參觀嗎？', '12–2月館內只在週日開放，SL車11–3月不開放參觀。'], ['可以搭火車前往幸福站嗎？', '廣尾線已於1987年停駛，需改用汽車或現行公共交通。']], manager: '帶廣市提供愛國站交通紀念館的官方介紹及開館資料。' },
    'kofuku-shrine': { name: '幸福神社', tagline: '從幸福車站散步前往田園中的安靜神社', about: '幸福神社是獨立於舊幸福車站的宗教場所，可在參觀車站後沿鄉間道路步行前往。', history: '神社與北海道當地的開拓及居民生活背景相連，具體建立年份及祭祀資訊宜以現地說明為準。', observation: '鳥居、通往小社殿的小路、周圍田野與樹木是主要觀察重點。參拜與拍照時注意禮貌。', route: ['參觀舊幸福站', '沿安全路線步行約15分鐘', '在鳥居前致意並安靜參拜', '循原路返回'], caution: '一般免費參拜，請尊重現場標示；冬季留意冰雪路面。', faq: [['神社位於車站內嗎？', '不是。兩者相距約15分鐘步程。'], ['神社由車站管理單位管理嗎？', '神社設施請洽大正神社（0155-64-5457）。']], manager: '帶廣觀光協會列出大正神社為本景點的聯絡窗口。' },
  },
  en: {
    'midorigaoka-park': { name:'Midorigaoka Park', tagline:'Wooded paths, public art and Obihiro’s layered history', about:'This broad city park combines lawns, birch-lined paths, public art and cultural institutions. Pair a peaceful walk with the adjacent Centennial Museum to understand more of Tokachi.', history:'The grounds once formed part of Tokachi Prison. Obihiro acquired the land for a public park, and the city links its name to former local councilor Midori Koizumi.', observation:'Look for the exceptionally long bench, outdoor sculpture, birches and open lawns. The design connects green space with museums rather than focusing on a single monumental building.', route:['Enter along the shaded park paths','Pause by the long bench and public art','Walk to the Centennial Museum','Loop back via a different tree-lined path'], caution:'The park itself is free to explore. Museums on its grounds have separate admission and opening rules. Paths can be icy in winter.', faq:[['Is entry free?','Walking in the public park is free, while cultural facilities may charge separately.'],['Can I walk from Kofuku Station?','It is too far for a practical sightseeing walk; travel into central Obihiro by road.']], manager:'A public park developed and maintained by Obihiro City on land with a former prison history.' },
    'obihiro-centennial-museum': { name:'Obihiro Centennial Museum', tagline:'Tokachi natural history and local life beside a city park', about:'In Midorigaoka Park, this museum interprets the landscape, archaeology and everyday history of Tokachi, adding regional context to a railway-focused visit.', history:'The municipal museum preserves and interprets material about Obihiro and its surrounding region, covering ancient settlement, natural environments and the development of local communities.', observation:'Notice how the public museum sits within green parkland, then focus on landscape, archaeology and local-life displays. Check gallery signs before taking indoor photographs.', route:['Walk through Midorigaoka Park to the entrance','Check current exhibits and photo rules','Explore nature, archaeology and regional history','Return to the outdoor sculpture paths'], caution:'Check the museum’s current schedule, admission and temporary closures before visiting; these differ from public park access.', faq:[['Can I take a bus from Obihiro Station?','Museum guidance describes a bus to the Midorigaoka 6-chome area followed by about eight minutes on foot; check current timetables.'],['Is the entire complex free?','The park and museum exhibitions have separate entry arrangements.']], manager:'A municipal cultural institution of Obihiro City with visitor and exhibition notices published through the museum.' },
    'manabe-garden': { name:'Manabe Garden', tagline:'A conifer-rich private garden of winding paths and ponds', about:'Manabe Garden in southern Obihiro combines Japanese, Western-style and naturalistic landscapes, with conifers and other carefully cultivated trees creating distinctive walks.', history:'The garden grew from the Manabe family’s nursery and landscaping business and has welcomed visitors since the 1960s. It is privately operated rather than a municipal park.', observation:'Compare conifer shapes and foliage colors, stone arrangements by the ponds, curves in the paths and framed views of garden structures. Each section uses planting differently.', route:['Choose a suitable circuit at the entrance','Follow shaded conifer paths','Pause for pond and garden-structure photographs','Return via the nursery or rest area'], caution:'This is a ticketed, seasonal garden. Verify opening dates, prices and weather-related notices before making the trip.', faq:[['Is it open in winter?','Do not assume winter opening; the garden operates seasonally.'],['How do I travel from Kofuku Station?','A car or taxi makes the connection easier; verify public transit separately.']], manager:'A privately run garden rooted in the Manabe nursery and landscape business, not managed as a municipal park.' },
    'aikoku-station': { name: 'Former Aikoku Station & Transport Museum', tagline: 'The other railway stop in the “From Love to Happiness” story', about: 'Aikoku Station in Obihiro preserves the former railway building as a transport museum. Visit with Kofuku to understand the famous 1970s souvenir ticket story.', history: 'The JNR Hiroo Line once ran from Obihiro to Hiroo and closed in 1987. A 1973 television feature helped make the “Aikoku to Kofuku” ticket a national sensation.', observation: 'See railway materials in the modest old station house, the name sign and the preserved steam locomotive outside. Access to the steam locomotive is restricted November–March.', route: ['Explore the transport museum displays', 'Look at the station sign and former platform', 'Visit the outdoor steam locomotive if accessible', 'Continue to former Kofuku Station'], caution: 'Museum hours: 9:00–17:00, daily March–November, Sundays only December–February. Free admission.', faq: [['Is the museum open in winter?', 'In December–February the museum opens Sundays only; the locomotive cannot be visited November–March.'], ['Can I ride a train to Kofuku?', 'No. The Hiroo Line closed in 1987; use road transport or current buses.']], manager: 'Obihiro City provides official visitor and opening information for the former Aikoku Station transport museum.' },
    'kofuku-shrine': { name: 'Kofuku Shrine', tagline: 'A quiet rural shrine a short walk from the former station', about: 'Kofuku Shrine is a separate religious site from Kofuku Station, reached on a short walk through Tokachi countryside.', history: 'The shrine is associated with the area’s settlement and local traditions. Check on-site interpretation for precise dates and religious details.', observation: 'Notice the torii gate framing a path to the small shrine building, with fields and trees around it. Photograph respectfully without interrupting worshippers.', route: ['Explore the former Kofuku Station', 'Walk about 15 minutes along a safe route', 'Pause at the torii and visit quietly', 'Return along the same route'], caution: 'Generally free to visit; follow local signs and customs. Snow or ice can affect the walk.', faq: [['Is it inside the station park?', 'No. It is a separate site about a 15-minute walk away.'], ['Does the station operator manage the shrine?', 'Contact Taisho Shrine at 0155-64-5457 for shrine enquiries.']], manager: 'The Obihiro tourism association lists Taisho Shrine as the visitor contact.' },
  },
  ko: {
    'midorigaoka-park': { name:'미도리가오카 공원', tagline:'도카치 역사와 사계절 숲길이 만나는 오비히로의 공원', about:'오비히로 시내의 미도리가오카 공원에는 넓은 잔디밭, 자작나무 산책로, 조각품과 문화 시설이 있습니다. 백년기념관과 함께 걷기 좋습니다.', history:'옛 도카치 감옥 부지를 오비히로가 취득해 공원으로 조성했습니다. 시에서는 공원 이름이 옛 의원 고이즈미 미도리와 관련 있다고 설명합니다.', observation:'긴 벤치와 야외 조각, 자작나무, 잔디 공간을 관찰하세요. 하나의 건축물보다 공원 녹지와 문화 시설의 연결이 특징입니다.', route:['나무 그늘 산책로로 입장','벤치와 조각 근처에서 쉬기','오비히로 백년기념관으로 이동','다른 나무길을 따라 돌아오기'], caution:'공원 산책은 무료지만 박물관 등은 별도 이용 조건이 있습니다. 겨울에는 빙판길에 주의하세요.', faq:[['공원 입장료가 있나요?','공원은 무료이며 문화 시설은 별도 요금이 있을 수 있습니다.'],['고후쿠역에서 걸어갈 수 있나요?','관광 도보로는 거리가 멀어 차량으로 오비히로 시내로 이동하는 편이 좋습니다.']], manager:'옛 감옥 부지를 녹지와 문화 공간으로 정비한 오비히로시의 공공 공원입니다.' },
    'obihiro-centennial-museum': { name:'오비히로 백년기념관', tagline:'공원 속에서 만나는 도카치의 자연과 지역사', about:'미도리가오카 공원 안의 박물관으로 도카치의 자연, 고고학과 지역 생활의 역사를 소개합니다. 옛 철도역 여행에 지역 배경을 더해 줍니다.', history:'오비히로와 도카치 지역의 자료를 수집하고 전시하는 시립 박물관입니다. 선사시대부터 근대 지역 공동체의 변화를 살펴볼 수 있습니다.', observation:'공원 녹지와 연결된 박물관 외관을 살펴보고 지형, 자연사, 생활 도구 전시에 주목하세요. 실내 촬영은 현장 규칙을 확인하세요.', route:['공원을 지나 박물관 입구로 이동','당일 전시와 촬영 규정 확인','자연·고고·지역사 전시 관람','공원 조각과 산책로로 돌아가기'], caution:'박물관 개관일, 관람료와 임시 휴관은 공식 사이트에서 확인하세요.', faq:[['오비히로역에서 버스를 탈 수 있나요?','공식 안내에는 미도리가오카 6초메 부근 하차 후 약 8분 도보 코스가 있습니다. 시간표를 확인하세요.'],['공원과 같은 이용 조건인가요?','아니요. 공원과 박물관 전시의 요금 및 운영은 다릅니다.']], manager:'오비히로시의 공공 문화 시설이며 박물관이 전시와 방문 정보를 공식 안내합니다.' },
    'manabe-garden': { name:'마나베 정원', tagline:'침엽수 숲길과 연못을 따라 걷는 도카치의 민간 정원', about:'오비히로 남쪽의 마나베 정원은 일본식, 서양식 및 자연풍경식 공간과 다양한 침엽수가 어우러진 산책 명소입니다.', history:'마나베 가문의 묘목 재배·조경 사업에서 시작해 1960년대부터 방문객에게 개방된 정원입니다. 시립 공원과 달리 민간에서 운영합니다.', observation:'침엽수의 수형과 색상, 연못 주변의 돌, 굽은 산책로와 정원 구조물을 비교해 보세요. 구역마다 식재 방식이 다릅니다.', route:['입구에서 산책 코스 선택','침엽수 사이의 길 걷기','연못과 정원 구조물 촬영','휴식 및 묘목 구역을 지나 퇴장'], caution:'유료 계절 운영 정원입니다. 방문 전 개원 기간, 요금과 날씨에 따른 변동을 확인하세요.', faq:[['겨울에도 열리나요?','계절 운영이므로 겨울 개원을 가정하지 말고 공식 안내를 확인하세요.'],['고후쿠역에서 어떻게 가나요?','자동차나 택시가 편리하며 대중교통은 별도 확인이 필요합니다.']], manager:'마나베 묘목·조경 사업을 바탕으로 민간이 운영하며 오비히로시 공원 관리와는 별개입니다.' },
    'aikoku-station': { name: '옛 아이코쿠역·교통기념관', tagline: '‘사랑의 나라에서 행복으로’ 이야기를 잇는 옛 역', about: '오비히로의 옛 아이코쿠역은 교통기념관으로 보존되어 있습니다. 고후쿠역과 함께 둘러보면 1970년대 기념 승차권의 인기를 이해할 수 있습니다.', history: '옛 국철 히로오선은 오비히로와 히로오를 연결했고 1987년 폐선되었습니다. 1973년 방송 이후 두 역 이름을 연결한 승차권이 전국적으로 유명해졌습니다.', observation: '옛 역사의 철도 자료, 역명 표지와 야외 증기기관차를 관찰하세요. 11~3월에는 증기기관차 관람이 제한됩니다.', route: ['교통기념관 전시 관람', '역명 표지와 옛 승강장 관찰', '개방 시 야외 증기기관차 보기', '고후쿠역으로 이동'], caution: '기념관 9:00~17:00, 3~11월 매일, 12~2월 일요일만 개관. 무료 입장.', faq: [['겨울에도 관람할 수 있나요?', '12~2월에는 일요일만 개관하며 증기기관차는 11~3월 관람할 수 없습니다.'], ['고후쿠역까지 열차로 갈 수 있나요?', '히로오선은 1987년 폐선되어 자동차나 현재 버스를 이용해야 합니다.']], manager: '오비히로시가 옛 아이코쿠역 교통기념관의 공식 관광 및 개관 정보를 안내합니다.' },
    'kofuku-shrine': { name: '고후쿠 신사', tagline: '옛 고후쿠역에서 걷는 한적한 농촌 신사', about: '고후쿠 신사는 옛 역과 별개의 종교 시설로 도카치 농촌 풍경을 지나 도보로 방문할 수 있습니다.', history: '지역 개척 역사와 생활 속 신앙에 연결된 장소입니다. 정확한 건립 연도와 제례 정보는 현장 설명을 참고하세요.', observation: '도리이에서 작은 신전으로 이어지는 길, 주변 밭과 나무가 주요 볼거리입니다. 참배객을 배려하며 촬영하세요.', route: ['옛 고후쿠역 관람', '안전한 길을 따라 약15분 도보', '도리이 앞에서 예를 갖추고 조용히 참배', '같은 길로 돌아오기'], caution: '일반적인 참배는 무료이며 현장 안내와 관습을 존중하세요. 겨울에는 눈과 얼음에 주의하세요.', faq: [['역 안에 있나요?', '아니요. 역터에서 약15분 걸리는 별도 장소입니다.'], ['역과 같은 관리 기관인가요?', '시설 문의는 다이쇼 신사(0155-64-5457)로 하면 됩니다.']], manager: '오비히로 관광협회는 다이쇼 신사를 시설 문의처로 안내합니다.' },
  },
};

export function getNearbyInfo(slug: NearbySlug) {
  if (!isDetailed(slug)) return existingInfo[slug];
  const place: Place & { mapName?: string } = detailedPlaces[slug];
  const mapName = slug === 'satsunai-river-park' ? 'ピョウタンの滝' : place.mapName ?? place.text.ja.name;
  const query = encodeURIComponent(`${mapName} ${place.address}`);
  return {
    photo: `/images/nearby/${slug}.webp`,
    alt: place.text.ja.name,
    address: place.address,
    map: `https://www.google.com/maps/search/?api=1&query=${query}`,
    source: place.source,
  };
}

export function getNearbyText(slug: NearbySlug, locale: Locale): Entry {
  if (!isDetailed(slug)) return existingText[locale][slug];
  const guide = detailedPlaces[slug].text[locale];
  return { ...guide, faq: [] };
}
