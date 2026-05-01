# sdk-js

> Official JavaScript SDK for Softadastra.

`sdk-js` provides a small, stable, developer-facing JavaScript API over the Softadastra runtime foundation.

It is designed to make Softadastra usable from JavaScript applications without requiring developers to manually wire low-level runtime concepts.

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(
  ClientOptions.persistent("node-1", "data/sdk.wal")
);

const opened = await client.open();

if (opened.isErr()) {
  process.exit(1);
}

await client.put("hello", "world");

const value = await client.get("hello");

await client.close();

process.exit(value.isOk() ? 0 : 1);
```

## What is Softadastra?

Softadastra is an offline-first and local-first foundation for building reliable software under real-world network conditions.

It is built around: local writes, durable storage, write-ahead logging, sync tracking, safe retries, peer transport, peer discovery, node metadata, and eventual convergence.

The internal Softadastra foundation contains low-level modules: `core`, `fs`, `wal`, `store`, `sync`, `transport`, `discovery`, `metadata`, and `cli`.

`sdk-js` is the public JavaScript SDK that wraps these concepts into a clean API.

## Why sdk-js?

A developer should not need to manually wire store state, sync state, transport state, discovery state, and metadata objects just to start building. The SDK provides one main entry point:

```js
import { Client } from "@softadastra/sdk";
```

## Repository name

The repository is named `sdk-js` — intentionally without the `softadastra-` prefix. The npm package is `@softadastra/sdk`.

## Status

Current version: **v0.1.0**

This is the initial JavaScript SDK foundation release. The goal of `v0.1.0` is to provide the first stable public SDK layer for JavaScript applications.

## Features

### Local store

```js
await client.put("key", "value");
const value = await client.get("key");
await client.remove("key");
```

### Persistent store

```js
const options = ClientOptions.persistent("node-1", "data/sdk.wal");
```

### Sync

```js
const state = await client.syncStateInfo();
const tick  = await client.tick();

// Snake_case alias
const state = await client.sync_state();
```

### Transport

```js
await client.startTransport();
await client.connect(peer);
await client.stopTransport();

// Snake_case aliases
await client.start_transport();
await client.stop_transport();
```

### Discovery

```js
await client.startDiscovery();
const peers = await client.peers();
await client.stopDiscovery();

// Snake_case aliases
await client.start_discovery();
await client.stop_discovery();
```

### Metadata

```js
const info      = await client.nodeInfo();
const refreshed = await client.refreshNodeInfo();

// Snake_case aliases
const info      = await client.node_info();
const refreshed = await client.refresh_node_info();
```

## Public API

Main types: `Client`, `ClientOptions`, `Result`, `SoftadastraError`, `Key`, `Value`, `Peer`, `NodeInfo`, `SyncResult`, `TickResult`.

### Import

```js
import {
  Client,
  ClientOptions,
  Result,
  SoftadastraError,
  Key,
  Value,
  Peer,
  NodeInfo,
  SyncResult,
  TickResult,
} from "@softadastra/sdk";
```

Inside this repository, examples import from the local source:

```js
import { Client, ClientOptions } from "../src/index.js";
```

## Install

```bash
npm install @softadastra/sdk
```

For local development inside this repository:

```bash
npm install
```

## Run tests

```bash
npm test

# Watch mode
npm run test:watch
```

## Run examples

```bash
npm run examples:local-store
npm run examples:persistent-store
npm run examples:remove-value
npm run examples:basic-sync
npm run examples:tcp-peer-sync
npm run examples:discovery
npm run examples:node-metadata
```

## Examples

### Minimal

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(ClientOptions.local("node-memory"));

const opened = await client.open();

if (opened.isErr()) {
  console.error(opened.error().message);
  process.exit(1);
}

const putResult = await client.put("name", "Softadastra");

if (putResult.isErr()) {
  console.error(putResult.error().message);
  process.exit(1);
}

const valueResult = await client.get("name");

if (valueResult.isOk()) {
  console.log(valueResult.value().toString());
}

await client.close();
```

### Persistent store

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.persistent(
  "node-persistent",
  "data/sdk-store.wal"
);

const client = new Client(options);

const opened = await client.open();

if (opened.isErr()) {
  console.error(opened.error().message);
  process.exit(1);
}

await client.put("profile/name",     "Ada");
await client.put("profile/language", "JavaScript");

const name = await client.get("profile/name");

if (name.isOk()) {
  console.log(name.value().toString());
}

await client.close();
```

### Sync

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.persistent("node-sync", "data/sync.wal");

const client = new Client(options);

if ((await client.open()).isErr()) { process.exit(1); }

await client.put("message", "hello");

const state = await client.syncStateInfo();

if (state.isOk()) {
  console.log(`queued: ${state.value().queuedCount}`);
}

const tick = await client.tick();

if (tick.isOk()) {
  console.log(`batch: ${tick.value().batchSize}`);
}

await client.close();
```

