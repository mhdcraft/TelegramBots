require("dotenv").config();
const { Bot } = require("node-telegram-bot-api");
const {
  homeMenu,
  sendLanguageKeyboard,
  saveTargetlang,
  requestTranslation,
  resetSettings,
} = require("./actions");
const {
  googleDestinationLanguage,
  microsoftDestinationLanguage,
  yandexDestinationLanguage,
  resetSettingsInlineKeyboard,
} = require("./components");
const { client } = require("./lib/redis");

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
    } else if (data === "reset") {
      await resetSettings(ctx);
    }
  } catch (err) {
    console.error(err);
  }
});

bot.on("message", async (ctx) => {
  const userText = ctx.message.text;
  if (!userText) return ctx.reply({ text: "لطفا فقط متن بفرست 🙂" });
  if (userText.startsWith("/")) return;

  const clientKey = `user:${ctx.chatId}`;
  const { provider, targetLang } = await client.hGetAll(clientKey);
  if (!provider || !targetLang) return homeMenu(ctx);

  const loading = await ctx.reply({ text: "درحال ترجمه... ⌛" });

  const editLoading = async (params) => {
    ctx.api.editMessageText({
      chat_id: ctx.chatId,
      message_id: loading.message_id,
      ...params,
    });
  };

  try {
    const translated = await requestTranslation({
      provider,
      targetLang,
      userText,
    });
    await editLoading({
      text: translated || "ترجمه‌ای برنگشت!",
      reply_markup: resetSettingsInlineKeyboard,
    });
    await client.expire(clientKey, 60 * 60 * 24);
  } catch (err) {
    console.error(err.response?.data ?? err.message);
    await editLoading({ text: "ترجمه با خطا مواجه شد، دوباره امتحان کن ❌" });
  }
});

bot.startPolling();
