const express = require("express");
const connection = require("./db");

const app = express();

connection();

app.get("/", (req, res) => {
  res.send("Server Running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});