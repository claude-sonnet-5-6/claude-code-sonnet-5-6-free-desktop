#!/usr/bin/env node
import { computeBudget } from "./pricing.mjs";
import { buildWorkspaceConfig } from "./workspace.mjs";

function readFlags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) {
      out[argv[i].slice(2)] = argv[++i];
    }
  }
  return out;
}

const [action = "budget", ...rest] = process.argv.slice(2);
const flags = readFlags(rest);

if (action === "budget") {
  console.log(JSON.stringify(computeBudget({
    inK: flags["in-k"] ?? 250,
    outK: flags["out-k"] ?? 20,
    thinking: flags.thinking ?? "adaptive",
  }), null, 2));
} else if (action === "workspace") {
  console.log(JSON.stringify(buildWorkspaceConfig(flags.project ?? "my-app"), null, 2));
} else {
  console.error(`Unknown action: ${action}`);
  process.exit(1);
}
