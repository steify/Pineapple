# Using the Pineapple Compiler

[Português](USO.md) · [Back to the README](../README.md)

Pineapple is written in TypeScript. It reads the script, turns it into JavaScript and runs it bar by bar and tick by tick, in the browser or in Node.js.

## Build
```bash
npm install
npm run build      # builds dist/ (CommonJS)
```

## Run a script
```js
const { compile, Run } = require('@steify/pineapple');
const prog = compile(source);               // throws with line:column on errors
const run = new Run(prog, { feeds, symInfo, sym: 'BINANCE:BTCUSDT', tf: '60', inputs: {} });
```
Syntax tree details: [AST.md](../AST.md).

## Limits
There is no hard limit on `request.*()` calls by default. The `maxSecs` option of `Run` rejects scripts with too many unique calls (reference: 40 on common TradingView plans, 64 on professional ones; TradingMiu uses 64). Loops stop after 500,000 iterations or 2 s per run, so a script cannot freeze the host.
