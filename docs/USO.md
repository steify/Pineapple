# Como usar o Pineapple Compiler

[English](USAGE.md) · [Voltar ao README](../README.pt-BR.md)

O Pineapple é escrito em TypeScript. Ele lê o script, transforma em JavaScript e executa vela a vela e tick a tick, no navegador ou no Node.js.

## Gerar
```bash
npm install
npm run build      # gera dist/ (CommonJS)
```

## Rodar um script
```js
const { compile, Run } = require('@steify/pineapple');
const prog = compile(source);               // em caso de erro, informa linha:coluna
const run = new Run(prog, { feeds, symInfo, sym: 'BINANCE:BTCUSDT', tf: '60', inputs: {} });
```
Detalhes da árvore sintática: [AST.md](../AST.md).

## Limites
Não há limite fixo de chamadas `request.*()` por padrão. A opção `maxSecs` de `Run` recusa scripts com chamadas únicas demais (referência: 40 nos planos comuns do TradingView e 64 nos profissionais; o TradingMiu usa 64). Laços param depois de 500.000 repetições ou 2 s por execução, para um script não travar quem o executa.
