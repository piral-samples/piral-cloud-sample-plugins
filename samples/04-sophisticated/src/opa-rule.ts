import { loadPolicy } from "@open-policy-agent/opa-wasm";

let policy: any;

export async function initializePolicy(policyUrl: string) {
  const response = await fetch(policyUrl);

  if (!response.ok) {
    throw new Error(`Failed loading OPA policy from ${policyUrl}`);
  }

  const wasm = await response.arrayBuffer();

  policy = await loadPolicy(wasm);
}

export async function evaluatePermission(permission: string, input: unknown) {
  if (!policy) {
    throw new Error("OPA policy has not been initialized.");
  }

  const result = policy.evaluate({
    permission,
    input,
  });

  return result?.[0]?.result === true;
}
