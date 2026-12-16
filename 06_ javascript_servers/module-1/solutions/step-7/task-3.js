import fs from "node:fs";

const text = fs.readFileSync("notes.txt", "utf8");
fs.writeFileSync("notes-upper.txt", text.toUpperCase());
