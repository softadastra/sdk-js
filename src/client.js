/**
 * @file client.js
 * @author Gaspard Kirira
 *
 * Copyright 2026, Softadastra.
 * All rights reserved.
 * https://github.com/softadastra/sdk-js
 *
 * Licensed under the Apache License, Version 2.0.
 *
 * Softadastra JavaScript SDK
 */

import { Result } from "./result.js";
import { SoftadastraError } from "./error.js";
import { Key } from "./key.js";
import { Value } from "./value.js";
import { Peer } from "./peer.js";
import { NodeInfo } from "./node-info.js";
import { SyncResult } from "./sync-result.js";
import { TickResult } from "./tick-result.js";
import { ClientOptions } from "./client-options.js";

/**
 * High-level Softadastra JavaScript SDK client.
 *
 * Client is the main developer-facing API of sdk-js.
 *
 * This initial SDK implementation provides a local-first in-memory store,
 * a simple sync state, optional transport state, optional discovery state,
 * and local node metadata.
 */
export class Client {
  /**
   * @param {ClientOptions} [options]
   */
  constructor(options = new ClientOptions()) {
    this.options = options;

    this.opened = false;

    this.store = new Map();
    this.peersStore = [];

    this.transportStarted = false;
    this.discoveryStarted = false;

    this.syncState = new SyncResult();
    this.startedAt = new Date();
  }

  /**
   * Opens and initializes the SDK client.
   *
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async open() {
    if (this.opened) {
      return Result.ok();
    }

    if (!this.options.valid()) {
      return Result.err(
        SoftadastraError.invalidArgument("invalid SDK client options"),
      );
    }

    this.opened = true;
    this.startedAt = new Date();

    return Result.ok();
  }

  /**
   * Closes the SDK client and stops optional services.
   *
   * @returns {Promise<void>}
   */
  async close() {
    await this.stopDiscovery();
    await this.stopTransport();

    this.opened = false;
  }

  /**
   * Returns true if the client is open.
   *
   * @returns {boolean}
   */
  isOpen() {
    return this.opened;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  is_open() {
    return this.isOpen();
  }

  /**
   * Backward-compatible open alias.
   *
   * @returns {boolean}
   */
  isOpened() {
    return this.isOpen();
  }

  /**
   * Ensures the client is open.
   *
   * @returns {Result<void, SoftadastraError>}
   */
  requireOpen() {
    if (!this.opened) {
      return Result.err(
        SoftadastraError.invalidState("SDK client is not open"),
      );
    }

    return Result.ok();
  }

  /**
   * Stores a value for a key.
   *
   * @param {Key | string} key
   * @param {Value | string | Uint8Array | ArrayBuffer | number[]} value
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async put(key, value) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    const sdkKey = key instanceof Key ? key : new Key(key);
    const sdkValue = value instanceof Value ? value : new Value(value);

    if (!sdkKey.valid()) {
      return Result.err(
        SoftadastraError.invalidArgument("key cannot be empty"),
      );
    }

    this.store.set(sdkKey.str(), sdkValue);

    this.syncState.outboxSize += 1;
    this.syncState.outbox_size = this.syncState.outboxSize;

    if (this.options.autoQueue) {
      this.syncState.queuedCount += 1;
      this.syncState.queued_count = this.syncState.queuedCount;
    }

    this.syncState.lastSubmittedVersion += 1;
    this.syncState.last_submitted_version = this.syncState.lastSubmittedVersion;

    return Result.ok();
  }

  /**
   * Reads a value from the local store.
   *
   * @param {Key | string} key
   * @returns {Promise<Result<Value, SoftadastraError>>}
   */
  async get(key) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    const sdkKey = key instanceof Key ? key : new Key(key);

    if (!sdkKey.valid()) {
      return Result.err(
        SoftadastraError.invalidArgument("key cannot be empty"),
      );
    }

    const value = this.store.get(sdkKey.str());

    if (value === undefined) {
      return Result.err(
        SoftadastraError.notFound("key not found", sdkKey.str()),
      );
    }

    return Result.ok(value);
  }

