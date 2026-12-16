# BinX for VS Code

Support for [BinX](https://github.com/binx-lang) `.bx` files:

- Syntax highlighting.
- Errors as you type, before you save: the same ones `binx check` gives, unused names included (shown faded).
- Hover: the type of any expression, a function's signature and its comment.
- Go to definition: functions, types, fields, variables, other files, and the standard library.
- Completion: names in scope, fields and methods after a `.`, a module's functions after `http.`.
- Format document: `binx fmt`.

All of it comes from the binx compiler (`binx lsp`), so the editor and the compiler always agree.

## Setup

Install binx and make sure `binx --version` works in a terminal. If binx isn't on your PATH, set `binx.path` in the settings to its full path. After updating binx, run **BinX: Restart the language server**.

## Building the extension

```sh
npm install
npm run package     # writes binx.vsix
code --install-extension binx.vsix
```
