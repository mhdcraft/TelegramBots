<div align="center">

# 🤖 TelegramBots

### مجموعه‌ای رو به رشد از ربات‌های تلگرام با Node.js

*یک ریپو، چندین ربات، کتابخانه‌های مختلف، یاد بگیر، بساز، منتشر کن.*

[English](README.md) | [فارسی](README.fa.md)

<br>

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)

![Stars](https://img.shields.io/github/stars/mhdcraft/TelegramBots?style=flat-square&color=yellow)
![Forks](https://img.shields.io/github/forks/mhdcraft/TelegramBots?style=flat-square)
![Last commit](https://img.shields.io/github/last-commit/mhdcraft/TelegramBots?style=flat-square)
![Repo size](https://img.shields.io/github/repo-size/mhdcraft/TelegramBots?style=flat-square)
![License](https://img.shields.io/github/license/mhdcraft/TelegramBots?style=flat-square)

</div>

<div dir="rtl">

---

## 📖 درباره پروژه

**تلگرام‌بات** محل تمرین و نمونه‌کار من برای توسعه ربات‌های تلگرام با **Node.js** است.
هر پوشه یک **ربات مستقل** است که وابستگی‌ها، فایل `.env` و README مخصوص به خودش را دارد؛ پس می‌توانید ریپو را کلون کنید و هر ربات را جداگانه اجرا کنید.

هدف، تجربه کردن **کتابخانه‌های مختلف تلگرام** (node-telegram-bot-api، Telegraf، grammY و …)، دیتابیس‌ها و APIهای مختلف و مقایسه نحوه پیاده‌سازی قابلیت‌های واقعی مثل کیبوردهای شیشه‌ای، سشن‌ها، کال‌بک‌ها و سرویس‌های خارجی در هر کدام است.

---

## 🧩 ربات‌ها

| # | ربات | توضیحات | کتابخانه | ابزارها | وضعیت |
|:-:|------|---------|----------|---------|:-----:|
| ۱ | [🌐 **Translate**](./Translate) | ترجمه متن با ۳ موتور (گوگل، مایکروسافت، یاندکس) که هر کدام زبان‌های مقصد مخصوص خودشان را دارند. تنظیمات برای هر کاربر ذخیره می‌شود و بعد از هر ترجمه قابل تغییر است. | `node-telegram-bot-api` | Redis · One-API · axios | ✅ تکمیل |
| ۲ | *به‌زودی…* | — | `telegraf` | — | 🛠 برنامه‌ریزی‌شده |
| ۳ | *به‌زودی…* | — | `grammy` | — | 💡 ایده |

> ربات‌های جدید به مرور اضافه می‌شوند برای دنبال کردن، ریپو را ⭐ ستاره یا 👀 Watch کنید!

---

## 📚 کتابخانه‌های استفاده‌شده

| کتابخانه | استفاده‌شده در | توضیح |
|----------|----------------|-------|
| [node-telegram-bot-api](https://www.npmjs.com/package/node-telegram-bot-api) | Translate | ربات ساده Polling با کیبوردهای شیشه‌ای |
| [Telegraf](https://telegraf.js.org) | *برنامه‌ریزی‌شده* | فریم‌ورک مبتنی بر Middleware با Scene و Session |
| [grammY](https://grammy.dev) | *برنامه‌ریزی‌شده* | فریم‌ورک مدرن و سازگار با TypeScript همراه با پلاگین‌ها |

---

## 📁 ساختار ریپو

</div>

```
TelegramBots/
├── Translate/            # 🌐 ربات مترجم چندموتوره
│   ├── actions/
│   ├── components/
│   ├── lib/
│   ├── utils/
│   ├── index.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── <NextBot>/            # 🔜 ربات‌های بعدی در راه‌اند
├── LICENSE
└── README.md
```

<div dir="rtl">

همه ربات‌ها از قواعد یکسانی پیروی می‌کنند:

- 📦 فایل `package.json` مخصوص خودش بدون وابستگی مشترک بین ربات‌ها
- 🔐 فایل `.env.example` شامل متغیرهای محیطی موردنیاز
- 📝 فایل `README.md` مخصوص خودش با قابلیت‌ها، نحوه نصب و استفاده

---

## 🚀 شروع سریع

</div>

```bash
# 1. کلون کردن ریپو
git clone https://github.com/mhdcraft/TelegramBots.git
cd TelegramBots

# 2. رفتن به پوشه ربات موردنظر
cd Translate

# 3. نصب وابستگی‌ها
npm install

# 4. تنظیم متغیرهای محیطی
cp .env.example .env    # سپس توکن‌ها را وارد کنید

# 5. اجرا
node index.js
```

<div dir="rtl">

> 🔑 توکن ربات را از [@BotFather](https://t.me/BotFather) بگیرید.
> بعضی ربات‌ها به سرویس‌های دیگری (مثل Redis یا توکن API) نیاز دارند — README هر ربات را بخوانید.

---

## 🗺 نقشه راه

- [x] ربات مترجم با `node-telegram-bot-api` و Redis
- [ ] رباتی با **Telegraf** (Scene و Session)
- [ ] رباتی با **grammY** (Conversation و پلاگین‌ها)
- [ ] رباتی با دیتابیس (MongoDB / PostgreSQL)
- [ ] نمونه دیپلوی با Webhook
- [ ] راه‌اندازی Docker برای هر ربات

---

## 🤝 مشارکت

ایده، گزارش باگ و Pull Request همه با کمال میل پذیرفته می‌شوند!

۱. ریپو را Fork کنید<br>
۲. یک برنچ بسازید: `git checkout -b feature/amazing-bot`<br>
۳. تغییرات را کامیت کنید: `git commit -m "Add amazing bot"`<br>
۴. Push کنید و یک Pull Request باز کنید

ایده‌ای برای ربات جدید دارید؟ [یک Issue باز کنید](https://github.com/mhdcraft/TelegramBots/issues) تا گپ بزنیم 💬

---

## 📄 لایسنس

منتشرشده تحت [لایسنس MIT](./LICENSE) © Mohammad Hosseini

</div>

---

<div align="center">

ساخته‌شده با ☕❤️ توسط [mhdcraft](https://github.com/mhdcraft)

<sub>هر بار یک ربات، هر بار یک فنجان قهوه ☕🤖</sub>

<br>

⭐ **اگه به کارت اومد، یه ستاره بده — انگیزه ربات‌های بعدیه!** ⭐

</div>
