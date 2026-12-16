const express = require("express");
const usersRouter = require("./routes/users.routes");
const logger = require("./middlewares/logger.middleware");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.send("Структурированный Users API работает.");
});

app.use("/api/users", usersRouter);

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});
