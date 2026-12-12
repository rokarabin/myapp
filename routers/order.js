const express=require('express');
const router=express.Router();
const Order=require('../models/order')

router.get('/',async (req,res)=>{
    const orderList=await Order.find()
    if (!orderList){
        res.status(500).json({success:false})
    }
    res.status(200).send(orderList)
});

router.post('/',async (req,res)=>{
    const order= new Order({
        orderItems:req.body.orderItems,
        shippingAddress1:req.body.shippingAddress1,
        shippingAddress2:req.body.shippingAddress2,
        city:req.body.city, 
        zip:req.body.zip,
        country:req.body.country,
        phone:req.body.phone,
        status:req.body.status,
        totalPrice:req.body.totalPrice,
        user:req.body.user,
        dateOrdered:req.body.dateOrdered
    })

    const createdOrder=await order.save()
    if (!createdOrder){
        return res.status(404).send('the order cannot be created')
    }
    res.status(201).json(createdOrder)
});


module.exports=router;