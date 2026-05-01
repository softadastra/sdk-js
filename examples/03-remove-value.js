/**
 * 03-remove-value.js
 *
 * Local remove/delete example.
 */

import { Client, ClientOptions } from "../src/index.js";

const client = new Client(ClientOptions.local("node-remove"));

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(openResult.error().message);
  process.exit(1);
}

await client.put("cache/session", "temporary-data");

console.log("before remove");
console.log(`  contains : ${client.contains("cache/session") ? "yes" : "no"}`);

await client.remove("cache/session");

console.log("after remove");
console.log(`  contains : ${client.contains("cache/session") ? "yes" : "no"}`);

const valueResult = await client.get("cache/session");

if (valueResult.isErr()) {
  console.log(`read result: ${valueResult.error().codeString()}`);
}

await client.close();
