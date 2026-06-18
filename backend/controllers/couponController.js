const Coupon = require("../models/Coupon");

const createCoupon = async (req, res) => {
    try {
        const { code, discount, isActive } = req.body;

        const coupon = await Coupon.create({
            code,
            discount,
            isActive,
        });

        res.status(201).json(coupon);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find();

        res.status(200).json(coupons);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createCoupon,
    getCoupons,
};