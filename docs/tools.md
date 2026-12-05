# Tool contracts

Every tool is annotated with `readOnlyHint: true` and returns JSON with a top-level `data_as_of` field.

## `get_overview`

No parameters.

```json
{
  "data_as_of": "2026-01-27",
  "accounts": [{ "id": "checking", "name": "Checking", "balance": 1842.50 }],
  "investments_value": 8600.70,
  "pending_cash": 15.00,
  "huchas": 3620.00,
  "net_worth": 14109.40
}
```

## `list_transactions`

| Param | Type | Notes |
|---|---|---|
| `from` | date | required |
| `to` | date | required |
| `account` | string | optional |
| `category` | string | optional |
| `min_amount` | number | optional, absolute value in euros |
| `limit` | int | default 100, max 500 |
| `offset` | int | default 0 |

## `get_monthly_summary`

| Param | Type | Notes |
|---|---|---|
| `from_month` | `YYYY-MM` | required |
| `to_month` | `YYYY-MM` | required |
| `group_by` | `category` \| `account` \| `none` | default `none` |

Per month: `income`, `consumption`, `savings`, `savings_rate`, `contributions`, `one_off`, and optionally `breakdown`.

## `get_investments`

Optional `account`. Returns `invested_self`, `current_value`, `pending_cash`, `value_updated_at`, `breakdown[]` and `investment_tx_sum` (sum of `Investment` transactions for that account) so drift between records is visible.

## `get_huchas`

Savings jars: `name`, `balance`, `monthly`.

## `get_categories`

Categories and subcategories. UI fields (colors, sort order) are never exposed.

## `get_snapshots`

Investment value history: `account`, `date`, `invested_self`, `current_value`. Optional `account`, `from`, `to`.

## `get_upcoming_payments`

Detects recurring charges from transaction history (same merchant, similar amount, regular period) and projects the next ones within `days` (default 30). Returns `merchant`, `expected_date`, `expected_amount`, `period_days`, `confidence`.
