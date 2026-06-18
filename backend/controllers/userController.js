const User = require("../models/User");

const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        const user = await User.create({
            name,
            email,
            password,
            role,
        });

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    createUser,
    getUsers,
};