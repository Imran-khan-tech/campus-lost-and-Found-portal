
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    listingType: {
        type: String,
        enum: ["Lost", "Found"],
        required: true
    },

    status: {
        type: String,
        enum: ["Available", "Claimed", "Returned"],
        default: "Available"
    },

    imageUrl: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

const Item = mongoose.model("Item", itemSchema);

module.exports = Item;
