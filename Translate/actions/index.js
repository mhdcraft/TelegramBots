const { homeMenuInlineKeyboard } = require("../components");
const { msgList } = require("../utils/messages");

const homeMenu = (ctx) => {
  const reply_markup = homeMenuInlineKeyboard;

  ctx.reply({ text: msgList.home_msg, reply_markup });
};

module.exports = {
  homeMenu,
};
