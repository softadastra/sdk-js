/**
 * 04-basic-sync.js
 *
 * Manual sync tick example.
 */

import { Client, ClientOptions } from "../src/index.js";

const options = ClientOptions.local("node-basic-sync");

options.enableWal = true;
options.walPath = "data/sdk-basic-sync.wal";
options.autoFlush = true;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(openResult.error().message);
  process.exit(1);
}

await client.put("profile/name", "Softadastra");

const before = await client.syncStateInfo();

if (before.isOk()) {
  console.log("before tick");
  console.log(`  outbox : ${before.value().outboxSize}`);
  console.log(`  queued : ${before.value().queuedCount}`);
  console.log(`  failed : ${before.value().failedCount}`);
}

const tickResult = await client.tick();

if (tickResult.isOk()) {
  console.log("\ntick result");
  console.log(`  retried : ${tickResult.value().retriedCount}`);
  console.log(`  pruned  : ${tickResult.value().prunedCount}`);
  console.log(`  batch   : ${tickResult.value().batchSize}`);
}

const after = await client.syncStateInfo();

if (after.isOk()) {
  console.log("\nafter tick");
  console.log(`  outbox : ${after.value().outboxSize}`);
  console.log(`  queued : ${after.value().queuedCount}`);
  console.log(`  failed : ${after.value().failedCount}`);
}

await client.close();
