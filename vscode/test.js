// Talks to `binx lsp` through vscode-jsonrpc, the protocol library the
// extension's client runs on, and checks the answers VS Code would get.
// Usage: node test.js [path to binx]
const assert = require("assert");
const cp = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const rpc = require("vscode-jsonrpc/node");

const binx = process.argv[2] || "binx";
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "binx-vscode-"));
const file = path.join(fs.realpathSync(dir), "main.bx");
const text = 'type User {\n  name: String\n}\n\nfn main() {\n  let ana = User(name: "Ana")\n  print(ana.name)\n}\n';
fs.writeFileSync(file, text);
const uri = "file://" + file;

(async () => {
  const child = cp.spawn(binx, ["lsp"], { env: { ...process.env, BINX_HOME: path.join(dir, "home") } });
  const conn = rpc.createMessageConnection(
    new rpc.StreamMessageReader(child.stdout),
    new rpc.StreamMessageWriter(child.stdin),
  );
  const diagnostics = [];
  let waiting = null;
  conn.onNotification("textDocument/publishDiagnostics", (p) => {
    diagnostics.push(p);
    if (waiting) waiting();
  });
  const nextDiagnostics = () => new Promise((r) => (waiting = r));
  conn.listen();

  const init = await conn.sendRequest("initialize", { processId: process.pid, rootUri: null, capabilities: {} });
  assert.ok(init.capabilities.hoverProvider);
  assert.equal(init.serverInfo.name, "binx");
  conn.sendNotification("initialized", {});

  let d = nextDiagnostics();
  conn.sendNotification("textDocument/didOpen", {
    textDocument: { uri, languageId: "binx", version: 1, text: text.replace("ana.name", "ana.nme") },
  });
  await d;
  const last = diagnostics[diagnostics.length - 1];
  assert.equal(last.uri, uri);
  assert.match(last.diagnostics[0].message, /nme/);
  assert.equal(last.diagnostics[0].range.start.line, 6);

  d = nextDiagnostics();
  conn.sendNotification("textDocument/didChange", {
    textDocument: { uri, version: 2 },
    contentChanges: [{ text }],
  });
  await d;
  assert.deepEqual(diagnostics[diagnostics.length - 1].diagnostics, []);

  const hover = await conn.sendRequest("textDocument/hover", {
    textDocument: { uri },
    position: { line: 6, character: 8 },
  });
  assert.match(hover.contents.value, /ana: User/);

  const def = await conn.sendRequest("textDocument/definition", {
    textDocument: { uri },
    position: { line: 6, character: 12 },
  });
  assert.equal(def.uri, uri);
  assert.equal(def.range.start.line, 1);

  const items = await conn.sendRequest("textDocument/completion", {
    textDocument: { uri },
    position: { line: 6, character: 12 },
  });
  assert.ok(items.some((i) => i.label === "name"));

  await conn.sendRequest("shutdown");
  conn.sendNotification("exit");
  const code = await new Promise((r) => child.on("exit", r));
  assert.equal(code, 0);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log("ok: binx lsp answers the VS Code client");
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
