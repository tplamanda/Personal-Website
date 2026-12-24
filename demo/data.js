/* Price Tracker demo: icons, shops, products and sample prices. */
"use strict";

const ICONS = {
  Dairy: "M8 3h8l2 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7z|M6 7h12|M9 12h6",
  Eggs: "M12 3c3.5 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2.5-10 6-10z",
  "Meat & Fish": "M3 12c3-5 9-6 14-2l4-3v10l-4-3c-5 4-11 3-14-2z|M7 11.5h.01",
  Vegetables: "M5 19c0-8 5-14 14-14 0 9-6 14-14 14z|M5 19l8-8",
  Fruit: "M12 7c-3-2-7 0-7 5s3 8 5 8c1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-3 5-8s-4-7-7-5z|M12 7c0-2 1-3 3-4",
  "Tofu & Natto": "M4 9l8-4 8 4v8l-8 4-8-4z|M4 9l8 4 8-4|M12 13v8",
  "Rice, Bread & Noodles": "M3 11h18a9 9 0 0 1-18 0z|M8 7c0-2 2-2 2-4|M13 7c0-2 2-2 2-4",
  Pantry: "M8 3h8v3H8z|M7 6h10v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z|M7 11h10",
  Beverages: "M5 8h12v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z|M17 10h2a2 2 0 0 1 0 4h-2|M8 3v2|M12 3v2",
  Frozen: "M12 3v18|M4 7.5l16 9|M4 16.5l16-9",
  Household: "M5 8c0-2 3-3 7-3s7 1 7 3v8c0 2-3 3-7 3s-7-1-7-3z|M5 8c0 2 3 3 7 3s7-1 7-3",
  Logo: "M3 9h18l-2 11H5z|M8 9l3-5|M16 9l-3-5",
};
Object.assign(ICONS, {
  Laundry: "M9 4L3 7l2 4 3-1v10h8V10l3 1 2-4-6-3c-1 2-5 2-6 0z",
  Cleaning: "M9 10h6v11H9z|M10 10V6h4v4|M14 6h3l2-2|M9 14h6",
  "Paper & Tissue": ICONS.Household,
  Kitchen: "M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z|M8 6h8|M2 12h2|M20 12h2",
  Cleanser: "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",
  Toner: "M10 3h4v4h-4z|M8 7h8v14H8z|M8 12h8",
  Serum: "M10 3h4v5h-4z|M9 8h6v3H9z|M12 11v6|M12 20c-1-1.5-1-2 0-3 1 1 1 1.5 0 3z",
  Moisturizer: "M5 9h14v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z|M4 5h16v4H4z",
  "Sun care":
    "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z|M12 2v3|M12 19v3|M2 12h3|M19 12h3|M5 5l2 2|M17 17l2 2|M19 5l-2 2|M7 17l-2 2",
  Mask: "M5 7c0-3 14-3 14 0v6c0 4-3 7-7 7s-7-3-7-7z|M8 11h2|M14 11h2|M10 16h4",
});
const PRODUCE_ORIGINS = ["Store brand", "Domestic (国産)", "Imported"];
const GROCERY_ITEMS = {
  "Milk (牛乳)": [
    "Dairy",
    ["Meiji Oishii Gyunyu", "Morinaga", "Megmilk Snow Brand", "Takanashi", "Store brand"],
  ],
  "Yogurt (ヨーグルト)": [
    "Dairy",
    ["Meiji Bulgaria", "Morinaga Bifidus", "Megmilk Snow Brand Megumi", "Danone", "Store brand"],
  ],
  "Butter (バター)": ["Dairy", ["Megmilk Snow Brand", "Yotsuba", "Meiji", "Store brand"]],
  "Cheese (チーズ)": ["Dairy", ["Megmilk Snow Brand", "Morinaga", "Meiji", "Store brand"]],
  "Eggs (卵)": ["Eggs", ["Ise Tamago", "Store brand", "Local farm brand"]],
  "Chicken (鶏肉)": ["Meat & Fish", PRODUCE_ORIGINS],
  "Pork (豚肉)": ["Meat & Fish", PRODUCE_ORIGINS],
  "Beef (牛肉)": ["Meat & Fish", PRODUCE_ORIGINS],
  "Salmon (鮭)": ["Meat & Fish", ["Store brand", "Chilean", "Norwegian", "Domestic (国産)"]],
  "Cabbage (キャベツ)": ["Vegetables", PRODUCE_ORIGINS],
  "Onion (玉ねぎ)": ["Vegetables", PRODUCE_ORIGINS],
  "Tomato (トマト)": ["Vegetables", PRODUCE_ORIGINS],
  "Potato (じゃがいも)": ["Vegetables", PRODUCE_ORIGINS],
  "Banana (バナナ)": ["Fruit", ["Sumifru", "Dole", "Del Monte", "Store brand"]],
  "Tofu (豆腐)": ["Tofu & Natto", ["Sagamiya", "Otokomae Tofu", "Store brand"]],
  "Natto (納豆)": ["Tofu & Natto", ["Mizkan", "Takano Foods", "Store brand"]],
  "Rice (米)": ["Rice, Bread & Noodles", ["Koshihikari", "Akitakomachi", "Hitomebore", "Store brand"]],
  "Bread (食パン)": ["Rice, Bread & Noodles", ["Yamazaki", "Pasco", "Fuji Pan", "Store brand"]],
  "Pasta (パスタ)": ["Rice, Bread & Noodles", ["Nisshin", "Barilla", "Ma-Ma", "Store brand"]],
  "Cooking oil (食用油)": ["Pantry", ["Nisshin Oillio", "J-Oil Mills", "Ajinomoto", "Store brand"]],
  "Soy sauce (醤油)": ["Pantry", ["Kikkoman", "Yamasa", "Higashimaru", "Store brand"]],
  "Miso (味噌)": ["Pantry", ["Marukome", "Hikari Miso", "Miyasaka", "Store brand"]],
  "Green tea (緑茶)": ["Beverages", ["Ito En", "Suntory Iyemon", "Kirin Namacha", "Store brand"]],
  "Coffee (コーヒー)": ["Beverages", ["AGF", "UCC", "Nescafe", "Key Coffee"]],
  "Gyoza (冷凍餃子)": ["Frozen", ["Ajinomoto", "Nichirei", "Store brand"]],
};
const GROCERY_STORES = [
  "AEON (イオン)",
  "Lopia (ロピア)",
  "OK (オーケー)",
  "Life (ライフ)",
  "Maruetsu (マルエツ)",
  "Seiyu (西友)",
  "Ito-Yokado (イトーヨーカドー)",
  "Tokyu Store (東急ストア)",
  "Super Sanwa (スーパー三和)",
  "ABC (エイビイ)",
];
const HOUSEHOLD_ITEMS = {
  "Toilet paper (トイレットペーパー)": ["Paper & Tissue", ["Nepia", "Elleair", "Crecia", "Store brand"]],
  "Tissue (ティッシュ)": ["Paper & Tissue", ["Nepia", "Elleair", "Crecia", "Store brand"]],
  "Laundry detergent (洗剤)": ["Laundry", ["Attack (Kao)", "Top (Lion)", "Ariel (P&G)", "Store brand"]],
  "Fabric softener (柔軟剤)": ["Laundry", ["Humming (Kao)", "Soflan (Lion)", "Lenor (P&G)", "Store brand"]],
  "Dish soap (食器用洗剤)": ["Cleaning", ["CuCute (Kao)", "Charmy (Lion)", "Joy (P&G)", "Store brand"]],
  "Bath cleaner (お風呂用洗剤)": ["Cleaning", ["Magiclean (Kao)", "Look Plus (Lion)", "Store brand"]],
  "Plastic wrap (ラップ)": ["Kitchen", ["Saran Wrap (Asahi Kasei)", "Kurelap (Kureha)", "Store brand"]],
  "Sponge (スポンジ)": ["Kitchen", ["3M Scotch-Brite", "Store brand"]],
};
const SKINCARE_ITEMS = {
  "Face wash (洗顔料)": [
    "Cleanser",
    ["Senka (Shiseido)", "Biore (Kao)", "Curel (Kao)", "Hada Labo (Rohto)", "Cetaphil"],
  ],
  "Makeup remover (クレンジング)": ["Cleanser", ["Biore (Kao)", "Softymo (Kose)", "DHC", "Fancl", "Muji"]],
  "Toner (化粧水)": [
    "Toner",
    ["Hada Labo Gokujyun (Rohto)", "Sekkisei (Kose)", "Naturie Hatomugi", "Muji", "Curel (Kao)"],
  ],
  "Serum (美容液)": ["Serum", ["Melano CC (Rohto)", "Hada Labo (Rohto)", "Fancl", "The Ordinary"]],
  "Moisturizer (乳液・クリーム)": [
    "Moisturizer",
    ["Curel (Kao)", "Nivea", "Hada Labo (Rohto)", "Muji", "Cetaphil"],
  ],
  "Sunscreen (日焼け止め)": [
    "Sun care",
    ["Biore UV (Kao)", "Anessa (Shiseido)", "Skin Aqua (Rohto)", "Allie (Kose)", "Nivea"],
  ],
  "Sheet mask (フェイスマスク)": ["Mask", ["Lululun", "Saborino (BCL)", "Clear Turn (Kose)", "Store brand"]],
};
const DRUGSTORES = [
  "Matsumoto Kiyoshi (マツモトキヨシ)",
  "Sugi Pharmacy (スギ薬局)",
  "Welcia (ウエルシア)",
  "Tsuruha (ツルハ)",
  "Cosmos (コスモス)",
];
const SECTIONS = {
  groc: {
    name: "Groceries",
    description: "Food and daily staples",
    icon: "Logo",
    items: GROCERY_ITEMS,
    stores: GROCERY_STORES,
    placeholder: "Cabbage (キャベツ)",
    categories: [
      "Dairy",
      "Eggs",
      "Meat & Fish",
      "Vegetables",
      "Fruit",
      "Tofu & Natto",
      "Rice, Bread & Noodles",
      "Pantry",
      "Beverages",
      "Frozen",
    ],
  },
  house: {
    name: "Household",
    description: "Cleaning, laundry, paper goods",
    icon: "Cleaning",
    items: HOUSEHOLD_ITEMS,
    stores: [
      ...DRUGSTORES,
      "Don Quijote (ドン・キホーテ)",
      "Daiso (ダイソー)",
      "AEON (イオン)",
      "Amazon",
      "Rakuten (楽天)",
    ],
    placeholder: "Trash bags (ゴミ袋)",
    categories: ["Paper & Tissue", "Laundry", "Cleaning", "Kitchen"],
  },
  skin: {
    name: "Skincare",
    description: "Cleansers, toners, sun care",
    icon: "Serum",
    items: SKINCARE_ITEMS,
    stores: [...DRUGSTORES, "@cosme Store", "Loft (ロフト)", "PLAZA (プラザ)", "Amazon", "Rakuten (楽天)"],
    placeholder: "Lip balm (リップ)",
    categories: ["Cleanser", "Toner", "Serum", "Moisturizer", "Sun care", "Mask"],
  },
};

