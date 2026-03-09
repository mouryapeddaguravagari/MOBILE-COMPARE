// ─────────────────────────────────────────────
//  MOBIVERSE – Phone Database (50 phones)
// ─────────────────────────────────────────────

const PHONES = [
  // ── SAMSUNG ──
  {
    id: 1, brand: "Samsung", name: "Galaxy S25 Ultra", emoji: "📱",
    price: 134999, ram: 12, rom: 256, battery: 5000, display: 6.9, is5G: true,
    processor: "Snapdragon 8 Elite", camera: "200MP + 50MP + 10MP + 12MP",
    os: "Android 15", rating: 4.8, isNew: true,
    features: ["AI Photo Enhancement", "S-Pen Included", "Titanium Frame", "45W Fast Charge", "IP68", "Wi-Fi 7"],
    color: "#1a3a5c"
  },
  {
    id: 2, brand: "Samsung", name: "Galaxy S25+", emoji: "📱",
    price: 99999, ram: 12, rom: 256, battery: 4900, display: 6.7, is5G: true,
    processor: "Snapdragon 8 Elite", camera: "50MP + 12MP + 10MP",
    os: "Android 15", rating: 4.7, isNew: true,
    features: ["Galaxy AI", "Corning Gorilla Armor", "45W Charging", "IP68", "Wi-Fi 7"],
    color: "#1a2a4c"
  },
  {
    id: 3, brand: "Samsung", name: "Galaxy A55 5G", emoji: "📱",
    price: 38999, ram: 8, rom: 128, battery: 5000, display: 6.6, is5G: true,
    processor: "Exynos 1480", camera: "50MP + 12MP + 5MP",
    os: "Android 14", rating: 4.4, isNew: false,
    features: ["120Hz Super AMOLED", "IP67", "Dual SIM", "Gorilla Glass Victus+"],
    color: "#1a3040"
  },
  {
    id: 4, brand: "Samsung", name: "Galaxy M55 5G", emoji: "📱",
    price: 24999, ram: 8, rom: 128, battery: 6000, display: 6.7, is5G: true,
    processor: "Snapdragon 7 Gen 1", camera: "50MP + 8MP + 2MP",
    os: "Android 14", rating: 4.2, isNew: false,
    features: ["6000mAh Mega Battery", "120Hz AMOLED", "45W Fast Charge"],
    color: "#0f2030"
  },
  {
    id: 5, brand: "Samsung", name: "Galaxy Z Fold 6", emoji: "📱",
    price: 164999, ram: 12, rom: 512, battery: 4400, display: 7.6, is5G: true,
    processor: "Snapdragon 8 Gen 3", camera: "50MP + 12MP + 10MP",
    os: "Android 14", rating: 4.6, isNew: false,
    features: ["Foldable Display", "Galaxy AI", "Titanium", "IPX8", "S-Pen Support"],
    color: "#1a3050"
  },

  // ── APPLE ──
  {
    id: 6, brand: "Apple", name: "iPhone 16 Pro Max", emoji: "📱",
    price: 144900, ram: 8, rom: 256, battery: 4685, display: 6.9, is5G: true,
    processor: "A18 Pro", camera: "48MP + 12MP + 12MP",
    os: "iOS 18", rating: 4.9, isNew: true,
    features: ["Camera Control Button", "ProMotion 120Hz", "Action Button", "Ceramic Shield", "USB-C 3.2"],
    color: "#1a1a2e"
  },
  {
    id: 7, brand: "Apple", name: "iPhone 16 Pro", emoji: "📱",
    price: 119900, ram: 8, rom: 128, battery: 3582, display: 6.3, is5G: true,
    processor: "A18 Pro", camera: "48MP + 12MP + 12MP",
    os: "iOS 18", rating: 4.8, isNew: true,
    features: ["ProMotion 120Hz", "Camera Control", "Action Button", "Ceramic Shield"],
    color: "#1a1030"
  },
  {
    id: 8, brand: "Apple", name: "iPhone 16", emoji: "📱",
    price: 79900, ram: 8, rom: 128, battery: 3561, display: 6.1, is5G: true,
    processor: "A18", camera: "48MP + 12MP",
    os: "iOS 18", rating: 4.7, isNew: true,
    features: ["Camera Control", "Action Button", "Dynamic Island", "USB-C"],
    color: "#151525"
  },
  {
    id: 9, brand: "Apple", name: "iPhone 15", emoji: "📱",
    price: 69900, ram: 6, rom: 128, battery: 3349, display: 6.1, is5G: true,
    processor: "A16 Bionic", camera: "48MP + 12MP",
    os: "iOS 17", rating: 4.6, isNew: false,
    features: ["Dynamic Island", "USB-C", "48MP Main Camera"],
    color: "#101020"
  },
  {
    id: 10, brand: "Apple", name: "iPhone 15 Plus", emoji: "📱",
    price: 79900, ram: 6, rom: 128, battery: 4383, display: 6.7, is5G: true,
    processor: "A16 Bionic", camera: "48MP + 12MP",
    os: "iOS 17", rating: 4.6, isNew: false,
    features: ["Dynamic Island", "USB-C", "26-hr Battery Life"],
    color: "#0a1020"
  },

  // ── ONEPLUS ──
  {
    id: 11, brand: "OnePlus", name: "OnePlus 13", emoji: "📱",
    price: 69999, ram: 16, rom: 512, battery: 6000, display: 6.82, is5G: true,
    processor: "Snapdragon 8 Elite", camera: "50MP + 50MP + 50MP",
    os: "OxygenOS 15", rating: 4.7, isNew: true,
    features: ["Hasselblad Camera", "100W SuperVOOC", "IP65", "LTPO 4.0 AMOLED", "Wi-Fi 7"],
    color: "#1a0a10"
  },
  {
    id: 12, brand: "OnePlus", name: "OnePlus 12R", emoji: "📱",
    price: 39999, ram: 8, rom: 128, battery: 5500, display: 6.78, is5G: true,
    processor: "Snapdragon 8 Gen 2", camera: "50MP + 8MP + 2MP",
    os: "OxygenOS 14", rating: 4.5, isNew: false,
    features: ["80W SUPERVOOC", "120Hz AMOLED", "CrystalShield Armor"],
    color: "#150a08"
  },
  {
    id: 13, brand: "OnePlus", name: "OnePlus Nord CE 4", emoji: "📱",
    price: 24999, ram: 8, rom: 256, battery: 5500, display: 6.67, is5G: true,
    processor: "Snapdragon 7 Gen 3", camera: "50MP + 8MP",
    os: "OxygenOS 14", rating: 4.3, isNew: false,
    features: ["100W SUPERVOOC", "AMOLED Display", "OIS"],
    color: "#0a1015"
  },
  {
    id: 14, brand: "OnePlus", name: "OnePlus Open", emoji: "📱",
    price: 139999, ram: 16, rom: 512, battery: 4805, display: 7.82, is5G: true,
    processor: "Snapdragon 8 Gen 2", camera: "48MP + 48MP + 64MP",
    os: "OxygenOS 14", rating: 4.5, isNew: false,
    features: ["Foldable Flagship", "Hasselblad Optics", "Alert Slider", "IP54"],
    color: "#1a0a1a"
  },

  // ── XIAOMI ──
  {
    id: 15, brand: "Xiaomi", name: "Xiaomi 14 Ultra", emoji: "📱",
    price: 99999, ram: 16, rom: 512, battery: 5000, display: 6.73, is5G: true,
    processor: "Snapdragon 8 Gen 3", camera: "50MP + 50MP + 50MP + 50MP",
    os: "HyperOS", rating: 4.8, isNew: true,
    features: ["Leica Optics", "90W HyperCharge", "IP68", "2K AMOLED", "Wi-Fi 7"],
    color: "#0a1a30"
  },
  {
    id: 16, brand: "Xiaomi", name: "Redmi Note 13 Pro+ 5G", emoji: "📱",
    price: 29999, ram: 8, rom: 256, battery: 5000, display: 6.67, is5G: true,
    processor: "Dimensity 7200 Ultra", camera: "200MP + 8MP + 2MP",
    os: "MIUI 14", rating: 4.4, isNew: false,
    features: ["200MP Camera", "120W Fast Charge", "IP68", "Curved AMOLED"],
    color: "#0a1520"
  },
  {
    id: 17, brand: "Xiaomi", name: "Redmi 13C 5G", emoji: "📱",
    price: 10999, ram: 6, rom: 128, battery: 5000, display: 6.74, is5G: true,
    processor: "Dimensity 6100+", camera: "50MP + 2MP",
    os: "MIUI 14", rating: 4.0, isNew: false,
    features: ["5G Under 11K", "90Hz Display", "Side Fingerprint"],
    color: "#080f18"
  },
  {
    id: 18, brand: "Xiaomi", name: "Poco X6 Pro 5G", emoji: "📱",
    price: 26999, ram: 12, rom: 256, battery: 5000, display: 6.67, is5G: true,
    processor: "Dimensity 8300 Ultra", camera: "64MP + 8MP + 2MP",
    os: "HyperOS", rating: 4.5, isNew: false,
    features: ["67W Fast Charge", "LiquidCool 3.0", "Gold-class Performance"],
    color: "#0d1020"
  },
  {
    id: 19, brand: "Xiaomi", name: "Poco M6 Pro 4G", emoji: "📱",
    price: 14999, ram: 8, rom: 256, battery: 5000, display: 6.67, is5G: false,
    processor: "Helio G99 Ultra", camera: "64MP + 8MP + 2MP",
    os: "HyperOS", rating: 4.2, isNew: false,
    features: ["67W Turbocharge", "AMOLED 120Hz", "Budget Champion"],
    color: "#0a0d18"
  },

  // ── GOOGLE ──
  {
    id: 20, brand: "Google", name: "Pixel 9 Pro XL", emoji: "📱",
    price: 109999, ram: 16, rom: 256, battery: 5060, display: 6.8, is5G: true,
    processor: "Google Tensor G4", camera: "50MP + 48MP + 48MP",
    os: "Android 15", rating: 4.7, isNew: true,
    features: ["Google AI", "Magic Eraser", "7yr OS Updates", "Screenshot Summary", "IP68"],
    color: "#0a1a10"
  },
  {
    id: 21, brand: "Google", name: "Pixel 9 Pro", emoji: "📱",
    price: 89999, ram: 16, rom: 128, battery: 4700, display: 6.3, is5G: true,
    processor: "Google Tensor G4", camera: "50MP + 48MP + 48MP",
    os: "Android 15", rating: 4.7, isNew: true,
    features: ["Google AI Features", "Call Screen", "Magic Eraser", "IP68"],
    color: "#081510"
  },
  {
    id: 22, brand: "Google", name: "Pixel 9", emoji: "📱",
    price: 74999, ram: 12, rom: 128, battery: 4700, display: 6.3, is5G: true,
    processor: "Google Tensor G4", camera: "50MP + 10.5MP",
    os: "Android 15", rating: 4.6, isNew: true,
    features: ["Google AI Camera", "7yr Updates", "Fast Charging", "IP68"],
    color: "#081018"
  },
  {
    id: 23, brand: "Google", name: "Pixel 8a", emoji: "📱",
    price: 52999, ram: 8, rom: 128, battery: 4492, display: 6.1, is5G: true,
    processor: "Google Tensor G3", camera: "64MP + 13MP",
    os: "Android 14", rating: 4.5, isNew: false,
    features: ["OLED 120Hz", "AI Photo", "7yr Updates", "IP67", "Night Sight"],
    color: "#060e14"
  },

  // ── MOTOROLA ──
  {
    id: 24, brand: "Motorola", name: "Edge 50 Ultra", emoji: "📱",
    price: 59999, ram: 12, rom: 256, battery: 4500, display: 6.7, is5G: true,
    processor: "Snapdragon 8s Gen 3", camera: "50MP + 50MP + 64MP",
    os: "Android 14", rating: 4.5, isNew: false,
    features: ["125W TurboPower", "pOLED Curved", "IP68", "vegan leather"],
    color: "#152010"
  },
  {
    id: 25, brand: "Motorola", name: "Edge 50 Pro", emoji: "📱",
    price: 31999, ram: 12, rom: 256, battery: 4500, display: 6.7, is5G: true,
    processor: "Snapdragon 7s Gen 2", camera: "50MP + 13MP + 10MP",
    os: "Android 14", rating: 4.3, isNew: false,
    features: ["125W TurboPower", "pOLED 144Hz", "IP68"],
    color: "#101a0c"
  },
  {
    id: 26, brand: "Motorola", name: "Moto G85 5G", emoji: "📱",
    price: 17999, ram: 8, rom: 128, battery: 5000, display: 6.67, is5G: true,
    processor: "Snapdragon 6s Gen 3", camera: "50MP + 8MP",
    os: "Android 14", rating: 4.2, isNew: false,
    features: ["AMOLED 120Hz", "Curved Display", "Stereo Speakers"],
    color: "#0c1208"
  },
  {
    id: 27, brand: "Motorola", name: "Moto G64 5G", emoji: "📱",
    price: 14999, ram: 8, rom: 128, battery: 6000, display: 6.5, is5G: true,
    processor: "Dimensity 7025", camera: "50MP + 2MP",
    os: "Android 14", rating: 4.1, isNew: false,
    features: ["6000mAh Battery", "IP52", "pOLED 120Hz"],
    color: "#080e06"
  },

  // ── REALME ──
  {
    id: 28, brand: "Realme", name: "GT 6 5G", emoji: "📱",
    price: 47999, ram: 16, rom: 512, battery: 5500, display: 6.78, is5G: true,
    processor: "Snapdragon 8s Gen 3", camera: "50MP + 8MP + 2MP",
    os: "Realme UI 5.0", rating: 4.4, isNew: true,
    features: ["120W SUPERVOOC", "Long Exposure", "Dual Chip Architecture", "AI Portrait"],
    color: "#1a0510"
  },
  {
    id: 29, brand: "Realme", name: "Narzo 70 Pro 5G", emoji: "📱",
    price: 19999, ram: 8, rom: 128, battery: 5000, display: 6.67, is5G: true,
    processor: "Dimensity 7050", camera: "50MP + 2MP",
    os: "Realme UI 5.0", rating: 4.1, isNew: false,
    features: ["67W SUPERVOOC", "AMOLED", "5G Mid-range"],
    color: "#120310"
  },
  {
    id: 30, brand: "Realme", name: "12 Pro+ 5G", emoji: "📱",
    price: 27999, ram: 12, rom: 256, battery: 5000, display: 6.7, is5G: true,
    processor: "Snapdragon 7s Gen 2", camera: "50MP + 64MP + 8MP",
    os: "Realme UI 5.0", rating: 4.3, isNew: false,
    features: ["Periscope Zoom", "67W Charging", "Curved Display"],
    color: "#0e0218"
  },

  // ── VIVO ──
  {
    id: 31, brand: "Vivo", name: "X100 Ultra", emoji: "📱",
    price: 89999, ram: 16, rom: 512, battery: 5500, display: 6.82, is5G: true,
    processor: "Snapdragon 8 Gen 3", camera: "50MP + 50MP + 200MP",
    os: "FunTouch 14", rating: 4.7, isNew: true,
    features: ["ZEISS Optics", "100W FlashCharge", "IP68", "Submarine Camera Test"],
    color: "#0a1520"
  },
  {
    id: 32, brand: "Vivo", name: "V30 Pro 5G", emoji: "📱",
    price: 37999, ram: 12, rom: 256, battery: 5000, display: 6.78, is5G: true,
    processor: "Snapdragon 7 Gen 3", camera: "50MP + 50MP + 8MP",
    os: "FunTouch 14", rating: 4.4, isNew: false,
    features: ["ZEISS Portrait", "80W FlashCharge", "AMOLED Curved"],
    color: "#080f1a"
  },
  {
    id: 33, brand: "Vivo", name: "T3 Pro 5G", emoji: "📱",
    price: 22999, ram: 8, rom: 128, battery: 5500, display: 6.67, is5G: true,
    processor: "Snapdragon 7 Gen 3", camera: "50MP + 8MP + 2MP",
    os: "FunTouch 14", rating: 4.2, isNew: false,
    features: ["80W FlashCharge", "AMOLED", "12GB RAM Expansion"],
    color: "#050a14"
  },
  {
    id: 34, brand: "Vivo", name: "Y300 5G", emoji: "📱",
    price: 17999, ram: 8, rom: 128, battery: 5000, display: 6.67, is5G: true,
    processor: "Snapdragon 695", camera: "50MP + 2MP",
    os: "FunTouch 14", rating: 4.0, isNew: false,
    features: ["5G Budget", "AMOLED 60Hz", "Compact Design"],
    color: "#040810"
  },

  // ── OPPO ──
  {
    id: 35, brand: "OPPO", name: "Find X8 Pro", emoji: "📱",
    price: 99999, ram: 16, rom: 512, battery: 5910, display: 6.78, is5G: true,
    processor: "Dimensity 9400", camera: "50MP + 50MP + 50MP",
    os: "ColorOS 15", rating: 4.7, isNew: true,
    features: ["Hasselblad Pro Camera", "100W Flash Charge", "IP68", "4K Video"],
    color: "#0a1820"
  },
  {
    id: 36, brand: "OPPO", name: "Reno 12 Pro 5G", emoji: "📱",
    price: 35997, ram: 12, rom: 256, battery: 5000, display: 6.7, is5G: true,
    processor: "Dimensity 7300 Energy", camera: "50MP + 8MP + 2MP",
    os: "ColorOS 14", rating: 4.3, isNew: false,
    features: ["AI Eraser 2.0", "80W SUPERVOOC", "Glow Design"],
    color: "#081018"
  },
  {
    id: 37, brand: "OPPO", name: "A79 5G", emoji: "📱",
    price: 18999, ram: 8, rom: 128, battery: 5000, display: 6.72, is5G: true,
    processor: "Dimensity 6020", camera: "50MP + 2MP",
    os: "ColorOS 14", rating: 4.0, isNew: false,
    features: ["5G Entry Level", "33W Charging", "90Hz Display"],
    color: "#050d14"
  },

  // ── NOTHING ──
  {
    id: 38, brand: "Nothing", name: "Phone (2a) Plus", emoji: "📱",
    price: 24999, ram: 12, rom: 256, battery: 5000, display: 6.7, is5G: true,
    processor: "Dimensity 7350 Pro", camera: "50MP + 50MP",
    os: "Nothing OS 3.0", rating: 4.4, isNew: true,
    features: ["Glyph Interface", "50W Fast Charge", "Translucent Design", "Essential Space"],
    color: "#0d0d0d"
  },
  {
    id: 39, brand: "Nothing", name: "Phone (2)", emoji: "📱",
    price: 34999, ram: 12, rom: 256, battery: 4700, display: 6.7, is5G: true,
    processor: "Snapdragon 8+ Gen 1", camera: "50MP + 50MP",
    os: "Nothing OS 2.5", rating: 4.5, isNew: false,
    features: ["Glyph Interface V2", "45W Fast Charge", "LTPO OLED"],
    color: "#0a0a0a"
  },
  {
    id: 40, brand: "Nothing", name: "CMF Phone 1", emoji: "📱",
    price: 15999, ram: 8, rom: 128, battery: 5000, display: 6.67, is5G: true,
    processor: "Dimensity 7300", camera: "50MP + 2MP",
    os: "Nothing OS Lite", rating: 4.3, isNew: true,
    features: ["Unique Case System", "33W Charging", "Budget Design"],
    color: "#080808"
  },

  // ── iQOO ──
  {
    id: 41, brand: "iQOO", name: "iQOO 12 5G", emoji: "📱",
    price: 52999, ram: 12, rom: 256, battery: 5000, display: 6.78, is5G: true,
    processor: "Snapdragon 8 Gen 3", camera: "50MP + 64MP + 50MP",
    os: "FunTouch 14", rating: 4.6, isNew: false,
    features: ["120W FlashCharge", "LTPO AMOLED 144Hz", "Monster Hunter Edition"],
    color: "#150515"
  },
  {
    id: 42, brand: "iQOO", name: "iQOO Neo 9 Pro", emoji: "📱",
    price: 36999, ram: 12, rom: 256, battery: 5160, display: 6.78, is5G: true,
    processor: "Snapdragon 8 Gen 2", camera: "50MP + 8MP + 2MP",
    os: "FunTouch 14", rating: 4.5, isNew: false,
    features: ["120W FlashCharge", "144Hz AMOLED", "Gaming Chip Q1"],
    color: "#100410"
  },
  {
    id: 43, brand: "iQOO", name: "iQOO Z9 5G", emoji: "📱",
    price: 19999, ram: 8, rom: 128, battery: 6000, display: 6.67, is5G: true,
    processor: "Dimensity 7200", camera: "50MP + 2MP",
    os: "FunTouch 14", rating: 4.3, isNew: false,
    features: ["6000mAh Battery", "120Hz AMOLED", "44W Charging"],
    color: "#0c0310"
  },
  {
    id: 44, brand: "iQOO", name: "iQOO Z9s Pro 5G", emoji: "📱",
    price: 27499, ram: 8, rom: 128, battery: 5500, display: 6.77, is5G: true,
    processor: "Snapdragon 7 Gen 3", camera: "50MP + 8MP",
    os: "FunTouch 14", rating: 4.4, isNew: true,
    features: ["120W FlashCharge", "AMOLED", "Slim Design"],
    color: "#0a0318"
  },

  // ── SONY ──
  {
    id: 45, brand: "Sony", name: "Xperia 1 VI", emoji: "📱",
    price: 129990, ram: 12, rom: 256, battery: 5000, display: 6.5, is5G: true,
    processor: "Snapdragon 8 Gen 3", camera: "52MP + 48MP + 12MP",
    os: "Android 14", rating: 4.5, isNew: true,
    features: ["4K 120Hz OLED", "Optical Zoom Camera", "120W Fast Charge", "IP65/68", "Audio Jack"],
    color: "#0a0a20"
  },
  {
    id: 46, brand: "Sony", name: "Xperia 10 VI", emoji: "📱",
    price: 49990, ram: 8, rom: 128, battery: 5000, display: 6.1, is5G: true,
    processor: "Snapdragon 6 Gen 1", camera: "48MP + 8MP",
    os: "Android 14", rating: 4.2, isNew: false,
    features: ["OLED 60Hz", "Audio Jack", "IP65/68", "Expandable Storage"],
    color: "#080818"
  },

  // ── BUDGET DEVICES ──
  {
    id: 47, brand: "Realme", name: "Narzo N65 5G", emoji: "📱",
    price: 8999, ram: 4, rom: 64, battery: 5000, display: 6.67, is5G: true,
    processor: "Dimensity 6300", camera: "50MP + 2MP",
    os: "Realme UI Go", rating: 3.9, isNew: false,
    features: ["5G Under 9K", "Side Fingerprint", "18W Charging"],
    color: "#060c0a"
  },
  {
    id: 48, brand: "Motorola", name: "Moto E14", emoji: "📱",
    price: 5999, ram: 4, rom: 64, battery: 4000, display: 6.56, is5G: false,
    processor: "Unisoc T606", camera: "13MP",
    os: "Android 14 Go", rating: 3.7, isNew: false,
    features: ["Budget Entry", "Minimal Design", "Android 14"],
    color: "#040a08"
  },
  {
    id: 49, brand: "Samsung", name: "Galaxy A15 5G", emoji: "📱",
    price: 14999, ram: 8, rom: 128, battery: 5000, display: 6.5, is5G: true,
    processor: "Dimensity 6100+", camera: "50MP + 5MP + 2MP",
    os: "Android 14", rating: 4.1, isNew: false,
    features: ["4yr OS Updates", "AMOLED Display", "5G"],
    color: "#08101a"
  },
  {
    id: 50, brand: "Xiaomi", name: "Redmi 13 5G", emoji: "📱",
    price: 13999, ram: 8, rom: 128, battery: 5030, display: 6.79, is5G: true,
    processor: "Snapdragon 4 Gen 2", camera: "108MP + 2MP",
    os: "HyperOS", rating: 4.1, isNew: false,
    features: ["108MP Camera", "90Hz Display", "Side Fingerprint", "5G"],
    color: "#060c18"
  }
];
