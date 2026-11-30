const { InlineKeyboardBuilder } = require("node-telegram-bot-api");

const homeMenuInlineKeyboard = new InlineKeyboardBuilder()
  .text("ترجمه با Google (🇺🇸)", "google")
  .text("ترجمه با Microsoft (🇺🇸)", "microsoft")
  .row()
  .text("ترجمه با یاندکس (IR)", "yandex")
  .build();

const googleDestinationLanguage = new InlineKeyboardBuilder()
  .text("فارسی", "fa")
  .text("انگلیسی", "en")
  .build();

const microsoftDestinationLanguage = new InlineKeyboardBuilder()
  .text("فارسی", "fa")
  .text("انگلیسی", "en")
  .row()
  .text("آلمانی", "de")
  .build();

const yandexDestinationLanguage = new InlineKeyboardBuilder()
  .text("فارسی", "fa")
  .text("انگلیسی", "en")
  .row()
  .text("عربی", "ar")
  .build();

const resetSettingsInlineKeyboard = new InlineKeyboardBuilder()
  .text("تنظیم مجدد مترجم 🔄️", "reset")
  .build();

module.exports = {
  homeMenuInlineKeyboard,
  googleDestinationLanguage,
  microsoftDestinationLanguage,
  yandexDestinationLanguage,
  resetSettingsInlineKeyboard,
};
