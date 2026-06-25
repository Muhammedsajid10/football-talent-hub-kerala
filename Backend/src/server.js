
const express = require("express");
const connection = require("./config/mongo");

const app = express();

connection();

app.listen(8000, () => {
  console.log(" Server Running ");
});