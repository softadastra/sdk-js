# Getting Started

Softadastra SDK is the JavaScript SDK for building local-first and offline-first applications with Softadastra.

It gives applications a small developer-facing API for:

- local key-value storage
- WAL-backed persistence options
- manual sync ticks
- optional transport
- optional discovery
- local node metadata

## Installation

```bash
npm install @softadastra/sdk
```

### Import

```js
import { Client, ClientOptions } from "@softadastra/sdk";
```

When working inside this repository, examples import from the local source:

```js
import { Client, ClientOptions } from "../src/index.js";
```

## Minimal local client

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(ClientOptions.local("node-local"));

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(openResult.error().message);
  process.exit(1);
}

await client.put("app/name", "Softadastra SDK");

const valueResult = await client.get("app/name");

if (valueResult.isOk()) {
  console.log(valueResult.value().toString());
}

await client.close();
```

## Memory-only mode

Use `ClientOptions.local()` for simple local examples and memory-only applications.

```js
const options = ClientOptions.local("node-memory");
const client  = new Client(options);
```

## Persistent mode

Use `ClientOptions.persistent()` when you want WAL-backed local persistence.

```js
const options = ClientOptions.persistent(
  "node-persistent",
  "data/sdk-store.wal"
);

const client = new Client(options);
```

## Writing values

```js
await client.put("settings/theme", "dark");
```

## Reading values

```js
const result = await client.get("settings/theme");

if (result.isOk()) {
  console.log(result.value().toString());
}
```

## Removing values

```js
await client.remove("settings/theme");
```

## Checking if a key exists

```js
if (client.contains("settings/theme")) {
  console.log("theme exists");
}
```

## Store size

```js
console.log(client.size());
```

## Sync state

Each successful write is tracked in the SDK sync state.

```js
const state = await client.syncStateInfo();

if (state.isOk()) {
  console.log(state.value().outboxSize);
  console.log(state.value().queuedCount);
}
```

## Manual sync tick

```js
const tick = await client.tick();

if (tick.isOk()) {
  console.log(tick.value().batchSize);
}
```

## Transport

```js
const options = ClientOptions.local("node-a");

options.enableTransport = true;
options.transportHost   = "127.0.0.1";
options.transportPort   = 4041;

const client = new Client(options);

await client.open();
await client.startTransport();

await client.close();
```

Helper method shorthand:

```js
const options = ClientOptions
  .local("node-a")
  .withTransport("127.0.0.1", 4041);
```

## Discovery

```js
const options = ClientOptions.local("node-discovery");

options.enableTransport = true;
options.transportHost   = "127.0.0.1";
options.transportPort   = 4051;

options.enableDiscovery = true;
options.discoveryHost   = "127.0.0.1";
options.discoveryPort   = 5051;

const client = new Client(options);

await client.open();
await client.startTransport();
await client.startDiscovery();

const peers = await client.peers();

if (peers.isOk()) {
  console.log(peers.value());
}

await client.close();
```

## Metadata

```js
const options = ClientOptions.local("node-metadata");

options.displayName = "Local Metadata Node";
options.version     = "0.1.0";

const client = new Client(options);

await client.open();

const info = await client.nodeInfo();

if (info.isOk()) {
  console.log(info.value().nodeId);
  console.log(info.value().displayName);
  console.log(info.value().hostname);
  console.log(info.value().osName);
  console.log(info.value().version);
}

await client.close();
```

## Error handling

For quick examples, minimal error handling is fine:

```js
const result = await client.get("app/name");

if (result.isOk()) {
  console.log(result.value().toString());
}
```

For production code, always check errors before using values:

```js
const result = await client.get("app/name");

if (result.isErr()) {
  console.error(result.error().message);
  await client.close();
  process.exit(1);
}

console.log(result.value().toString());
```

## Running examples

```bash
npm run examples:local-store
npm run examples:persistent-store
npm run examples:remove-value
npm run examples:basic-sync
npm run examples:tcp-peer-sync
npm run examples:discovery
npm run examples:node-metadata
```

## Running tests

```bash
npm test
```
