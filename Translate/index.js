require("dotenv").config();
const { Bot } = require("node-telegram-bot-api");
const { homeMenu, sendLanguageKeyboard, saveTargetlang } = require("./actions");
const {
  googleDestinationLanguage,
  microsoftDestinationLanguage,
  yandexDestinationLanguage,
} = require("./components");

const token = process.env.BOT_TOKEN;

const bot = new Bot(token);

bot.command("start", homeMenu);

const providerKeyboards = {
  google: googleDestinationLanguage,
  microsoft: microsoftDestinationLanguage,
  yandex: yandexDestinationLanguage,
};
const Languages = ["fa", "en", "ar", "de"];

bot.on("callback_query", async (ctx) => {
  await ctx.answerCallbackQuery();
  const data = ctx.callbackQuery.data;

  try {
    if (providerKeyboards[data]) {
      await sendLanguageKeyboard({
        ctx,
        provider: data,
        keyboard: providerKeyboards[data],
      });
    } else if (Languages.includes(data)) {
      await saveTargetlang({ ctx, lang: data });
    }
  } catch (err) {
    console.error(err);
  }
});

bot.startPolling();
