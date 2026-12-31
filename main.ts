import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
// Latin1 round-trips every byte, including BOM and CR.
const text = readFileSync("/input/" + name, "latin1");
let lines: string[] = [];
if (text.length > 0) {
  lines = text.split("\n");
  if (lines[lines.length - 1] === "") lines.pop(); // trailing LF
  lines.reverse();
}
const out = lines.map((line) => line + "\n").join("");
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out, "latin1");
