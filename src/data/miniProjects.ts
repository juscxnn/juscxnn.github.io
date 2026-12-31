// The print room and the bilingual, no-JS About page share this catalogue.
export const miniProjects = [
  {
    id: "film", name: "Film", width: 740, height: 463,
    description: "Turn every guest’s phone into a disposable camera. Scan one QR code, shoot a roll and reveal the photos together.",
    zh: "掃描同一個 QR Code，讓每位賓客的手機變成即可拍。拍完一卷，再一起揭曉照片。",
  },
  {
    id: "booth", name: "Booth", width: 720, height: 480,
    description: "A wedding video guestbook. Guests record a one-minute toast on their phones, and you can replay or download every message.",
    zh: "婚禮影片留言簿。賓客用手機錄下最多一分鐘的祝福，新人隨時都能重播或下載。",
  },
  {
    id: "games", name: "Oddball", width: 740, height: 493,
    description: "Ten party games in your browser. Share a room code to play Dai Di with friends or trade your way across Market Isles.",
    zh: "十款瀏覽器派對遊戲。分享房間代碼，和朋友玩大老二，或在 Market Isles 交換物資、建立城鎮。",
  },
  {
    id: "home", name: "Home", width: 620, height: 620,
    description: "Share birthdays, addresses and wishlists with close friends. Reserve a gift without spoiling the surprise.",
    zh: "和好友分享生日、地址與願望清單。悄悄認領禮物，保留驚喜。",
  },
  {
    id: "tools", name: "Tools", width: 680, height: 544,
    description: "Merge PDFs, shrink photos or trim a video. All 44 tools run in your browser, so your files stay on your device.",
    zh: "合併 PDF、壓縮照片或剪輯影片。44 種工具都在瀏覽器中執行，檔案留在自己的裝置上。",
  },
  {
    id: "meemap", name: "MeeMap", width: 620, height: 620,
    description: "I mapped Singapore’s Hokkien mee stalls. Find your favourite style, from smoky and dry to swimming in prawn stock.",
    zh: "我把新加坡的福建炒蝦麵攤位標在地圖上。想吃乾香有鍋氣的，或吸飽蝦湯的，都能找到。",
  },
].map(project => ({ ...project, url: `https://${project.id}.justinxa.com/` }));
