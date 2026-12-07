import type { Locale } from '../i18n';

type Guide = {
  name: string;
  tagline: string;
  about: string;
  history: string;
  observation: string;
  route: [string, string, string, string];
  manager: string;
  hours: string;
  fee: string;
  access: string;
  photo: string;
  caution: string;
};

export type Place = {
  address: string;
  source: string;
  imageSource: string;
  text: Record<Locale, Guide>;
};

export const nakasatsunai = {
  'rokkano-mori': {
    address: '北海道河西郡中札内村常盤西3線249-6',
    source: 'https://kankou-nakasatsunai.com/spot/spot-68/',
    imageSource: 'https://kankou-nakasatsunai.com/system/wp-content/uploads/771cd49969abb52c3bbd4c6b978e0d3c.jpg',
    text: {
      ja: {
        name: '六花の森',
        tagline: '小川と花に出会う六花亭の庭園',
        about: '小川沿いの草花と小さな展示館を歩いて巡る、六花亭の庭園です。菓子の花柄包装紙で見た植物を、庭と絵の両方で楽しめます。',
        history: '2007年に開園。画家・坂本直行が描いた花は六花亭の包装紙に使われ、園内の記念館では北海道の山や野草を描いた作品も見られます。',
        observation: '小川のそばの低い草花から、頭上の古いニレへと目を移してみましょう。花柄包装紙館では、庭で見た花の形と絵を見比べられます。',
        route: ['入口で展示館の位置を確認', '小川沿いの草花を観察', '坂本直行記念館と花柄包装紙館を巡る', '六’café側へ戻る'],
        manager: '庭園と展示施設は六花亭が運営しています。',
        hours: '季節開園。冬季休園です。',
        fee: '庭園は有料。営業日の料金は六花亭の施設案内をご覧ください。',
        access: '幸福駅から車で中札内村へ。村中心部から常盤方面に進み、六花の森の駐車場に入ります。',
        photo: '園路から、小川の流れを手前、ニレの幹を奥に置くと、花の少ない時期でも庭の奥行きが写ります。',
        caution: '見たい花があるなら開花情報を先に確認。雨の後は小川沿いの園路で足元に気をつけてください。',
      },
      zh: {
        name: '六花之森',
        tagline: '沿溪流尋訪六花亭的花卉與畫作',
        about: '這座六花亭庭園以溪流串起野花和小型展館。六花亭點心包裝紙上的植物，可以在庭園與畫作中對照欣賞。',
        history: '庭園於 2007 年開放。畫家坂本直行筆下的花卉成為六花亭包裝紙圖案，園內紀念館也展出他描繪北海道山岳與野草的作品。',
        observation: '從溪邊低矮花草抬頭看老榆樹，再到花卉包裝紙館，比一比庭園中看到的花形如何化為圖案。',
        route: ['在入口確認展館位置', '沿溪觀察野花', '參觀坂本直行紀念館及花卉包裝紙館', '返回六花咖啡館一側'],
        manager: '庭園及展館由六花亭營運。',
        hours: '季節性開園，冬季休園。',
        fee: '庭園需購票。請查閱六花亭公布的營業日票價。',
        access: '從幸福車站開車前往中札內村，由村中心往常盤方向行駛，進入六花之森停車場。',
        photo: '站在步道上，把溪流放在前景，榆樹幹放在後方。花量較少時也能拍出庭園的層次。',
        caution: '有想看的花卉時先查花況。雨後走溪邊步道時留意腳下。',
      },
      en: {
        name: 'Rokka no Mori',
        tagline: 'Wildflowers and small galleries along a garden stream',
        about: 'At this Rokkatei garden, a stream ties together wildflower plantings and small galleries. Plants familiar from the confectioner’s floral wrappers appear both outdoors and in the artwork.',
        history: 'The garden opened in 2007. Artist Naoyuki Sakamoto’s flowers became the designs on Rokkatei wrappers. His memorial gallery also shows paintings of Hokkaido’s mountains and wild plants.',
        observation: 'Look from the low planting beside the stream up to the old elms. At the wrapping-paper gallery, compare the shapes you saw in the garden with their painted counterparts.',
        route: ['Locate the galleries on the entrance map', 'Follow the stream and look for wildflowers', 'Visit the Sakamoto and wrapping-paper galleries', 'Return toward Rokka Café'],
        manager: 'Rokkatei operates the garden and galleries.',
        hours: 'Seasonal opening, with a winter closure.',
        fee: 'The garden charges admission. See Rokkatei’s facility information for rates on your visit date.',
        access: 'Drive from Kofuku Station to Nakasatsunai. From the village center, head toward Tokiwa and use the garden’s car park.',
        photo: 'From the path, frame the stream in the foreground and the elm trunks behind it. That layering works even when few flowers are in bloom.',
        caution: 'Check flowering dates if you have a particular plant in mind. Watch your footing beside the stream after rain.',
      },
      ko: {
        name: '롯카노모리',
        tagline: '개울과 들꽃을 따라 걷는 롯카테이 정원',
        about: '개울을 따라 들꽃과 작은 전시관을 둘러보는 롯카테이 정원입니다. 과자 포장지에 그려진 꽃을 정원과 그림에서 함께 볼 수 있습니다.',
        history: '2007년에 문을 열었습니다. 화가 사카모토 나오유키가 그린 꽃이 롯카테이 포장지 도안이 되었으며, 기념관에는 홋카이도의 산과 야생 식물을 그린 작품도 있습니다.',
        observation: '개울가의 낮은 풀꽃부터 오래된 느릅나무까지 차례로 살펴보세요. 꽃무늬 포장지 전시관에서 정원의 꽃과 그림 속 꽃을 비교할 수 있습니다.',
        route: ['입구 안내도에서 전시관 위치 확인', '개울을 따라 들꽃 관찰', '사카모토 기념관과 포장지 전시관 관람', '롯카 카페 쪽으로 돌아오기'],
        manager: '롯카테이가 정원과 전시관을 운영합니다.',
        hours: '계절에 따라 개장하며 겨울에는 휴원합니다.',
        fee: '정원 입장은 유료입니다. 방문일 요금은 롯카테이 시설 안내를 참고하세요.',
        access: '고후쿠역에서 차로 나카사쓰나이 마을까지 이동한 뒤 중심가에서 도키와 방면으로 가서 정원 주차장을 이용하세요.',
        photo: '산책로에서 개울을 앞에, 느릅나무 줄기를 뒤에 두면 꽃이 적은 때에도 정원의 깊이가 드러납니다.',
        caution: '보고 싶은 꽃이 있다면 개화 정보를 먼저 확인하세요. 비가 온 뒤에는 개울가 산책로에서 발밑을 조심하세요.',
      },
    },
  },
  'nakasatsunai-art-village': {
    address: '北海道河西郡中札内村栄東5線',
    source: 'https://kankou-nakasatsunai.com/spot/spot-67/',
    imageSource: 'https://kankou-nakasatsunai.com/system/wp-content/uploads/museum_02.jpg',
    text: {
      ja: {
        name: '六花亭アートヴィレッジ 中札内美術村',
        tagline: '柏林のまくら木道でつなぐ美術館めぐり',
        about: '柏林に点在する美術館を、まくら木の遊歩道でつなぐアート施設です。絵を見る合間に林の季節の変化も楽しめます。',
        history: '六花亭が手がける芸術文化事業で、2025年に企業メセナ協議会の「This is MECENAT」に認定されました。',
        observation: '建物が一か所に集まらず林の中に離れて立つため、館を移るたびに景色が変わります。庭園ではヤマモミジの道が真野正美作品館へ続きます。',
        route: ['入口で無料・有料区画を確認', 'まくら木の道から美術館を巡る', '庭園から真野正美作品館へ', '営業日ならポロシリに立ち寄る'],
        manager: '六花亭が美術村を運営しています。',
        hours: '季節営業。2026年度の開園は終了しました。',
        fee: '庭園と真野正美作品館は有料。その他の区画は無料で任意の寄付を受け付けています。',
        access: '幸福駅から車で中札内村の栄地区へ。六花の森と入口が異なるので、美術村を目的地に指定してください。',
        photo: 'まくら木の道の端から、樹木の間に見える展示館を撮ると、林の中に点在する建物の配置が伝わります。',
        caution: 'レストランと展示館の営業日が異なります。昼食を予定するなら両方の営業日を確認してください。',
      },
      zh: {
        name: '六花亭中札內美術村',
        tagline: '沿林間枕木步道走訪美術館',
        about: '枕木步道串起槲樹林裡的美術館。看展途中也能欣賞林間四季變化。',
        history: '美術村是六花亭的藝文計畫，於 2025 年獲日本企業文化贊助協議會認定為「This is MECENAT」計畫。',
        observation: '展館分散在樹林中，每次換館都是一段不同的風景。庭園的山楓小徑通往真野正美作品館。',
        route: ['在入口確認免費及付費區域', '沿枕木步道走訪美術館', '穿過庭園到真野正美作品館', '餐廳營業時可順道用餐'],
        manager: '美術村由六花亭營運。',
        hours: '季節性開放，2026 年度開園期間已結束。',
        fee: '庭園及真野正美作品館收費。其餘區域免費，接受自由捐款。',
        access: '從幸福車站開車前往中札內村榮地區。美術村與六花之森入口各自獨立，導航請選美術村。',
        photo: '站在枕木步道邊緣，拍下樹木之間露出的展館，可呈現建築散布在林中的格局。',
        caution: '餐廳和展館的營業日不同。有用餐規劃時，請先查兩份日曆。',
      },
      en: {
        name: 'Nakasatsunai Art Village',
        tagline: 'Woodland galleries linked by railway-sleeper paths',
        about: 'Railway-sleeper paths connect galleries scattered through an oak grove. The woodland changes with the seasons, giving the walk between exhibitions its own appeal.',
        history: 'The village is part of Rokkatei’s arts program. In 2025, Japan’s Association for Corporate Support of the Arts recognized it through its This is MECENAT program.',
        observation: 'The galleries sit apart in the woods, so the view changes every time you walk between them. A mountain maple path leads through the garden to the Masami Mano Gallery.',
        route: ['Identify free and ticketed areas at the entrance', 'Follow the sleeper paths between galleries', 'Cross the garden to the Masami Mano Gallery', 'Stop at Poroshiri restaurant on its opening days'],
        manager: 'Rokkatei operates the art village.',
        hours: 'Seasonal opening. The 2026 season has ended.',
        fee: 'The garden and Masami Mano Gallery are ticketed. Other areas are free with optional donations.',
        access: 'Drive from Kofuku Station to the Sakae district of Nakasatsunai. Select the art village in navigation, since Rokka no Mori has a separate entrance.',
        photo: 'From the edge of the sleeper path, frame a gallery between tree trunks to show how the buildings sit in the woodland.',
        caution: 'The restaurant and galleries keep different calendars. Check both before counting on lunch here.',
      },
      ko: {
        name: '롯카테이 나카사쓰나이 미술촌',
        tagline: '침목 산책로를 따라 둘러보는 숲속 미술관',
        about: '참나무 숲에 흩어진 미술관을 철도 침목으로 만든 산책로가 잇습니다. 전시관 사이를 걸으며 계절에 따라 달라지는 숲을 즐길 수 있습니다.',
        history: '롯카테이의 문화예술 사업으로, 2025년 일본 기업메세나협의회의 ‘This is MECENAT’ 인증을 받았습니다.',
        observation: '전시관이 숲에 떨어져 있어 이동할 때마다 풍경이 달라집니다. 정원의 산단풍길은 마노 마사미 작품관으로 이어집니다.',
        route: ['입구에서 무료·유료 구역 확인', '침목 산책로를 따라 미술관 관람', '정원을 지나 마노 마사미 작품관 방문', '영업일이라면 포로시리 식당 방문'],
        manager: '롯카테이가 미술촌을 운영합니다.',
        hours: '계절에 따라 개장하며 2026년 운영은 종료되었습니다.',
        fee: '정원과 마노 마사미 작품관은 유료입니다. 나머지 구역은 무료이며 자율 기부를 받습니다.',
        access: '고후쿠역에서 차로 나카사쓰나이의 사카에 지구로 이동하세요. 롯카노모리와 입구가 다르므로 미술촌을 목적지로 지정하세요.',
        photo: '침목 길 가장자리에서 나무 사이로 보이는 전시관을 담으면 숲 속 건물의 배치가 드러납니다.',
        caution: '식당과 전시관 운영일이 다릅니다. 식사 계획이 있다면 두 곳의 일정을 확인하세요.',
      },
    },
  },
  'satsunai-river-park': {
    address: '北海道河西郡中札内村南札内713',
    source: 'https://kankou-nakasatsunai.com/spot/spot-69/',
    imageSource: 'https://kankou-nakasatsunai.com/system/wp-content/uploads/pyotan.jpg',
    text: {
      ja: {
        name: '札内川園地・ピョウタンの滝',
        tagline: '日高山脈の麓で見る札内川の落差',
        about: '日高山脈の麓にある川沿いの園地。入口の虹大橋近くで、札内川が約10メートルの落差を流れ落ちます。',
        history: '園地の背後に広がる日高山脈一帯は、2024年に日高山脈襟裳十勝国立公園となりました。',
        observation: '水が落ちる場所とその下流で川の幅と流れ方が変わります。橋周辺の公開範囲から、川と自然林を見渡せます。',
        route: ['園地駐車場から虹大橋方面へ', '公開されている位置から滝を見る', '園路を歩き山岳センター方面へ', '宿泊する場合はキャンプ受付へ'],
        manager: '札内川園地は中札内村の施設です。株式会社AOILOがキャンプ場の指定管理者を務め、予約を受け付けています。',
        hours: 'キャンプ場は春から秋に営業。入園前に村の通行・開園情報をご覧ください。',
        fee: '宿泊と体験の料金はキャンプ場の予約ページでプラン別に確認できます。',
        access: '幸福駅から中札内村中心部を経て南札内へ車で向かいます。出発前に園地側の道路情報を確認してください。',
        photo: '公開されている観覧位置から、滝の白い流れの両側に林を入れると、川幅と落差が伝わります。',
        caution: '水辺に下りず指定された園路を使ってください。キャンプ利用は事前に予約条件を確認してください。',
      },
      zh: {
        name: '札內川園地與皮翁坦瀑布',
        tagline: '日高山腳的河畔步道與瀑布',
        about: '日高山脈山腳的河畔園地。札內川在入口虹大橋附近形成落差約 10 公尺的瀑布。',
        history: '園地背後的日高山脈一帶於 2024 年劃入日高山脈襟裳十勝國立公園。',
        observation: '從開放區域看瀑布與下游河段，留意河道寬度和水流如何改變，再抬頭看兩側的天然林。',
        route: ['從園地停車場前往虹大橋方向', '在開放位置觀賞瀑布', '沿園路走向山岳中心', '露營過夜者前往營地櫃檯'],
        manager: '札內川園地是中札內村的設施。營地由指定管理者 AOILO 株式會社營運並受理預約。',
        hours: '營地從春季營運至秋季。入園前請查村公所的開園及道路資訊。',
        fee: '住宿和體驗依方案收費，請查看營地預約頁。',
        access: '從幸福車站開車經中札內村中心往南札內。出發前查看園地方向的道路資訊。',
        photo: '從開放的觀景位置取景，讓白色水流兩側保留林木，可呈現河道的寬度與瀑布落差。',
        caution: '沿指定步道行走，避免下到水邊。露營前請先查看預約條件。',
      },
      en: {
        name: 'Satsunai River Park and Pyotan Falls',
        tagline: 'A riverside walk and waterfall below the Hidaka Mountains',
        about: 'This riverside park sits at the foot of the Hidaka Mountains. Near Nijio Bridge at the entrance, the Satsunai River drops about 10 meters.',
        history: 'The Hidaka Mountains behind the park became part of Hidaka Sanmyaku-Erimo-Tokachi National Park in 2024.',
        observation: 'Compare the width and movement of the water at the falls with the downstream channel. The public area near the bridge gives a view of the river and woods together.',
        route: ['Walk from the park car park toward Nijio Bridge', 'Watch the falls from the public viewing area', 'Follow the path toward the mountain center', 'Check in at the campsite if staying overnight'],
        manager: 'Satsunai River Park is a Nakasatsunai Village facility. AOILO is the designated campground manager and handles reservations.',
        hours: 'Campground season runs from spring to autumn. See village notices for current park and road access.',
        fee: 'Camping and activity rates are listed by plan on the campground booking site.',
        access: 'Drive from Kofuku Station through central Nakasatsunai toward Minamisatsunai. Check the park approach road before departure.',
        photo: 'Include the woodland on either side of the white water to show the width of the river and the height of the falls.',
        caution: 'Stay on designated paths above the water. Review reservation conditions if you plan to camp.',
      },
      ko: {
        name: '사쓰나이강 공원과 표탄 폭포',
        tagline: '히다카산맥 기슭의 강변 산책로와 폭포',
        about: '히다카산맥 기슭의 강변 공원입니다. 입구 니지오 다리 근처에서 사쓰나이강 물이 약 10m 높이에서 떨어집니다.',
        history: '공원 뒤쪽 히다카산맥 일대는 2024년 히다카산맥 에리모 도카치 국립공원으로 지정되었습니다.',
        observation: '폭포와 하류를 비교하며 강폭과 물살이 어떻게 달라지는지 살펴보세요. 다리 주변 공개 구역에서 강과 숲을 함께 볼 수 있습니다.',
        route: ['공원 주차장에서 니지오 다리 쪽으로 이동', '공개 관람 위치에서 폭포 보기', '산책로를 따라 산악센터 방향으로 걷기', '숙박객은 캠핑장 접수처 방문'],
        manager: '사쓰나이강 공원은 나카사쓰나이 마을 시설입니다. 지정 관리자인 AOILO가 캠핑장을 운영하고 예약을 받습니다.',
        hours: '캠핑장은 봄부터 가을까지 운영합니다. 방문 전 마을의 공원과 도로 안내를 확인하세요.',
        fee: '숙박과 체험 요금은 캠핑장 예약 페이지에서 상품별로 확인할 수 있습니다.',
        access: '고후쿠역에서 나카사쓰나이 중심가를 지나 미나미사쓰나이로 차로 이동하세요. 출발 전에 공원 진입로 정보를 확인하세요.',
        photo: '공개 관람 위치에서 하얀 물줄기와 양쪽 숲을 함께 담으면 강폭과 폭포의 높이가 드러납니다.',
        caution: '물가에 내려가지 말고 지정 산책로를 이용하세요. 캠핑 예정이라면 예약 조건을 먼저 확인하세요.',
      },
    },
  },
  'michi-no-eki-nakasatsunai': {
    address: '北海道河西郡中札内村大通南7丁目',
    source: 'https://kankou-nakasatsunai.com/spot/spot-75/',
    imageSource: 'https://kankou-nakasatsunai.com/system/wp-content/uploads/20200827_3.jpg',
    text: {
      ja: {
        name: '道の駅なかさつない',
        tagline: '国道236号で農産物と観光情報に出会う',
        about: '国道236号沿いの休憩拠点です。観光案内で行程を整え、地元の農産物や加工品を見てから、庭園や山側へ向かえます。',
        history: '中心施設のカントリープラザは2022年に一部を改修し、観光案内と屋内の子ども向けスペースを整えました。',
        observation: 'プラザの入口付近に観光案内や授乳室があり、屋外には芝生広場があります。雨の日と晴れの日で休憩場所を選べます。',
        route: ['国道236号から駐車場へ', 'プラザで村内の観光情報を入手', '売店や飲食店へ立ち寄る', '天候に合わせて芝生広場または屋内で休憩'],
        manager: '中札内村の道の駅で、カントリープラザを中心とする施設は中札内村観光協会が指定管理者として運営しています。',
        hours: 'カントリープラザは4〜10月9:00〜18:00、11〜3月9:00〜17:00。冬期の休館日は公式案内をご覧ください。',
        fee: '売店・飲食店での購入は各店で支払います。',
        access: '幸福駅から国道236号を南へ進み、中札内村大通南7丁目へ。施設の駐車場を利用できます。',
        photo: '芝生広場側から建物と庭をまとめて撮ると、国道沿いの休憩拠点の広さが伝わります。',
        caution: '売店や飲食店は個別の営業時間です。遅めに寄る場合は利用したい店の閉店時刻を確認してください。',
      },
      zh: {
        name: '中札內道路休息站',
        tagline: '國道 236 號旁的農產與旅遊資訊站',
        about: '國道 236 號旁的休息站。可以先拿旅遊資訊、逛農產及伴手禮，再往庭園或山區出發。',
        history: '主館鄉村廣場於 2022 年局部翻修，增設旅遊資訊和室內兒童遊戲空間。',
        observation: '主館入口附近有旅遊資訊和哺乳室，戶外另有草坪。下雨時可以把休息安排在室內。',
        route: ['由國道 236 號進入停車場', '到主館取得村內旅遊資訊', '逛商店或用餐', '依天氣選擇草坪或室內休息'],
        manager: '休息站是中札內村的設施，由指定管理者中札內村觀光協會營運鄉村廣場及其附屬設施。',
        hours: '主館 4 至 10 月 9:00–18:00，11 至 3 月 9:00–17:00。冬季休館日請看官方公告。',
        fee: '用餐和購物依各店價格付費。',
        access: '從幸福車站開車沿國道 236 號往南，抵達中札內村大通南 7 丁目後使用站內停車場。',
        photo: '從草坪一側把館舍和庭園一起拍入，可看出這座公路休息站的空間配置。',
        caution: '商店和餐廳各有營業時間。下午較晚抵達時，先查想去的店何時打烊。',
      },
      en: {
        name: 'Nakasatsunai Roadside Station',
        tagline: 'Local produce and visitor information on Route 236',
        about: 'This Route 236 stop is a place to pick up village information and browse local farm products before heading to the gardens or mountains.',
        history: 'The main Country Plaza building was partly renovated in 2022, adding a tourist information area and an indoor space for children.',
        observation: 'Tourist information and a nursing room are near the plaza entrance. Outside, a lawn gives families another place to take a break in fair weather.',
        route: ['Turn off Route 236 into the car park', 'Pick up village information at Country Plaza', 'Browse the shops or stop for food', 'Choose the lawn or an indoor break depending on the weather'],
        manager: 'The roadside station is a village facility. The Nakasatsunai Tourism Association is the designated manager of Country Plaza and associated facilities.',
        hours: 'Country Plaza opens 9:00–18:00 April–October and 9:00–17:00 November–March. See the official calendar for winter closure days.',
        fee: 'Food and purchases are priced by each business.',
        access: 'From Kofuku Station, take Route 236 south to Odori Minami 7-chome in Nakasatsunai and use the station car park.',
        photo: 'From the lawn side, include both the building and garden to show the layout of the roadside stop.',
        caution: 'The shops and dining outlets keep individual hours. Check closing times if you are arriving late in the afternoon.',
      },
      ko: {
        name: '나카사쓰나이 도로 휴게소',
        tagline: '국도 236호선에서 농산물과 관광 정보를 만나는 곳',
        about: '국도 236호선에 있는 휴게소입니다. 정원이나 산으로 가기 전에 마을 관광 정보를 얻고 농산물과 가공품을 둘러볼 수 있습니다.',
        history: '중심 시설인 컨트리 플라자는 2022년 일부를 개조해 관광 안내 공간과 실내 어린이 공간을 마련했습니다.',
        observation: '광장 건물 입구 부근에 관광 안내소와 수유실이 있고, 바깥에는 잔디 광장이 있습니다. 날씨에 따라 쉬어 갈 곳을 고르기 좋습니다.',
        route: ['국도 236호선에서 주차장으로 진입', '컨트리 플라자에서 마을 관광 정보 받기', '매장 구경이나 식사', '날씨에 따라 잔디밭 또는 실내에서 휴식'],
        manager: '마을의 도로 휴게소로, 지정 관리자인 나카사쓰나이 관광협회가 컨트리 플라자와 부속 시설을 운영합니다.',
        hours: '컨트리 플라자는 4~10월 9:00~18:00, 11~3월 9:00~17:00에 운영합니다. 겨울 휴관일은 공식 일정을 참고하세요.',
        fee: '음식과 상품은 각 매장에서 결제합니다.',
        access: '고후쿠역에서 국도 236호선을 따라 남쪽으로 이동해 나카사쓰나이 오도리미나미 7초메의 휴게소 주차장을 이용하세요.',
        photo: '잔디밭 쪽에서 건물과 정원을 함께 담으면 휴게소의 배치가 잘 드러납니다.',
        caution: '상점과 식당의 운영 시간이 각각 다릅니다. 늦은 오후에 갈 경우 원하는 매장의 마감 시간을 확인하세요.',
      },
    },
  },
} satisfies Record<string, Place>;

