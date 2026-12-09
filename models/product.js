const mongoose = require("mongoose");

const productSchema = mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  description: String,
  isAvailable: Boolean,
});

module.exports = mongoose.model("Product", productSchema);