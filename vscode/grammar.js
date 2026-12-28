// What the grammar colors, where a word means something only in its place.
// Usage: node grammar.js
const assert = require("assert");
const path = require("path");
const grammar = require(path.join(__dirname, "..", "binx-grammar", "binx.tmLanguage.json"));

const word = grammar.repository.keyword.patterns.find((p) => p.match.includes("catch"));
assert.ok(word, "`catch` has a color");
const colored = (line) => (line.match(new RegExp(word.match, "g")) || []).length;

// After a value it's a keyword.
assert.equal(colored("let x = load(0) catch e {"), 1);
assert.equal(colored("} catch NotFound(e) {"), 1);
assert.equal(colored("load(0) catch Invalid { 1 } catch _ { 2 }"), 2);
assert.equal(colored("let rate = fetch() catch 0"), 1);
assert.equal(colored("fs.remove(path) catch _ {}"), 1);

// Elsewhere it's a name like another.
assert.equal(colored("let catch = 5"), 0);
assert.equal(colored("print(catch + some)"), 0);
assert.equal(colored("fn catch(x: Int) -> Int {"), 0);
console.log("ok: the grammar colors catch where it's a keyword");