  /**
   * Removes a value from the local store.
   *
   * @param {Key | string} key
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async remove(key) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    const sdkKey = key instanceof Key ? key : new Key(key);

    if (!sdkKey.valid()) {
      return Result.err(
        SoftadastraError.invalidArgument("key cannot be empty"),
      );
    }

    this.store.delete(sdkKey.str());

    this.syncState.outboxSize += 1;
    this.syncState.outbox_size = this.syncState.outboxSize;

    if (this.options.autoQueue) {
      this.syncState.queuedCount += 1;
      this.syncState.queued_count = this.syncState.queuedCount;
    }

    this.syncState.lastSubmittedVersion += 1;
    this.syncState.last_submitted_version = this.syncState.lastSubmittedVersion;

    return Result.ok();
  }

  /**
   * Returns true if the local store contains a key.
   *
   * @param {Key | string} key
   * @returns {boolean}
   */
  contains(key) {
    if (!this.opened) {
      return false;
    }

    const sdkKey = key instanceof Key ? key : new Key(key);

    if (!sdkKey.valid()) {
      return false;
    }

    return this.store.has(sdkKey.str());
  }

  /**
   * Returns the number of entries in the local store.
   *
   * @returns {number}
   */
  size() {
    return this.opened ? this.store.size : 0;
  }

  /**
   * Returns true if the local store is empty.
   *
   * @returns {boolean}
   */
  empty() {
    return this.size() === 0;
  }

  /**
   * Advances the sync pipeline once.
   *
   * @param {boolean} [pruneCompleted]
   * @returns {Promise<Result<TickResult, SoftadastraError>>}
   */
  async tick(pruneCompleted = false) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    const batchSize = this.syncState.queuedCount;

    this.syncState.inFlightCount += batchSize;
    this.syncState.in_flight_count = this.syncState.inFlightCount;

    this.syncState.queuedCount = 0;
    this.syncState.queued_count = 0;

    let prunedCount = 0;

    if (pruneCompleted) {
      prunedCount = this.syncState.acknowledgedCount;
      this.syncState.outboxSize = Math.max(
        0,
        this.syncState.outboxSize - prunedCount,
      );
      this.syncState.outbox_size = this.syncState.outboxSize;
      this.syncState.acknowledgedCount = 0;
      this.syncState.acknowledged_count = 0;
    }

