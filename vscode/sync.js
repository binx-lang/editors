// Copies the grammar from ../binx-grammar (the one the website uses too) to
// the editors that need their own: the VS Code extension packs a copy, and
// Sublime Text reads the older XML form. `--check`: fail if one is out of date.
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "binx-grammar", "binx.tmLanguage.json"), "utf8");

const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** A JSON value as a property list, the form TextMate grammars began in. */
function plist(value, indent) {
  const inner = indent + "  ";
  if (typeof value === "string") return `${indent}<string>${escape(value)}</string>\n`;
  if (Array.isArray(value)) return `${indent}<array>\n${value.map((v) => plist(v, inner)).join("")}${indent}</array>\n`;
  if (value && typeof value === "object") {
    const pairs = Object.entries(value).map(([k, v]) => `${inner}<key>${escape(k)}</key>\n${plist(v, inner)}`);
    return `${indent}<dict>\n${pairs.join("")}${indent}</dict>\n`;
  }
  throw new Error(`the grammar has a value a property list can't hold here: ${JSON.stringify(value)}`);
}

const { $schema, ...grammar } = JSON.parse(src);
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n' +
  `<plist version="1.0">\n${plist(grammar, "")}</plist>\n`;

const copies = {
  "vscode/syntaxes/binx.tmLanguage.json": src,
  "sublime/binx.tmLanguage": xml,
};

let old = false;
for (const [name, text] of Object.entries(copies)) {
  const to = path.join(root, name);
  if (process.argv.includes("--check")) {
    if (!fs.existsSync(to) || fs.readFileSync(to, "utf8") !== text) {
      console.error(`${name} is out of date: run \`npm run sync\``);
      old = true;
    }
  } else {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, text);
    console.log(`wrote ${name}`);
  }
}
if (old) process.exit(1);
if (process.argv.includes("--check")) console.log("the grammars are up to date");
