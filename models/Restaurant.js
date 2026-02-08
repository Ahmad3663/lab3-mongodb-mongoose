const mongoose = require("mongoose");

const RestaurantSchema = new mongoose.Schema(
  {
    address: {
      building: { type: String, default: null },
      street: { type: String, default: null },
      zipcode: { type: String, default: null },
    },
    city: { type: String, default: null },
    cuisine: { type: String, default: null },
    name: { type: String, default: null },
    restaurant_id: { type: String, default: null },
  },
  { collection: "Restaurants" } // IMPORTANT: matches your collection name in Atlas
);

module.exports = mongoose.model("Restaurant", RestaurantSchema);