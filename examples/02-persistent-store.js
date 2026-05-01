/**
 * 02-persistent-store.js
 *
 * WAL-backed local store example.
 */

import { Client, ClientOptions } from "../src/index.js";

const options = ClientOptions.persistent(
  "node-persistent",
  "data/sdk-persistent-store.wal",
);

options.autoFlush = true;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(openResult.error().message);
  process.exit(1);
}

await client.put("settings/theme", "dark");

const valueResult = await client.get("settings/theme");
const syncResult = await client.syncStateInfo();

if (valueResult.isOk()) {
  console.log("key          : settings/theme");
  console.log(`value        : ${valueResult.value().toString()}`);
  console.log(`wal path     : ${options.walPath}`);
  console.log(`store size   : ${client.size()}`);
}

if (syncResult.isOk()) {
  console.log(`outbox size  : ${syncResult.value().outboxSize}`);
}

await client.close();
