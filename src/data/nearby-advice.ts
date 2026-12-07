import type { Locale } from '../i18n';

type VisitAdvice = { tip: string; faq: [string, string] };

export const nearbyAdvice = {
  "rokkano-mori": {
    ja: { tip: "庭の花と坂本直行の絵を見比べるなら、最初に小川沿いで葉の形や花の色を二つほど覚えてから記念館へ。花の少ない日には、ニレの木立と展示館をつなぐ散策を中心にすると楽しめます。", faq: ["美術村と両方に寄るときは？", "六花の森で植物と包装紙を見比べ、次に中札内美術村で林の中の作品館を巡ると、一日で二つの展示の違いが分かります。"] },
    zh: { tip: "想對照庭園植物和坂本直行的畫，先在溪邊記下兩種葉形或花色，再到紀念館找相似的筆觸。花較少時，可以把行程重點放在老榆樹、溪水和展館之間的步道。", faq: ["可以和中札內美術村排同一天嗎？", "先在六花之森對照植物與包裝紙，再去美術村走訪林中的作品館，兩處各自安排參觀時間。"] },
    en: { tip: "Before entering the Sakamoto gallery, pick out a couple of leaf shapes or flower colors along the stream and look for them in the paintings. When fewer plants are in flower, make the elms, water and gallery walk the focus.", faq: ["How should I pair it with the art village?", "Start here for the plants and wrapping-paper designs, then visit the woodland galleries at Nakasatsunai Art Village. Allow time for each site."] },
    ko: { tip: "사카모토 기념관에 들어가기 전 개울가에서 잎 모양이나 꽃 색을 두 가지쯤 기억해 두고 그림에서 찾아보세요. 꽃이 적은 시기에는 느릅나무와 개울, 전시관을 잇는 산책을 중심으로 둘러보세요.", faq: ["미술촌과 함께 가려면 어떻게 걸을까요?", "롯카노모리에서 식물과 포장지를 비교한 뒤 나카사쓰나이 미술촌의 숲속 전시관을 둘러보세요. 두 시설의 관람 시간을 따로 잡으세요."] },
  },
  "nakasatsunai-art-village": {
    ja: { tip: "入口で有料庭園と無料区画の位置を見て、短時間なら林の中の美術館を優先。真野正美作品館まで行く日は、まくら木の道とヤマモミジの道の違いにも目を向けましょう。", faq: ["昼食を途中に挟むなら？", "ポロシリの営業日を先に確認し、開く日は食事の前後に林側の展示と庭園側を分けて回れます。"] },
    zh: { tip: "在入口先辨認付費庭園和免費區域。時間有限就優先看林間美術館。若要走到真野正美作品館，可以留意枕木路和山楓小徑帶來的不同視野。", faq: ["要在園內安排午餐嗎？", "先查波羅尻餐廳的營業日。營業時可把林間展館與庭園分在用餐前後參觀。"] },
    en: { tip: "Locate the ticketed garden and free areas at the entrance. With limited time, prioritize the woodland galleries. If you reach the Masami Mano Gallery, notice how the view changes from the sleeper path to the maple walk.", faq: ["Can I plan lunch between galleries?", "Check Poroshiri’s opening days first. When it is serving, split the woodland and garden sections around lunch."] },
    ko: { tip: "입구에서 유료 정원과 무료 구역을 확인하세요. 시간이 짧다면 숲속 미술관부터 보고, 마노 마사미 작품관까지 가는 날에는 침목 길과 산단풍길에서 보이는 풍경을 비교해 보세요.", faq: ["전시 관람 중간에 점심을 먹을 수 있나요?", "포로시리 식당의 영업일을 먼저 확인하세요. 문을 여는 날에는 숲 전시관과 정원 관람을 식사 전후로 나눌 수 있습니다."] },
  },
  "satsunai-river-park": {
    ja: { tip: "立ち寄りなら駐車場から虹大橋付近へ直行し、白い落ち口と下流の川幅を見比べましょう。園内を長く歩く日は滝を先に見てから山岳センター方面へ進むと、入口へ戻る時間を調整しやすくなります。", faq: ["滝だけ見る場合はどこを目指しますか？", "ナビではピョウタンの滝を選び、園地入口の虹大橋付近から公開されている観覧場所へ向かいます。"] },
    zh: { tip: "短停可由停車場直接走向虹大橋，在開放處比較白色落水與下游河寬。有時間再往山岳中心走，按天色折返，避免把賞瀑和露營報到排得太緊。", faq: ["只想看瀑布，導航要選哪裡？", "搜尋皮翁坦瀑布，從園地入口虹大橋附近沿開放路線前往觀景位置。"] },
    en: { tip: "For a short stop, head from the car park to the bridge area and compare the white drop with the wider channel downstream. On a longer visit, see the falls first and then walk toward the mountain center so you can turn back when needed.", faq: ["What should I navigate to for the falls only?", "Select Pyotan Falls and follow the public approach near the entrance bridge to the viewing area."] },
    ko: { tip: "잠깐 들른다면 주차장에서 다리 쪽으로 가서 하얀 낙수와 하류의 강폭을 비교해 보세요. 오래 걸을 날에는 폭포를 먼저 보고 산악센터 쪽으로 가면 돌아갈 시간을 조절하기 쉽습니다.", faq: ["폭포만 보려면 어디를 검색하나요?", "내비게이션에서 표탄 폭포를 선택하고 입구 다리 근처에서 공개 관람 위치로 이동하세요."] },
  },
  "michi-no-eki-nakasatsunai": {
    ja: { tip: "庭園へ行く日の最初の休憩に便利です。カントリープラザで開園情報を集め、子どもは屋内遊び場か芝生でひと休み。飲食店と案内所は営業時間を別々に見ておきましょう。", faq: ["雨の日の休憩先は？", "カントリープラザの屋内スペースを使い、天候が落ち着いてから庭や芝生へ出られます。"] },
    zh: { tip: "去庭園前可先在鄉村廣場拿開園資訊，孩子在室內遊戲區或草坪休息，再繼續上路。若打算用餐，分開查餐廳和資訊櫃台的時段。", faq: ["下雨時到哪裡歇腳？", "可先使用鄉村廣場的室內休息空間，雨勢轉小再到庭園和草坪。"] },
    en: { tip: "Make this the first stop on a garden day. Pick up opening information in Country Plaza and let children take a break in the play area or on the lawn. Check restaurant and information desk hours separately.", faq: ["Where can I take a break if it rains?", "Use the indoor space in Country Plaza, then head back out to the lawn or garden when the weather clears."] },
    ko: { tip: "정원으로 가는 날 첫 휴식 장소로 들러 보세요. 컨트리 플라자에서 개원 정보를 얻고 아이들은 실내 놀이 공간이나 잔디밭에서 쉬어 갈 수 있습니다. 식당과 안내소의 운영 시간은 따로 확인하세요.", faq: ["비가 오면 어디에서 쉴 수 있나요?", "컨트리 플라자의 실내 공간을 이용하고 비가 잦아들면 정원이나 잔디밭으로 나가세요."] },
  },
  "sarabetsu-roadside-station": {
    ja: { tip: "更別ICから弘和へ向かう途中で畑の広がりを見て、ピポパでは豆、小麦、加工品を順に見比べましょう。忠類へ南下するなら食堂の閉店時間から逆算して立ち寄れます。", faq: ["短い休憩でも物産を見られますか？", "物産館を先に回り、金時豆や地元小麦のうどんを探すと、短時間でも村の食材が分かります。"] },
    zh: { tip: "從更別交流道往弘和途中可看一望無際的田野，到 Pipopa 再依序逛豆類、小麥麵品和加工食品。若接著南下忠類，先按餐廳閉店時間安排停靠。", faq: ["短暫停留也能逛到特產嗎？", "先到物產館找金時豆和當地小麥製成的烏龍麵，便能快速認識兩種代表農產。"] },
    en: { tip: "Watch the fields open out on the way from Sarabetsu IC to Kowa, then compare the beans, wheat noodles and processed goods at Pipopa. If you are continuing to Churui, plan the stop around the restaurant’s earlier closing time.", faq: ["What should I look for on a short stop?", "Go straight to the produce hall for Kintoki beans and local wheat udon, two easy introductions to village produce."] },
    ko: { tip: "사라베쓰 나들목에서 고와로 가는 길에 넓은 밭을 보고, 피포파에서는 콩과 밀 국수, 가공품을 차례로 살펴보세요. 주루이까지 간다면 식당이 닫기 전에 들르도록 시간을 맞추세요.", faq: ["잠깐 들러도 특산물을 볼 수 있나요?", "특산품관에서 긴토키콩과 지역 밀 우동부터 찾아보세요. 짧은 시간에도 마을의 대표 농산물을 알 수 있습니다."] },
  },
  "churui-naumann-elephant-museum": {
    ja: { tip: "屋外では象の皮膚を思わせる壁を見てから入館。まず骨格の全体像をつかみ、次に発掘の展示で実際に見つかった骨と復元された部分のつながりを追うと、展示を読み解きやすくなります。", faq: ["写真はどの順に撮ると特徴が伝わりますか？", "外では斜めから外壁を写し、館内は撮影案内に従って骨格の全体と足元を見比べてください。"] },
    zh: { tip: "先繞到外牆側面看仿象皮的紋理，再進館看全身骨架。接著沿發掘展板找出土的部位，對照骨架如何把這些線索拼成一頭象。", faq: ["怎麼拍能呈現館舍特色？", "先斜拍外牆，再依館內規定，分別從遠處看整個骨架與近處觀察腿骨。"] },
    en: { tip: "Look at the elephant-skin texture outside before entering. Start with the full skeleton, then follow the excavation displays to see which bones were recovered and how they informed the reconstruction.", faq: ["What views capture the museum best?", "Photograph the facade at an angle, then compare the whole skeleton with the leg bones up close, following the posted indoor photography rules."] },
    ko: { tip: "입장하기 전에 코끼리 피부를 닮은 외벽을 보세요. 전신 골격의 크기를 먼저 파악한 뒤 발굴 전시에서 실제로 발견한 뼈와 복원 부분이 어떻게 이어지는지 살펴보세요.", faq: ["어떤 구도로 특징을 담을 수 있나요?", "밖에서는 외벽을 비스듬히 찍고, 실내 안내에 따라 전신 골격과 다리뼈를 각각 살펴보세요."] },
  },
  "taiki-sora": {
    ja: { tip: "展示室に入ったら、最初に実物ロケットを見上げて大きさをつかみ、模型と年表へ。帰りに同じ実物を見直すと、町の取り組みと目の前の展示がつながります。", faq: ["短時間なら何を優先しますか？", "実物展示と町の年表を先に見て、時間が残れば模型や映像を追加します。"] },
    zh: { tip: "先站在實物火箭前感受比例，再到模型和年表看地方發展。離館前回到同一件展品，對照它在大樹町太空發展中的位置。", faq: ["時間短應先看什麼？", "先看實物展品和地方發展年表，時間充裕再加入模型和影片。"] },
    en: { tip: "Start at the full-size rocket to get a sense of scale, then move to the models and Taiki timeline. Return to the exhibit on your way out to see where it fits in the town’s story.", faq: ["What should I prioritize on a quick visit?", "See the full-size exhibit and timeline first, adding the models and video if time allows."] },
    ko: { tip: "실물 로켓을 올려다보며 크기를 가늠한 뒤 모형과 지역 연표로 이동하세요. 나가기 전에 실물을 다시 보면 다이키의 우주 개발과 전시가 어떻게 이어지는지 보입니다.", faq: ["시간이 짧다면 먼저 무엇을 보나요?", "실물 전시와 지역 연표부터 보고 시간이 남으면 모형과 영상을 보세요."] },
  },
  "hiroo-santaland": {
    ja: { tip: "港を見たい日は明るいうちにサンタの庭へ行き、花壇からサンタの家を見て戻りましょう。点灯を待つ場合は庭を先に歩き、日が落ちたら照明のある範囲へ移ると昼夜の違いを楽しめます。", faq: ["港はどこから見下ろせますか？", "サンタの庭のあずまやから広尾市街と十勝港を望めます。"] },
    zh: { tip: "想看港景就趁天亮先到聖誕老人庭園，再沿花壇走回聖誕老人之家。若也看點燈，可先走花園，入夜後再回有照明的路段。", faq: ["在哪裡可以俯瞰十勝港？", "到聖誕老人庭園的涼亭，可同時看廣尾市街和十勝港。"] },
    en: { tip: "For the port view, reach Santa’s Garden in daylight and return along the flowerbeds to Santa House. If you are staying for the lights, walk the garden first and move to the illuminated paths after dark.", faq: ["Where can I see Tokachi Port?", "The pavilion in Santa’s Garden looks over Hiroo town and the port."] },
    ko: { tip: "항구를 보려면 밝을 때 산타의 정원에 먼저 가고 화단을 따라 산타의 집으로 돌아오세요. 점등까지 머문다면 정원을 먼저 걷고 어두워진 뒤 조명이 있는 길로 이동하세요.", faq: ["도카치항은 어디에서 보이나요?", "산타의 정원 정자에서 히로오 시가지와 도카치항을 내려다볼 수 있습니다."] },
  },
  "obihiro-shrine": {
    ja: { tip: "表参道から社殿までを最初に歩き、参拝後に池や神馬像へ寄り道。花手水が目当てでない日も、参道の奥行きと境内の馬文化を合わせて見られます。", faq: ["社殿のあとすぐ近くで何を見られますか？", "境内図で神馬像と緑の池を探し、公開されている園路をたどってください。"] },
    zh: { tip: "先沿表參道直走到社殿完成參拜，再轉去池畔和神馬銅像。即使遇不到花手水，也有參道的層次和帶廣的馬文化可看。", faq: ["參拜後附近還能看什麼？", "用境內圖找到神馬銅像與綠池，沿開放步道依序走訪。"] },
    en: { tip: "Walk straight to the hall first, then circle back toward the pond and bronze horse after paying your respects. Even outside the floral display dates, the layered approach and the horse statue give the visit a clear focus.", faq: ["What is close to the worship hall?", "Use the grounds map to find the bronze horse and green pond, then follow the public paths."] },
    ko: { tip: "정면 참배로로 신전까지 먼저 걸어가 참배한 뒤 연못과 신마 동상으로 돌아보세요. 꽃 전시 기간이 아니어도 참배로의 깊이와 말 문화의 흔적을 볼 수 있습니다.", faq: ["참배 후 가까운 곳에서 무엇을 볼 수 있나요?", "경내 안내도에서 신마 동상과 초록 연못을 찾아 공개 산책로를 따라가세요."] },
  },
  "futaba-kindergarten": {
    ja: { tip: "公開日に合わせられたら、外で屋根の高さの差を見てから遊戯室へ。八角形の中心に立つと、教室を周囲に配置する設計が、外観の張り出しと結びつきます。", faq: ["公開日でない日はどこから見られますか？", "敷地の外にある公道から、ドーム状の屋根と両脇に延びる教室棟を見比べられます。"] },
    zh: { tip: "若遇到公開日，先在外面比較圓頂與教室翼的高度，再走進遊戲室中央。從八角形房間向外看，能理解外觀兩翼如何對應室內教室。", faq: ["休館仍能看哪一部分？", "留在園舍外的公共道路，從遠處觀察圓頂與向兩側延伸的教室翼。"] },
    en: { tip: "On a public opening day, compare the heights of the dome and classroom wings outside, then stand in the center of the playroom. The view outward explains how the rooms correspond to the building’s roofline.", faq: ["What can I see when it is closed?", "From the public road outside the grounds, compare the domed roof with the classroom wings on either side."] },
    ko: { tip: "공개일에는 밖에서 돔과 교실 부분의 높이를 비교한 뒤 놀이방 중앙에 서 보세요. 팔각형 공간에서 밖을 보면 교실 배치가 지붕과 양쪽 날개 부분에 어떻게 나타나는지 알 수 있습니다.", faq: ["휴관일에는 어디에서 볼 수 있나요?", "부지 밖 공공 도로에서 돔 지붕과 양쪽 교실 부분을 비교할 수 있습니다."] },
  },
  "sugar-beet-museum": {
    ja: { tip: "再開後は工場模型から始め、てん菜が工場に入って製品になる順に展示を追ってみましょう。鉄道資料まで見ると、畑で取れた作物を運ぶところから話がつながります。", faq: ["農業と鉄道の両方を見たいときは？", "第一展示室の工場模型と十勝鉄道資料を続けて見てから、栽培や製糖の展示へ進むと一連の流れが分かります。"] },
    zh: { tip: "重新開館後，先從工廠模型掌握廠區配置，再按甜菜進廠到製成砂糖的順序看展。最後回頭對照十勝鐵道資料，就能把田間、運輸和工場串起來。", faq: ["想兼看農業和鐵道，要從哪裡開始？", "先看第一展室的工廠模型與十勝鐵道資料，再接著看栽培和製糖流程。"] },
    en: { tip: "After reopening, start with the factory model and follow the beet from delivery to finished sugar. Read the railway displays for the link between farms and the factory.", faq: ["Where should I start if I am interested in both farming and railways?", "See the factory model and railway displays together in the first gallery, then continue to cultivation and sugar processing."] },
    ko: { tip: "재개관 뒤에는 공장 모형에서 시작해 사탕무가 공장에 들어와 설탕이 되는 흐름을 따라가세요. 철도 자료에서는 밭에서 공장으로 이어지는 운송 과정도 살펴볼 수 있습니다.", faq: ["농업과 철도를 함께 보려면 어디서 시작하나요?", "제1전시실에서 공장 모형과 도카치 철도 자료를 먼저 보고 재배와 제당 전시로 이어가세요."] },
  },
  "obihiro-zoo": {
    ja: { tip: "冬は短い開園枠なので、南門から入るか正門から入るかを先に決め、園内図でキリン館と見たい屋外展示を選びましょう。百年記念館と組み合わせるなら、動物園の閉園時刻を先に押さえると回りやすくなります。", faq: ["坂道を上る南門ルート以外の行き方は？", "拓殖バスで緑ヶ丘6丁目美術館入り口へ。そこから約600m歩くと正門です。"] },
    zh: { tip: "冬季開園時段較短，先選正門或南門，再從園區圖找長頸鹿館和最想看的戶外展示。若同日排百年紀念館，建議先確定動物園閉園時間再排順序。", faq: ["要走正門可以搭哪班車？", "搭拓殖巴士到綠丘六丁目美術館入口站，下車後步行約 600 公尺可到正門。"] },
    en: { tip: "With a short winter opening window, choose the main or south gate before you set out, then use the map to pick the giraffe house and your priority outdoor exhibits. For a museum-and-zoo day, plan around the zoo’s closing time first.", faq: ["Which bus goes to the main-gate side?", "Take a Takushoku bus to the Midorigaoka 6-chome art museum entrance stop, then walk about 600 m to the main gate."] },
    ko: { tip: "겨울 개장 시간이 짧으므로 출발 전에 정문과 남문 중 하나를 골라 두세요. 안내도에서 기린관과 우선 보고 싶은 야외 전시를 찾고, 백년기념관과 함께 갈 때는 동물원 폐장 시간을 먼저 확인하세요.", faq: ["정문 쪽으로 가려면 어떤 버스를 타나요?", "다쿠쇼쿠 버스로 미도리가오카 6초메 미술관 입구에 내린 뒤 약 600m 걸으면 정문입니다."] },
  },
} satisfies Record<string, Record<Locale, VisitAdvice>>;

