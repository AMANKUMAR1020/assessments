const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: ["A", "B", "C", "E"],
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        totalRating: {
            type: Number,
            required: true,
        },
        userRating: [
            {
                type: Number,
                type: mongoose.Schema.Types.ObjectId, //
                ref: "User",
            },
        ],
        userid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        productid: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
        },
        
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("Product", productSchema);