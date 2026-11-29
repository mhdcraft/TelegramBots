const { InlineKeyboardBuilder } = require("node-telegram-bot-api");

const homeMenu = (ctx) => {
  const reply_markup = new InlineKeyboardBuilder()
    .text("ترجمه با Google (🇺🇸)", "/google")
    .text("ترجمه با Microsoft (🇺🇸)", "/microsoft")
    .row()
    .text("ترجمه با یاندکس (IR)", "/yandex")
    .build();

  ctx.reply({ text: "به ربات مترجم خوش اومدی 😍\n لطفا موتور مترجم مدنظرتون رو انتخاب کنید:", reply_markup });
};

module.exports = {
  homeMenu,
};
