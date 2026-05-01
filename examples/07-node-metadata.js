/**
 * 07-node-metadata.js
 *
 * Local node metadata example.
 */

import { Client, ClientOptions } from "../src/index.js";

const options = ClientOptions.local("node-metadata");

options.displayName = "Softadastra SDK Node";
options.version = "0.1.0";

options.enableWal = false;
options.enableTransport = false;
options.enableDiscovery = false;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(`failed to open client: ${openResult.error().message}`);
  process.exit(1);
}

const nodeResult = await client.refreshNodeInfo();

if (nodeResult.isErr()) {
  console.error(`failed to read node metadata: ${nodeResult.error().message}`);
  await client.close();
  process.exit(1);
}

const node = nodeResult.value();

console.log("node metadata");
console.log(`  node id      : ${node.nodeId}`);
console.log(`  display name : ${node.displayName}`);
console.log(`  hostname     : ${node.hostname}`);
console.log(`  os           : ${node.osName}`);
console.log(`  version      : ${node.version}`);
console.log(`  uptime ms    : ${node.uptime_ms()}`);

console.log(
  `  capabilities : ${
    node.capabilities.length === 0 ? "none" : node.capabilities.join(", ")
  }`,
);

await client.close();
