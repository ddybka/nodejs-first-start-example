const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const PORT = 3000;

app.use(express.json());

const filePath = path.join(__dirname, "users.json");
const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

app.get("/", (req, res) => {
    res.send("Users API работает. Откройте /api/users");
});

app.get("/api/users", (req, res) => {
    res.json(users);
});

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((item) => item.id === id);

    if (!user) {
        return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json(user);
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
