const { homeMenuInlineKeyboard } = require("../components");

const homeMenu = (ctx) => {
  const reply_markup = homeMenuInlineKeyboard

  ctx.reply({ text: "به ربات مترجم خوش اومدی 😍\n لطفا موتور مترجم مدنظرتون رو انتخاب کنید:", reply_markup });
};

module.exports = {
  homeMenu,
};
