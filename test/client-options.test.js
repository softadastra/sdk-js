/**
 * client-options.test.js
 */

import test from "node:test";
import assert from "node:assert/strict";

import { ClientOptions } from "../src/index.js";

test("ClientOptions.local creates memory-only options", () => {
  const options = ClientOptions.local("node-local");

  assert.equal(options.nodeId, "node-local");
  assert.equal(options.displayName, "node-local");
  assert.equal(options.enableStoreWal, false);
  assert.equal(options.enableWal, false);
  assert.equal(options.autoFlush, false);
  assert.equal(options.requireAck, false);
  assert.equal(options.valid(), true);
});

test("ClientOptions.memoryOnly creates memory-only options", () => {
  const options = ClientOptions.memoryOnly("node-memory");

  assert.equal(options.nodeId, "node-memory");
  assert.equal(options.enableStoreWal, false);
  assert.equal(options.enableWal, false);
  assert.equal(options.effectiveEnableStoreWal(), false);
});

test("ClientOptions.persistent creates WAL-backed options", () => {
  const options = ClientOptions.persistent("node-persistent", "data/app.wal");

  assert.equal(options.nodeId, "node-persistent");
  assert.equal(options.storeWalPath, "data/app.wal");
  assert.equal(options.walPath, "data/app.wal");
  assert.equal(options.enableStoreWal, true);
  assert.equal(options.enableWal, true);
  assert.equal(options.effectiveStoreWalPath(), "data/app.wal");
  assert.equal(options.effectiveEnableStoreWal(), true);
});

test("ClientOptions.durable creates production-oriented options", () => {
  const options = ClientOptions.durable("node-durable", "data/durable.wal");

  assert.equal(options.nodeId, "node-durable");
  assert.equal(options.walPath, "data/durable.wal");
  assert.equal(options.autoFlush, true);
  assert.equal(options.syncBatchSize, 64);
  assert.equal(options.maxSyncRetries, 5);
  assert.equal(options.requireAck, true);
  assert.equal(options.autoQueue, true);
});

test("ClientOptions.fast creates fast local options", () => {
  const options = ClientOptions.fast("node-fast", "data/fast.wal");

  assert.equal(options.nodeId, "node-fast");
  assert.equal(options.walPath, "data/fast.wal");
  assert.equal(options.enableWal, true);
  assert.equal(options.autoFlush, false);
  assert.equal(options.syncBatchSize, 128);
  assert.equal(options.maxSyncRetries, 2);
  assert.equal(options.requireAck, false);
});

test("ClientOptions.withTransport enables transport", () => {
  const options = ClientOptions.local("node-a");

  options.withTransport("127.0.0.1", 4041);

  assert.equal(options.enableTransport, true);
  assert.equal(options.transportHost, "127.0.0.1");
  assert.equal(options.transportPort, 4041);
  assert.deepEqual(options.toTransportConfig(), {
    host: "127.0.0.1",
    port: 4041,
  });
});

test("ClientOptions.withDiscovery enables discovery", () => {
  const options = ClientOptions.local("node-a");

  options.withDiscovery("127.0.0.1", 5051);

  assert.equal(options.enableDiscovery, true);
  assert.equal(options.discoveryHost, "127.0.0.1");
  assert.equal(options.discoveryPort, 5051);
  assert.equal(options.discoveryBroadcastHost, "127.0.0.1");
  assert.equal(options.discoveryBroadcastPort, 5051);

  assert.deepEqual(options.toDiscoveryOptions(), {
    nodeId: "node-a",
    bindHost: "127.0.0.1",
    bindPort: 5051,
    broadcastHost: "127.0.0.1",
    broadcastPort: 5051,
  });
});

test("ClientOptions.withMetadata sets display metadata", () => {
  const options = ClientOptions.local("node-meta");

  options.withMetadata("Local Node", "0.1.0");

  assert.equal(options.displayName, "Local Node");
  assert.equal(options.version, "0.1.0");

  assert.deepEqual(options.toMetadataOptions(), {
    nodeId: "node-meta",
    displayName: "Local Node",
    version: "0.1.0",
  });
});

test("ClientOptions.toStoreConfig returns normalized store config", () => {
  const options = ClientOptions.persistent("node-store", "data/store.wal");

  const config = options.toStoreConfig();

  assert.deepEqual(config, {
    enableWal: true,
    walPath: "data/store.wal",
    autoFlush: true,
    initialCapacity: 1024,
  });
});

test("ClientOptions.toSyncConfig returns normalized sync config", () => {
  const options = ClientOptions.local("node-sync");

  const config = options.toSyncConfig();

  assert.deepEqual(config, {
    nodeId: "node-sync",
    batchSize: 64,
    maxRetries: 5,
    requireAck: false,
    autoQueue: true,
  });
});

test("ClientOptions.valid fails for invalid node id", () => {
  const options = ClientOptions.local("");

  options.nodeId = "";

  assert.equal(options.valid(), false);
});

test("ClientOptions.valid fails for invalid transport config", () => {
  const options = ClientOptions.local("node-a");

  options.enableTransport = true;
  options.transportHost = "127.0.0.1";
  options.transportPort = 0;

  assert.equal(options.valid(), false);
});

test("ClientOptions.fromJSON supports camelCase and snake_case fields", () => {
  const options = ClientOptions.fromJSON({
    node_id: "node-json",
    wal_path: "data/json.wal",
    enable_wal: true,
    auto_flush: true,
    enable_transport: true,
    transport_host: "127.0.0.1",
    transport_port: 4040,
    enable_discovery: true,
    discovery_host: "127.0.0.1",
    discovery_port: 5050,
    display_name: "JSON Node",
    version: "0.2.0",
  });

  assert.equal(options.nodeId, "node-json");
  assert.equal(options.walPath, "data/json.wal");
  assert.equal(options.enableWal, true);
  assert.equal(options.enableTransport, true);
  assert.equal(options.transportPort, 4040);
  assert.equal(options.enableDiscovery, true);
  assert.equal(options.discoveryPort, 5050);
  assert.equal(options.displayName, "JSON Node");
  assert.equal(options.version, "0.2.0");
});

test("ClientOptions.toJSON returns a plain object", () => {
  const options = ClientOptions.local("node-json");

  const json = options.toJSON();

  assert.equal(json.nodeId, "node-json");
  assert.equal(json.displayName, "node-json");
  assert.equal(json.enableWal, false);
});