/* Sample prices. Each history entry is [days ago, price, sale price]. */
function sampleRecords() {
  const A = "AEON (イオン)",
    L = "Lopia (ロピア)",
    O = "OK (オーケー)",
    F = "Life (ライフ)",
    M = "Maruetsu (マルエツ)",
    MK = "Matsumoto Kiyoshi (マツモトキヨシ)",
    SG = "Sugi Pharmacy (スギ薬局)",
    W = "Welcia (ウエルシア)",
    T = "Tsuruha (ツルハ)",
    C = "Cosmos (コスモス)",
    DQ = "Don Quijote (ドン・キホーテ)";
  return {
    groc: [
      record("Milk (牛乳)", A, "Meiji Oishii Gyunyu", "1L", [
        [35, 248],
        [9, 238],
      ]),
      record("Milk (牛乳)", L, "Meiji Oishii Gyunyu", "1L", [[6, 198]]),
      record("Milk (牛乳)", O, "Meiji Oishii Gyunyu", "1L", [
        [20, 198],
        [3, 198, 178],
      ]),
      record("Milk (牛乳)", F, "Meiji Oishii Gyunyu", "1L", [[4, 248]]),
      record("Milk (牛乳)", M, "Meiji Oishii Gyunyu", "1L", [
        [30, 268],
        [12, 258],
      ]),
      record("Eggs (卵)", O, "Ise Tamago", "10 eggs", [[5, 258]]),
      record("Eggs (卵)", L, "Ise Tamago", "10 eggs", [
        [28, 268],
        [7, 238],
      ]),
      record("Eggs (卵)", A, "Ise Tamago", "10 eggs", [[2, 288, 248]]),
      record("Tofu (豆腐)", F, "Sagamiya", "3 pack", [[4, 98]]),
      record("Tofu (豆腐)", O, "Sagamiya", "3 pack", [[8, 88]]),
      record("Bread (食パン)", A, "Yamazaki", "6 slices", [[10, 198]]),
      record("Bread (食パン)", F, "Yamazaki", "6 slices", [[3, 178]]),
      record("Bread (食パン)", O, "Yamazaki", "6 slices", [
        [14, 158],
        [2, 168],
      ]),
      record("Rice (米)", L, "Koshihikari", "5kg", [[11, 4180]]),
      record("Rice (米)", O, "Koshihikari", "5kg", [
        [25, 4080],
        [5, 3980],
      ]),
      record("Rice (米)", A, "Koshihikari", "5kg", [[9, 4380]]),
      record("Banana (バナナ)", O, "Sumifru", "1 bunch", [[3, 158]]),
      record("Banana (バナナ)", L, "Sumifru", "1 bunch", [[6, 148]]),
      record("Banana (バナナ)", F, "Sumifru", "1 bunch", [[2, 198]]),
    ],
    house: [
      record("Toilet paper (トイレットペーパー)", MK, "Nepia", "12 rolls", [[8, 598]]),
      record("Toilet paper (トイレットペーパー)", DQ, "Nepia", "12 rolls", [
        [15, 528],
        [4, 498],
      ]),
      record("Toilet paper (トイレットペーパー)", W, "Nepia", "12 rolls", [[3, 580, 498]]),
      record("Laundry detergent (洗剤)", W, "Attack (Kao)", "refill 720g", [[6, 498]]),
      record("Laundry detergent (洗剤)", SG, "Attack (Kao)", "refill 720g", [
        [12, 478],
        [2, 458],
      ]),
      record("Laundry detergent (洗剤)", DQ, "Attack (Kao)", "refill 720g", [[9, 468]]),
      record("Dish soap (食器用洗剤)", T, "CuCute (Kao)", "refill 240ml", [[5, 198]]),
      record("Dish soap (食器用洗剤)", C, "CuCute (Kao)", "refill 240ml", [[7, 178]]),
    ],
    skin: [
      record("Toner (化粧水)", MK, "Hada Labo Gokujyun (Rohto)", "170ml", [[10, 858]]),
      record("Toner (化粧水)", C, "Hada Labo Gokujyun (Rohto)", "170ml", [
        [22, 838],
        [4, 798],
      ]),
      record("Toner (化粧水)", SG, "Hada Labo Gokujyun (Rohto)", "170ml", [[6, 828]]),
      record("Sunscreen (日焼け止め)", SG, "Biore UV (Kao)", "70g", [[9, 1078]]),
      record("Sunscreen (日焼け止め)", W, "Biore UV (Kao)", "70g", [[3, 1078, 998]]),
      record("Sunscreen (日焼け止め)", C, "Biore UV (Kao)", "70g", [
        [30, 1078],
        [5, 968],
      ]),
      record("Face wash (洗顔料)", SG, "Senka (Shiseido)", "120g", [[8, 328]]),
      record("Face wash (洗顔料)", C, "Senka (Shiseido)", "120g", [[2, 288]]),
      record("Face wash (洗顔料)", MK, "Senka (Shiseido)", "120g", [[11, 348]]),
    ],
  };
}
