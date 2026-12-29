# BinX editor support

| Folder | What it is |
|---|---|
| [`binx-grammar/`](binx-grammar/binx.tmLanguage.json) | The TextMate grammar for `.bx` files (scope `source.binx`). The website uses it to highlight code in the docs, through Shiki. |
| [`vscode/`](vscode/) | The VS Code extension: the grammar, plus errors as you type, hover, go to definition, completion and formatting from `binx lsp`. |
| [`jetbrains/`](jetbrains/) | PhpStorm, IntelliJ IDEA and the others: a template for the LSP4IJ plugin, and how to add the colors. |
| [`sublime/`](sublime/) | Sublime Text 4: the grammar in the form it reads, and how to add the language server. |

## Other editors

Any editor that speaks the Language Server Protocol can use `binx lsp` (it talks over stdin and stdout). Step by step: [Editors and autocomplete](https://github.com/binx-lang/compiler/blob/main/docs/editors.md#setting-it-up). For example:

- **Neovim** (0.11+):
  ```lua
  vim.filetype.add({ extension = { bx = "binx" } })
  vim.lsp.config("binx", { cmd = { "binx", "lsp" }, filetypes = { "binx" }, root_markers = { "binx.json" } })
  vim.lsp.enable("binx")
  ```
- **Helix** (`languages.toml`):
  ```toml
  [language-server.binx]
  command = "binx"
  args = ["lsp"]

  [[language]]
  name = "binx"
  scope = "source.binx"
  file-types = ["bx"]
  comment-token = "//"
  language-servers = ["binx"]
  ```
- **Zed** takes a new language only through an extension of its own, which BinX doesn't have yet.

## License

Apache License, Version 2.0: see [LICENSE](LICENSE) and [NOTICE](NOTICE).
