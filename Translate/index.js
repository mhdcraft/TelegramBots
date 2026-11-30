require("dotenv").config();
const { Bot } = require("node-telegram-bot-api");
const { homeMenu } = require("./actions");
const redis = require("redis");
const client = redis.createClient();
client
  .connect()
  .then(() => console.log("Redis connected..."))
  .catch((err) => console.log("Redis connection error:", err));

const token = process.env.BOT_TOKEN;

const bot = new Bot(token);

bot.command("start", homeMenu);

bot.startPolling();
