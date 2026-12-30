# Changelog

## 1.0.1 — 2026-12-30
**English**
- Fixed: the history of built-in variables (`strategy.position_size[1]`, `ta.tr[1]`, `hour[1]`…) skipped the bars on which that part
  of the script did not run (after `and`/`or`/`?:`, inside `if` or inside a function). It is now recorded once on every bar.

**Português**
- Corrigido: o histórico das variáveis embutidas (`strategy.position_size[1]`, `ta.tr[1]`, `hour[1]`…) pulava as velas em que aquele
  trecho do script não rodava (depois de `and`/`or`/`?:`, dentro de `if` ou de função). Agora é gravado uma vez em toda vela.

## 1.0.0 — 2026
First public release. / Primeira versão pública.

**English**
- Lexer, parser and scope resolver for Pine Script® v6, generating JavaScript that runs bar by bar and tick by tick.
- `ta.*`, `math.*`, `str.*`, arrays, maps, matrices, user types and methods, libraries (`import`).
- `request.security` and other `request.*` calls, strategies with the strategy tester, drawings (`line`, `label`, `box`,
  `polyline`, `table`), `log.*`, `alert()` and `alertcondition()`.
- Loop and request limits so a script cannot freeze its host. Runs in the browser and in Node.js.

**Português**
- Lexer, parser e resolução de escopos para Pine Script® v6, gerando JavaScript que roda vela a vela e tick a tick.
- `ta.*`, `math.*`, `str.*`, arrays, maps, matrizes, tipos e métodos do usuário, bibliotecas (`import`).
- `request.security` e as demais chamadas `request.*`, estratégias com o testador, desenhos (`line`, `label`, `box`,
  `polyline`, `table`), `log.*`, `alert()` e `alertcondition()`.
- Limites de laços e de chamadas para um script não travar quem o executa. Roda no navegador e no Node.js.
