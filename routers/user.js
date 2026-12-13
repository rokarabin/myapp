const express = require("express");
const router = express.Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");


router.get("/", async (req, res) => {
  const userList = await User.find().select('name phone email');
  if (!userList) {
    res.status(500).json({ success: false });
  }
  return res.status(200).send(userList);
});

router.get("/:id",async (req,res)=>{
  const user=await User.findById(req.params.id).select('-passwordHash'); 
  if(!user){
    res.status(400).json({error:"There is error",success:false})
  }
  res.status(200).send(user)
})

router.post("/", async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email,
    passwordHash: bcrypt.hashSync(req.body.passwordHash, 10),
    street: req.body.street,
    apartment: req.body.apartment,
    city: req.body.city,
    zip: req.body.zip,
    country: req.body.country,
    phone: req.body.phone,
    isAdmin: req.body.isAdmin,
  });
  const createdUser = await user.save();
  if (!createdUser) {
    res.status(500).json({ success: false });
  }
  return res.status(201).send(createdUser);
});

module.exports = router;