export const nearbyGallery: Partial<Record<keyof typeof nearbyAdvice, { path: string; source: string; caption: Record<Locale, string> }>> = {
  "rokkano-mori": {
    "path": "/images/nearby/rokkano-mori-sakamoto-gallery.webp",
    "source": "https://kankou-nakasatsunai.com/system/wp-content/uploads/rikka_02.jpg",
    "caption": {
      "ja": "坂本直行記念館",
      "zh": "坂本直行紀念館",
      "en": "Naoyuki Sakamoto Memorial Gallery",
      "ko": "사카모토 나오유키 기념관"
    }
  },
  "churui-naumann-elephant-museum": {
    "path": "/images/nearby/churui-naumann-elephant-museum-skeleton.webp",
    "source": "https://www.town.makubetsu.lg.jp/kyouiku/matikadogallery/naumanzokinenkan/images/naumanzotenji_1.JPG",
    "caption": {
      "ja": "忠類ナウマン象の復元骨格",
      "zh": "忠類瑙曼象復原骨架",
      "en": "Reconstructed Churui Naumann elephant skeleton",
      "ko": "주루이 나우만코끼리 복원 골격"
    }
  },
  "futaba-kindergarten": {
    "path": "/images/nearby/futaba-kindergarten-playroom.webp",
    "source": "https://obikan.jp/wp/wp-content/uploads/5f9b9750a5b3ba525a586699fc27bb32.jpg",
    "caption": {
      "ja": "旧双葉幼稚園の八角形の遊戯室",
      "zh": "舊雙葉幼稚園八角形遊戲室",
      "en": "Octagonal playroom at Former Futaba Kindergarten",
      "ko": "옛 후타바 유치원 팔각형 놀이방"
    }
  },
  "sugar-beet-museum": {
    "path": "/images/nearby/sugar-beet-museum-stained-glass.webp",
    "source": "https://www.nitten.co.jp/dcms_media/image/about_%EF%BD%8Duseum_02_01.jpg",
    "caption": {
      "ja": "十勝の田園を描いたステンドグラス",
      "zh": "描繪十勝田園的彩繪玻璃",
      "en": "Stained glass depicting Tokachi farmland",
      "ko": "도카치 농촌 풍경을 그린 스테인드글라스"
    }
  }
};
