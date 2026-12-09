const Product = require("../models/product");
const express = require("express");
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const productList = await Product.find();
    return res.status(200).send(productList);
  } catch (err) {
    return res.status(500).json({ error: err.message, success: false });
  }
});

router.post("/", async (req, res) => {
  try {
    const product = new Product({
      id: req.body.id,
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      isAvailable: req.body.isAvailable,
    });

    const createdProduct = await product.save();
    return res.status(201).json(createdProduct);
  } catch (err) {
    return res.status(500).json({
      error: err.message,
      success: false,
    });
  }
});

module.exports = router;