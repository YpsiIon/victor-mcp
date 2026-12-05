<div align="center">

# V.I.C.T.O.R. MCP

**Virtual Intelligence for Cash, Trends, Outlays & Returns**

Let Claude analyze your finances. Without ever being able to touch them.

![status](https://img.shields.io/badge/status-reference%20architecture-blue) ![license](https://img.shields.io/badge/license-MIT-green) ![mcp](https://img.shields.io/badge/MCP-remote%20server-purple) ![auth](https://img.shields.io/badge/auth-OAuth%202.1-black) ![mode](https://img.shields.io/badge/access-read--only-brightgreen)

<img src="docs/assets/demo-conversation.png" alt="Example V.I.C.T.O.R. conversation using demo data" width="720">

<sub>Example answer built from <code>fixtures/demo-state.json</code>. All data is fictional.</sub>

</div>

---

A remote, **read-only** [Model Context Protocol](https://modelcontextprotocol.io) server that lets an AI assistant (Claude) analyze a personal finance database without ever being able to change it. It runs on Cloudflare Workers, authenticates with OAuth 2.1 through Cloudflare Access, and reads data from [M.I.D.A.S.](https://github.com/YpsiIon/midas) through a single RPC method.

V.I.C.T.O.R. is the analyst persona that uses this connector: it answers questions such as *"what's my real savings rate this year?"*, *"which subscriptions did I forget about?"* or *"is my portfolio drifting from what I actually invested?"*.

> **Status:** reference architecture. Tool contracts, auth flow, security model and a demo mode with fictional data. Bring your own data source.


## Why read-only matters

Giving an AI agent access to your finances is useful only if you can trust it not to touch anything. "The prompt says don't write" is not a guarantee. Here the guarantee is architectural:

- The Worker has **no database binding** and **no HTTP access** to the finance API.
- Its only binding exposes **one method**: `getState()`.
- Every tool is marked `readOnlyHint: true`.

Even a bug, a prompt injection or a misbehaving model cannot create, edit or delete data, because no write path exists.

## Architecture

```mermaid
flowchart LR
    C[Claude<br/>custom connector] -- OAuth 2.1 --> V[victor-mcp Worker<br/>/mcp]
    V -- login --> A[Cloudflare Access<br/>SaaS / OIDC app<br/>1 allowed email]
    V -- service binding --> R[M.I.D.A.S. ReadOnly<br/>getState]
    R --> D[(D1)]
    V -- tokens --> K[(OAUTH_KV)]
    V -- structured logs --> L[Workers Logs]
```

## Tools

All amounts are returned in euros with two decimals (converted from integer cents). All dates are ISO `YYYY-MM-DD`. Every response includes `data_as_of`: the date of the most recently created transaction, so the model knows how fresh the data is.

| Tool | Parameters | Returns | Typical use |
|---|---|---|---|
| `get_overview` | — | Balance per account, investments, savings jars, net worth | Quick snapshot, liquidity, net worth |
| `list_transactions` | `from`, `to`, `account?`, `category?`, `min_amount?`, `limit` (≤500), `offset` | Transactions with all fields | Patterns, subscriptions, outliers |
| `get_monthly_summary` | `from_month`, `to_month`, `group_by` (`category`\|`account`\|`none`) | Income, consumption, savings, contributions, one-offs per month | Savings rate, trends, comparisons |
| `get_investments` | `account?` | Positions, per-fund breakdown, sum of `Investment` transactions | Returns, fees, concentration, drift |
| `get_huchas` | — | Savings jars with balance and monthly contribution | Goal tracking |
| `get_categories` | — | Current categories and subcategories | Interpreting the classification |
| `get_snapshots` | `account?`, `from?`, `to?` | Investment value history | Performance over time |
| `get_upcoming_payments` | `days?` (default 30) | Recurring charges detected by merchant, amount and period | Predicting cash needs |

Full contracts: [docs/tools.md](docs/tools.md). Aggregation rules: [docs/calculation-rules.md](docs/calculation-rules.md).

## Example conversation

> **You:** How much did I really save in January, ignoring the festival tickets?
>
> **V.I.C.T.O.R.** *(calls `get_monthly_summary` from 2026-01 to 2026-01)*: Income 1 850,00 €, regular consumption 847,28 €, savings 1 002,72 € (54 %). The festival (420,00 €) is flagged as a one-off and excluded from the rate; including it, the month still closes +582,72 €.

## Demo mode

`DEMO_MODE=true` makes every tool answer from [`fixtures/demo-state.json`](fixtures/demo-state.json) instead of the service binding, so you can connect the server to Claude and try it without any real data.

## Repository layout

```
victor-mcp/
├── src/
│   ├── index.ts          # OAuth provider + MCP server wiring
│   ├── tools.ts          # Tool definitions (schemas, annotations)
│   └── source.ts         # Data source: service binding or demo fixtures
├── fixtures/demo-state.json
├── prompts/victor.example.md   # Example analyst instructions
├── docs/
│   ├── tools.md
│   ├── auth.md
│   ├── calculation-rules.md
│   └── privacy.md
└── wrangler.example.toml
```

## Revoking access

From fastest to most final: disable the connector in Claude → revoke the session or remove your email from the Access policy → delete the Access application or deploy an empty Worker. None of these affect the finance app itself.

## License

MIT — see [LICENSE](LICENSE).
