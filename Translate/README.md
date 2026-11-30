# 🌐 Translate Bot — Telegram Translator Bot

A simple, fast Telegram bot that translates text using **three different translation engines** Google, Microsoft and Yandex. It is built with **Node.js**, uses **Redis** to keep each user's settings, and uses [One-API](https://one-api.ir) as the translation backend.

> This is my first Telegram bot project with Node.js.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?logo=redis&logoColor=white)
![Telegram](https://img.shields.io/badge/Telegram-Bot-26A5E4?logo=telegram&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

---

## ✨ Features

- **3 translation engines** — choose between Google, Microsoft and Yandex.
- **Engine specific languages** — each engine offers its own set of target languages.
- **Automatic source detection** — just send the text; the source language is detected for you.
- **Remembers your settings** — your engine and language are stored in Redis, so you can keep sending texts without choosing again.
- **Change settings anytime** — every translation comes with a "Reset translator 🔄️" button to pick a new engine or language.
- **Clean chat UX** — inline keyboards, a "Translating... ⌛" message that is edited in place with the result, and friendly error messages.
- **Auto-expiring sessions** — user settings expire after 24 hours of inactivity.

### Supported languages

| Engine    | Persian (fa) | English (en) | German (de) | Arabic (ar) |
| --------- | :----------: | :----------: | :---------: | :---------: |
| Google    | ✅ | ✅ |    |    |
| Microsoft | ✅ | ✅ | ✅ |    |
| Yandex    | ✅ | ✅ |    | ✅ |

> The bot's user interface is in Persian.

---

## 🔄 How it works

```
/start
  └─► Choose an engine (Google / Microsoft / Yandex)
        └─► Choose a target language (depends on the engine)
              └─► Send any text
                    └─► Get the translation + "Reset translator 🔄️" button
```

1. The user sends `/start` and picks a translation engine.
2. The bot shows the languages available for that engine.
3. The selected engine and language are saved in Redis under `user:<chatId>`.
4. Every text message is sent to One-API (`/translate/v1/<engine>/`) and the result replaces the loading message.
5. Pressing **Reset** clears the saved settings and shows the engine menu again.

---

## 🛠 Tech Stack

| Tool | Purpose |
| ---- | ------- |
| [Node.js](https://nodejs.org) | Runtime |
| [node-telegram-bot-api](https://www.npmjs.com/package/node-telegram-bot-api) | Telegram Bot API client |
| [Redis](https://redis.io) (`redis` package) | Storing user settings |
| [One-API](https://one-api.ir) | Translation service (Google / Microsoft / Yandex) |
| [axios](https://axios-http.com) | HTTP requests |
| [dotenv](https://www.npmjs.com/package/dotenv) | Environment variables |

---

## 📁 Project Structure

```
Translate/
├── actions/
│   └── index.js        # Bot actions: home menu, saving settings, translation request, reset
├── components/
│   └── index.js        # Inline keyboards (engines, languages, reset button)
├── lib/
│   └── redis.js        # Redis client and connection
├── utils/
│   └── messages.js     # Bot message texts
├── index.js            # Entry point: commands, callback queries and message handling
├── .env.example        # Sample environment variables
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS recommended)
- A running [Redis](https://redis.io) server on `localhost:6379`
- A Telegram bot token from [@BotFather](https://t.me/BotFather)
- A One-API token from [one-api.ir](https://one-api.ir)

### Installation

```bash
# Clone the repository
git clone https://github.com/mhdcraft/TelegramBots.git
cd TelegramBots/Translate

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

### Configuration

Fill in `.env`:

```env
BOT_TOKEN="YOUR_TELEGRAM_BOT_TOKEN"
ONE_API_TOKEN="YOUR_ONE_API_TOKEN"
```

### Run

Make sure Redis is running, then:

```bash
node index.js
```

You should see `Redis connected...` in the console. Open your bot in Telegram and send `/start`.

> 💡 Quick Redis with Docker: `docker run -d --name redis -p 6379:6379 redis`


## 🤝 Contributing

Issues and pull requests are welcome. If you have an idea or found a bug, feel free to open an issue.

## 📄 License

This project is licensed under the [MIT License](../LICENSE).

---

<p align="center">
  Made with ☕❤️ by <a href="https://github.com/mhdcraft">mhdcraft</a><br>
  <sub>Powered by too much coffee and a little bit of Redis magic ✨</sub>
</p>

<p align="center">
  ⭐ If this bot saved you a trip to Google Translate, give it a star!
</p>
