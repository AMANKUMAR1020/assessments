const mongoose = require("mongoose");

const Music = new mongoose.Schema({
  song: {
    type: String,
    required: true,
  },
  songimg: {
    type: String || "unknown",
    required: true,
  },
  singer: {
    type: String || "unknown",
    required: true,
  },
  title: {
    type: String || "unknown",
  },
  desc: {
    type: String || "unknown",
  },
  refreshToken: String,
});

module.exports = mongoose.model("Music", Music);
