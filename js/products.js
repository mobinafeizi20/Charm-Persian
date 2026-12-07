/* داده محصولات - بعداً با API/SQL Server جایگزین شود */
window.CATS={"bag-w": "کیف زنانه", "bag-m": "کیف مردانه و اسپرت", "office": "کیف اداری", "wallet": "کیف پول", "belt": "کمربند", "cap": "کلاه", "knife": "جا چاقویی", "keychain": "جاکلیدی"};
window.PRODUCTS=[
 {
  "id": 1,
  "name": "کیف دستی مجلسی کروکو",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 3450000,
  "desc": "کیف دستی مجلسی با چرم طبیعی طرح کروکو، دوخت دست‌ساز و قفل فلزی. مناسب مهمانی و محیط کار.",
  "rating": 4.8,
  "votes": 41,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#a31621",
    "img": "img/p/p1-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p1-1.jpg"
   },
   {
    "name": "فیروزه‌ای",
    "hex": "#6f9a9e",
    "img": "img/p/p1-2.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 2,
  "name": "کیف دوشی مردانه قفل‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2250000,
  "desc": "کیف دوشی چرم طبیعی با قفل فلزی، جیب زیپ‌دار و بند قابل تنظیم. مناسب روزمره و مسافرت.",
  "rating": 4.7,
  "votes": 63,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p2-0.jpg"
   },
   {
    "name": "سرمه‌ای",
    "hex": "#1f2f5a",
    "img": "img/p/p2-1.jpg"
   },
   {
    "name": "قرمز",
    "hex": "#b0201e",
    "img": "img/p/p2-2.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#b5602e",
    "img": "img/p/p2-3.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 10
 },
 {
  "id": 3,
  "name": "کیف دوشی فلاپ",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2100000,
  "desc": "کیف دوشی چرم گاوی با درپوش فلاپ و بند بلند، ظاهری کلاسیک و سبک.",
  "rating": 4.6,
  "votes": 37,
  "colors": [
   {
    "name": "خردلی",
    "hex": "#d9a21b",
    "img": "img/p/p3-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#8e3f1d",
    "img": "img/p/p3-1.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 0
 },
 {
  "id": 4,
  "name": "کیف دوشی قفل گرد",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1950000,
  "desc": "کیف دوشی با قفل گرد فلزی؛ چرم نرم و بادوام.",
  "rating": 4.5,
  "votes": 29,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p4-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#8a4a22",
    "img": "img/p/p4-1.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 0
 },
 {
  "id": 5,
  "name": "کیف اسپرت کروکو مشکی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2380000,
  "desc": "کیف اسپرت با طرح کروکو و درپوش پهن، بند قابل تنظیم با سگک فلزی.",
  "rating": 4.8,
  "votes": 52,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p5-0.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 },
 {
  "id": 6,
  "name": "کیف زنانه فلاپ بزرگ",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2750000,
  "desc": "کیف زنانه مشکی بزرگ با چرم گاوی و بند بلند. جادار برای وسایل روزانه.",
  "rating": 4.7,
  "votes": 34,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p6-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 15
 },
 {
  "id": 7,
  "name": "کیف اداری چرمی دو قفل",
  "cat": "office",
  "catName": "کیف اداری",
  "price": 3900000,
  "desc": "کیف اداری چرم طبیعی با دو قفل برنجی، جای لپ‌تاپ و پوشه. انتخابی رسمی و ماندگار.",
  "rating": 4.9,
  "votes": 78,
  "colors": [
   {
    "name": "سرمه‌ای تیره",
    "hex": "#1f2a44",
    "img": "img/p/p7-0.jpg"
   },
   {
    "name": "قهوه‌ای تیره",
    "hex": "#3b2418",
    "img": "img/p/p7-1.jpg"
   },
   {
    "name": "قرمز قهوه‌ای",
    "hex": "#7c2a1c",
    "img": "img/p/p7-2.jpg"
   }
  ],
  "stock": 10,
  "soon": false,
  "discount": 0
 },
 {
  "id": 8,
  "name": "کیف دانشجویی عمودی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2150000,
  "desc": "کیف دانشجویی عمودی با قفل فلزی، مناسب کلاس و محل کار.",
  "rating": 4.6,
  "votes": 26,
  "colors": [
   {
    "name": "شرابی",
    "hex": "#7a1f2b",
    "img": "img/p/p8-0.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 9,
  "name": "کیف دانشجویی قفل‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2050000,
  "desc": "کیف دانشجویی با قفل فلزی در دو رنگ مشکی و عسلی.",
  "rating": 4.5,
  "votes": 21,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p9-0.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#b5602e",
    "img": "img/p/p9-0.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 0
 },
 {
  "id": 10,
  "name": "کوله‌پشتی چرمی",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2600000,
  "desc": "کوله‌پشتی چرم طبیعی با بندهای راحت و ظاهری شیک.",
  "rating": 4.6,
  "votes": 22,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#b0301a",
    "img": "img/p/p10-0.jpg"
   },
   {
    "name": "سبز",
    "hex": "#2f5a3d",
    "img": "img/p/p10-1.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 20
 },
 {
  "id": 11,
  "name": "کیف دستی شاپینگ",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2300000,
  "desc": "کیف دستی تاتی بزرگ با چرم براق و دوخت تقویت‌شده.",
  "rating": 4.4,
  "votes": 19,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#a82020",
    "img": "img/p/p11-0.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 0
 },
 {
  "id": 12,
  "name": "کیف دوشی کروکو زرد",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2050000,
  "desc": "کیف دوشی با طرح کروکو در رنگ زرد، سبک و کاربردی.",
  "rating": 4.5,
  "votes": 17,
  "colors": [
   {
    "name": "زرد",
    "hex": "#e0b020",
    "img": "img/p/p12-0.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 },
 {
  "id": 13,
  "name": "ساک دستی چرمی",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 3100000,
  "desc": "ساک دستی چرم طبیعی با بند قابل تنظیم؛ مناسب مسافرت‌های کوتاه.",
  "rating": 4.5,
  "votes": 15,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#a21d1d",
    "img": "img/p/p13-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 0
 },
 {
  "id": 14,
  "name": "کیف دستی مشکی کلاسیک",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2480000,
  "desc": "کیف دستی مشکی با خطوط ساده و چرم نرم، مناسب هر مناسبت.",
  "rating": 4.6,
  "votes": 21,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p14-0.jpg"
   }
  ],
  "stock": 10,
  "soon": false,
  "discount": 25
 },
 {
  "id": 15,
  "name": "کیف زین‌دار دست‌دوز",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2700000,
  "desc": "کیف‌های شبه‌زینی با نقش برجسته و دوخت دست‌ساز.",
  "rating": 4.8,
  "votes": 31,
  "colors": [
   {
    "name": "شرابی",
    "hex": "#5a1b2d",
    "img": "img/p/p15-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p15-0.jpg"
   },
   {
    "name": "سبز",
    "hex": "#1f4a34",
    "img": "img/p/p15-1.jpg"
   },
   {
    "name": "زرد",
    "hex": "#d9a21b",
    "img": "img/p/p15-1.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 16,
  "name": "کیف دستی عسلی قفل‌دار",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2850000,
  "desc": "کیف دستی عسلی با چرم طبیعی و قفل فلزی.",
  "rating": 4.6,
  "votes": 18,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#c9792a",
    "img": "img/p/p16-0.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 0
 },
 {
  "id": 17,
  "name": "کیف دستی شرابی کروکو",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2650000,
  "desc": "کیف دستی کوچک با رنگ شرابی و طرح کروکو.",
  "rating": 4.5,
  "votes": 16,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p17-0.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#c9792a",
    "img": "img/p/p17-0.jpg"
   },
   {
    "name": "شرابی",
    "hex": "#5a1a22",
    "img": "img/p/p17-0.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 0
 },
 {
  "id": 18,
  "name": "کیف اسپرت سگک‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2350000,
  "desc": "کیف اسپرت قهوه‌ای با سگک فلزی و دسته‌ی چرمی.",
  "rating": 4.6,
  "votes": 20,
  "colors": [
   {
    "name": "قهوه‌ای تیره",
    "hex": "#4a3228",
    "img": "img/p/p18-0.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 30
 },
 {
  "id": 19,
  "name": "کیف دستی سبز",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2400000,
  "desc": "کیف دستی سبز با زیپ تزئینی و چرم نرم.",
  "rating": 4.5,
  "votes": 14,
  "colors": [
   {
    "name": "سبز",
    "hex": "#2f5a3d",
    "img": "img/p/p19-0.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 },
 {
  "id": 20,
  "name": "کیف جاسپرتی چرمی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1450000,
  "desc": "کیف دستی جاسپرتی با قفل فلزی؛ مناسب مدارک و وسایل کوچک.",
  "rating": 4.4,
  "votes": 23,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p20-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 0
 },
 {
  "id": 21,
  "name": "کیف پول کروکو",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 780000,
  "desc": "کیف پول چرم گاوی با طرح کروکو و جای کارت متعدد.",
  "rating": 4.5,
  "votes": 44,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#7b3a1c",
    "img": "img/p/p21-0.jpg"
   }
  ],
  "stock": 10,
  "soon": false,
  "discount": 0
 },
 {
  "id": 22,
  "name": "کیف پول گل‌برجسته هخامنشی",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 950000,
  "desc": "کیف پول با نقش برجسته دست‌کار الهام‌گرفته از هنر ایران باستان.",
  "rating": 4.9,
  "votes": 58,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#b46a2b",
    "img": "img/p/p22-0.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 12
 },
 {
  "id": 23,
  "name": "کمربند چرمی مردانه",
  "cat": "belt",
  "catName": "کمربند",
  "price": 520000,
  "desc": "کمربند چرم طبیعی با سگک نیکلی و دوخت لبه‌دوزی‌شده.",
  "rating": 4.7,
  "votes": 66,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p23-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#4a2c1a",
    "img": "img/p/p23-0.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 0
 },
 {
  "id": 24,
  "name": "کلاه کپ چرمی",
  "cat": "cap",
  "catName": "کلاه",
  "price": 480000,
  "desc": "کلاه کپ از چرم طبیعی نرم، قابل تنظیم و بسیار سبک.",
  "rating": 4.6,
  "votes": 25,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p24-0.jpg"
   },
   {
    "name": "آبی",
    "hex": "#1f3f8a",
    "img": "img/p/p24-0.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 0
 },
 {
  "id": 25,
  "name": "جا چاقویی چرمی",
  "cat": "knife",
  "catName": "جا چاقویی",
  "price": 430000,
  "desc": "غلاف چرمی دست‌دوز با پرچ فلزی برای چاقو و کارد.",
  "rating": 4.6,
  "votes": 18,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#8b4a1f",
    "img": "img/p/p25-0.jpg"
   },
   {
    "name": "شرابی",
    "hex": "#5a1b2d",
    "img": "img/p/p25-0.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 0
 },
 {
  "id": 26,
  "name": "جاکلیدی چرمی مستطیلی",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 160000,
  "desc": "جاکلیدی چرم طبیعی با لبه‌دوزی دست‌ساز و حلقه فلزی؛ در چند رنگ.",
  "rating": 4.7,
  "votes": 38,
  "colors": [
   {
    "name": "شرابی",
    "hex": "#6b1a2a",
    "img": "img/p/p26-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#7a4a22",
    "img": "img/p/p26-0.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#c9792a",
    "img": "img/p/p26-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p26-0.jpg"
   },
   {
    "name": "سرمه‌ای",
    "hex": "#1f2f5a",
    "img": "img/p/p26-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 18
 },
 {
  "id": 27,
  "name": "جاکلیدی چرمی قطره‌ای",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 180000,
  "desc": "جاکلیدی چرم گاوی به شکل قطره با حلقه‌ی مقاوم.",
  "rating": 4.6,
  "votes": 27,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p27-0.jpg"
   },
   {
    "name": "قرمز",
    "hex": "#b3122a",
    "img": "img/p/p27-0.jpg"
   }
  ],
  "stock": 8,
  "soon": true,
  "discount": 0
 },
 {
  "id": 28,
  "name": "جاکلیدی چرم دست‌دوز",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 210000,
  "desc": "جاکلیدی بیضی با دوخت دست‌ساز و قلاب فلزی.",
  "rating": 4.8,
  "votes": 31,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#5a3320",
    "img": "img/p/p28-0.jpg"
   }
  ],
  "stock": 9,
  "soon": false,
  "discount": 0
 },
 {
  "id": 29,
  "name": "جاکلیدی چرم عسلی",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 150000,
  "desc": "جاکلیدی عسلی با دوخت ساده و ظاهری کلاسیک.",
  "rating": 4.5,
  "votes": 19,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#b5702f",
    "img": "img/p/p29-0.jpg"
   }
  ],
  "stock": 10,
  "soon": false,
  "discount": 0
 },
 {
  "id": 30,
  "name": "جاکلیدی چرمی منگوله‌دار",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 240000,
  "desc": "جاکلیدی چرمی با منگوله و قلاب فلزی، مناسب هدیه.",
  "rating": 4.7,
  "votes": 22,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p30-0.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 31,
  "name": "کاور و جاکلیدی ریموت ماشین",
  "cat": "keychain",
  "catName": "جاکلیدی",
  "price": 260000,
  "desc": "کاور چرمی ریموت ماشین در رنگ‌های متنوع.",
  "rating": 4.6,
  "votes": 17,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#b3122a",
    "img": "img/p/p31-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p31-0.jpg"
   },
   {
    "name": "سرمه‌ای",
    "hex": "#1f2f5a",
    "img": "img/p/p31-0.jpg"
   },
   {
    "name": "سبز",
    "hex": "#1f4a34",
    "img": "img/p/p31-0.jpg"
   }
  ],
  "stock": 12,
  "soon": true,
  "discount": 0
 },
 {
  "id": 32,
  "name": "کیف کمری چرمی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1850000,
  "desc": "کیف کمری چرم طبیعی با چند جیب زیپ‌دار و کمربند قابل تنظیم.",
  "rating": 4.6,
  "votes": 24,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p32-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#5a2f1d",
    "img": "img/p/p32-1.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#b5702f",
    "img": "img/p/p32-2.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 22
 },
 {
  "id": 33,
  "name": "کیف دوشی عمودی عسلی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2300000,
  "desc": "کیف دوشی عمودی چرم عسلی با زیپ جلو و دسته‌ی بالا.",
  "rating": 4.7,
  "votes": 29,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#c07a2a",
    "img": "img/p/p33-0.jpg"
   },
   {
    "name": "عسلی طرح‌دار",
    "hex": "#b5702f",
    "img": "img/p/p33-1.jpg"
   }
  ],
  "stock": 14,
  "soon": true,
  "discount": 0
 },
 {
  "id": 34,
  "name": "کیف دوشی کروکو مشکی قفل‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2650000,
  "desc": "کیف دوشی مشکی با طرح کروکو، قفل فلزی و زیپ تزئینی.",
  "rating": 4.8,
  "votes": 35,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p34-0.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 },
 {
  "id": 35,
  "name": "کیف دوشی قرمز قفل‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2450000,
  "desc": "کیف دوشی قرمز با جیب جلو و قفل فلزی.",
  "rating": 4.5,
  "votes": 18,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#a31621",
    "img": "img/p/p35-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 0
 },
 {
  "id": 36,
  "name": "کیف دوشی دسته‌دار قفل‌دار",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 2500000,
  "desc": "کیف دوشی چرم با دسته، قفل فلزی و دوخت محکم.",
  "rating": 4.7,
  "votes": 26,
  "colors": [
   {
    "name": "قهوه‌ای تیره",
    "hex": "#3a2318",
    "img": "img/p/p36-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p36-1.jpg"
   }
  ],
  "stock": 8,
  "soon": false,
  "discount": 0
 },
 {
  "id": 37,
  "name": "کیف دوشی کوچک مردانه",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1650000,
  "desc": "کیف دوشی کوچک و سبک برای وسایل روزانه.",
  "rating": 4.4,
  "votes": 21,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p37-0.jpg"
   },
   {
    "name": "قهوه‌ای خاکستری",
    "hex": "#5a4a40",
    "img": "img/p/p37-1.jpg"
   }
  ],
  "stock": 9,
  "soon": false,
  "discount": 10
 },
 {
  "id": 38,
  "name": "کیف موبایلی چرمی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1250000,
  "desc": "کیف کوچک موبایل و مدارک با بند دوشی بلند.",
  "rating": 4.5,
  "votes": 33,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#a3522a",
    "img": "img/p/p38-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p38-1.jpg"
   },
   {
    "name": "قرمز قهوه‌ای",
    "hex": "#7a2a1a",
    "img": "img/p/p38-2.jpg"
   },
   {
    "name": "قهوه‌ای تیره",
    "hex": "#3a2318",
    "img": "img/p/p38-3.jpg"
   }
  ],
  "stock": 10,
  "soon": true,
  "discount": 0
 },
 {
  "id": 39,
  "name": "کیف دوشی زنانه قرمز",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2400000,
  "desc": "کیف دوشی زنانه با درپوش فلاپ و بند قابل تنظیم.",
  "rating": 4.6,
  "votes": 23,
  "colors": [
   {
    "name": "قرمز",
    "hex": "#c0281e",
    "img": "img/p/p39-0.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 40,
  "name": "کیف نیم‌دایره زنانه",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2100000,
  "desc": "کیف دوشی نیم‌دایره با خطوط ساده و شیک.",
  "rating": 4.6,
  "votes": 20,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#c88a54",
    "img": "img/p/p40-0.jpg"
   }
  ],
  "stock": 12,
  "soon": true,
  "discount": 0
 },
 {
  "id": 41,
  "name": "کیف زنانه سدلی",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2300000,
  "desc": "کیف سدلی چرم قهوه‌ای با قفل سگکی.",
  "rating": 4.7,
  "votes": 25,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#8a4a22",
    "img": "img/p/p41-0.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 0
 },
 {
  "id": 42,
  "name": "کیف دستی تاتی مشکی",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2750000,
  "desc": "کیف دستی تاتی مشکی با دسته‌های بلند و فضای زیاد.",
  "rating": 4.6,
  "votes": 28,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p42-0.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 0
 },
 {
  "id": 43,
  "name": "کیف دستی چرم قهوه‌ای",
  "cat": "bag-w",
  "catName": "کیف زنانه",
  "price": 2600000,
  "desc": "کیف دستی دو‌دسته با چرم نرم و دوخت تقویت‌شده.",
  "rating": 4.5,
  "votes": 16,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#5a3a2a",
    "img": "img/p/p43-0.jpg"
   },
   {
    "name": "عسلی قرمز",
    "hex": "#b8501e",
    "img": "img/p/p43-1.jpg"
   }
  ],
  "stock": 15,
  "soon": true,
  "discount": 0
 },
 {
  "id": 44,
  "name": "کیف اداری اسلیم",
  "cat": "office",
  "catName": "کیف اداری",
  "price": 3300000,
  "desc": "کیف اداری باریک و رسمی با جای لپ‌تاپ.",
  "rating": 4.7,
  "votes": 32,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p44-0.jpg"
   },
   {
    "name": "سرمه‌ای",
    "hex": "#1f2f5a",
    "img": "img/p/p44-1.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 15
 },
 {
  "id": 45,
  "name": "کیف اداری دوشی لپ‌تاپ",
  "cat": "office",
  "catName": "کیف اداری",
  "price": 3600000,
  "desc": "کیف اداری با بند دوشی و جیب‌های متعدد.",
  "rating": 4.8,
  "votes": 41,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p45-0.jpg"
   },
   {
    "name": "شرابی تیره",
    "hex": "#3b1a22",
    "img": "img/p/p45-1.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p45-2.jpg"
   }
  ],
  "stock": 8,
  "soon": false,
  "discount": 0
 },
 {
  "id": 46,
  "name": "کیف اداری دو قفل کلاسیک",
  "cat": "office",
  "catName": "کیف اداری",
  "price": 4100000,
  "desc": "کیف اداری گاوی با دو قفل فلزی و بند دوشی.",
  "rating": 4.9,
  "votes": 60,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#8a4a22",
    "img": "img/p/p46-0.jpg"
   },
   {
    "name": "قرمز قهوه‌ای",
    "hex": "#7c2a1c",
    "img": "img/p/p46-1.jpg"
   },
   {
    "name": "شکلاتی",
    "hex": "#3a2318",
    "img": "img/p/p46-2.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p46-3.jpg"
   },
   {
    "name": "مشکی قفل‌دار",
    "hex": "#1a1a1a",
    "img": "img/p/p46-4.jpg"
   }
  ],
  "stock": 9,
  "soon": false,
  "discount": 0
 },
 {
  "id": 47,
  "name": "کیف اداری قفل‌دار کوچک",
  "cat": "office",
  "catName": "کیف اداری",
  "price": 3200000,
  "desc": "کیف اداری کوچک با قفل و دسته‌ی محکم.",
  "rating": 4.6,
  "votes": 19,
  "colors": [
   {
    "name": "عسلی",
    "hex": "#a0522d",
    "img": "img/p/p47-0.jpg"
   },
   {
    "name": "قهوه‌ای تیره",
    "hex": "#3a2318",
    "img": "img/p/p47-1.jpg"
   }
  ],
  "stock": 10,
  "soon": true,
  "discount": 0
 },
 {
  "id": 48,
  "name": "ساک مسافرتی چرم",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 4200000,
  "desc": "ساک مسافرتی چرم با زیپ مقاوم و بند دوشی.",
  "rating": 4.8,
  "votes": 37,
  "colors": [
   {
    "name": "مشکی کروکو",
    "hex": "#111",
    "img": "img/p/p48-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#1a1a1a",
    "img": "img/p/p48-1.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#b5602e",
    "img": "img/p/p48-2.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 49,
  "name": "کیف لوازم شخصی چرمی",
  "cat": "bag-m",
  "catName": "کیف مردانه و اسپرت",
  "price": 1550000,
  "desc": "کیف لوازم شخصی و بهداشتی با زیپ دور و دسته.",
  "rating": 4.5,
  "votes": 14,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p49-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#4a2f22",
    "img": "img/p/p49-1.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 20
 },
 {
  "id": 50,
  "name": "کیف پول مردانه ساده",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 650000,
  "desc": "کیف پول چرم طبیعی با جای کارت و اسکناس.",
  "rating": 4.6,
  "votes": 45,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p50-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#6b4a2a",
    "img": "img/p/p50-1.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#b5702f",
    "img": "img/p/p50-1.jpg"
   }
  ],
  "stock": 13,
  "soon": true,
  "discount": 0
 },
 {
  "id": 51,
  "name": "کیف کارت چرم کروکو",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 420000,
  "desc": "کیف کارت و مدارک چرم با طرح کروکو.",
  "rating": 4.5,
  "votes": 22,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p51-0.jpg"
   }
  ],
  "stock": 14,
  "soon": false,
  "discount": 0
 },
 {
  "id": 52,
  "name": "کیف پول دستی",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 980000,
  "desc": "کیف پول بلند با بند مچی و قفل فلزی.",
  "rating": 4.6,
  "votes": 26,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p52-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p52-1.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 },
 {
  "id": 53,
  "name": "کیف پول بلند کروکو",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 1050000,
  "desc": "کیف پول بلند با طرح کروکو و قفل چرمی.",
  "rating": 4.7,
  "votes": 34,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p53-0.jpg"
   },
   {
    "name": "شرابی",
    "hex": "#6e1d26",
    "img": "img/p/p53-0.jpg"
   }
  ],
  "stock": 16,
  "soon": false,
  "discount": 0
 },
 {
  "id": 54,
  "name": "کیف پول زنانه زیپ‌دار",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 720000,
  "desc": "کیف پول زنانه با زیپ و بند مچی در رنگ‌های متنوع.",
  "rating": 4.5,
  "votes": 18,
  "colors": [
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p54-0.jpg"
   },
   {
    "name": "سبز یشمی",
    "hex": "#1a4a3a",
    "img": "img/p/p54-0.jpg"
   },
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p54-0.jpg"
   },
   {
    "name": "قرمز",
    "hex": "#8b1a1a",
    "img": "img/p/p54-0.jpg"
   }
  ],
  "stock": 8,
  "soon": false,
  "discount": 25
 },
 {
  "id": 55,
  "name": "کیف پول شرابی تاشو",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 590000,
  "desc": "کیف پول شرابی با چرم براق و دوخت تمیز.",
  "rating": 4.4,
  "votes": 15,
  "colors": [
   {
    "name": "شرابی",
    "hex": "#7a1020",
    "img": "img/p/p55-0.jpg"
   }
  ],
  "stock": 9,
  "soon": false,
  "discount": 0
 },
 {
  "id": 56,
  "name": "کیف پول قهوه‌ای بلند",
  "cat": "wallet",
  "catName": "کیف پول",
  "price": 760000,
  "desc": "کیف پول بلند قهوه‌ای تیره با ظاهر ساده و رسمی.",
  "rating": 4.5,
  "votes": 20,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#4a2f22",
    "img": "img/p/p56-0.jpg"
   }
  ],
  "stock": 10,
  "soon": true,
  "discount": 0
 },
 {
  "id": 57,
  "name": "کمربند چرمی سگک نیکلی",
  "cat": "belt",
  "catName": "کمربند",
  "price": 560000,
  "desc": "کمربند چرم طبیعی با سگک نیکلی در چند رنگ.",
  "rating": 4.7,
  "votes": 52,
  "colors": [
   {
    "name": "قهوه‌ای تیره",
    "hex": "#3a2318",
    "img": "img/p/p57-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p57-0.jpg"
   },
   {
    "name": "عسلی",
    "hex": "#c47a40",
    "img": "img/p/p57-0.jpg"
   },
   {
    "name": "قهوه‌ای طرح‌دار",
    "hex": "#7a3a1e",
    "img": "img/p/p57-1.jpg"
   }
  ],
  "stock": 11,
  "soon": false,
  "discount": 0
 },
 {
  "id": 58,
  "name": "ست هدیه کمربند و کیف پول",
  "cat": "belt",
  "catName": "کمربند",
  "price": 1650000,
  "desc": "ست هدیه شامل کمربند و کیف پول چرم طبیعی.",
  "rating": 4.8,
  "votes": 44,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#6b3a20",
    "img": "img/p/p58-0.jpg"
   },
   {
    "name": "قهوه‌ای تیره",
    "hex": "#4a2f22",
    "img": "img/p/p58-1.jpg"
   },
   {
    "name": "قرمز قهوه‌ای",
    "hex": "#7a3a1e",
    "img": "img/p/p58-2.jpg"
   },
   {
    "name": "آبی کروکو",
    "hex": "#1f2f5a",
    "img": "img/p/p58-3.jpg"
   }
  ],
  "stock": 12,
  "soon": false,
  "discount": 0
 },
 {
  "id": 59,
  "name": "ست هدیه ویژه",
  "cat": "belt",
  "catName": "کمربند",
  "price": 2250000,
  "desc": "ست هدیه شامل کیف پول، کمربند و جاکلیدی چرم.",
  "rating": 4.9,
  "votes": 29,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#7a4a2a",
    "img": "img/p/p59-0.jpg"
   }
  ],
  "stock": 13,
  "soon": false,
  "discount": 30
 },
 {
  "id": 60,
  "name": "کلاه کپ چرمی قهوه‌ای",
  "cat": "cap",
  "catName": "کلاه",
  "price": 520000,
  "desc": "کلاه کپ چرم نرم و سبک، قابل تنظیم.",
  "rating": 4.6,
  "votes": 23,
  "colors": [
   {
    "name": "قهوه‌ای",
    "hex": "#7a3a1e",
    "img": "img/p/p60-0.jpg"
   },
   {
    "name": "مشکی",
    "hex": "#111",
    "img": "img/p/p60-1.jpg"
   }
  ],
  "stock": 14,
  "soon": true,
  "discount": 0
 },
 {
  "id": 61,
  "name": "کلاه لئونی چرمی",
  "cat": "cap",
  "catName": "کلاه",
  "price": 580000,
  "desc": "کلاه لئونی چرم طبیعی با ظاهر کلاسیک.",
  "rating": 4.5,
  "votes": 13,
  "colors": [
   {
    "name": "قهوه‌ای تیره",
    "hex": "#4a2a1e",
    "img": "img/p/p61-0.jpg"
   }
  ],
  "stock": 15,
  "soon": false,
  "discount": 0
 }
];