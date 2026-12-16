const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(__dirname, "users.json");
const fileContent = fs.readFileSync(filePath, "utf-8");
const users = JSON.parse(fileContent);

console.log("Все пользователи:");
console.log(users);

console.log("\nИмена:");
for (const user of users) {
    console.log(user.name);
}
