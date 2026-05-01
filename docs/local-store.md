# Local Store

The local store is the simplest part of the Softadastra SDK.

It lets your application write, read, check, and remove values locally before any network synchronization happens.

The SDK exposes a small key-value API:

```js
await client.put("key", "value");
const result = await client.get("key");
await client.remove("key");
```

## Memory-only local store

Use `ClientOptions.local()` for a simple memory-only local store.

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(ClientOptions.local("node-local"));

await client.open();

await client.put("app/name", "Softadastra SDK");

const value = await client.get("app/name");

if (value.isOk()) {
  console.log(value.value().toString());
}

await client.close();
```

## Persistent local store

Use `ClientOptions.persistent()` when you want a WAL-backed local store.

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const options = ClientOptions.persistent(
  "node-persistent",
  "data/sdk-store.wal"
);

const client = new Client(options);

await client.open();

await client.put("settings/theme", "dark");

const value = await client.get("settings/theme");

if (value.isOk()) {
  console.log(value.value().toString());
}

await client.close();
```

## Writing values

```js
await client.put("profile/name",     "Ada");
await client.put("profile/language", "JavaScript");
await client.put("profile/runtime",  "Softadastra");
```

Each successful write is stored locally and tracked by the sync state.

## Reading values

`get()` returns a `Result<Value, SoftadastraError>`.

```js
const name = await client.get("profile/name");

if (name.isOk()) {
  console.log(name.value().toString());
}
```

If the key does not exist, the result contains a `not_found` error:

```js
const missing = await client.get("missing/key");

if (missing.isErr()) {
  console.log(missing.error().codeString());
}
```

## Removing values

```js
await client.put("session/token", "temporary-token");

console.log(client.contains("session/token"));  // true

await client.remove("session/token");

console.log(client.contains("session/token"));  // false
```

## Checking keys

```js
if (client.contains("settings/theme")) {
  console.log("theme exists");
}
```

## Store size

```js
console.log(client.size());

if (client.empty()) {
  console.log("store is empty");
}
```

## Working with `Value`

The SDK accepts strings directly:

```js
await client.put("message", "hello");
```

For explicit usage, use the `Value` class:

```js
import { Value } from "@softadastra/sdk";

const value = Value.fromString("hello");

await client.put("message", value);
```

Read values can be converted back to strings:

```js
const result = await client.get("message");

if (result.isOk()) {
  console.log(result.value().toString());
}
```

## Binary values

`Value` can also store binary data.

```js
import { Value } from "@softadastra/sdk";

const bytes = new Uint8Array([1, 2, 3, 4]);

await client.put("binary/payload", Value.fromBytes(bytes));

const result = await client.get("binary/payload");

if (result.isOk()) {
  console.log(result.value().bytes());
}
```

## Complete example

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(ClientOptions.local("profile-node"));

await client.open();

await client.put("profile/name",     "Ada");
await client.put("profile/language", "JavaScript");
await client.put("profile/runtime",  "Softadastra");

const name     = await client.get("profile/name");
const language = await client.get("profile/language");
const runtime  = await client.get("profile/runtime");

if (name.isOk())     console.log(`name: ${name.value().toString()}`);
if (language.isOk()) console.log(`language: ${language.value().toString()}`);
if (runtime.isOk())  console.log(`runtime: ${runtime.value().toString()}`);

console.log(`entries: ${client.size()}`);

await client.close();
```

## Minimal remove example

```js
import { Client, ClientOptions } from "@softadastra/sdk";

const client = new Client(ClientOptions.local("session-node"));

await client.open();

await client.put("session/token", "temporary-token");

console.log(`before remove: ${client.contains("session/token") ? "yes" : "no"}`);

await client.remove("session/token");

console.log(`after remove: ${client.contains("session/token") ? "yes" : "no"}`);

await client.close();
```
