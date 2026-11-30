const { default: axios } = require("axios");
const { homeMenuInlineKeyboard } = require("../components");
const { client } = require("../lib/redis");
const { msgList } = require("../utils/messages");

const homeMenu = (ctx) => {
  const reply_markup = homeMenuInlineKeyboard;

  ctx.reply({ text: msgList.home_msg, reply_markup });
};

const sendLanguageKeyboard = async ({ ctx, provider, keyboard }) => {
  const key = `user:${ctx.chatId}`;
  await client
    .multi()
    .hSet(key, { provider })
    .expire(key, 60 * 60 * 24)
    .exec();
  await ctx.editMessageText({
    text: msgList.select_lang,
    reply_markup: keyboard,
  });
};

const saveTargetlang = async ({ ctx, lang }) => {
  const key = `user:${ctx.chatId}`;
  await client
    .multi()
    .hSet(key, { targetLang: lang })
    .expire(key, 60 * 60 * 24)
    .exec();
  await ctx.editMessageText({
    text: msgList.send_text,
  });
};

const requestTranslation = async ({ provider, targetLang, userText }) => {
  const options = {
    method: "post",
    url: `https://api.one-api.ir/translate/v1/${provider}/`,
    headers: {
      "one-api-token": process.env.ONE_API_TOKEN,
      "Content-Type": "application/json",
    },
    data: {
      source: "",
      target: targetLang,
      text: userText,
    },
  };

  const { data } = await axios.request({ ...options, timeout: 150000 });
  return data.result;
};

const resetSettings = async (ctx) => {
  await client.del(`user:${ctx.chatId}`);
  await ctx.reply({
    text: msgList.reset_setting,
    reply_markup: homeMenuInlineKeyboard,
  });
};

module.exports = {
  homeMenu,
  sendLanguageKeyboard,
  saveTargetlang,
  requestTranslation,
  resetSettings,
};
