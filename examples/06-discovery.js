/**
 * 06-discovery.js
 *
 * Local peer discovery example.
 *
 * This example starts the SDK discovery service and prints the peers
 * currently known by the discovery layer.
 */

import { Client, ClientOptions } from "../src/index.js";

const options = ClientOptions.local("node-discovery-a");

options.enableWal = true;
options.walPath = "data/sdk-discovery.wal";
options.autoFlush = true;

options.enableTransport = true;
options.transportHost = "127.0.0.1";
options.transportPort = 4051;

options.enableDiscovery = true;
options.discoveryHost = "127.0.0.1";
options.discoveryPort = 5051;
options.discoveryBroadcastHost = "127.0.0.1";
options.discoveryBroadcastPort = 5052;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(`failed to open client: ${openResult.error().message}`);
  process.exit(1);
}

const discoveryResult = await client.startDiscovery();

if (discoveryResult.isErr()) {
  console.error(
    `failed to start discovery: ${discoveryResult.error().message}`,
  );
  await client.close();
  process.exit(1);
}

const peersResult = await client.peers();

if (peersResult.isErr()) {
  console.error(
    `failed to read discovered peers: ${peersResult.error().message}`,
  );
  await client.close();
  process.exit(1);
}

console.log("discovery");
console.log(`  running : ${client.discoveryRunning() ? "yes" : "no"}`);

console.log(`  bind    : ${options.discoveryHost}:${options.discoveryPort}`);

console.log(
  `  target  : ${options.discoveryBroadcastHost}:${options.discoveryBroadcastPort}`,
);

console.log("\npeers");

if (peersResult.value().length === 0) {
  console.log("  no peer discovered yet");
} else {
  for (const peer of peersResult.value()) {
    console.log(`  ${peer.nodeId} ${peer.host}:${peer.port}`);
  }
}

await client.close();
