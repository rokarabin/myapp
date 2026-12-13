const Product = require("../models/product");
const Category = require("../models/category");
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.get("/", async (req, res) => {

  //localhost:3000/api/v1/products?categories=647f8e7c9f1b2c001f5e4a3b,647f8e7c9f1b2c001f5e4a3c
  let filter={}
  if (req.query.categories){
   filter={category:req.query.categories.split(',')}; // Split the categories by comma
  }
  
  try {
    const productList = await Product.find(filter).populate("category");
    return res.status(200).send(productList);
  } catch (err) {
    return res.status(500).json({ error: err.message, success: false });
  }
});

router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category");
  if (!product) {
    return res
      .status(400)
      .json({ error: "The product is invalid", success: false });
  }
  return res.status(200).send(product);
});

router.post("/", async (req, res) => {
  const category = await Category.findById(req.body.category);
  if (!category)
    return res.status(400).json({ error: "Invalid Category", success: false });

  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      richDescription: req.body.richDescription,
      image: req.body.image,
      brand: req.body.brand,
      category: req.body.category,
      countInStock: req.body.countInStock,
      numReviews: req.body.numReviews,
      rating: req.body.rating,
      isFeatured: req.body.isFeatured,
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

router.put("/:id", async (req, res) => {
  const category = await Category.findById(req.body.category);
  if (!category) {
    return res.status(400).send("invalid category");
  }
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      richDescription: req.body.richDescription,
      image: req.body.image,
      brand: req.body.brand,
      category: req.body.category,
      countInStock: req.body.countInStock,
      numReviews: req.body.numReviews,
      rating: req.body.rating,
      isFeatured: req.body.isFeatured,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );
  if (!product) {
    return res.status(400).send("invalid product");
  }
  return res.status(200).send(product);
});

router.delete("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).send("invalid product ID");
  }
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    return res
      .status(400)
      .json({ error: "the product is not found", success: false });
  }
  return res
    .status(200)
    .json({ message: "the product is deleted", success: true });
});

router.get("/get/count", async (req, res) => {
  const productCount = await Product.countDocuments();
  if (!productCount) {
    return res
      .status(400)
      .json({ error: "The product count is invalid", success: false });
  }
  return res.status(200).send({ productcount: productCount });
});
router.get("/get/featured/:count", async (req, res) => {

  try {
    const count= req.params.count?req.params.count:0;
    const products = await Product.find({ isFeatured: true }).limit(+count);
    return res.status(200).json({ success: true, products });
  } catch (err) {
    console.error("Error fetching featured products:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
