import type { Locale } from '../i18n';
import type { NearbySlug } from './nearby';

const stays = {
  station: {
    url: 'https://obikan.jp/cat_spot/stay/',
    description: {
      ja: '鉄道・路線バスで巡るなら帯広駅前を拠点にすると、朝の出発と夕方の帰着を同じ場所で組み立てられます。駅南側の公園や博物館にも歩いて向かえます。',
      zh: '以鐵路和巴士為主，適合住帶廣站周邊。早上從站前出發、傍晚回到同一區，也能步行前往車站南側的公園與博物館。',
      en: 'For a rail and bus trip, stay near Obihiro Station so your first departure and return share the same base. The parks and museums south of the station are also within walking distance.',
      ko: '철도와 버스로 다닌다면 오비히로역 앞에 머무르세요. 아침 출발과 저녁 귀환을 한곳에서 계획하고 역 남쪽 공원과 박물관에는 걸어갈 수 있습니다.',
    },
  },
  railway: {
    url: 'https://obikan.jp/cat_spot/stay/',
    description: {
      ja: '愛国・幸福を一日で巡るなら、帯広駅周辺に泊まって朝に広尾方面へ出ると組みやすくなります。バスで戻る場合は、宿を決める前に最終便に間に合う行程を考えてください。',
      zh: '愛國與幸福排在同一天，可住帶廣站周邊，早上往廣尾方向出發。全程搭巴士時，先對照末班回程，再決定當晚住宿。',
      en: 'For Aikoku and Kofuku in one day, base yourself near Obihiro Station and start south in the morning. If returning by bus, build the day around the last service back before choosing a room.',
      ko: '아이코쿠와 고후쿠를 하루에 보려면 오비히로역 근처에서 묵고 아침에 히로오 방면으로 출발하세요. 버스로 돌아온다면 막차 시간에 맞춰 숙소와 일정을 잡으세요.',
    },
  },
  village: {
    url: 'https://kankou-nakasatsunai.com/cat_spot/stay/',
    description: {
      ja: '六花の森と美術村を別々の時間帯で回るなら、中札内村街の宿を拠点にできます。到着が遅い日は宿の夕食対応とチェックイン時刻を先に確認してください。',
      zh: '想分開時段逛六花之森和美術村，可住中札內村市街。若晚到，先查住宿最晚入住時間及是否供應晚餐。',
      en: 'Stay in central Nakasatsunai if you want separate time for Rokka no Mori and the art village. Check meal arrangements and the last check-in time if you expect to arrive late.',
      ko: '롯카노모리와 미술촌을 여유 있게 따로 보려면 나카사쓰나이 마을 중심가에 숙소를 잡아 보세요. 늦게 도착할 때는 저녁 식사와 입실 마감 시간을 확인하세요.',
    },
  },
  camp: {
    url: 'https://satsunaigawacamp.com/about/',
    description: {
      ja: '川辺に滞在するなら園地のテントサイトやバンガローを選べます。予約で利用区画と受付時間を確認し、日帰りの滝見学より早めに到着する行程を組みましょう。',
      zh: '想在河畔過夜，可選園地的帳篷營位或小木屋。訂位時確認營區與報到時間，比單純賞瀑多留一些抵達餘裕。',
      en: 'For a night by the river, choose a tent site or bungalow inside the park. Check the booked area and check-in hours, and leave more arrival time than you would for a quick waterfall stop.',
      ko: '강가에서 하룻밤 묵으려면 공원 안 텐트 자리나 방갈로를 고르세요. 예약 구역과 입실 시간을 확인하고 당일 폭포 관람보다 일찍 도착하도록 계획하세요.',
    },
  },
  churui: {
    url: 'https://hotel-arco.jp/sightseeing/',
    description: {
      ja: '更別から忠類・大樹へ南下する車旅では、忠類のホテルアルコを中継地にできます。記念館と道の駅を歩いて回り、翌日に大樹方面へ進む組み方ができます。',
      zh: '自駕由更別南下忠類、大樹，可把忠類的 Hotel Arco 當作中途住宿。先走訪紀念館與道路休息站，隔天再往大樹方向。',
      en: 'For a southbound drive through Sarabetsu, Churui and Taiki, Hotel Arco in Churui makes an overnight stop. Visit the museum and roadside station on foot before continuing toward Taiki the next day.',
      ko: '사라베쓰에서 주루이와 다이키로 남하하는 자동차 여행이라면 주루이의 호텔 아르코에서 하룻밤 묵을 수 있습니다. 기념관과 도로 휴게소를 걸어 둘러보고 다음 날 다이키로 이어 가세요.',
    },
  },
  hiroo: {
    url: 'https://hiroo-kanko.jp/spot-category/stay/',
    description: {
      ja: '夕方の点灯を見る日は広尾町内に泊まると、山側から戻る時間に余裕ができます。夕食を宿で取る場合は、庭園から戻る時刻と食事の開始時間を合わせてください。',
      zh: '想留到傍晚看點燈，可住廣尾町內，從山坡回住宿處時間較寬裕。若訂了晚餐，先把離開公園與抵達餐廳的時間對好。',
      en: 'If you are staying for the illuminations, book in Hiroo so the evening return from the hillside is short. If you have dinner at your lodging, coordinate the meal time with your park visit.',
      ko: '저녁 점등을 볼 계획이라면 히로오 시내에 묵어 언덕에서 돌아오는 시간을 줄이세요. 숙소에서 저녁을 먹는다면 공원에서 내려오는 시간과 식사 시간을 맞춰 두세요.',
    },
  },
};

const stayRoutes: Partial<Record<NearbySlug, keyof typeof stays>> = {
  'aikoku-station': 'railway',
  'kofuku-shrine': 'railway',
  'rokkano-mori': 'village',
  'nakasatsunai-art-village': 'village',
  'michi-no-eki-nakasatsunai': 'village',
  'satsunai-river-park': 'camp',
  'sarabetsu-roadside-station': 'churui',
  'churui-naumann-elephant-museum': 'churui',
  'taiki-sora': 'churui',
  'hiroo-santaland': 'hiroo',
};

export function getNearbyLodging(slug: NearbySlug, locale: Locale) {
  const stay = stays[stayRoutes[slug] ?? 'station'];
  return { description: stay.description[locale], url: stay.url };
}
