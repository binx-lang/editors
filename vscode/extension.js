// The BinX extension: starts `binx lsp` and lets VS Code talk to it.
// Errors as you type, hover, go to definition, completion and formatting
// all come from the binx compiler itself.

const vscode = require("vscode");
const { LanguageClient } = require("vscode-languageclient/node");

let client;

function start() {
  const command = vscode.workspace.getConfiguration("binx").get("path") || "binx";
  client = new LanguageClient(
    "binx",
    "BinX",
    { command, args: ["lsp"] },
    { documentSelector: [{ scheme: "file", language: "binx" }] },
  );
  return client.start().catch((err) => {
    vscode.window.showErrorMessage(
      `BinX: couldn't start \`${command} lsp\` (${err.message}). Install binx, or set "binx.path" in the settings.`,
    );
  });
}

async function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("binx.restartServer", async () => {
      if (client) await client.stop();
      await start();
    }),
    vscode.workspace.onDidChangeConfiguration(async (e) => {
      if (e.affectsConfiguration("binx.path")) {
        if (client) await client.stop();
        await start();
      }
    }),
  );
  await start();
}

function deactivate() {
  return client ? client.stop() : undefined;
}

module.exports = { activate, deactivate };
