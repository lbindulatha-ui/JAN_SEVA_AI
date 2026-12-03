const express = require("express");
const cors = require("cors");
require("dotenv").config();
const pool = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("JAN-SEVA-AI Backend Running Successfully!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});