# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - 2026-05-01

### Added

- Initial Softadastra JavaScript SDK foundation.
- Added public SDK entry point through `src/index.js`.
- Added `Client` as the main developer-facing SDK API.
- Added `ClientOptions` for local, persistent, durable, and fast configuration modes.
- Added `Result` for explicit success/error handling.
- Added `SoftadastraError` with stable SDK error codes.
- Added `Key` and `Value` public SDK types.
- Added `Peer` public SDK type for transport and discovery.
- Added `NodeInfo` public SDK type for local metadata.
- Added `SyncResult` and `TickResult` public SDK result types.
- Added local in-memory store support through `Client`.
- Added basic persistent option support through WAL-oriented configuration fields.
- Added local sync state tracking for writes and removes.
- Added manual sync tick API.
- Added transport lifecycle API:
  - `startTransport()`
  - `stopTransport()`
  - `transportRunning()`
  - `connect()`
  - `disconnect()`
- Added discovery lifecycle API:
  - `startDiscovery()`
  - `stopDiscovery()`
  - `discoveryRunning()`
  - `peers()`
- Added metadata API:
  - `nodeInfo()`
  - `refreshNodeInfo()`
- Added snake_case compatibility aliases for C++-style SDK usage.
- Added conversion helpers:
  - `store-conversions.js`
  - `sync-conversions.js`
  - `transport-conversions.js`
  - `discovery-conversions.js`
  - `metadata-conversions.js`
- Added examples:
  - `01-local-store.js`
  - `02-persistent-store.js`
  - `03-remove-value.js`
  - `04-basic-sync.js`
  - `05-tcp-peer-sync.js`
  - `06-discovery.js`
  - `07-node-metadata.js`
- Added Node.js test suite using `node:test`.
- Added documentation:
  - `getting-started.md`
  - `local-store.md`
  - `sync.md`
  - `discovery.md`
  - `metadata.md`
- Added npm package metadata for `@softadastra/sdk`.

### Notes

- This release establishes the first public JavaScript SDK shape.
- The current implementation is local-first and in-memory.
- Real durable WAL storage, network transport, and peer discovery adapters are planned for future releases.
