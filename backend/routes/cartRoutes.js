
const express = require("express");
const router = express.Router();

const Cart = require("../models/Cart");
const Product = require("../models/Product");
const jwt = require("jsonwebtoken");

// Authentication Middleware
const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Access denied. Token required."
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.userId = decoded.userId;
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// POST: Add Product to Cart
router.post("/add", authMiddleware, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        const qty = Number(quantity ?? 1);

        if (!productId || !Number.isInteger(qty) || qty < 1) {
            return res.status(400).json({
                message: "Valid productId and quantity are required"
            });
        }

        // Find product
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Check stock
        if (qty > product.stock) {
            return res.status(400).json({
                message: "Not enough stock available"
            });
        }

        // Find user's cart
        let cart = await Cart.findOne({
            user: req.userId
        });

        if (!cart) {
            cart = new Cart({
                user: req.userId,
                items: []
            });
        }

        // Check existing product
        const itemIndex = cart.items.findIndex(
            item => item.product.toString() === productId
        );

        if (itemIndex > -1) {
            const newQuantity =
                cart.items[itemIndex].quantity + qty;

            if (newQuantity > product.stock) {
                return res.status(400).json({
                    message: "Requested quantity exceeds available stock"
                });
            }

            cart.items[itemIndex].quantity = newQuantity;

        } else {
            cart.items.push({
                product: productId,
                quantity: qty
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;
