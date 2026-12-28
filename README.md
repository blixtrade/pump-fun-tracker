<p align="center">
  <img src="assets/hero.png" alt="Pump Fun Tracker" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/pump-fun-tracker/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/pump-fun-tracker?style=for-the-badge&logo=github&color=9945ff&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/pump-fun-tracker/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/pump-fun-tracker/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·  <b><a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-tracker">🔌 Memecoin API</a></b> ·

  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=pump-fun-tracker">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/pump-fun-tracker/issues">🤝 Good First Issues</a></b>
</p>

---

Every new pump.fun launch on Solana, live in your terminal, the moment it is created. Filter by dev buy, name or ticker, and see coins as they graduate from the bonding curve.

[![npm version](https://img.shields.io/npm/v/pump-fun-tracker?color=14f195)](https://www.npmjs.com/package/pump-fun-tracker) [![npm downloads](https://img.shields.io/npm/dm/pump-fun-tracker)](https://www.npmjs.com/package/pump-fun-tracker) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/pump-fun-tracker/) [![CI](https://github.com/blixtrade/pump-fun-tracker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/pump-fun-tracker/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/pump-fun-tracker/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/pump-fun-tracker/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="pump-fun-tracker terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-tracker"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-tracker"><b>Get an API key &rarr;</b></a>
</p>

> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/pump-fun-tracker?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-tracker)**.

## What it does

- Streams every new pump.fun token (about 1,000 to 2,000 an hour) with ticker, name, dev buy in SOL, starting market cap, dev wallet and mint.
- Filters: minimum or maximum dev buy, a regex on name or ticker, and an exclude regex for spam.
- Optional graduation alerts when a coin completes its bonding curve and moves to PumpSwap.
- `--json` prints one JSON object per line, so you can pipe it into `jq`, a database, or your own bot.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Run it with npx (no install):

```bash
npx -y pump-fun-tracker --min-dev-buy 1 --migrations
```

Or clone it:

```bash
git clone https://github.com/blixtrade/pump-fun-tracker.git
cd pump-fun-tracker
node bin/pump-fun-tracker.js --min-dev-buy 1 --migrations
```

To get a `pump-fun-tracker` command on your PATH, run `npm link` inside the folder.

## Example output

Real output from a run on 18 November 2026:

```text
Time      Ticker      Name                          Dev buy       Mcap  Dev        Mint
17:36:55  $<3CAKE     🍰 LUCIA’S CAKE              0.10 SOL   28.1 SOL  D5rT…1kt7  Cy7dd9PucwK6KdaLWkRZcoUWQnEkzPLWSyfspzQDpump
17:36:57  LUNA        Luna                         0.00 SOL   28.0 SOL  GJ7C…MRDP  DTzwPY9SiKD8oZ1RzXDzFYtthr1Pgad7Pt1G6GPGpump
17:37:13  BEANIE      Beanie Rabbit                0.03 SOL   28.0 SOL  7Ljd…JY5K  7VruFMCMcsXNKWYDKqDAGmEEoUzWHbXe5RFbio12yLvn
17:37:17  GRADUATED   left the bonding curve                                       Gx94NLRY5WJLujMbhs4x22HvCSzeVtUHP8Vj1MeCpump
17:37:23  solnava     solnava.trade                0.28 SOL   28.5 SOL  4YZv…79kf  EbTKiemwWpz4G6NnDiXWzaXCmvVk2TsG7kg9Uuzpump
```

## Options

```text
pump-fun-tracker: every new pump.fun launch, live in your terminal

Usage:
  pump-fun-tracker [options]

Options:
  --min-dev-buy <sol>   Only launches where the dev bought at least this much SOL
  --max-dev-buy <sol>   Only launches where the dev bought at most this much SOL
  --name <regex>        Only names or tickers matching this (case-insensitive)
  --exclude <regex>     Hide names or tickers matching this
  --migrations          Also show coins graduating from the bonding curve
  --limit <n>           Stop after n matching events
  --json                One JSON object per line (for piping into other tools)
  --help                Show this help

Examples:
  pump-fun-tracker --min-dev-buy 1
  pump-fun-tracker --name "cat|dog" --migrations
  pump-fun-tracker --json | jq .mint
```

## How it works

- Connects to the free PumpPortal websocket (`wss://pumpportal.fun/api/data`) and subscribes to new-token and migration events.
- Reconnects on its own with exponential backoff if the connection drops.
- Large dev buys (2 SOL or more) are highlighted.

## Limits

- Graduation messages only include the mint, so they show without a name.
- PumpPortal is a third-party service. If it is down, the tracker keeps retrying.

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/pump-fun-tracker/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/pump-fun-tracker/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/pump-fun-tracker)](https://github.com/blixtrade/pump-fun-tracker/graphs/contributors)

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [solana-rug-checker](https://github.com/blixtrade/solana-rug-checker) | Rug pull scanner for Solana and pump.fun tokens. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-wallet-tracker](https://github.com/blixtrade/solana-wallet-tracker) | Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-paper-trading](https://github.com/blixtrade/memecoin-paper-trading) | Practise Solana memecoin trading with fake SOL at real prices. |
| [memecoin-alert-bot](https://github.com/blixtrade/memecoin-alert-bot) | pump.fun alerts in Telegram and Discord. |
| [pump-fun-mcp](https://github.com/blixtrade/pump-fun-mcp) | An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=pump-fun-tracker)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=pump-fun-tracker)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=pump-fun-tracker)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { connect, makeFilter } from "pump-fun-tracker";

const matches = makeFilter({ minDevBuy: 1 });
const stream = connect({
  onLaunch: (t) => { if (matches(t)) console.log(t.symbol, t.mint); },
});
```


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

[MIT](LICENSE)
