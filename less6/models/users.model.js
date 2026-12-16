const { users } = require("../config/data");

function findAll() {
    return users;
}

function findById(id) {
    return users.find((user) => user.id === id);
}

module.exports = {
    findAll,
    findById,
};
