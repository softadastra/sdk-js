# Sync

The sync layer tracks local changes and exposes a small manual synchronization API.

In this JavaScript SDK, each successful local write is recorded in the sync state. A manual `tick()` moves queued work into a batch-like result.

The goal is to keep synchronization explicit, observable, and easy to understand.

## Basic idea

```js
await client.put("profile/name", "Softadastra");

const state = await client.syncStateInfo();

if (state.isOk()) {
  console.log(state.value().outboxSize);
  console.log(state.value().queuedCount);
}

const tick = await client.tick();

if (tick.isOk()) {
  console.log(tick.value().batchSize);
}
```

## Create a local sync client

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-basic-sync");

options.enableWal  = true;
options.walPath    = "data/sdk-basic-sync.wal";
options.autoFlush  = true;

const client = new Client(options);

await client.open();
```

## Submit local data

```js
await client.put("profile/name", "Softadastra");
```

A successful `put()` updates the local store and records sync work.

## Read sync state

```js
const state = await client.syncStateInfo();

if (state.isOk()) {
  console.log("outbox:", state.value().outboxSize);
  console.log("queued:", state.value().queuedCount);
  console.log("failed:", state.value().failedCount);
}
```

The sync state contains:

```js
state.value().outboxSize;
state.value().queuedCount;
state.value().inFlightCount;
state.value().acknowledgedCount;
state.value().failedCount;
state.value().lastSubmittedVersion;
state.value().lastAppliedRemoteVersion;
state.value().totalRetries;
```

## Manual sync tick

```js
const tick = await client.tick();

if (tick.isOk()) {
  console.log("retried:", tick.value().retriedCount);
  console.log("pruned:",  tick.value().prunedCount);
  console.log("batch:",   tick.value().batchSize);
}
```

A tick returns a `TickResult`:

```js
tick.value().retriedCount;
tick.value().prunedCount;
tick.value().batchSize;
```

## Before and after tick

```js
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
```

## Pruning completed work

```js
const removed = await client.pruneCompleted();

if (removed.isOk()) {
  console.log(`removed: ${removed.value()}`);
}
```

Ask `tick()` to prune completed work automatically:

```js
const tick = await client.tick(true);
```

## Pruning failed work

```js
const removed = await client.pruneFailed();

if (removed.isOk()) {
  console.log(`removed failed entries: ${removed.value()}`);
}
```

## Retry expired work

```js
const retried = await client.retryExpired();

if (retried.isOk()) {
  console.log(`retried: ${retried.value()}`);
}
```

## `SyncResult` helpers

```js
const state = await client.syncStateInfo();

if (state.isOk()) {
  const sync = state.value();

  console.log(sync.hasQueued());
  console.log(sync.hasInFlight());
  console.log(sync.hasFailed());
  console.log(sync.hasWork());
  console.log(sync.totalTracked());
}
```

Snake_case aliases are also available:

```js
sync.has_queued();
sync.has_in_flight();
sync.has_failed();
sync.has_work();
sync.total_tracked();
```

## `TickResult` helpers

```js
const tick = await client.tick();

if (tick.isOk()) {
  const result = tick.value();

  console.log(result.hasWork());
  console.log(result.retried());
  console.log(result.pruned());
  console.log(result.producedBatch());
}
```

Snake_case aliases are also available:

```js
result.has_work();
result.produced_batch();
```

## Complete example

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.local("node-basic-sync");

options.enableWal = true;
options.walPath   = "data/sdk-basic-sync.wal";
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
```
