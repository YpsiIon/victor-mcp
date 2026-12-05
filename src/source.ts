/**
 * Data source abstraction.
 *
 * Production: a service binding to the finance app's ReadOnly entrypoint.
 * Demo: fixtures/demo-state.json, fictional data.
 */
import demo from "../fixtures/demo-state.json";

export interface ReadOnlyBinding {
  getState(): Promise<unknown>;
}

export interface Env {
  FINANCE?: ReadOnlyBinding; // service binding, entrypoint = "ReadOnly"
  DEMO_MODE?: string;
  EXPOSE_COMMENTS?: string;
}

export async function loadState(env: Env): Promise<unknown> {
  if (env.DEMO_MODE === "true" || !env.FINANCE) return demo;
  return env.FINANCE.getState();
}
