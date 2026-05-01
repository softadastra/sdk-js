/**
 * 05-tcp-peer-sync.js
 *
 * TCP peer connection example.
 *
 * This example shows how the SDK can be configured with transport enabled.
 * It does not require another node to be running. If no peer is available,
 * the connect call will fail cleanly and print the SDK error.
 */

import { Client, ClientOptions, Peer } from "../src/index.js";

const options = ClientOptions.local("node-tcp-a");

options.enableWal = true;
options.walPath = "data/sdk-tcp-peer-sync.wal";
options.autoFlush = true;

options.enableTransport = true;
options.transportHost = "127.0.0.1";
options.transportPort = 4041;

options.enableDiscovery = false;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(`failed to open client: ${openResult.error().message}`);
  process.exit(1);
}

const transportResult = await client.startTransport();

if (transportResult.isErr()) {
  console.error(
    `failed to start transport: ${transportResult.error().message}`,
  );
  await client.close();
  process.exit(1);
}

const peer = new Peer("node-tcp-b", "127.0.0.1", 4042);

const connectResult = await client.connect(peer);

if (connectResult.isErr()) {
  console.log("peer connection failed");
  console.log(`  peer    : ${peer.nodeId}`);
  console.log(`  address : ${peer.host}:${peer.port}`);
  console.log(`  error   : ${connectResult.error().message}`);
} else {
  console.log("connected to peer");
  console.log(`  peer    : ${peer.nodeId}`);
  console.log(`  address : ${peer.host}:${peer.port}`);
}

const putResult = await client.put("sync/message", "hello from node-tcp-a");

if (putResult.isErr()) {
  console.error(`failed to submit sync value: ${putResult.error().message}`);
  await client.close();
  process.exit(1);
}

const tickResult = await client.tick();

if (tickResult.isErr()) {
  console.error(`failed to tick sync pipeline: ${tickResult.error().message}`);
  await client.close();
  process.exit(1);
}

console.log("\nsync tick");
console.log(`  retried : ${tickResult.value().retriedCount}`);
console.log(`  pruned  : ${tickResult.value().prunedCount}`);
console.log(`  batch   : ${tickResult.value().batchSize}`);

console.log("\ntransport");
console.log(`  running : ${client.transportRunning() ? "yes" : "no"}`);

await client.close();
