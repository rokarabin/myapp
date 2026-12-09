require("dotenv").config();

const express = require("express");
const app = express();
const morgan = require("morgan");
const mongoose = require("mongoose");

const api = process.env.API_URL || "/api/v1";
const port = process.env.PORT || 3000;

const productRouter = require("./routers/products");

// middleware
app.use(express.json());
app.use(morgan("tiny"));

// routers
app.use(`${api}/products`, productRouter);

mongoose
  .connect(process.env.CONNECTION_STRING, {
    dbName: "eshop-database",
  })
  .then(() => {
    console.log("Database connection is ready...");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(port, () => {
  console.log(`Products endpoint: http://localhost:${port}${api}/products`);
});