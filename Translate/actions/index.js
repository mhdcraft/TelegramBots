const { default: axios } = require("axios");
const { homeMenuInlineKeyboard } = require("../components");
const { client } = require("../lib/redis");
const { msgList } = require("../utils/messages");

const homeMenu = (ctx) => {
  const reply_markup = homeMenuInlineKeyboard;

  ctx.reply({ text: msgList.home_msg, reply_markup });
};

const sendLanguageKeyboard = async ({ ctx, provider, keyboard }) => {
  await client.hSet(`user:${ctx.chatId}`, { provider });
  await ctx.editMessageText({
    text: msgList.select_lang,
    reply_markup: keyboard,
  });
};

const saveTargetlang = async ({ ctx, lang }) => {
  await client.hSet(`user:${ctx.chatId}`, { targetLang: lang });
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

module.exports = {
  homeMenu,
  sendLanguageKeyboard,
  saveTargetlang,
  requestTranslation,
};
