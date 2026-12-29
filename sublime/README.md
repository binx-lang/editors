# BinX in Sublime Text 4

You need this repository on your computer (`git clone https://github.com/binx-lang/editors`) and `binx` installed.

**The colors**

1. In Sublime Text, choose **Preferences > Browse Packages...**. A folder opens.
2. Copy `binx.tmLanguage` from this folder into its `User` folder.

**Errors, completion and formatting**

1. Open the command palette, run **Package Control: Install Package**, and choose **LSP**. (If Package Control isn't there yet, run **Install Package Control** first.)
2. In the command palette, run **Preferences: LSP Server Configurations**, and put this in the file on the right:

   ```json
   {
     "binx": {
       "enabled": true,
       "command": ["binx", "lsp"],
       "selector": "source.binx"
     }
   }
   ```

3. Open a `.bx` file. `binx` shows on the left of the status bar when the server is running.

If it doesn't start, write the full path instead of `"binx"`: the one `which binx` prints.

`binx.tmLanguage` is made from [`binx-grammar/`](../binx-grammar/binx.tmLanguage.json) by `npm run sync` in `vscode/`: change it there.
