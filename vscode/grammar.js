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

// `select` and its `after` line: names everywhere else.
const colors = (start, line) => {
  const p = grammar.repository.keyword.patterns.find((p) => p.match.startsWith(start));
  assert.ok(p, `${start} has a color`);
  return (line.match(new RegExp(p.match, "g")) || []).length;
};
const [select, after] = ["\\bselect", "\\bafter"];
assert.equal(colors(select, "    select {"), 1);
assert.equal(colors(select, "let word = select { w = words.receive() -> w ?? \"\", after 100 -> \"late\" }"), 1);
assert.equal(colors(select, "let picked = form.select(\"city\")"), 0);
assert.equal(colors(after, "      after 5_000 -> print(\"late\")"), 1);
assert.equal(colors(after, "      after turn % 2 -> {}"), 1);
assert.equal(colors(after, "let after = before + 1"), 0);
assert.equal(colors(after, "  after -> \"later\""), 0);
console.log("ok: the grammar colors catch, select and after where they're keywords");
