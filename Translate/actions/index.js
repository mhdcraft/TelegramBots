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

module.exports = {
  homeMenu,
  sendLanguageKeyboard,
  saveTargetlang,
};
