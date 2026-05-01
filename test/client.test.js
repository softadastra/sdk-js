/**
 * client.test.js
 */

import test from "node:test";
import assert from "node:assert/strict";

import { Client, ClientOptions, Peer, Value } from "../src/index.js";

test("Client.open opens a valid client", async () => {
  const client = new Client(ClientOptions.local("node-local"));

  const result = await client.open();

  assert.equal(result.isOk(), true);
  assert.equal(client.isOpen(), true);

  await client.close();
});

test("Client.open rejects invalid options", async () => {
  const options = ClientOptions.local("node-invalid");

  options.nodeId = "";

  const client = new Client(options);
  const result = await client.open();

  assert.equal(result.isErr(), true);
  assert.equal(client.isOpen(), false);
});

test("Client.put stores a string value", async () => {
  const client = new Client(ClientOptions.local("node-store"));

  await client.open();

  const putResult = await client.put("app/name", "Softadastra SDK");

  const valueResult = await client.get("app/name");

  assert.equal(putResult.isOk(), true);
  assert.equal(valueResult.isOk(), true);
  assert.equal(valueResult.value().toString(), "Softadastra SDK");

  await client.close();
});

test("Client.put stores a Value object", async () => {
  const client = new Client(ClientOptions.local("node-value"));

  await client.open();

  const putResult = await client.put(
    "binary/data",
    Value.fromString("payload"),
  );

  const valueResult = await client.get("binary/data");

  assert.equal(putResult.isOk(), true);
  assert.equal(valueResult.isOk(), true);
  assert.equal(valueResult.value().toString(), "payload");

  await client.close();
});

test("Client.get returns not_found for missing key", async () => {
  const client = new Client(ClientOptions.local("node-missing"));

  await client.open();

  const result = await client.get("missing/key");

  assert.equal(result.isErr(), true);
  assert.equal(result.error().code, "not_found");

  await client.close();
});

test("Client.remove deletes an existing value", async () => {
  const client = new Client(ClientOptions.local("node-remove"));

  await client.open();

  await client.put("session/token", "temporary-token");

  assert.equal(client.contains("session/token"), true);

  const removeResult = await client.remove("session/token");

  assert.equal(removeResult.isOk(), true);
  assert.equal(client.contains("session/token"), false);

  await client.close();
});

test("Client.size returns the local store size", async () => {
  const client = new Client(ClientOptions.local("node-size"));

  await client.open();

  assert.equal(client.size(), 0);

  await client.put("a", "1");
  await client.put("b", "2");

  assert.equal(client.size(), 2);
  assert.equal(client.empty(), false);

  await client.close();
});

test("Client operations require open client", async () => {
  const client = new Client(ClientOptions.local("node-closed"));

  const putResult = await client.put("key", "value");
  const getResult = await client.get("key");
  const removeResult = await client.remove("key");

  assert.equal(putResult.isErr(), true);
  assert.equal(getResult.isErr(), true);
  assert.equal(removeResult.isErr(), true);
});

test("Client.syncStateInfo returns sync state", async () => {
  const client = new Client(ClientOptions.local("node-sync"));

  await client.open();

  await client.put("profile/name", "Softadastra");

  const stateResult = await client.syncStateInfo();

  assert.equal(stateResult.isOk(), true);
  assert.equal(stateResult.value().outboxSize, 1);
  assert.equal(stateResult.value().queuedCount, 1);

  await client.close();
});

test("Client.tick moves queued work into in-flight", async () => {
  const client = new Client(ClientOptions.local("node-tick"));

  await client.open();

  await client.put("profile/name", "Softadastra");

  const tickResult = await client.tick();

  assert.equal(tickResult.isOk(), true);
  assert.equal(tickResult.value().batchSize, 1);

  const stateResult = await client.syncStateInfo();

  assert.equal(stateResult.value().queuedCount, 0);
  assert.equal(stateResult.value().inFlightCount, 1);

  await client.close();
});

test("Client.startTransport fails when transport is disabled", async () => {
  const client = new Client(ClientOptions.local("node-no-transport"));

  await client.open();

  const result = await client.startTransport();

  assert.equal(result.isErr(), true);
  assert.equal(result.error().code, "transport_error");

  await client.close();
});

test("Client.startTransport starts enabled transport", async () => {
  const options = ClientOptions.local("node-transport");

  options.enableTransport = true;
  options.transportHost = "127.0.0.1";
  options.transportPort = 4041;

  const client = new Client(options);

  await client.open();

  const result = await client.startTransport();

  assert.equal(result.isOk(), true);
  assert.equal(client.transportRunning(), true);

  await client.close();
});

test("Client.connect adds a peer when transport is running", async () => {
  const options = ClientOptions.local("node-connect");

  options.enableTransport = true;
  options.transportHost = "127.0.0.1";
  options.transportPort = 4041;

  const client = new Client(options);

  await client.open();
  await client.startTransport();

  const peer = new Peer("node-b", "127.0.0.1", 4042);

  const result = await client.connect(peer);

  assert.equal(result.isOk(), true);

  await client.close();
});

test("Client.startDiscovery fails when discovery is disabled", async () => {
  const client = new Client(ClientOptions.local("node-no-discovery"));

  await client.open();

  const result = await client.startDiscovery();

  assert.equal(result.isErr(), true);
  assert.equal(result.error().code, "discovery_error");

  await client.close();
});

test("Client.startDiscovery starts enabled discovery", async () => {
  const options = ClientOptions.local("node-discovery");

  options.enableDiscovery = true;
  options.discoveryHost = "127.0.0.1";
  options.discoveryPort = 5051;

  const client = new Client(options);

  await client.open();

  const result = await client.startDiscovery();

  assert.equal(result.isOk(), true);
  assert.equal(client.discoveryRunning(), true);

  await client.close();
});

test("Client.peers returns connected peers when discovery is enabled", async () => {
  const options = ClientOptions.local("node-peers");

  options.enableTransport = true;
  options.transportHost = "127.0.0.1";
  options.transportPort = 4041;

  options.enableDiscovery = true;
  options.discoveryHost = "127.0.0.1";
  options.discoveryPort = 5051;

  const client = new Client(options);

  await client.open();
  await client.startTransport();
  await client.startDiscovery();

  await client.connect(new Peer("node-b", "127.0.0.1", 4042));

  const peers = await client.peers();

  assert.equal(peers.isOk(), true);
  assert.equal(peers.value().length, 1);
  assert.equal(peers.value()[0].nodeId, "node-b");

  await client.close();
});

test("Client.nodeInfo returns local node metadata", async () => {
  const options = ClientOptions.local("node-metadata");

  options.displayName = "Local Metadata Node";
  options.version = "0.1.0";

  const client = new Client(options);

  await client.open();

  const result = await client.nodeInfo();

  assert.equal(result.isOk(), true);
  assert.equal(result.value().nodeId, "node-metadata");
  assert.equal(result.value().displayName, "Local Metadata Node");
  assert.equal(result.value().version, "0.1.0");

  await client.close();
});

test("Client.close closes the client and stops services", async () => {
  const options = ClientOptions.local("node-close");

  options.enableTransport = true;
  options.transportHost = "127.0.0.1";
  options.transportPort = 4041;

  const client = new Client(options);

  await client.open();
  await client.startTransport();

  assert.equal(client.isOpen(), true);
  assert.equal(client.transportRunning(), true);

  await client.close();

  assert.equal(client.isOpen(), false);
  assert.equal(client.transportRunning(), false);
});
