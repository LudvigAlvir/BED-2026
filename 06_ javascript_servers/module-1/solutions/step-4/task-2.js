const fs = require("node:fs");

const text = fs.readFileSync("secret.txt", "utf8");
console.log(text);
