import fs from "node:fs";

const text = fs.readFileSync("notes.txt", "utf8");
console.log(text);