    return Result.ok(
      new TickResult({
        retriedCount: 0,
        prunedCount,
        batchSize,
      }),
    );
  }

  /**
   * Returns a compact synchronization state.
   *
   * @returns {Promise<Result<SyncResult, SoftadastraError>>}
   */
  async syncStateInfo() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    return Result.ok(new SyncResult(this.syncState.toJSON()));
  }

  /**
   * C++-style snake_case alias.
   *
   * @returns {Promise<Result<SyncResult, SoftadastraError>>}
   */
  async sync_state() {
    return this.syncStateInfo();
  }

  /**
   * Retries expired sync operations.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async retryExpired() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    return Result.ok(0);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async retry_expired() {
    return this.retryExpired();
  }

  /**
   * Prunes completed sync entries.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async pruneCompleted() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    const removed = this.syncState.acknowledgedCount;

    this.syncState.outboxSize = Math.max(
      0,
      this.syncState.outboxSize - removed,
    );
    this.syncState.outbox_size = this.syncState.outboxSize;

    this.syncState.acknowledgedCount = 0;
    this.syncState.acknowledged_count = 0;

    return Result.ok(removed);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async prune_completed() {
    return this.pruneCompleted();
  }

  /**
   * Prunes failed sync entries.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async pruneFailed() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    const removed = this.syncState.failedCount;

    this.syncState.outboxSize = Math.max(
      0,
      this.syncState.outboxSize - removed,
    );
    this.syncState.outbox_size = this.syncState.outboxSize;

    this.syncState.failedCount = 0;
    this.syncState.failed_count = 0;

    return Result.ok(removed);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<number, SoftadastraError>>}
   */
  async prune_failed() {
    return this.pruneFailed();
  }

  /**
   * Starts optional transport support.
   *
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async startTransport() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    if (!this.options.enableTransport) {
      return Result.err(
        SoftadastraError.transportError("transport is disabled"),
      );
    }

    this.transportStarted = true;

    return Result.ok();
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async start_transport() {
    return this.startTransport();
  }

  /**
   * Stops transport if it is available.
   *
   * @returns {Promise<void>}
   */
  async stopTransport() {
    this.transportStarted = false;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<void>}
   */
  async stop_transport() {
    return this.stopTransport();
  }

  /**
   * Returns true if transport is enabled and running.
   *
   * @returns {boolean}
   */
  transportRunning() {
    return this.transportStarted;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  transport_running() {
    return this.transportRunning();
  }

  /**
   * Connects to a peer through transport.
   *
   * @param {Peer | object} peer
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async connect(peer) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    if (!this.transportStarted) {
      return Result.err(
        SoftadastraError.transportError("transport is not running"),
      );
    }

    const sdkPeer = peer instanceof Peer ? peer : Peer.fromJSON(peer);

    if (!sdkPeer.valid()) {
      return Result.err(SoftadastraError.invalidArgument("invalid peer"));
    }

    const exists = this.peersStore.some((item) => item.equals(sdkPeer));

    if (!exists) {
      this.peersStore.push(sdkPeer);
    }

    return Result.ok();
  }

  /**
   * Disconnects from a peer through transport.
   *
   * @param {Peer | object} peer
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async disconnect(peer) {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    const sdkPeer = peer instanceof Peer ? peer : Peer.fromJSON(peer);

    this.peersStore = this.peersStore.filter((item) => !item.equals(sdkPeer));

    return Result.ok();
  }

  /**
   * Starts optional discovery support.
   *
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async startDiscovery() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return openResult;
    }

    if (!this.options.enableDiscovery) {
      return Result.err(
        SoftadastraError.discoveryError("discovery is disabled"),
      );
    }

    this.discoveryStarted = true;

    return Result.ok();
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<void, SoftadastraError>>}
   */
  async start_discovery() {
    return this.startDiscovery();
  }

  /**
   * Stops discovery if it is available.
   *
   * @returns {Promise<void>}
   */
  async stopDiscovery() {
    this.discoveryStarted = false;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<void>}
   */
  async stop_discovery() {
    return this.stopDiscovery();
  }

  /**
   * Returns true if discovery is enabled and running.
   *
   * @returns {boolean}
   */
  discoveryRunning() {
    return this.discoveryStarted;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  discovery_running() {
    return this.discoveryRunning();
  }

  /**
   * Returns discovered peers.
   *
   * @returns {Promise<Result<Peer[], SoftadastraError>>}
   */
  async peers() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    if (!this.options.enableDiscovery) {
      return Result.err(
        SoftadastraError.discoveryError("discovery is disabled"),
      );
    }

    return Result.ok([...this.peersStore]);
  }

  /**
   * Returns local node metadata as SDK NodeInfo.
   *
   * @returns {Promise<Result<NodeInfo, SoftadastraError>>}
   */
  async nodeInfo() {
    const openResult = this.requireOpen();

    if (openResult.isErr()) {
      return Result.err(openResult.error());
    }

    return Result.ok(this.buildNodeInfo());
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<NodeInfo, SoftadastraError>>}
   */
  async node_info() {
    return this.nodeInfo();
  }

  /**
   * Refreshes local node metadata and returns it as SDK NodeInfo.
   *
   * @returns {Promise<Result<NodeInfo, SoftadastraError>>}
   */
  async refreshNodeInfo() {
    return this.nodeInfo();
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {Promise<Result<NodeInfo, SoftadastraError>>}
   */
  async refresh_node_info() {
    return this.refreshNodeInfo();
  }

  /**
   * Builds local node info.
   *
   * @returns {NodeInfo}
   */
  buildNodeInfo() {
    const uptimeMs = Date.now() - this.startedAt.getTime();

    return new NodeInfo({
      nodeId: this.options.nodeId,
      displayName: this.options.displayName,
      hostname: "localhost",
      osName: process.platform,
      version: this.options.version,
      startedAt: this.startedAt,
      uptimeMs,
      capabilities: [
        "store",
        "sync",
        this.options.enableTransport ? "transport" : "",
        this.options.enableDiscovery ? "discovery" : "",
        "metadata",
      ].filter(Boolean),
    });
  }
}