export const nakasatsunaiFaq: Record<keyof typeof nakasatsunai, Record<Locale, [string, string][]>> = {
  'rokkano-mori': {
    ja: [
      ['包装紙の花の原画はどこで見られますか？', '坂本直行記念館と花柄包装紙館を回ると、植物画と包装紙のデザインを見比べられます。'],
      ['中札内美術村と同じ場所ですか？', '入口は別です。両方を巡る場合、観光協会は施設間を車で約10分と案内しています。'],
    ],
    zh: [
      ['哪裡能看到包裝紙的花卉畫作？', '走訪坂本直行紀念館與花卉包裝紙館，可以對照植物畫與包裝紙設計。'],
      ['和中札內美術村在同一個地方嗎？', '兩處各有入口。觀光協會提供的兩地車程約 10 分鐘。'],
    ],
    en: [
      ['Where can I see the artwork behind the floral wrappers?', 'Visit the Sakamoto memorial gallery and the wrapping-paper gallery to compare the botanical paintings and packaging designs.'],
      ['Is this the same place as the art village?', 'The two sites have separate entrances. The tourism association lists about ten minutes by car between them.'],
    ],
    ko: [
      ['포장지에 쓰인 꽃 그림은 어디에서 보나요?', '사카모토 기념관과 포장지 전시관을 방문하면 식물 그림과 포장 디자인을 비교할 수 있습니다.'],
      ['나카사쓰나이 미술촌과 같은 장소인가요?', '입구가 각각 다릅니다. 관광협회는 두 곳 사이를 자동차로 약 10분으로 안내합니다.'],
    ],
  },
  'nakasatsunai-art-village': {
    ja: [
      ['林の中を歩く靴は？', 'まくら木の間に段差がある道を歩くので、かかとが安定する靴が便利です。'],
      ['真野正美作品館へはどこを通りますか？', '有料区画の美術村庭園に入り、ヤマモミジの道を進みます。'],
    ],
    zh: [
      ['走林間步道穿什麼鞋合適？', '枕木之間有高低差，建議穿鞋跟穩固的步行鞋。'],
      ['如何前往真野正美作品館？', '進入付費的美術村庭園，沿山楓步道前往。'],
    ],
    en: [
      ['What shoes work on the woodland paths?', 'Choose stable walking shoes for the uneven surfaces between the railway sleepers.'],
      ['How do I get to the Masami Mano Gallery?', 'Enter the ticketed garden and follow the mountain maple path.'],
    ],
    ko: [
      ['숲길에서는 어떤 신발이 좋은가요?', '침목 사이에 높이 차가 있으니 발뒤꿈치를 안정적으로 잡아 주는 신발이 편합니다.'],
      ['마노 마사미 작품관은 어떻게 가나요?', '유료 미술촌 정원에 들어가 산단풍길을 따라가세요.'],
    ],
  },
  'satsunai-river-park': {
    ja: [
      ['滝とキャンプ場は一度に回れますか？', '同じ園地内です。滝を園地入口の虹大橋付近で見てから、キャンプ場へ進めます。'],
      ['宿泊先を予約できますか？', '園地のキャンプ場は公式案内から予約できます。利用日とテントサイト・バンガローの空きを調べてください。'],
    ],
    zh: [
      ['瀑布和露營區可以一起逛嗎？', '兩者都在園地內。先在入口虹大橋附近看瀑布，再前往營地。'],
      ['可以預訂住宿嗎？', '可從營地官方資訊前往預約頁，按日期查詢帳篷營位或小木屋。'],
    ],
    en: [
      ['Can I visit the falls and campground together?', 'Both are in the same park. See the falls near the entrance bridge, then continue to the campsite.'],
      ['Can I book an overnight stay?', 'Use the campground’s official booking link to check tent pitches or bungalows for your dates.'],
    ],
    ko: [
      ['폭포와 캠핑장을 한 번에 둘러볼 수 있나요?', '두 곳 모두 같은 공원 안에 있습니다. 입구 다리 근처에서 폭포를 보고 캠핑장으로 이동하세요.'],
      ['숙박 예약이 가능한가요?', '캠핑장 공식 예약 링크에서 이용일의 텐트 자리와 방갈로를 확인하세요.'],
    ],
  },
  'michi-no-eki-nakasatsunai': {
    ja: [
      ['乳幼児連れで休憩できますか？', 'カントリープラザの入口付近に授乳室があり、館内に子どもの遊び場もあります。'],
      ['庭園に向かう前に何を調べられますか？', '館内の観光案内で、六花の森や中札内美術村の営業日と道順を確認できます。'],
    ],
    zh: [
      ['帶嬰幼兒可以在這裡休息嗎？', '主館入口附近有哺乳室，館內也設有兒童遊戲空間。'],
      ['前往庭園前可以查詢什麼？', '可在館內旅遊服務台查詢六花之森、中札內美術村的開放日和路線。'],
    ],
    en: [
      ['Can I stop here with a baby or young child?', 'Country Plaza has a nursing room near the entrance and an indoor play area for children.'],
      ['What can I check before heading to the gardens?', 'Ask at the information desk about opening days and directions for Rokka no Mori and Nakasatsunai Art Village.'],
    ],
    ko: [
      ['영유아와 함께 쉬어 갈 수 있나요?', '컨트리 플라자 입구 쪽에 수유실이 있으며 실내 어린이 놀이 공간도 있습니다.'],
      ['정원에 가기 전에 무엇을 알아볼 수 있나요?', '관광 안내소에서 롯카노모리와 나카사쓰나이 미술촌 운영일과 가는 길을 알아보세요.'],
    ],
  },
};
