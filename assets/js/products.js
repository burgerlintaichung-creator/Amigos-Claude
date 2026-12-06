/*
  網站設定與商品資料 — 在這裡修改。
  照片放在 assets/images/thumbs/<folder>/，檔名不含副檔名 .jpg。
*/
window.SITE = {
  // 「點此訂購周邊商品」連結：之後貼上 Google 表單網址即可，例如 "https://forms.gle/xxxx"
  // 留空時，點擊會捲動到商品區。
  orderFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSch4cXx8MuDxFt6IaLnUaPVnMEXWabt3WJzFZR-knphXvpbBA/viewform"
};

/*
  COLLECTION 區：依序顯示每個分類。
  items：標題上的商品名稱與價格。
  info：「款式及尺寸表」視窗內容，每個 section 可用：
    rows  → 左右兩欄的資料列 [["項目", "內容"], ...]
    tags  → 方框標籤（例如尺寸 M / L / XL）
    text  → 一行一行的文字
    chart → 尺寸表
*/
window.COLLECTION = [
  {
    folder: "tshirt",
    items: [{ zh: "聯名設計上衣", en: "T-SHIRT", price: "$790" }],
    info: {
      linkText: "款式及尺寸表",
      sections: [
        { h: "款式 Style", rows: [["方型設計款", "黑 Black／白 White"], ["大漢堡款", "黑 Black／白 White"]] },
        { h: "尺寸 Available Size", tags: ["M", "L", "XL"] },
        { h: "材質 Fabric", text: ["棉 100%／100% Cotton", "高密度精梳棉"] },
        {
          h: "尺寸表 Size Chart",
          chart: {
            unit: "cm",
            cols: ["M", "L", "XL"],
            rows: [
              ["衣長", 69, 72, 75],
              ["胸寬", 53, 56, 59],
              ["肩寬", 50, 53, 56],
              ["袖長", 21, 22, 23]
            ]
          }
        }
      ]
    },
    photos: ["000016-3", "000001", "000009-2", "000017", "000016-2", "000027-2"]
  },
  {
    folder: "goods",
    items: [
      { zh: "托特包", en: "TOTE BAG", price: "$219" },
      { zh: "鑰匙圈", en: "KEY CHAIN", price: "$119" }
    ],
    info: {
      linkText: "款式及尺寸表",
      sections: [
        {
          h: "TOTE BAG　$219",
          rows: [["顏色 Color", "米色 Beige"], ["尺寸 Size", "35 × 40 cm"], ["材質 Fabric", "100% 尼龍 Nylon"]]
        },
        {
          h: "KEY CHAIN　$119",
          rows: [["款式 Style", "共三款"], ["出貨方式", "盲包・隨機出貨"]]
        }
      ]
    },
    photos: ["000024-2--", "000025-2", "000029-2", "000036", "000037", "000011"]
  }
];
