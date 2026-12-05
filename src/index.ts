/**
 * V.I.C.T.O.R. MCP — reference skeleton.
 *
 * Wiring:
 *   - OAuthProvider (workers-oauth-provider) protects /mcp and handles
 *     /authorize, /token, /register and /callback against Cloudflare Access.
 *   - McpAgent registers the read-only tools from ./tools.
 *   - Each handler loads state via ./source and aggregates in memory using
 *     the rules in docs/calculation-rules.md.
 *
 * Starting point: `npm create cloudflare@latest -- victor-mcp --template=cloudflare/ai/demos/remote-mcp-cf-access`
 */
import { tools, READ_ONLY, type ToolName } from "./tools";
import { loadState, type Env } from "./source";

export async function handleTool(name: ToolName, args: unknown, env: Env) {
  const input = tools[name].input.parse(args ?? {});
  const state = await loadState(env);

  // Structured audit log: never log transaction contents.
  console.log(JSON.stringify({ tool: name, params: input, at: new Date().toISOString() }));

  // Reference build: aggregation logic intentionally omitted.
  void state;
  return { error: "not implemented in reference build", tool: name };
}

export const toolAnnotations = READ_ONLY;
