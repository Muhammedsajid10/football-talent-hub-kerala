const mongoose = require("mongoose");

const uri = "mongodb+srv://USERNAME:PASSWORD@cluster0.gzxb2ts.mongodb.net/footballDB?retryWrites=true&w=majority";

const connection = async () => {
  try {
    await mongoose.connect(uri);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("MongoDB Connection Error:", error.message);
  }
};

module.exports = connection;