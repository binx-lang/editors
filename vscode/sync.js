// Copies the grammar from ../binx-grammar (the one the website uses too),
// so the extension packs its own copy. `--check`: fail if it's out of date.
const fs = require("fs");
const path = require("path");
const from = path.join(__dirname, "..", "binx-grammar", "binx.tmLanguage.json");
const to = path.join(__dirname, "syntaxes", "binx.tmLanguage.json");
const src = fs.readFileSync(from, "utf8");
if (process.argv.includes("--check")) {
  const now = fs.existsSync(to) ? fs.readFileSync(to, "utf8") : "";
  if (now !== src) {
    console.error("syntaxes/binx.tmLanguage.json is out of date: run `npm run sync`");
    process.exit(1);
  }
  console.log("grammar up to date");
} else {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, src);
  console.log("copied the grammar");
}
