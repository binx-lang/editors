# BinX in PhpStorm, IntelliJ IDEA and the other JetBrains IDEs

You need this repository on your computer (`git clone https://github.com/binx-lang/editors`) and `binx` installed.

**The colors**

1. Open **Settings | Editor | TextMate Bundles**.
2. Click **+** and choose the `vscode` folder of this repository. JetBrains IDEs read the grammar of a VS Code extension.

**Errors, completion and formatting**

1. In **Settings | Plugins**, install **LSP4IJ** (by Red Hat, free) and restart the IDE.
2. Open **Settings | Languages & Frameworks | Language Servers (LSP4IJ)** and click **Import...**.
3. Choose this folder, `jetbrains`. The name, the command (`binx lsp`) and the files (`*.bx`) are filled in: confirm.
4. Open a `.bx` file.

If the server doesn't start, put the full path in the command: the one `which binx` prints, followed by ` lsp`.
