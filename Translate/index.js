require("dotenv").config();
const { Bot } = require("node-telegram-bot-api");
const { homeMenu } = require("./actions");

const token = process.env.BOT_TOKEN;

const bot = new Bot(token);

bot.command("start", homeMenu);

bot.startPolling();
