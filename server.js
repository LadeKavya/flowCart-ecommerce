const express = require("express");
const cors = require("cors");
require("dotenv").config();

console.log(process.env.MONGO_URI);

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("FlowCart API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});