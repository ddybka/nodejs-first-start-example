const usersModel = require("../models/users.model");

function getAllUsers(req, res) {
    res.json(usersModel.findAll());
}

function getUserById(req, res) {
    const id = Number(req.params.id);
    const user = usersModel.findById(id);

    if (!user) {
        return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json(user);
}

module.exports = {
    getAllUsers,
    getUserById,
};
