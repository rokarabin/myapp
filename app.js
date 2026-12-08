require("dotenv").config();

const express = require("express");
const app = express();
const bodyParser = require("body-parser");

//middleware
app.use(bodyParser.json());

const api = process.env.API_URL || "/api/v1";
const port = process.env.PORT || 3000;

app.get(`${api}/products`, (req, res) => {
  const product = {
    id: 1,
    name: "Hammer",
    price: 10.99,
    description: "A durable hammer for all your construction needs.",
  };
  res.send(product);
});

app.post(`${api}/products`, (req, res) => {
  const newProduct = req.body;
  console.log(newProduct);
  res.send(newProduct);
});

app.listen(port, () => {
  console.log(`API is ${api}`);
  console.log(`Products endpoint: http://localhost:${port}${api}/products`);
});
