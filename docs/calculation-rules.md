# Calculation rules

Aggregations are computed in the Worker, with one implementation, so totals never depend on how the model interprets raw data in a given conversation. The rules match M.I.D.A.S. exactly.

| Concept | Rule |
|---|---|
| Sign | Negative = out, positive = in. |
| Income | Category `Income`. |
| Consumption | Net sum per category for everything except `Income`, `Savings`, `Investment`. |
| Refunds / shared bills | Positive amount in the original category, never income. |
| Contributions | `Savings` + `Investment`, negative leg only (avoids double counting unlinked transfers). |
| Net worth | Accounts (negatives included) + jars + investment value + pending cash. |
| Monthly savings | Income − consumption. |
| One-offs | `exclude_from_month = 1`: out of averages and rates, reported on its own line. |
| Balances | Only the current balance is reliable. |
| Currency | EUR. |

## Data quality signals

Manual capture means the biggest risk is a forgotten transaction. The analyst should flag anomalous gaps (e.g. a week with no `Food` spending) and negative account balances, which usually point to missing data.
