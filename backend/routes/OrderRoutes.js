
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

// 1. POST - Create Order + Automatically Update Stock
router.post("/", async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { orderId, customer, products } = req.body;

        if (!customer || !Array.isArray(products) || products.length === 0) {
            return res.status(400).json({
                message: "Customer details and products are required"
            });
        }

        // Validate product IDs and quantities
        for (const item of products) {
            if (
                !item.productId ||
                !mongoose.Types.ObjectId.isValid(item.productId)
            ) {
                return res.status(400).json({
                    message: "Invalid product ID. Please refresh your cart and try again."
                });
            }

            if (
                !Number.isInteger(Number(item.quantity)) ||
                Number(item.quantity) <= 0
            ) {
                return res.status(400).json({
                    message: "Invalid product quantity"
                });
            }
        }

        let savedOrder;

        await session.withTransaction(async () => {

            // Combine duplicate products
            const quantityMap = {};

            for (const item of products) {
                const id = item.productId.toString();

                quantityMap[id] =
                    (quantityMap[id] || 0) + Number(item.quantity);
            }

            const productIds = Object.keys(quantityMap);

            // Fetch actual products from MongoDB
            const databaseProducts = await Product.find({
                _id: { $in: productIds }
            }).session(session);

            if (databaseProducts.length !== productIds.length) {
                throw new Error("One or more products were not found");
            }

            const productMap = new Map(
                databaseProducts.map(product => [
                    product._id.toString(),
                    product
                ])
            );

            // Check stock availability
            for (const id of productIds) {
                const product = productMap.get(id);
                const requestedQuantity = quantityMap[id];

                if (product.stock < requestedQuantity) {
                    throw new Error(
                        `Insufficient stock for ${product.name}. Available stock: ${product.stock}`
                    );
                }
            }

            // Decrease stock safely
            for (const id of productIds) {
                const result = await Product.updateOne(
                    {
                        _id: id,
                        stock: { $gte: quantityMap[id] }
                    },
                    {
                        $inc: { stock: -quantityMap[id] }
                    },
                    { session }
                );

                if (result.modifiedCount !== 1) {
                    throw new Error(
                        "Stock changed during checkout. Please try again."
                    );
                }
            }

            // Create order using actual database product details
            const orderProducts = products.map(item => {
                const product = productMap.get(
                    item.productId.toString()
                );

                return {
                    productId: product._id,
                    name: product.name,
                    image: product.image,
                    price: product.price,
                    quantity: Number(item.quantity)
                };
            });

            const totalAmount = orderProducts.reduce(
                (total, item) =>
                    total + item.price * item.quantity,
                0
            );

            const newOrder = new Order({
                orderId,
                customer,
                products: orderProducts,
                totalAmount,
                status: "Order Placed"
            });

            const result = await newOrder.save({ session });
            savedOrder = result;
        });

        res.status(201).json({
            message: "Order placed successfully and stock updated",
            order: savedOrder
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });

    } finally {
        await session.endSession();
    }
});

// 2. GET - Get All Orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// 3. GET - Get Single Order
router.get("/:id", async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(400).json({
            message: "Invalid Order ID"
        });
    }
});

// 4. PUT - Update Order Status
router.put("/:id", async (req, res) => {
    try {
        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order status updated successfully",
            order: updatedOrder
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE - Delete Order
router.delete("/:id", async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(
            req.params.id
        );

        if (!deletedOrder) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid Order ID"
        });
    }
});

module.exports = router;
