const db = require("../config/db");

async function findAll() {
  const [rows] = await db.execute(
    "SELECT id, name, age FROM users ORDER BY id"
  );
  return rows;
}

async function findById(id) {
  const [rows] = await db.execute(
    "SELECT id, name, age FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
}

module.exports = {
  findAll,
  findById,
};
