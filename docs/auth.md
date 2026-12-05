# Authentication

Claude's requests come from Anthropic's cloud, not from your device, so the interactive Access login used by a web app cannot be reused as is. The connector uses **OAuth 2.1 with Cloudflare Access as identity provider** (Cloudflare's "Access for SaaS" pattern) and `workers-oauth-provider`.

```mermaid
sequenceDiagram
    participant C as Claude
    participant V as victor-mcp
    participant A as Cloudflare Access
    C->>V: GET /authorize (Dynamic Client Registration)
    V->>A: redirect to Access login (OIDC)
    A-->>V: /callback with code
    V->>A: exchange code → id_token
    V->>V: verify JWT, check email == allowed email
    V-->>C: own access token (expiring, refreshable)
    C->>V: POST /mcp (Bearer token)
```

## Cloudflare Zero Trust setup

1. New **SaaS / OIDC** application, e.g. "V.I.C.T.O.R. MCP", callback `https://<your-domain>/callback`.
2. Policy: **Allow** only your email. Nobody else.
3. Identity provider: One-Time PIN or your usual IdP.

## Worker secrets

```
wrangler secret put ACCESS_CLIENT_ID
wrangler secret put ACCESS_CLIENT_SECRET
wrangler secret put ACCESS_TOKEN_URL
wrangler secret put ACCESS_AUTHORIZATION_URL
wrangler secret put ACCESS_JWKS_URL
wrangler secret put COOKIE_ENCRYPTION_KEY
wrangler secret put ALLOWED_EMAIL
```

## Why not a static service token header?

Header-based auth for custom connectors is limited and custom header names need approval. OAuth works with the standard "Add custom connector" flow and is revocable in one click.

## Checks after deploy

| Check | Expected |
|---|---|
| `POST /mcp` without token | 401 |
| `workers.dev` URL | disabled (404) |
| Tool list | only read tools, all with `readOnlyHint: true` |
