import { initializePolicy, evaluatePermission } from "./opa-rule";
import type { FeedService } from "./types";

const POLICY_URL =
  process.env.OPA_POLICY_URL ?? "https://example.com/policies/permissions.wasm";

export const meta = {
  name: "opa-permissions",
  version: "1.0.0",
  author: "Piral Cloud Team",
  description: "Evaluates permissions using Open Policy Agent.",
};

export async function setup(service: FeedService) {
  await initializePolicy(POLICY_URL);

  service.registerRule("hasPermission", async (req, flag) => {
    const permission = String(flag.value);

    return evaluatePermission(permission, {
      headers: req.headers,
    });
  });

  console.log("OPA permissions plugin loaded.");
}

export async function teardown(service: FeedService) {
  service.unregisterRule("hasPermission");

  console.log("OPA permissions plugin unloaded.");
}
