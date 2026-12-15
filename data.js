/*
  همهٔ محتوای سایت اینجاست.
  برای افزودن بازی جدید: فایل HTML را در پوشهٔ games بگذارید و یک مورد به آرایهٔ games اضافه کنید.
  برای افزودن ویدئو: یک مورد به آرایهٔ videos اضافه کنید (نمونه در انتهای فایل).
*/
window.SITE = {
  teacher: "مریم حسینی نسب",
  school: "مدرسه مداد",
  className: "کلاس نرگس",

  // ترتیب و رنگ درس‌ها (رنگ برای نوار کنار کارت و دکمهٔ فیلتر)
  subjects: [
    { id: "persian", name: "فارسی",           color: "#7b4fa3" },
    { id: "science", name: "علوم",            color: "#2e7d5b" },
    { id: "math",    name: "ریاضی",           color: "#c8651b" },
    { id: "social",  name: "مطالعات اجتماعی", color: "#2a6aa8" }
  ],

  games: [
    {
      id: "daryaghli", file: "daryaghli_farsi_quiz.html", subject: "persian",
      lesson: "درس ۸", title: "دریاقلی", kind: "آزمونک", count: 15,
      desc: "مرور داستان قهرمان فداکار با پرسش‌های چهارگزینه‌ای، وصل‌کردنی، املا و دانش زبانی. در پایان کارنامه از ۲۰ می‌گیری."
    },
    {
      id: "ey-vatan", file: "ey_vatan_farsi_quiz.html", subject: "persian",
      lesson: "درس ۶", title: "ای وطن", kind: "آزمونک", count: 15,
      desc: "شعر، منادا و واژه‌ها؛ پرسش‌های متنوع دربارهٔ شعر نادر ابراهیمی همراه با کارنامهٔ پایانی."
    },
    {
      id: "kenaye", file: "kenaye_va_mobaleghe.html", subject: "persian",
      lesson: "آرایه‌های ادبی", title: "مبالغه و کنایه", kind: "بازی", count: 12,
      desc: "ماموریت سبز: در جمله‌هایی با موضوع محیط زیست، مبالغه و کنایه را تشخیص بده. بعد از هر پاسخ توضیح می‌بینی."
    },
    {
      id: "oloum4", file: "oloum4.html", subject: "science",
      lesson: "درس ۴", title: "ساختمان درونی زمین", kind: "بازی", count: 10,
      desc: "جام قهرمانان علوم: ۴ مرحله با زمان‌سنج. گزینهٔ درست را انتخاب کن و توپ را به دروازه بفرست."
    },
    {
      id: "oloum6", file: "oloum6_quiz.html", subject: "science",
      lesson: "درس ۶", title: "ورزش و نیرو", kind: "آزمونک", count: 15,
      desc: "جای خالی، چندجوابی، وصل‌کردنی و دسته‌بندی دربارهٔ نیرو، هل دادن و کشیدن."
    },
    {
      id: "bakhshpazir", file: "sarzamine_rangi_shooting-4.html", subject: "math",
      lesson: "بخش‌پذیری", title: "سرزمین رنگی بخش‌پذیری", kind: "بازی", count: 14,
      desc: "قانون‌های بخش‌پذیری بر ۲، ۳، ۵، ۶، ۹، ۱۰ و ۱۵ را تمرین کن و در مرحلهٔ ویژه با توپخانهٔ جدول ضرب هدف بزن."
    },
    {
      id: "ejtemai9", file: "ejtemai9.html", subject: "social",
      lesson: "درس ۹", title: "پیشرفت‌های علمی مسلمانان", kind: "آزمونک", count: 10,
      desc: "پاسخ کوتاه، چندجوابی، وصل‌کردنی و دسته‌بندی؛ بعد از پایان، پاسخ‌های اشتباه را مرور کن."
    }
  ],

  // ویدئوهای آموزشی؛ فعلاً خالی است و بخش آن «به‌زودی» نمایش داده می‌شود.
  // نمونه:
  // { id: "v1", subject: "math", title: "قانون بخش‌پذیری بر ۳", url: "videos/v1.mp4", duration: "۵ دقیقه" }
  videos: []
};
