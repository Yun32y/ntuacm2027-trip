// 行程資料：改行程只要改這個檔案。時間一律是清邁當地時間。
// 來源：行程/清邁行程_修訂版.xlsx（為主）＋ 2027清邁_32+1畢旅團.xlsx（提醒、航班）
window.TRIP = {
  title: "32+1畢旅團",
  sub: "CHIANG MAI 2027",
  start: "2027-01-12",
  end: "2027-01-22",
  // 後端：Google Apps Script 網頁應用程式的網址（…/exec）。空白＝記帳、分享點、SuperRich 牌價都先關掉
  api: "https://script.google.com/macros/s/AKfycbwMLheP2PTbypOUzIITwaP2RCxBeqpT_4n8bsrNi0oe1vVQHXkWiUhbcnCWnlbAaXWb/exec",
  rate: { twdToThb: 1.02, note: "2026-12-16 SuperRich 綠標參考，出發前會再更新" },

  people: [
    { id: "kana", name: "Kana",
      arr: { date: "2027-01-12", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:10" },
      ret: { date: "2027-01-22", flight: "CI852 華航", to: "桃園", time: "11:25", land: "15:55" } },
    { id: "ella", name: "Ella",
      arr: { date: "2027-01-12", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:10" },
      ret: { date: "2027-01-22", flight: "CI852 華航", to: "桃園", time: "11:25", land: "15:55" } },
    { id: "alan", name: "Alan",
      arr: { date: "2027-01-13", flight: "UO744 香港快運", from: "香港", dep: "16:55", time: "18:55" },
      ret: { date: "2027-01-19", flight: "UO755 香港快運", to: "香港", time: "19:40", land: "23:25" } },
    { id: "yitta", name: "Yitta",
      arr: { date: "2027-01-13", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:00" },
      ret: { date: "2027-01-19", flight: "CI852 華航", to: "桃園", time: "11:25", land: "15:55" } },
    { id: "vina", name: "Vina",
      arr: { date: "2027-01-13", flight: "CI851 華航", from: "桃園", dep: "07:20", time: "10:25" },
      ret: { date: "2027-01-18", flight: "FD242 亞航", to: "桃園", time: "01:40", land: "06:15" } },
    { id: "puc", name: "Puc",
      arr: { date: "2027-01-13", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:00" },
      ret: { date: "2027-01-18", flight: "FD242 亞航", to: "桃園", time: "01:40", land: "06:15" } },
    { id: "13", name: "13",
      arr: { date: "2027-01-13", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:00" },
      ret: { date: "2027-01-19", flight: "BR258 長榮", to: "桃園", time: "11:50", land: "16:20" } },
    { id: "luna", name: "Luna",
      arr: { date: "2027-01-13", flight: "FD243 亞航", from: "桃園", dep: "18:55", time: "22:00" },
      ret: { date: "2027-01-19", flight: "FD242 亞航", to: "桃園", time: "00:20", land: "04:55" } }
  ],

  // 線上報到開放時間（2026-12-17 查證）：hours＝起飛前幾小時開放
  // 一起買機票的人：線上報到的訂位代號和電子機票會共用（要和後端 TICKET_GROUPS 一樣）
  ticketGroups: [["kana", "ella"]],

  // 指南店家特色（2026-12-22 逐間上網查，來源見 docs/pwa/店家特色.json；查不到可靠資料的不寫）
  features: {
    "Aoyjai Kitchen": "Kalm Village 裡的爆排打拋飯，綜合海陸打拋（฿139）和冬蔭功都推，要拿號碼牌、淡季也可能等 40 分鐘；小辣也很辣",
    "Kat's Kitchen": "塔佩門附近的平價泰國菜，飯、麵、菜、飲料選擇多、份量大，很多外國人來吃",
    "Mooyim JimJum Hotpot Restaurant": "在地人愛吃的泰北小火鍋，生意超好要拿號等位，點一大桌也不貴",
    "Blue Coffee at Agriculture CMU": "清邁大學裡有大片落地窗的咖啡館，逛清大時可以來放空，招牌藍色拿鐵（加螺旋藻）",
    "Lang Mor 夜市：爆辣打拋飯": "網紅爆辣打拋飯，認大 7-Eleven 正對面的攤位；很能吃辣的人點特辣都被辣到跳，不要輕易點特辣",
    "Lang Mor 夜市：龍眼冰": "喝一口眼睛會亮的龍眼冰，夜市裡賣龍眼冰的攤位很多，和打拋飯攤離得不遠可以一起買",
    "Pongyang Jungle Coaster & Zipline": "Mae Rim 山上的叢林過山車（自己控制速度的單人滑車）和溜索，可以只玩過山車或買含溜索、午餐、接送的套票；約 08:30 開、最後入場 16:00，2 人以上通常可免費接送",
    "PALIT Flagship Store": "清邁在地服飾品牌，把傳統布料做成現代款式",
    "Graph One Nimman": "清邁代表性精品咖啡 GRAPH 在 One Nimman 的分店，一樣有氮氣咖啡和創意特調",
    "Sun Rays Cafe": "古城最熱門的早午餐之一，招牌是滿滿水果的法式吐司，不收訂位、常要排隊",
    "Khao Soi Khun Yai": "藏在巷子裡的阿嬤咖哩麵，網路上必吃名單常客，大約 10:00–14:00、週日可能休",
    "Akha Ama Phrasingh": "阿卡族人創立的精品咖啡品牌，直接向山上咖啡農買豆，在帕辛寺對面，熱摩卡和每天自烤的瑪芬受好評",
    "Baan Landai Fine Thai Cuisine": "米其林必比登推薦的泰菜，招牌是紅酒燉到骨肉分離的豬肋排",
    "OWL brasserie": "古城內綠意小院子裡的歐式小酒館，主廚夫婦經營、季節菜單，酒單也很好；週一休",
    "200 Vigie Sist Cafe": "老派氛圍的咖啡店，紅蘿蔔蛋糕最有名，可頌、鬆餅也好評，07:30–22:00",
    "GRAPH Thapae": "清邁代表性精品咖啡，用清邁、清萊的豆子，招牌是氮氣咖啡和加氣泡飲、海苔的創意咖啡",
    "Kung Yim Shop": "海鮮為主的吃到飽，在 Ratchawong Rd",
    "Ekachan The Wisdom of Ethnic Thai Cuisine": "米其林推薦，河邊老泰式木屋裡吃泰國四個地區的菜，招牌是放滿蟹肉的泰式煎蛋",
    "Neng Roasted Pork": "用炭火陶甕烤的脆皮豬肉和烤雞，Google 4,000 多則評論，便宜好吃，配菜普通、重點是肉",
    "Kuaytiaw 3 Baht": "一碗只要 3 泰銖的在地老字號粿條店，份量小，可以多點幾碗",
    "The Baristro Coffee Roaster": "濱河（Ping 河）旁的全白極簡咖啡店，很好拍，離古城有一段路",
    "THREE CHIANG MAI": "古城外的小巧極簡咖啡店，工業風裝潢、豆子選擇多，適合坐下來工作",
    "Huen Muan Jai": "米其林必比登的泰北菜，在老木屋和綠樹院子裡，必點辣魚肉沙拉；第一次吃泰北菜可以點綜合拼盤",
    "Khao Soi Maesai": "連續幾年米其林必比登的咖哩麵小店，只收現金，08:00–16:00、週日休",
    "Gopuek Godum Chiangmai": "排隊早餐店，招牌四色吐司：外酥、內餡奶香，沾醬偏甜，07:00 開",
    "Jing Jai Market": "清邁第一個有機農夫市集，週末早上最熱鬧，有在地蔬果、手作小物、早餐小吃，免門票",
    "Roast8ry Coffee Lab": "世界拉花冠軍開的精品咖啡，拉花是清邁數一數二，風格極簡實驗，08:00–17:00",
    "Mont Nomsod Chiangmai": "曼谷老字號鮮奶吐司店，招牌是烤吐司沾泰式卡士達和冰粉紅鮮奶，下午 2 點後才開",
    "GINGER FARM kitchen One Nimman": "米其林必比登的農場直送泰北菜，食材有機、不加味精，素食有標示，價位偏高",
    "Tong Tem Toh": "尼曼老牌泰北菜，必點烤豬頸肉和泰北豬肉咖哩，便宜但常排隊、口味偏辣",
    "Guu Luscious Roti & Tea": "人氣泰式煎餅（Roti），香蕉口味最受歡迎，免費喝茶，開到半夜",
    "Lot of Taste": "尼曼大街上的精品咖啡吧，在地人叫它 LOT，招牌雲朵拿鐵，開得早也開得晚（約 08:00–22:00）",
    "KLĀY cafe": "從香氛店延伸出來的早午餐小店，有室內外座位，法式吐司配抹茶受好評",
    "Yook Samai": "藝術村裡的泰式飯菜，裝潢文青；打拋飯配荷包蛋、炸豬肉沾招牌魚露都推，素食選擇多",
    "Khaomao Khaofang": "像走進熱帶雨林的餐廳，有瀑布、錦鯉池、霧氣，泰菜和西餐都有；在杭東，Grab 約 20–25 分鐘，旺季建議訂位",
    "Obchoei Original Homemade": "藝術村旁的小烘焙咖啡店，香蕉蛋糕、班尼佛派、紅蘿蔔蛋糕和焙茶拿鐵受好評，略貴",
    "No.39 Cafe": "森林裡圍著湖藍色池塘的玻璃屋咖啡，有時有池畔現場音樂，景比咖啡出色，08:30–17:00",
    "ENOUGH FOR LIFE": "藍蓬寺前的小村落，有民宿、咖啡店和手作小店，主打「像在地人一樣過一天」",
    "Toast n' Cups": "清邁大學附近英式花園風的小咖啡店，戶外座位很快坐滿，芒果碗受好評",
    "Paper Spoon": "悟孟寺巷子裡的木屋聚落，咖啡店連著三間手作小店；百香果果醬司康受好評，週二、週三可能休",
    "Elefin Farm & Cafe": "杭東山上可以餵大象的私人農場咖啡（不是保育中心），市區過去約 1.5 小時，透過 Facebook 預約",
    "Roti Pa Dae": "米其林必比登的路邊煎餅攤，椰子油煎、麵糊不加蛋，第一次吃點原味淋煉乳，18:00–24:00，只收現金",
    "HIDELAND.cnx": "昌孟一帶的屋頂居酒屋，烤串配精釀啤酒、看夕陽，開門就去才搶得到好位子，17:00–23:30",
    "Guay Jub Chang Moi Tat Mai": "開了約 60 年的米其林推薦粿汁，胡椒味湯頭加脆皮豬肉和豬肝，春捲也推，10:00–15:00",
    "Sense Garden Massage & Spa": "古城西北的新按摩店，招牌是熱蒸療程",
    "So good coffee & smoothie": "Khao Soi Maesai 旁邊的小咖啡果昔店，吃完咖哩麵可以順便帶一杯",
    "Baan Kang Wat": "藍蓬寺旁的文青藝術村，木屋裡都是手作小店、咖啡和工作室；週一休，週日早上有市集",
    "Wat Umong": "森林裡的古老隧道寺，可以走進點著燭光的磚造地道，池塘邊很安靜，免門票",
    "Wat Phra That Doi Suthep": "素帖山上的雙龍寺，爬三百多階的龍形樓梯（也有纜車）到金色佛塔，可以俯瞰整個清邁",
    "Mae Kampong": "山上的老茶村，吊腳木屋、咖啡店、瀑布，空氣涼，市區過去約 1 小時車程",
    "Wat Phra That Doi Kham": "山上有白色大佛的寺廟，傍晚看夕陽和清邁市景很美",
    "Wua Lai Walking Street": "週六限定的夜市，在銀廟（Wat Sri Suphan）那條街，手作銀飾和小吃很多，比週日夜市小一點",
    "Mae Kha Canal": "古城南邊整理過的運河，兩旁老房子和花，傍晚光線好，適合散步拍照",
    "Chang Moi 藤編街": "昌孟一整條街都是藤編店，藤包、籃子、家具，可以殺價",
    "Early Owls": "古城北邊有草地的空間，可以做瑜伽、野餐",
  },

  // 退稅流程：依清邁機場海關公告（Kana 2026-12-22 提供的照片）。首頁「更多資訊」、目錄、點開「出發去機場」都會顯示
  taxRefund: {
    before: "同一家店同一天買滿 2,000 泰銖，結帳時出示護照、跟店家拿 P.P.10 退稅單。商品要帶出泰國，吃掉、用掉的不能退。",
    under: ["直接辦登機、託運行李，不用海關蓋章", "過出境檢查後上二樓，退稅櫃台在左手邊，領錢"],
    over: ["先帶商品、退稅單、護照到一樓海關櫃台，按鈴叫海關人員檢查、蓋章", "再辦登機、託運行李", "過出境檢查後上二樓，退稅櫃台在左手邊，領錢"],
    note: "珠寶、金飾、手錶、眼鏡、手機、平板、筆電、名牌包這類高單價商品放隨身行李，領錢前可能要再給海關看。提早到機場。"
  },


  checkin: {
    FD: { name: "亞航", hours: 240, close: "起飛前 1 小時截止", url: "https://www.airasia.com/check-in", note: "位置由系統隨機分配，選位要付費" },
    CI: { name: "華航", hours: 48, close: "起飛前 60 分鐘截止", url: "https://www.china-airlines.com", note: "" },
    BR: { name: "長榮", hours: 48, close: "起飛前 1 小時截止", url: "https://www.evaair.com", note: "" },
    UO: { name: "香港快運", hours: 48, close: "起飛前 75 分鐘截止", url: "https://www.hkexpress.com", note: "" }
  },

  // 本次入住飯店（2026-12-17 查證地址、電話；Ma Vieng 用 Kana 提供的地圖連結）
  // who：哪些人住，nights：[入住日, 退房日]，vouchers：入住憑證（檔案在記帳 Google 帳號的雲端「入住憑證」資料夾，要通關碼；沒寫 who 就是全部住的人）
  hotels: [
    { name: "Hi Chiangmai Hotel", nights: ["2027-01-12", "2027-01-14"], who: ["kana", "ella", "alan", "yitta", "vina", "puc", "13", "luna"],
      note: "Kana、Ella 1/12 入住，其他人 1/13 入住；1/13 那晚含早餐",
      vouchers: [{ key: "hi-0112", label: "1/12–1/13", who: ["kana", "ella"] }, { key: "hi-0113", label: "1/13–1/14" }],
      inout: "入住 14:00–00:00／退房 12:00 前・入住時要付 500 泰銖現金押金，退房退還", how: "從機場：1 號出口排班休旅車 150 泰銖起，或叫 Grab、Bolt，約 15–20 分鐘",
      addr: "9 Ratchapruk Road, Chang Phueak, Mueang Chiang Mai, Chiang Mai 50300", tel: "+66 53 215 339", q: "Hi Chiangmai Hotel" },
    { name: "The Mist Mountain（ม่านหมอกเหมย）", nights: ["2027-01-14", "2027-01-15"], who: ["kana", "ella", "alan", "yitta", "vina", "puc", "13", "luna"],
      note: "象山二日遊的民宿",
      how: "旅行社 1/14 09:00 到飯店接，不用叫車",
      addr: "Wawi, Mae Suai District, Chiang Rai", tel: "", q: "The Mist Mountain Doi Chang" },
    { name: "Ma Vieng Chiang Mai", nights: ["2027-01-15", "2027-01-18"], who: ["kana", "ella", "alan", "yitta", "vina", "puc", "13", "luna"],
      note: "Airbnb 獨棟房屋（Artisan Lanna House 12 號），房東 Katie。請按「地圖」，會指到正確位置",
      vouchers: [{ key: "mavieng-0115" }],
      inout: "入住 15:00 起／退房 11:00 前", how: "象山團 1/15 18:30 送回清邁，請司機直接送到這裡（給司機看地址）",
      addr: "House no. 12 Artisan Lanna House, 12 Hussadhisawee Soi 3, Chang Phueak, Mueang Chiang Mai, Chiang Mai 50300", tel: "+66 96 695 6197", map: "https://maps.app.goo.gl/vcDNW1n1esMg5JV97",
      // 今天路線用的地址（Kana 2026-12-23 給的地圖連結 https://maps.app.goo.gl/nV8m7why2Nsu29ah8）
      route: "Ma Vieng Chiang Mai, 12 Hussadhisawee Rd, Chang Phueak, Amphoe Mueang Chiang Mai, Chang Wat Chiang Mai 50300" },
    { name: "Hi Chiangmai Hotel", nights: ["2027-01-18", "2027-01-19"], who: ["kana", "ella", "alan", "yitta", "13"],
      note: "不含早餐；Luna 只寄放行李",
      vouchers: [{ key: "hi-0118" }],
      inout: "入住 14:00–00:00／退房 12:00 前", how: "從 Ma Vieng 叫 Grab，兩邊都在 Chang Phueak 區",
      addr: "9 Ratchapruk Road, Chang Phueak, Mueang Chiang Mai, Chiang Mai 50300", tel: "+66 53 215 339", q: "Hi Chiangmai Hotel" },
    { name: "Home Chiang Mai Hotel", nights: ["2027-01-19", "2027-01-21"], who: ["kana", "ella"],
      vouchers: [{ key: "home-0119" }],
      inout: "入住 14:00 後／退房 12:00 前", how: "從 Hi Chiangmai Hotel 走路約 4 分鐘",
      addr: "3 Soi Rasmeechan, Sermsuk Road, Chang Phueak, Mueang Chiang Mai, Chiang Mai 50300", tel: "+66 53 215 387", q: "Home Chiang Mai Hotel Rasmeechan" },
    { name: "Eleven Pillar Site Chiangmai", nights: ["2027-01-21", "2027-01-22"], who: ["kana", "ella"],
      note: "古城內",
      vouchers: [{ key: "eleven-0121" }],
      inout: "入住 14:00–18:00（晚到要先跟飯店說）／退房 07:00–11:00", how: "從 Home Chiang Mai 叫 Grab，飯店在古城北門（Chang Puak Gate）走路約 9 分鐘",
      addr: "1 Prapokklao Road Soi 11, Si Phum, Mueang Chiang Mai, Chiang Mai 50200", tel: "+66 96 256 1415", q: "Eleven Pillar Site Chiangmai" }
  ],

  // 天氣地點（Open-Meteo）
  places: {
    cnx: { name: "清邁市區", lat: 18.79, lon: 98.98 },
    doichang: { name: "清萊象山", lat: 19.81, lon: 99.56, mountain: true }
  },

  // cat：food 餐廳、cafe 咖啡、market 市集、temple 寺廟、sight 景點、shop 購物、massage 按摩、move 交通、stay 住宿、free 自由活動
  // group: true＝團體行動的日子，行程頁不顯示「加我的行程」
  days: [
    { date: "2027-01-12", title: "Kana、Ella 先抵達", group: true, stay: "Hi Chiangmai Hotel（不含早餐）", wx: "cnx", items: [
      { t: "23:10", cat: "stay", name: "Hi Chiangmai Hotel", area: "古城北邊", q: "Hi Chiangmai Hotel" },
      { t: "深夜", cat: "food", name: "Mooyim JimJum 小陶鍋宵夜（有1.2店）", area: "古城北邊", q: "Mooyim JimJum Hotpot Restaurant Chiang Mai", maps: [["一店", "Mooyim JimJum Hotpot Restaurant Chiang Mai"], ["二店", "https://maps.app.goo.gl/SAgeCoA373dzHRVp7"]], note: "在地人愛吃的泰北小火鍋，17:00–03:00。步行約 16 分鐘，建議搭車。" }
    ]},
    { date: "2027-01-13", title: "集合日", stay: "Hi Chiangmai Hotel（含早餐）", wx: "cnx", items: [
      { t: "上午", cat: "food", name: "睡到飽，或吃 Khao Soi Maesai／So good coffee", area: "古城北邊", q: "Khao Soi Maesai", maps: [["Khao Soi Maesai", "Khao Soi Maesai"], ["So good coffee", "So good coffee & smoothie"]], note: "兩間都在飯店步行約 3 分鐘。Huen Muan Jai 週三休息，今天不要去。" },
      { t: "中午", cat: "stay", name: "Vina 抵達，寄放行李、會合", note: "Vina 10:25 抵達機場，可以先來飯店會合。" },
      { t: "中午", cat: "food", name: "午餐：Tong Tem Toh 泰北菜／KLĀY cafe", area: "尼曼區", q: "Tong Tem Toh", maps: [["Tong Tem Toh", "Tong Tem Toh"], ["KLĀY cafe", "KLĀY cafe Nimman"]], note: "3 個人剛好：Tong Tem Toh 是泰北菜、可以點幾道分著吃；想吃輕一點就去 KLĀY cafe（Nimman Soi 5）。吃完直接逛尼曼。" },
      { t: "下午", cat: "shop", name: "自由活動：尼曼逛街", area: "尼曼區", q: "One Nimman", note: "里長工作開會。服飾店、One Nimman、咖啡都在同一區。" },
      { t: "16:00", cat: "shop", name: "換匯：Nakhonping／G Exchange／mr.pierre", area: "古城東邊", q: "Nakhonping Exchange Chiang Mai", maps: [["Nakhonping", "Nakhonping Exchange Chiang Mai"], ["G Exchange", "G Exchange Chiang Mai"], ["mr.pierre", "Mr. Pierre Exchange Chiang Mai"]], note: "三間都在塔佩門東邊，可以順路比價。" },
      { t: "17:00", cat: "market", name: "Mae Kha 運河市集逛逛、吃小吃", area: "古城南邊", q: "Mae Kha Canal Chiang Mai", note: "傍晚光線最好。想吃甜的可以加 Roti Pa Dae 奶奶煎餅（常排隊）。" },
      { t: "20:00", cat: "food", name: "回飯店迎接 Alan（再看要吃什麼）", area: "古城北邊／尼曼", only: ["kana", "ella", "vina", "alan"], note: "Alan 18:55 抵達機場。宵夜備案：Tong Tem Toh、Ginger Farm Kitchen、Mont Nomsod 甜點。" },
      { t: "19:30", cat: "stay", name: "到 Hi Chiangmai Hotel 放行李，和大家會合", note: "大家傍晚在 Mae Kha 運河市集，也可以直接 Grab 過去找大家。", only: ["alan"] },
      { t: "23:00", cat: "stay", name: "到 Hi Chiangmai Hotel check in", note: "Puc、Yitta、13、Luna 22:00 抵達機場。因為你們有4個人可以考慮訂klook或kkday機場接送。參考影片：https://youtu.be/eD_Ww3pnuqI?si=shWiKBW_m1BxzG-i", only: ["puc", "yitta", "13", "luna"] },
      { t: "23:00", cat: "stay", name: "在飯店等深夜抵達的團員", note: "Puc、Yitta、13、Luna 22:00 抵達機場。", only: ["kana", "ella", "vina", "alan"] }
    ]},
    { date: "2027-01-14", title: "清萊象山二日遊 Day 1", group: true, stay: "The Mist Mountain 山景民宿", wx: "doichang", remind: "需給導遊／司機小費（每人 300 泰銖 × 2 日）", items: [
      { t: "09:00", cat: "move", name: "旅行社專車從飯店出發", note: "時間是旅行社的預估，實際會配合我們的狀況調整。" },
      { t: "11:00", cat: "sight", name: "象山觀景天然湖 Doi Chang", q: "Doi Chang Chiang Rai" },
      { t: "12:00", cat: "food", name: "午餐：More Mountain Doi Chang", note: "含在團費內" },
      { t: "13:30", cat: "sight", name: "阿卡綿羊農場 Akha FarmVille", q: "Akha FarmVille", note: "餵羊要自費" },
      { t: "15:30", cat: "stay", name: "入住 The Mist Mountain", note: "2 人一室" },
      { t: "17:00", cat: "cafe", name: "U Garden 摩洛哥風咖啡廳看夕陽", note: "含飲品一杯" },
      { t: "18:30", cat: "food", name: "晚餐：MooKata 泰式銅盤烤肉", note: "山上晚上很冷，記得帶外套。" }
    ]},
    { date: "2027-01-15", title: "清萊象山二日遊 Day 2", group: true, stay: "Ma Vieng Chiang Mai", wx: "doichang", items: [
      { t: "06:00", cat: "sight", name: "民宿陽台看雲海日出", note: "看天氣，想看的話在房間看就好。" },
      { t: "08:00", cat: "food", name: "民宿早餐，慢慢退房" },
      { t: "10:30", cat: "temple", name: "清萊藍廟 Wat Rong Suea Ten", q: "Wat Rong Suea Ten", note: "免門票，可以隨喜捐獻。" },
      { t: "11:45", cat: "food", name: "午餐：Lanmaihom 自助餐", note: "含在團費內" },
      { t: "13:00", cat: "temple", name: "清萊白廟 Wat Rong Khun", q: "Wat Rong Khun" },
      { t: "16:30", cat: "cafe", name: "Rock n' River 溪流咖啡廳", note: "飲品自費" },
      { t: "18:30", cat: "stay", name: "回到清邁：Ma Vieng Chiang Mai", area: "古城北邊", q: "Ma Vieng Chiang Mai, 12 Hussadhisawee Rd, Chang Phueak, Amphoe Mueang Chiang Mai, Chang Wat Chiang Mai 50300", note: "導遊和司機的小費是每人 300 泰銖 × 2 天，不含在團費內。" },
      { t: "晚餐", cat: "food", name: "米其林泰北菜Huen Muan Jai（步行3分鐘），或搭車去尼曼區 KaPaO打拋豬飯", area: "古城北邊／尼曼", q: "Huen Muan Jai", maps: [["Huen Muan Jai", "Huen Muan Jai"], ["KaPaO", "KaPaO Thai Kaprao Stir-fried Nimman"]], note: "還有體力的話，可以逛尼曼 Soi 6 的週五夜市。" }
    ]},
    { date: "2027-01-16", title: "包車一日遊：南郊", group: true, stay: "Ma Vieng Chiang Mai", wx: "cnx", items: [
      { t: "08:30", cat: "move", name: "阿明包車接送，先吃早餐", note: "包車一天 4,000 泰銖，含油錢和保險。里長已經先付 1,000 泰銖訂金。" },
      { t: "上午", cat: "sight", name: "Pha Chor 峽谷（Mae Wang 國家公園）", area: "南郊", q: "Pha Chor Mae Wang", note: "早上比較涼，所以先去。08:30–16:30，成人 100 泰銖，汽車 30 泰銖，要付現金。" },
      { t: "上午", cat: "sight", name: "Mae Tia 瀑布", area: "南郊", q: "Mae Tia Waterfall", note: "導航用「Actual」那顆圖釘。和 Pha Chor 分開收費，成人 100 泰銖。" },
      { t: "午餐", cat: "food", name: "午餐：阿明推薦，或藝術村 Yook Samai", area: "清大西邊", q: "Yook Samai Chiang Mai" },
      { t: "下午", cat: "shop", name: "Baan Kang Wat 藝術村＋Obchoei 甜點", area: "清大西邊", q: "Baan Kang Wat", maps: [["Baan Kang Wat", "Baan Kang Wat"], ["Obchoei", "Obchoei Chiang Mai"]], note: "攤位開到 18:00，17:00 後陸續收攤。可以加去悟孟寺（包車順路）。" },
      { t: "傍晚", cat: "massage", name: "Calm Massage（Chiang Mai Gate）", area: "古城南邊", q: "Calm Massage and Spa Chiang Mai Gate", note: "建議先預約" },
      { t: "晚上", cat: "market", name: "Wua Lai 週六夜市", area: "古城南邊", q: "Wualai Walking Street", note: "從按摩店走過去約 5 分鐘" }
    ]},
    { date: "2027-01-17", title: "睡到飽日，跟里長閒晃或自由安排", stay: "Ma Vieng Chiang Mai", wx: "cnx", plans: true, items: [
      { t: "10:00", cat: "market", name: "A 方案：Meena 早午餐 → 雨樹市集", area: "東郊", q: "Meena Rice Based Cuisine", maps: [["Meena", "Meena Rice Based Cuisine"], ["Chamchaa 雨樹市集", "Chamchaa Market"]], note: "車程約 30 分鐘。雨樹市集只有週末，約 09:00–14:30。" },
      { t: "12:00", cat: "market", name: "B 方案：睡到中午 → 脆皮豬肉飯 → 真心市集", area: "古城北邊", q: "Neng Earthen Jar Roast Pork", maps: [["Neng 脆皮豬肉飯", "Neng Earthen Jar Roast Pork"], ["真心市集", "Jing Jai Market"]], note: "真心市集週末攤位大約下午就收，吃完早點過去。" },
      { t: "15:00", cat: "shop", name: "瓦洛洛市場買伴手禮、藤編一條街", area: "古城東邊", q: "Warorot Market", maps: [["瓦洛洛市場", "Warorot Market"], ["藤編一條街", "Chang Moi Rattan Street"]], note: "兩個地方走路就到，逛完再往塔佩門走。" },
      { t: "17:00", cat: "temple", name: "塔佩門、柴迪隆寺 Wat Chedi Luang", area: "古城內", q: "Wat Chedi Luang", maps: [["塔佩門", "Tha Phae Gate"], ["柴迪隆寺", "Wat Chedi Luang"]], note: "外國人門票約 50 泰銖。" },
      { t: "18:00", cat: "market", name: "週日夜市或其他餐廳", area: "古城東邊", q: "Sunday Walking Street Chiang Mai", maps: [["週日夜市", "Sunday Walking Street Chiang Mai"], ["Ekachan", "Ekachan The Wisdom of Ethnic Thai Cuisine"], ["HIDELAND 燒烤", "Hideland Chiang Mai"], ["Roti Pa Dae", "Roti Pa Dae"]], note: "週日夜市從塔佩門開始，邊走邊吃。想坐下來吃：Ekachan（米其林推薦泰菜，建議先預約）或 HIDELAND 屋頂燒烤。甜點可以加 Roti Pa Dae 煎餅。" },
      { t: "22:30", cat: "move", name: "Vina、Puc 出發去機場", note: "FD242 是 1/18 01:40 起飛。住宿可以免費送機一次。", only: ["vina", "puc"] }
    ]},
    { date: "2027-01-18", title: "跟里長閒晃或自由安排", stay: "Hi Chiangmai Hotel（不含早餐）", wx: "cnx", items: [
      { t: "11:00", cat: "stay", name: "Ma Vieng 退房，行李寄放到 Hi Chiangmai Hotel", maps: [["Ma Vieng", "https://maps.app.goo.gl/vcDNW1n1esMg5JV97"], ["Hi Chiangmai Hotel", "Hi Chiangmai Hotel"]] },
      { t: "11:15", cat: "food", name: "Gopuek Godum 四色吐司早午餐", area: "古城西北", q: "Gopuek Godum Chiangmai", note: "07:30–14:00，週二休息。搭車約 10 分鐘。" },
      { t: "12:30", cat: "shop", name: "逛尼曼：One Nimman、服飾店、咖啡", area: "尼曼區", q: "One Nimman" },
      { t: "15:30", cat: "temple", name: "來康寺 Wat Phra That Doi Kham", area: "西南山上", q: "Wat Phra That Doi Kham", note: "車程約 30 分鐘，傍晚看夕陽和市景，免門票。" },
      { t: "18:00", cat: "market", name: "清邁大學後門夜市 Lang Mor", area: "清大西邊", q: "Lang Mor Night Market", maps: [["Lang Mor 夜市", "https://maps.app.goo.gl/WdzMtJcUhFw5vcjP8"]], note: "是後門夜市，不要跑到前門的 Kad Na Mor。必吃：大 7-Eleven 正對面的爆辣打拋飯（不要輕易點特辣），附近攤位的龍眼冰。" },
      { t: "21:30", cat: "move", name: "Luna 出發去機場", note: "FD242 是 1/19 00:20 起飛。", only: ["luna"] }
    ]},
    { date: "2027-01-19", title: "自由安排", stay: "Home Chiangmai Hotel（Kana、Ella）", wx: "cnx", items: [
      { t: "08:00", cat: "food", name: "Khao Soi Maesai 早餐", area: "古城北邊", q: "Khao Soi Maesai", note: "飯店步行約 3 分鐘" },
      { t: "09:00", cat: "move", name: "Yitta、13 出發去機場", note: "CI852 11:25、BR258 11:50", only: ["yitta", "13"] },
      { t: "12:00", cat: "stay", name: "Hi Chiangmai Hotel 退房，Alan 寄放行李", only: ["kana", "ella", "alan"] },
      { t: "中午", cat: "cafe", name: "若提早退房，可到野餐咖啡廳 Early Owls", area: "古城北邊", q: "Early Owls", maps: [["Early Owls", "https://maps.app.goo.gl/imHw6k9eUpKYpCGTA"]], note: "12:00–14:00 之間，有草地可以野餐、做瑜伽。" },
      { t: "14:00", cat: "stay", name: "Home Chiangmai Hotel check in", note: "和 Hi 步行約 4 分鐘", only: ["kana", "ella"] },
      { t: "17:00", cat: "move", name: "Alan 出發去機場", note: "UO755 19:40", only: ["alan"] },
      { t: "傍晚", cat: "temple", name: "古城散步：塔佩門、柴迪隆寺，晚餐 Baan Landai", area: "古城內", q: "Baan Landai Fine Thai Cuisine", maps: [["塔佩門", "Tha Phae Gate"], ["柴迪隆寺", "Wat Chedi Luang"], ["Baan Landai", "Baan Landai Fine Thai Cuisine"]], note: "柴迪隆寺 1/17 和 1/19 選一天進去就好。", only: ["kana", "ella"] }
    ]},
    { date: "2027-01-20", title: "自由安排", stay: "Home Chiangmai Hotel", wx: "cnx", items: [
    ]},
    { date: "2027-01-21", title: "自由安排", stay: "Eleven Pillar Site", wx: "cnx", items: [
      { t: "11:00", cat: "stay", name: "Home Chiangmai Hotel 退房", note: "退房 12:00 前，行李可以先請飯店寄放。" },
      { t: "14:00", cat: "stay", name: "換住 Eleven Pillar Site", area: "古城內", q: "Eleven Pillar Site Chiangmai", note: "入住 14:00–18:00，晚到要先跟飯店說。" }
    ]},
    { date: "2027-01-22", title: "回家", stay: "", wx: "cnx", items: [
      { t: "07:30", cat: "cafe", name: "早餐：200 Vigie Sist Cafe", area: "古城內", q: "Vigie Sist Cafe", note: "07:30 開門，和 Eleven Pillar Site 都在古城東北邊，走路可以到。可頌、鬆餅、紅蘿蔔蛋糕都好評。吃完回去拿行李。" },
      { t: "08:30", cat: "move", name: "退房出發去機場", note: "前一晚先整理好行李。" }
    ]}
  ],

  // 依區域分的自由活動指南（來源：清邁GoogleMap清單_區域分類.xlsx）；off：公休（0=週日…6=週六）
  guide: [
    ["古城內", "Sun Rays Cafe", "早午餐", "Samlan Rd"],
    ["古城內", "Pegasus Café & Roastery", "咖啡", "Ratchamanka Rd"],
    ["古城內", "Khao Soi Khun Yai", "美食", "古城北側"],
    ["古城內", "Akha Ama Phrasingh", "咖啡", ""],
    ["古城內", "Blue Coffee at Phra Singh", "咖啡", ""],
    ["古城內", "Baan Landai Fine Thai Cuisine", "美食", "晚餐 17:00 起，建議訂位", [1]],
    ["古城內", "Aoyjai Kitchen", "美食", "Kalm Village 裡，11:30–17:00", [3], "https://maps.app.goo.gl/Pyw5YionMp3t6NaK9"],
    ["古城內", "Kat's Kitchen", "美食", "平價泰國菜，塔佩門附近，10:00–21:30", null, "https://maps.app.goo.gl/NYzNrAY7wECk8GMQ6"],
    ["古城內", "OWL brasserie", "美食", "古城西南側"],
    ["古城內", "200 Vigie Sist Cafe", "甜點", "紅蘿蔔蛋糕", null, "https://maps.app.goo.gl/2Sshc435c8QdZaVs9"],
    ["古城內", "Ziri Massage and Spa", "按摩", ""],
    ["古城內", "Sense Garden Massage & Spa", "按摩", "Arak Rd"],
    ["古城內", "Fern Forest Cafe", "咖啡", "古城西北角，綠意很多的花園咖啡廳", null, "https://maps.app.goo.gl/yrWKzfvsd9H6U2Kc6"],
    ["古城內", "Kalm Village Chiang Mai", "瑜伽", "Gentle Yoga & Crystal Bowls：90 分鐘 600 泰銖，頂樓半戶外、看日落和遠方佛像，有水晶頌缽音療", null, "https://maps.app.goo.gl/kgu7snA43WvDhrLo7"],
    ["古城內", "Win Cosmetics", "購物", "美妝，古城店"],
    ["古城內", "Win Cosmetics Hualin Corner", "購物", "美妝，古城西北角"],
    ["古城東邊／昌孟／河邊", "GRAPH Thapae", "咖啡", "Tha Phae Rd"],
    ["古城東邊／昌孟／河邊", "Roti Pa Dae", "甜點", "晚間攤位，常排隊"],
    ["古城東邊／昌孟／河邊", "Guay Jub Chang Moi Tat Mai", "美食", "昌孟"],
    ["古城東邊／昌孟／河邊", "Kung Yim Shop", "美食", "Ratchawong Rd"],
    ["古城東邊／昌孟／河邊", "Kaprao Nueanuea Chang Moi", "美食", "約 20:00 打烊"],
    ["古城東邊／昌孟／河邊", "HIDELAND.cnx", "美食", "燒烤"],
    ["古城東邊／昌孟／河邊", "Warorot Market", "市集", "瓦洛洛市場，果乾、伴手禮"],
    ["古城東邊／昌孟／河邊", "Chang Moi 藤編街", "購物", "lee heng furniture、หวายน้ำผึ้ง"],
    ["古城東邊／昌孟／河邊", "Ekachan The Wisdom of Ethnic Thai Cuisine", "美食", "建議先預約"],
    ["古城東邊／昌孟／河邊", "Coconut Massage Chiang Mai", "按摩", "Kamphaeng Din Rd"],
    ["古城東邊／昌孟／河邊", "Neng Roasted Pork", "美食", "脆皮豬肉飯"],
    ["古城東邊／昌孟／河邊", "Kuaytiaw 3 Baht", "美食", "三泰銖船麵，08:00–17:00"],
    ["古城東邊／昌孟／河邊", "Mainiji Everyday Craft Shop", "購物", "選物"],
    ["古城東邊／昌孟／河邊", "Lulu學姊爆紅衣服店（H.chinda design）", "購物", "服飾，49 Tha Phae Road", null, "https://maps.app.goo.gl/p3JBTZJgMTvo7TaS8"],
    ["古城東邊／昌孟／河邊", "The Baristro Coffee Roaster", "咖啡", "河邊北段", null, "https://maps.app.goo.gl/WnaEcnGd4HpczFoYA"],
    ["古城東邊／昌孟／河邊", "Mee An Ja Kin Cafe", "美食", "河邊"],
    ["古城南邊", "Wua Lai Walking Street", "市集", "只有週六晚上"],
    ["古城南邊", "Mae Kha Canal", "景點", "傍晚去"],
    ["古城南邊", "THREE CHIANG MAI", "咖啡", "Thipanet Rd"],
    ["古城南邊", "Guu Luscious Roti & Tea", "甜點", "Chang Lo Rd"],
    ["古城南邊", "Minimal Coffee The Backyard Mahidol", "咖啡", ""],
    ["古城南邊", "Nai To Congee Shop", "美食", "炒粿條、燉雞爪、打拋豬飯；古城東南角外"],
    ["古城北邊／Santitham", "Huen Muan Jai", "美食", "米其林泰北菜", [3]],
    ["古城北邊／Santitham", "Khao Soi Maesai", "美食", "米其林泰北咖哩麵", [0]],
    ["古城北邊／Santitham", "So good coffee & smoothie", "咖啡", "Khao Soi Maesai 旁"],
    ["古城北邊／Santitham", "Mooyim JimJum Hotpot Restaurant", "美食", "泰北小陶鍋宵夜，17:00–03:00"],
    ["古城北邊／Santitham", "Mooyim JimJum 二店（SoGrill）", "美食", "同一家小陶鍋的二店", null, "https://maps.app.goo.gl/SAgeCoA373dzHRVp7"],
    ["古城北邊／Santitham", "Gopuek Godum Chiangmai", "早午餐", "四色吐司，07:30–14:00", [2]],
    ["古城北邊／Santitham", "Chew", "美食", "Gopuek 附近"],
    ["古城北邊／Santitham", "Nails.roomm", "美甲", "Wieng Bua Rd，離 Ma Vieng 步行約 6 分鐘"],
    ["古城北邊／Santitham", "Early Owls", "瑜伽", "可以做瑜伽、野餐，13 Muan Dam Pra Kot Rd", null, "https://maps.app.goo.gl/imHw6k9eUpKYpCGTA"],
    ["古城北邊／Santitham", "Jing Jai Market", "市集", "只有週末，攤位 06:30–15:00", [1, 2, 3, 4, 5]],
    ["尼曼區", "Roast8ry Coffee Lab", "咖啡", "Nimman Soi 3"],
    ["尼曼區", "Mont Nomsod Chiangmai", "甜點", "下午 15:30 後才開"],
    ["尼曼區", "Lot of Taste", "咖啡", ""],
    ["尼曼區", "GINGER FARM kitchen One Nimman", "美食", "開到 22:00"],
    ["尼曼區", "Talon One Nimman", "購物", "服飾"],
    ["尼曼區", "Nicha Chiangmai Natural Cotton", "購物", "服飾"],
    ["尼曼區", "MiQi store nimman", "購物", "服飾"],
    ["尼曼區", "ISARA Chiang Mai", "購物", "服飾"],
    ["尼曼區", "PALIT Flagship Store", "購物", "服飾"],
    ["尼曼區", "Graph One Nimman", "咖啡", ""],
    ["尼曼區", "KLĀY cafe", "早午餐", "Nimman Soi 5"],
    ["尼曼區", "CHARLIE THAI TEA x KAME KAFE", "咖啡", "泰奶"],
    ["尼曼區", "KaPaO Thai Kaprao Stir-fried", "美食", "Nimman Soi 17，不是昌孟那間"],
    ["尼曼區", "Tong Tem Toh", "美食", "泰北菜"],
    ["尼曼區", "Muse Forestias Massage and Spa", "按摩", "Nimman Soi 9"],
    ["尼曼區", "100 Baht Shop Nimman", "購物", "美妝，也可以換錢"],
    ["尼曼區", "Tangerine6391（Fah Thai 泰發）", "購物", "客製草編鞋／涼鞋", null, "https://maps.app.goo.gl/EXzru1r5JkhAeXXy8"],
    ["尼曼區", "Yoga With Ping", "瑜伽", "Siri Mangkalajarn Rd"],
    ["尼曼區", "Annie Bliss Yoga", "瑜伽", "Siri Mangkalajarn Rd"],
    ["尼曼區", "Win cosmetics Onenimman", "購物", "美妝，One Nimman 店"],
    ["清大", "Blue Coffee at Agriculture CMU", "咖啡", "清邁大學農學院裡，07:30–18:00"],
    ["清大", "Lang Mor 夜市：爆辣打拋飯", "美食", "清大後門夜市，大 7-Eleven 正對面的攤位", null, "https://maps.app.goo.gl/WdzMtJcUhFw5vcjP8"],
    ["清大", "Lang Mor 夜市：龍眼冰", "甜點", "清大後門夜市，離打拋飯攤不遠", null, "https://maps.app.goo.gl/WdzMtJcUhFw5vcjP8"],
    ["清大", "Toast n' Cups", "咖啡", "Huay Kaew Rd"],
    ["藝術村／悟孟寺", "Baan Kang Wat", "景點", "藝術村 10:00–18:00", [1]],
    ["藝術村／悟孟寺", "Wat Umong", "寺廟", "悟孟寺，免門票"],
    ["藝術村／悟孟寺", "No.39 Cafe", "咖啡", ""],
    ["藝術村／悟孟寺", "Yook Samai", "美食", "藝術村旁"],
    ["藝術村／悟孟寺", "Obchoei Original Homemade", "甜點", "藝術村旁"],
    ["藝術村／悟孟寺", "ENOUGH FOR LIFE", "咖啡", ""],
    ["藝術村／悟孟寺", "Paper Spoon", "咖啡", "Suthep Rd"],
    ["藝術村／悟孟寺", "Khao Ngai Breakfast and Brunch", "早午餐", "開放式、像後院的泰北早餐店", null, "https://maps.app.goo.gl/qNsUYYr8bNxn3SXu5"],
    ["素帖山", "Wat Phra That Doi Suthep", "寺廟", "雙龍寺"],
    ["東郊", "Mae Kampong", "景點", "湄康蓬山村，要包車"],
    ["西南郊", "Wat Phra That Doi Kham", "寺廟", "來康寺，看夕陽"],
    ["西南郊", "Elefin Farm & Cafe", "咖啡", "遠郊，要包車半天以上"],
    ["西南郊", "Layla Yoga Garden", "瑜伽", "Mae Hia，要搭車"],
    ["西南郊", "Khaomao Khaofang", "美食", "黑森林餐廳，在 Hang Dong，要搭車"],
    ["北郊／Mae Rim", "Pongyang Jungle Coaster & Zipline", "體驗", "溜索＋叢林過山車，市區車程約 1 小時"],
    ["北郊／Mae Rim", "Alpaca Sheep Farm Mon Jam", "景點", "Mon Jam 山上的羊駝綿羊農場，有彩色溜滑梯，要包車", null, "https://maps.app.goo.gl/E9SVZBqgRfJPyV6u8"],
  ],

  prep: [
    { when: "", items: ["旅平險／不便險", "確認護照效期還有 6 個月以上", "免簽：台灣護照每次最多 30 天（2026/9/15 起），這趟不用辦簽證", "入境時移民官可能抽查現金：每人準備 2 萬泰銖或等值的台幣、外幣",
      "台灣換泰銖（少量就好，約 1,000～2,000 泰銖搭車、小費用，1/13請提早到的團員協助在清邁換大額）", "泰國有小費文化，準備一些 20、100 泰銖小鈔（參考行情按摩約 50–100、飯店行李每件約 20、餐廳沒收服務費可留 20–50，不強制給，給多少可以看服務滿不滿意。）", "網路：eSIM、SIM 卡或漫遊", "下載 Grab或Bolt", "機場接送（視需求，人多可以考慮）參考影片：https://youtu.be/eD_Ww3pnuqI?si=shWiKBW_m1BxzG-i"] },
    { when: "抵達前 3 天內", items: ["填 TDAC 數位入境卡（免費，每個人都要分開填，存好 QR Code）"], tdac: true },
    { when: "回程", items: ["買滿退稅門檻的話，先到機場退稅櫃台辦理再 check in"] }
  ],

  luggage: [
    { g: "證件", items: ["護照", "護照照片頁拍照存在手機", "2 張證件照（護照遺失補辦用）", "TDAC 的 QR Code 截圖", "電子機票", "信用卡"] },
    { g: "金錢", items: ["泰銖現金", "台幣（到當地換）", "錢包"] },
    { g: "3C", items: ["手機", "充電線", "行動電源（要隨身帶，不能托運）", "轉接頭（泰國插座大多可以直接插台灣的扁腳插頭，建議帶一顆有安全認證的萬用轉接頭最保險）", "耳機"] },
    { g: "衣物", items: ["薄外套（早晚涼）", "象山用的厚外套", "進寺廟用的長褲或長裙", "可以遮肩的上衣或披肩", "好走的鞋", "內衣褲", "睡衣", "日常穿搭"] },
    { g: "盥洗", items: ["牙刷牙膏", "保養品／化妝品", "防曬乳", "毛巾（若在意個人衛生）"] },
    { g: "藥品", note: "建議以自用量為主、保留原廠包裝，並避開管制或違禁成分", items: ["防蚊液", "腸胃藥", "個人常備藥"] },
    { g: "其他", items: ["逛市集用的環保袋", "水壺", "遮陽傘", "濕紙巾 / 衛生紙"] }
  ],

  phrases: [
    ["你好", "สวัสดีค่ะ／ครับ", "sa-wat-dee kha／khrap", "女生說 kha，男生說 khrap"],
    ["謝謝", "ขอบคุณค่ะ／ครับ", "khop-khun kha／khrap", ""],
    ["多少錢？", "เท่าไหร่", "thao-rai", ""],
    ["可以便宜一點嗎？", "ลดได้ไหม", "lot dai mai", "逛市集用"],
    ["不要辣", "ไม่เผ็ด", "mai phet", ""],
    ["一點點辣", "เผ็ดนิดหน่อย", "phet nit-noi", ""],
    ["不要香菜", "ไม่ใส่ผักชี", "mai sai phak-chi", ""],
    ["我不吃牛肉", "ไม่กินเนื้อวัว", "mai kin nuea-wua", ""],
    ["少甜", "หวานน้อย", "waan noi", "點泰奶、果汁"],
    ["不要冰", "ไม่ใส่น้ำแข็ง", "mai sai nam-khaeng", ""],
    ["好吃！", "อร่อย", "a-roi", ""],
    ["買單", "เช็คบิล", "chek-bin", ""],
    ["廁所在哪裡？", "ห้องน้ำอยู่ที่ไหน", "hong-nam yu thi-nai", ""],
    ["請到這裡", "ไปที่นี่", "pai thi-ni", "搭配地圖給司機看"],
    ["（按摩）輕一點", "เบาๆ หน่อย", "bao-bao noi", ""],
    ["（按摩）大力一點", "แรงๆ หน่อย", "raeng-raeng noi", ""]
  ],

  // 2026-12-17 查證：駐泰國台北經濟文化辦事處官網、外交部
  // 護照遺失：依駐泰國台北經濟文化辦事處「申請入國證明書」頁面（2026-12-22 搜尋摘要）
  passportLost: [
    "到警察局報案，拿「護照遺失報案證明」。不會講泰文就打 1155 觀光警察。",
    "打給駐泰國代表處（上面的急難救助電話），說你護照掉了。代表處在曼谷。",
    "帶報案證明、身分證、2 張證件照，到代表處辦「入國證明書」，用它搭機回台灣。現金 170 泰銖。",
    "拿入國證明書和報案證明，到泰國移民局補蓋入境章，不然出境會被擋。",
    "通知航空公司你改用入國證明書登機。"
  ],

  emergency: [
    // [名稱, 顯示號碼, 撥號用號碼, 說明]
    ["觀光警察（有中文服務）", "1155", "1155", ""],
    ["醫療急救（24 小時英文）", "1669", "1669", "也可以撥 1554"],
    ["報警", "191", "191", ""],
    ["駐泰國代表處 急難救助", "+66-81-666-4006", "+66816664006", "用泰國門號撥 081-666-4006。只限車禍、受傷、被搶這類緊急狀況；護照或簽證的問題要在上班時間打 +66-2-119-3555 轉 351"],
    ["外交部 旅外急難救助（免付費）", "001-800-0885-0885", "00180008850885", "在泰國用手機或市話都可以撥"],
    ["台灣的親友代為求助", "0800-085-095", "0800085095", "外交部緊急聯絡中心，從台灣撥"],
    // 第 3 欄是網址的話，按鈕變成「看文章」
    ["泰國 7-11 藥品", "", "https://chiangway-travel.com/blog/thailand-711-emergency-medicine", ""]
  ]
};
