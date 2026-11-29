const { InlineKeyboardBuilder } = require("node-telegram-bot-api");

const homeMenuInlineKeyboard = new InlineKeyboardBuilder()
  .text("ترجمه با Google (🇺🇸)", "google")
  .text("ترجمه با Microsoft (🇺🇸)", "microsoft")
  .row()
  .text("ترجمه با یاندکس (IR)", "yandex")
  .build();

module.exports = {
  homeMenuInlineKeyboard,
};
