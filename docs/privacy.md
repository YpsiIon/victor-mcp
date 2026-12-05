# Privacy and data minimization

- **Exposed:** dates, amounts, accounts, categories, merchant and comment fields.
- **Never exposed:** UI fields (colors, sort order). The finance database holds no IBANs, ID numbers, cards or credentials.
- **Optional:** `EXPOSE_COMMENTS=false` drops the free-text `comment` field while keeping `merchant` (needed to detect subscriptions and refunds).
- **Merchant can contain people's names** (e.g. incoming transfers). Automatic anonymization is unreliable and degrades analysis, so the default is to keep it; decide based on your own threat model.
- **Logs:** each tool call logs timestamp, tool, parameters and row count. Transaction contents are never logged.
- **Third parties:** whatever the connector returns is processed by the AI provider to answer you. Keep that in mind before connecting real data.
