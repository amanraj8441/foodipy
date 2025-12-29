const express = require('express');
const path = require('path');
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const orderRoutes = require("./routes/orderRoutes");
app.use("/api", orderRoutes);

const port = 3000;


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/food', (req, res) => {
  res.sendFile(path.join(__dirname, 'food.html'));
});
app.get('/sign', (req, res) => {
    res.sendFile(path.join(__dirname, 'sign.html'));
  });
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
function exploreFood() {
    window.location.href = '/food.html';
  }
  function chng() {
    window.location.href = '/sign.html';
  }
  function closebox(){
    window.location.href = '/';
  }
  function ok() {
    const confirmation =document.getElementById("confirmation");
        confirmation.style.display="none";
    window.location.href = '/food.html';
  }