/**
 * 01-local-store.js
 *
 * Minimal local-only Softadastra SDK example.
 */

import { Client, ClientOptions } from "../src/index.js";

const client = new Client(ClientOptions.local("node-local"));

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(openResult.error().message);
  process.exit(1);
}

await client.put("app/name", "Softadastra SDK");

const valueResult = await client.get("app/name");

if (valueResult.isOk()) {
  console.log("key   : app/name");
  console.log(`value : ${valueResult.value().toString()}`);
  console.log(`size  : ${client.size()}`);
}

await client.close();
