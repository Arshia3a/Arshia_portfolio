/*
  ================= تنظیمات و نمونه‌کارها =================

  REEL        دمو ریل کامل (با کلیک روی هر کار، ریل از ثانیه‌ی همان کار پخش می‌شود)
  HERO_VIDEO  ویدیوی کوتاه بی‌صدای صفحه‌ی اول

  هر دسته در CATEGORIES یک کارت بزرگ در بخش نمونه‌کارها می‌سازد.
  برای هر کار در WORKS:
    id     نام فایل‌ها در پوشه‌ی media اصلی (بیرون از v2):  media/<id>.jpg  و (اگر clip: 1) media/clip-<id>.mp4
    t      عنوان
    m      توضیح کوتاه
    c      کلید دسته (یکی از کلیدهای CATEGORIES)
    clip   1 اگر کلیپ کوتاه دارد (با نگه داشتن نشانگر پخش می‌شود)
    code   کد شات (اختیاری)
    at     ثانیه‌ی شروع این کار در دمو ریل
*/

const REEL = "../media/reel.mp4";
const HERO_VIDEO = "../media/hero.mp4";
const HERO_POSTER = "../media/hero-poster.jpg";

const CATEGORIES = [
  { key: "msb", title: "Mind Soul Body", mediaOnly: true, en: "SERIES · SAUDI ARABIA", desc: "سرپرستی انیمیشن و انیماتور در سه قسمت از مجموعه، محصول عربستان" },
  { key: "mini", title: "Minicerilar", mediaOnly: true, en: "SERIES · TURKEY", desc: "سرپرستی انیمیشن و انیماتور در سریال ترکی Minicerilar" },
  { key: "live", mediaOnly: true, title: "ترکیب با تصویر زنده", en: "LIVE ACTION", desc: "کاراکتر سه‌بعدی گراز برای سریال «پایتخت» و کاراکتر پروانه برای جشنواره‌ای در تاجیکستان" },
  { key: "ad", mediaOnly: true, title: "تبلیغات و تیزر", en: "COMMERCIAL", desc: "تیزر المپیک برای تلوبیون و تیزر و تابلوی سه‌بعدی «شمرون کباب»" },
];

const WORKS = [
  { id: "boar", t: "سریال «پایتخت»", m: "انیمیت کاراکتر سه‌بعدی گراز و ترکیب با پلان زنده", c: "live", clip: 1, at: 42 },
  { id: "billboard", t: "شمرون کباب", m: "انیمیشن تیزر و بیلبورد سه‌بعدی", c: "ad", clip: 1, at: 6 },
  { id: "window", t: "Mind Soul Body", m: "بازی کاراکتر و حرکت دست با آبجکت", c: "msb", clip: 1, code: "S003_P07", at: 219 },
  { id: "womancat", t: "Mind Soul Body", m: "انیمیشن کاراکتر و حیوان در یک قاب", c: "msb", code: "S001_P04", at: 129.02, previewLength: 0.58 },
  { id: "cat", t: "Mind Soul Body", m: "انیمیشن حیوان کارتونی در صحنه‌ی داخلی", c: "msb", clip: 1, code: "EP05_S05_P57", at: 303 },
  { id: "oldman", t: "Mind Soul Body", m: "تعامل کاراکتر با آبجکت", c: "msb", code: "EP04_S04_P20", at: 240.95, previewLength: 0.78 },
  { id: "octopus", t: "تیزر المپیک تلوبیون", m: "انیمیت کاراکتر هشت‌پا", c: "ad", clip: 1, at: 286 },
  { id: "butterfly", t: "جشنواره‌ی تاجیکستان", m: "انیمیت کاراکتر پروانه در نمای زنده", c: "live", clip: 1, at: 138 },
  { id: "squirrel", t: "سریال ترکی Minicerilar", m: "انیمیشن کاراکتر کارتونی، حالت چهره و حرکت بدن", c: "mini", clip: 1, at: 158 },
  { id: "cartoon", t: "سریال ترکی Minicerilar", m: "دیالوگ و بازی چند کاراکتر در یک صحنه", c: "mini", clip: 1, code: "EP04", at: 63 },
  { id: "cow", t: "سریال «پایتخت»", m: "تست شات کاراکتر گراز روی پلان زنده", c: "live", at: 153.65, previewLength: 2.35 },
];

/* نرم‌افزارها در دوپ‌شیت: [نام، توضیح، سطح ۱ تا ۳] */
const TOOLS = [
  ["مایا", "انیمیشن و ریگ", 3],
  ["تری‌دی مکس", "", 2],
  ["پریمیر", "تدوین", 2],
  ["ComfyUI", "طراحی Workflow برای تولید تصویر و ویدئو", 3],
  ["Claude Code", "توسعه و خودکارسازی ابزارهای تولید", 3],
  ["Codex", "توسعه و بازبینی کد", 3],
  ["Higgsfield", "تولید ویدئو و تست حرکت دوربین", 3],
];

/* نام‌هایی که در نوار متحرک نمایش داده می‌شوند */
const CLIENTS = ["ایفا تصویر آریا", "آریا انیمیشن", "تلوبیون", "سریال پایتخت", "جوانمردان", "Mind Soul Body", "Minicerilar", "Notlar", "Cirtdan", "کایت (بادبادک‌ها)", "عدل ایران", "شمرون کباب"];
