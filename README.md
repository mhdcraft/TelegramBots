<div align="center">

# 🤖 TelegramBots

### A growing collection of Telegram bots built with Node.js

*One repo, many bots, different libraries, learn, build, and ship.*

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

---

## 📖 About

**TelegramBots** is my playground and portfolio for Telegram bot development with **Node.js**.
Each folder is a **standalone bot** with its own dependencies, `.env` and README, so you can clone the repo and run any bot on its own.

The goal is to explore **different Telegram libraries** (node-telegram-bot-api, Telegraf, grammY, …), databases and APIs, and compare how each one handles real world features like inline keyboards, sessions, callbacks and external services.

---

## 🧩 Bots

| # | Bot | Description | Library | Stack | Status |
|:-:|-----|-------------|---------|-------|:------:|
| 1 | [🌐 **Translate**](./Translate) | Translate text with 3 engines (Google, Microsoft, Yandex), each with its own target languages. Settings are saved per user and can be changed after every translation. | `node-telegram-bot-api` | Redis · One-API · axios | ✅ Done |
| 2 | *Coming soon…* | — | `telegraf` | — | 🛠 Planned |
| 3 | *Coming soon…* | — | `grammy` | — | 💡 Idea |

> New bots are added over time ⭐ star or 👀 watch the repo to follow along!

---

## 📚 Libraries Explored

| Library | Used in | Notes |
|---------|---------|-------|
| [node-telegram-bot-api](https://www.npmjs.com/package/node-telegram-bot-api) | Translate | Straightforward polling bot with inline keyboards |
| [Telegraf](https://telegraf.js.org) | *planned* | Middleware-based framework, scenes & sessions |
| [grammY](https://grammy.dev) | *planned* | Modern, TypeScript friendly framework with plugins |

---

## 📁 Repository Structure

```
TelegramBots/
├── Translate/            # 🌐 Multi engine translator bot
│   ├── actions/
│   ├── components/
│   ├── lib/
│   ├── utils/
│   ├── index.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── <NextBot>/            # 🔜 More bots on the way
├── LICENSE
└── README.md
```

Every bot follows the same conventions:

- 📦 Its own `package.json` no shared dependencies between bots
- 🔐 A `.env.example` listing the required environment variables
- 📝 Its own `README.md` with features, setup and usage

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/mhdcraft/TelegramBots.git
cd TelegramBots

# 2. Go to the bot you want to run
cd Translate

# 3. Install dependencies
npm install

# 4. Set up environment variables
cp .env.example .env    # then fill in your tokens

# 5. Run it
node index.js
```

> 🔑 Get your bot token from [@BotFather](https://t.me/BotFather).
> Some bots need extra services (e.g. Redis or an API token) — check each bot's README.

---

## 🗺 Roadmap

- [x] Translator bot with `node-telegram-bot-api` + Redis
- [ ] A bot built with **Telegraf** (scenes & sessions)
- [ ] A bot built with **grammY** (conversations & plugins)
- [ ] A bot with a database (MongoDB / PostgreSQL)
- [ ] Webhook deployment example
- [ ] Docker setup for each bot

---

## 🤝 Contributing

Ideas, bug reports and pull requests are all welcome!

1. Fork the repo
2. Create a branch: `git checkout -b feature/amazing-bot`
3. Commit your changes: `git commit -m "Add amazing bot"`
4. Push and open a Pull Request

Have an idea for a new bot? [Open an issue](https://github.com/mhdcraft/TelegramBots/issues) and let's talk 💬

---

## 📄 License

Released under the [MIT License](./LICENSE) © Mohammad Hosseini

---

<div align="center">

Made with ☕❤️ by [mhdcraft](https://github.com/mhdcraft)

<sub>One bot at a time, one coffee at a time ☕🤖</sub>

<br>

⭐ **If you find this useful, give it a star it keeps the bots coming!** ⭐

</div>
