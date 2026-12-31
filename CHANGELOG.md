# Changelog

## Unreleased / Ainda sem versão
**English**
- Live `request.security`: when a chart bar closes, the script reads the higher-timeframe candle of that bar. It used to read one
  candle ahead whenever both closed together, so live results differed from the history.

**Português**
- `request.security` ao vivo: no fechamento de uma vela do gráfico, o script lê o candle do tempo maior daquela vela. Quando os dois
  fechavam juntos, ele lia um candle adiantado, e o resultado ao vivo ficava diferente do histórico.

## 1.0.3 — 2026-12-31
**English**
- `str.tostring(price, str.tostring(syminfo.mintick))`: the price is written with the symbol's decimals. The tick size used as a
  format ("0.01") left a literal "1" in place of the last digit, so 468.27 became 468.31.

**Português**
- `str.tostring(preço, str.tostring(syminfo.mintick))`: o preço sai com as casas decimais do ativo. O mintick usado como formato
  ("0.01") deixava um "1" no lugar do último dígito, e 468,27 virava 468.31.

## 1.0.2 — 2026-12-30
Review of the whole language against the Pine Script® manual. Results of scripts and backtests may change.
/ Revisão da linguagem inteira contra o manual do Pine Script®. Resultados de scripts e backtests podem mudar.

**English**
- Strategies: each `strategy.exit` fills once per trade (partial exits used to close the whole position in pieces) and reserves its
  quantity; FIFO closing; margin calls, `margin_long`/`margin_short` (100% by default in v6) and orders without funds rejected;
  `risk.max_position_size` reduces the entry; absolute and relative levels together in v6; no slippage on limit orders; `when` in v5.
- Time: time zones and sessions in `time()`, `time_close()`, `hour()`, `timestamp()`, `str.format_time()`…; `bars_back`; calendar months
  (a monthly `request.security` could close a day early).
- History: `x[5]` in local scopes is the last value evaluated up to that bar; `(high - low)[1]` is kept on every bar.
- Language: `bool` is never `na` in v6; the `for` limit is re-evaluated on each iteration; `varip` fields; `copy()` of objects; nested
  `request.security`; in v5, `and`/`or` evaluate both sides and constant integer division truncates.
- Text and collections: `str.format` (numbers, currency, percent, dates, quotes), enum titles, `array.slice` as a window over the
  original, sorting of strings/`na`/objects, errors on empty arrays and invalid indexes.
- New: `ta.range`, `ta.mode`, `ta.kcw`, `ta.vwap`/`wad`/`wvad`/`iii` variables, array statistics, matrix algebra and tests, `chart.is_*`.

**Português**
- Estratégias: cada `strategy.exit` executa uma vez por operação (a saída parcial fechava a posição inteira em pedaços) e reserva a sua
  quantidade; fechamento FIFO; chamada de margem, `margin_long`/`margin_short` (100% por padrão na v6) e recusa de ordem sem capital;
  `risk.max_position_size` reduz a entrada; níveis absoluto e relativo juntos na v6; limite sem slippage; `when` na v5.
- Tempo: fuso horário e sessões em `time()`, `time_close()`, `hour()`, `timestamp()`, `str.format_time()`…; `bars_back`; meses do
  calendário (um `request.security` mensal podia fechar um dia antes).
- Histórico: `x[5]` em escopo local é o último valor avaliado até aquela vela; `(high - low)[1]` é gravado em toda vela.
- Linguagem: `bool` nunca é `na` na v6; o limite do `for` é recalculado a cada volta; campos `varip`; `copy()` de objetos;
  `request.security` aninhado; na v5, `and`/`or` avaliam os dois lados e a divisão entre inteiros constantes é truncada.
- Textos e coleções: `str.format` (números, moeda, porcentagem, datas, aspas), título de enum, `array.slice` como janela da lista
  original, ordenação de textos/`na`/objetos, erro em lista vazia e índice inválido.
- Novos: `ta.range`, `ta.mode`, `ta.kcw`, variáveis `ta.vwap`/`wad`/`wvad`/`iii`, estatísticas de arrays, álgebra e testes de matrizes,
  `chart.is_*`.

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
