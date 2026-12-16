const readline = require("node:readline");

const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

terminal.question("Как тебя зовут? ", (name) => {
    console.log(`Привет, ${name}!`);
    terminal.close();
});
