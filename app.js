require("dotenv").config();

const express = require("express");
const app = express();
const morgan = require("morgan");
const mongoose = require("mongoose");
const cors = require("cors");
const authJwt = require("./helpers/jwt");
const errorHandler = require("./helpers/error_handler");

const api = process.env.API_URL || "/api/v1";
const port = process.env.PORT || 3000;

//for http requests
app.use(cors());
app.use(express.json());
app.use(morgan("tiny"));

const productRouter = require("./routers/products");
const orderRouter = require("./routers/order");
const categoryRouter = require("./routers/category");
const userRouter = require("./routers/user");

// middleware

app.use(authJwt());

// routers
app.use(`${api}/products`, productRouter);
app.use(`${api}/orders`, orderRouter);
app.use(`${api}/categories`, categoryRouter);
app.use(`${api}/user`, userRouter);

//error handler goes after the routers
app.use(errorHandler);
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