### Discovery

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-discovery");

options.enableTransport        = true;
options.transportHost          = "127.0.0.1";
options.transportPort          = 4051;

options.enableDiscovery        = true;
options.discoveryHost          = "127.0.0.1";
options.discoveryPort          = 5051;
options.discoveryBroadcastHost = "127.0.0.1";
options.discoveryBroadcastPort = 5052;

const client = new Client(options);

if ((await client.open()).isErr()) { process.exit(1); }

const started = await client.startDiscovery();

if (started.isErr()) {
  console.error(started.error().message);
  await client.close();
  process.exit(1);
}

const peers = await client.peers();

if (peers.isOk()) {
  for (const peer of peers.value()) {
    console.log(`${peer.nodeId} ${peer.host}:${peer.port}`);
  }
}

await client.stopDiscovery();
await client.close();
```

### Metadata

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-info");

options.displayName = "Node Info Demo";
options.version     = "0.1.0";

const client = new Client(options);

if ((await client.open()).isErr()) { process.exit(1); }

const info = await client.refreshNodeInfo();

if (info.isOk()) {
  const node = info.value();

  console.log(`node id : ${node.nodeId}`);
  console.log(`label   : ${node.label()}`);
  console.log(`host    : ${node.hostname}`);
  console.log(`os      : ${node.osName}`);
  console.log(`version : ${node.version}`);
  console.log(`uptime  : ${node.uptime_ms()}ms`);
}

await client.close();
```

## Design principles

- Small public API
- Stable user-facing types
- Explicit error handling
- Simple JavaScript imports
- Local-first behavior
- Network as an optional layer
- Deterministic sync flow
- Compatibility with the C++ SDK shape
- Friendly aliases for both camelCase and snake_case usage

## Offline-first model

```
write locally
persist locally
track operation
sync when possible
retry when needed
converge later
```

A local operation should not depend on the network:

```js
await client.put("key", "value");
```

Transport and discovery are optional layers used to exchange operations with peers.

## Error handling

```js
// With return value
const result = await client.get("name");

if (result.isErr()) {
  console.error(result.error().message);
  process.exit(1);
}

console.log(result.value().toString());

// Without return value
const result = await client.put("key", "value");

if (result.isErr()) {
  console.error(`${result.error().codeString()}: ${result.error().message}`);
}
```

## Relationship with Softadastra modules

`sdk-js` is a facade over the Softadastra model, not a replacement.

| Internal concept | Public SDK API |
|-----------------|----------------|
| Store | `client.put()` / `client.get()` / `client.remove()` |
| Sync | `client.syncStateInfo()` / `client.tick()` |
| Transport | `client.startTransport()` / `client.connect()` |
| Discovery | `client.startDiscovery()` / `client.peers()` |
| Metadata | `client.nodeInfo()` / `client.refreshNodeInfo()` |

## Documentation

| File | Description |
|------|-------------|
| `docs/getting-started.md` | First steps with the SDK |
| `docs/local-store.md` | Local key-value store |
| `docs/sync.md` | Sync pipeline |
| `docs/discovery.md` | Peer discovery |
| `docs/metadata.md` | Node metadata |

## Examples

| File | Description |
|------|-------------|
| `examples/01-local-store.js` | In-memory local store |
| `examples/02-persistent-store.js` | WAL-backed persistent store |
| `examples/03-remove-value.js` | Removing keys |
| `examples/04-basic-sync.js` | Local sync pipeline |
| `examples/05-tcp-peer-sync.js` | TCP peer sync |
| `examples/06-discovery.js` | Peer discovery |
| `examples/07-node-metadata.js` | Node metadata |

## Tests

```bash
npm test
```

| File | Description |
|------|-------------|
| `test/result.test.js` | Result type tests |
| `test/client-options.test.js` | ClientOptions tests |
| `test/client.test.js` | Client integration tests |

## Package

```json
{
  "name": "@softadastra/sdk",
  "type": "module",
  "main": "./src/index.js"
}
```

## Roadmap

- [ ] Stabilize the public `Client` API
- [ ] Add browser storage adapter
- [ ] Add Node.js file-backed WAL adapter
- [ ] Add HTTP transport adapter
- [ ] Add WebSocket transport adapter
- [ ] Add real peer discovery integration
- [ ] Add stronger sync examples
- [ ] Add TypeScript declarations
- [ ] Add package publishing workflow
- [ ] Add integration with Softadastra runtime services

## Versioning

Current release: **v0.1.0**

This release initializes the JavaScript SDK foundation. Future versions should keep the public API stable and evolve carefully.

## License

Licensed under the Apache License, Version 2.0. See `LICENSE`.
