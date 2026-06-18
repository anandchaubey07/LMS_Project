const Payment = require("../models/Payment");

const createPayment = async (req, res) => {
    try {
        const { amount, paymentMethod, status, userId } = req.body;

        const payment = await Payment.create({
            amount,
            paymentMethod,
            status,
            userId,
        });

        res.status(201).json(payment);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate("userId");

        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createPayment,
    getPayments,
};
