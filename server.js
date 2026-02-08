const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Restaurant = require("./models/Restaurant");

const app = express();
app.use(express.json());

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

// 1) GET all restaurants (all columns)
app.get("/restaurants", async (req, res) => {
  try {
    const sortBy = req.query.sortBy;

    // 3) If sortBy exists: return selected columns + sort by restaurant_id
    if (sortBy) {
      const order = sortBy.toUpperCase() === "DESC" ? -1 : 1;

      const data = await Restaurant.find(
        {},
        { _id: 1, cuisine: 1, name: 1, city: 1, restaurant_id: 1 }
      ).sort({ restaurant_id: order });

      return res.json(data);
    }

    const restaurants = await Restaurant.find({});
    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// 2) GET restaurants by cuisine (all columns)
app.get("/restaurants/cuisine/:cuisine", async (req, res) => {
  try {
    const cuisine = req.params.cuisine;

    // Case-insensitive match (so japanese or Japanese both work)
    const restaurants = await Restaurant.find({
      cuisine: { $regex: `^${cuisine}$`, $options: "i" },
    });

    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// 4) GET Delicatessen AND city != Brooklyn (return cuisine, name, city only; exclude _id; sort by name)
app.get("/restaurants/Delicatessen", async (req, res) => {
  try {
    const restaurants = await Restaurant.find(
      { cuisine: "Delicatessen", city: { $ne: "Brooklyn" } },
      { _id: 0, cuisine: 1, name: 1, city: 1 }
    ).sort({ name: 1 });

    return res.json(restaurants);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));