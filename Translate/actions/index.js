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

module.exports = {
  homeMenu,
  sendLanguageKeyboard,
};
