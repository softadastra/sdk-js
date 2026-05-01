# Discovery

Discovery lets a node list peers known by the SDK.

In this JavaScript SDK, discovery is intentionally simple:

- enable transport
- enable discovery
- open the client
- start transport
- start discovery
- read peers

## Basic discovery setup

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-discovery-a");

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
```

## Discovery options

```js
options.enableDiscovery = true;
options.discoveryHost   = "127.0.0.1";
options.discoveryPort   = 5051;
```

Broadcast fields are also available for compatibility with older examples:

```js
options.discoveryBroadcastHost = "127.0.0.1";
options.discoveryBroadcastPort = 5052;
```

## Start discovery

```js
const result = await client.startDiscovery();

if (result.isErr()) {
  console.error(result.error().message);
}

// Snake_case alias
const result = await client.start_discovery();
```

## Stop discovery

```js
await client.stopDiscovery();

// Snake_case alias
await client.stop_discovery();
```

## Check discovery status

```js
if (client.discoveryRunning()) {
  console.log("discovery is running");
}

// Snake_case alias
if (client.discovery_running()) {
  console.log("discovery is running");
}
```

## List peers

```js
const peers = await client.peers();

if (peers.isOk()) {
  for (const peer of peers.value()) {
    console.log(`${peer.nodeId} ${peer.host}:${peer.port}`);
  }
}
```

## Connect discovered peers

```js
const peers = await client.peers();

if (peers.isOk()) {
  for (const peer of peers.value()) {
    const connected = await client.connect(peer);

    if (connected.isOk()) {
      console.log(`connected to ${peer.nodeId}`);
    }
  }
}
```

## Helper API

Configure transport and discovery with helper methods:

```js
const options = ClientOptions
  .local("node-discovery-a")
  .withTransport("127.0.0.1", 4051)
  .withDiscovery("127.0.0.1", 5051);
```

Local helpers:

```js
const options = ClientOptions
  .local("node-discovery-a")
  .withLocalTransport(4051)
  .withLocalDiscovery(5051);
```

## Complete example

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-discovery-a");

options.enableWal  = true;
options.walPath    = "data/sdk-discovery.wal";
options.autoFlush  = true;

options.enableTransport = true;
options.transportHost   = "127.0.0.1";
options.transportPort   = 4051;

options.enableDiscovery         = true;
options.discoveryHost           = "127.0.0.1";
options.discoveryPort           = 5051;
options.discoveryBroadcastHost  = "127.0.0.1";
options.discoveryBroadcastPort  = 5052;

const client = new Client(options);

const openResult = await client.open();

if (openResult.isErr()) {
  console.error(`failed to open client: ${openResult.error().message}`);
  process.exit(1);
}

const transportResult = await client.startTransport();

if (transportResult.isErr()) {
  console.error(`failed to start transport: ${transportResult.error().message}`);
  await client.close();
  process.exit(1);
}

const discoveryResult = await client.startDiscovery();

if (discoveryResult.isErr()) {
  console.error(`failed to start discovery: ${discoveryResult.error().message}`);
  await client.close();
  process.exit(1);
}

const peersResult = await client.peers();

if (peersResult.isErr()) {
  console.error(`failed to read discovered peers: ${peersResult.error().message}`);
  await client.close();
  process.exit(1);
}

console.log("discovery");
console.log(`  running : ${client.discoveryRunning() ? "yes" : "no"}`);
console.log(`  bind    : ${options.discoveryHost}:${options.discoveryPort}`);
console.log(`  target  : ${options.discoveryBroadcastHost}:${options.discoveryBroadcastPort}`);

console.log("\npeers");

if (peersResult.value().length === 0) {
  console.log("  no peer discovered yet");
} else {
  for (const peer of peersResult.value()) {
    console.log(`  ${peer.nodeId} ${peer.host}:${peer.port}`);
  }
}

await client.close();
```

## Notes

In the current JavaScript SDK, discovery is local and lightweight. It does not perform real network peer discovery yet. The API is designed to match the public Softadastra SDK shape and to stay compatible with the C++ SDK examples.
