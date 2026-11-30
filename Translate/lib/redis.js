const redis = require("redis");
const client = redis.createClient();
client
  .connect()
  .then(() => console.log("Redis connected..."))
  .catch((err) => console.log("Redis connection error:", err));

module.exports = { client };
