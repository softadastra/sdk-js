# Metadata

Metadata gives you information about the local SDK node.

It exposes a small `NodeInfo` object with:

- node id
- display name
- hostname
- operating system
- version
- uptime
- capabilities

## Basic metadata setup

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-metadata");

options.displayName = "Softadastra SDK Node";
options.version     = "0.1.0";

const client = new Client(options);

await client.open();
```

## Read node metadata

```js
const info = await client.nodeInfo();

if (info.isOk()) {
  console.log(info.value().nodeId);
  console.log(info.value().displayName);
  console.log(info.value().hostname);
  console.log(info.value().osName);
  console.log(info.value().version);
}

// Snake_case alias
const info = await client.node_info();
```

## Refresh node metadata

```js
const info = await client.refreshNodeInfo();

if (info.isOk()) {
  console.log(info.value().nodeId);
}

// Snake_case alias
const info = await client.refresh_node_info();
```

## Uptime

```js
const info = await client.nodeInfo();

if (info.isOk()) {
  console.log(info.value().uptime_ms());
}
```

## Capabilities

```js
const info = await client.nodeInfo();

if (info.isOk()) {
  const node = info.value();

  console.log(node.capabilities.join(", "));

  // Check for a specific capability
  if (node.hasCapability("store")) {
    console.log("store supported");
  }

  // Snake_case alias
  if (node.has_capability("store")) {
    console.log("store supported");
  }
}
```

## Display label

`label()` returns the display name when available, otherwise the node id.

```js
const info = await client.nodeInfo();

if (info.isOk()) {
  console.log(info.value().label());
}
```

## Metadata options

Set metadata fields directly:

```js
const options = ClientOptions.local("node-metadata");

options.displayName = "Local Metadata Node";
options.version     = "0.1.0";
```

Or with the helper:

```js
const options = ClientOptions
  .local("node-metadata")
  .withMetadata("Local Metadata Node", "0.1.0");
```

## Complete example

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-metadata");

options.displayName      = "Softadastra SDK Node";
options.version          = "0.1.0";
options.enableWal        = false;
options.enableTransport  = false;
options.enableDiscovery  = false;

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
console.log(`  capabilities : ${
  node.capabilities.length === 0
    ? "none"
    : node.capabilities.join(", ")
}`);

await client.close();
```

## `NodeInfo` JSON

Convert to JSON:

```js
const info = await client.nodeInfo();

if (info.isOk()) {
  console.log(info.value().toJSON());
}
```

Rebuild from JSON:

```js
import { NodeInfo } from "@softadastra/sdk";

const node = NodeInfo.fromJSON({
  nodeId:       "node-a",
  displayName:  "Node A",
  hostname:     "localhost",
  osName:       "linux",
  version:      "0.1.0",
  capabilities: ["store", "sync", "metadata"],
});
```

## Notes

In the current JavaScript SDK, metadata is generated locally by the client. The API is designed to match the public Softadastra SDK shape and stay close to the C++ SDK.
