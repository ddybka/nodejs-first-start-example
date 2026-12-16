require("dotenv").config();

const express = require("express");
const db = require("./config/db");
const usersRouter = require("./routes/users.routes");
const logger = require("./middlewares/logger.middleware");
const errorHandler = require("./middlewares/error.middleware");

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.send("Users API с MySQL работает.");
});

app.use("/api/users", usersRouter);
app.use(errorHandler);

async function start() {
    try {
        await db.query("SELECT 1");
        await db.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                age INT NOT NULL
            )
        `);

        const [rows] = await db.execute("SELECT COUNT(*) AS count FROM users");
        if (rows[0].count === 0) {
            await db.execute(
                "INSERT INTO users (name, age) VALUES (?, ?), (?, ?), (?, ?)",
                ["Аня", 12, "Иван", 13, "Маша", 11]
            );
        }

        app.listen(PORT, () => {
            console.log(`Сервер запущен: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Не удалось запустить приложение:", error.message);
        process.exit(1);
    }
}

start();
