const express = require("express");
const connectDB = require("./db/connect");
const User = require("./models/users");
require("dotenv").config();

const app = express();
const port = 3000;

app.use(express.json()); 

connectDB();


app.post("/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400)({ error: "Name and email are required" });
    }

    const newUser = new User({ name, email });
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err });
  }
});


app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); 
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err });
  }
});

app.post("/find-user", async (req, res) => {
  try {
    const { email } = req.body;  
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});


app.delete("/delete-user", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const deletedUser = await User.findOneAndDelete({ email });
    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully", user: deletedUser });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});



app.get("/", (req, res) => {
  res.send("API is working");
});





app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
