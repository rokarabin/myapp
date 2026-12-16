const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const { OrderItem } = require("../models/order-item");

router.get("/", async (req, res) => {
  const orderList = await Order.find();
  if (!orderList) {
    res.status(500).json({ success: false });
  }
  res.status(200).send(orderList);
});

router.post("/", async (req, res) => {
  const orderItemsIds = Promise.all(
    req.body.orderItems.map(async (orderItem) => {
      let newOrderItem = new OrderItem({
        quantity: orderItem.quantity,
        product: orderItem.product,
      });

      newOrderItem = await newOrderItem.save();
      if (!req.body.orderItems || !Array.isArray(req.body.orderItems)) {
        return res.status(400).json({
          success: false,
          message: "orderItems must be an array",
        });
      }

      return newOrderItem._id;
    }),
  );

  const orderItemsIdsResolved = await orderItemsIds;

  let order = new Order({
    orderItems: orderItemsIdsResolved,
    shippingAddress1: req.body.shippingAddress1,
    shippingAddress2: req.body.shippingAddress2,
    city: req.body.city,
    zip: req.body.zip,
    country: req.body.country,
    phone: req.body.phone,
    status: req.body.status,
    totalPrice: req.body.totalPrice,
    user: req.body.user,
    dateOrdered: req.body.dateOrdered,
  });

  const createdOrder = await order.save();
  if (!createdOrder) {
    return res.status(404).send("the order cannot be created");
  }
  res.status(201).json(createdOrder);
});

module.exports = router;
