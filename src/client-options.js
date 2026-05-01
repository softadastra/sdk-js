/**
 * @file client-options.js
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

/**
 * Public configuration object for the SDK client.
 *
 * ClientOptions groups the user-facing configuration needed to initialize
 * a Softadastra SDK client.
 *
 * It controls:
 * - local node identity
 * - local WAL-backed store
 * - sync behavior
 * - optional transport configuration
 * - optional discovery configuration
 * - optional metadata configuration
 */
export class ClientOptions {
  /**
   * @param {string} [nodeId]
   */
  constructor(nodeId = "node-1") {
    this.nodeId = String(nodeId || "node-1");

    this.storeWalPath = "data/sdk-store.wal";
    this.walPath = "data/sdk-store.wal";

    this.enableStoreWal = true;
    this.enableWal = true;

    this.autoFlush = true;
    this.initialStoreCapacity = 1024;

    this.syncBatchSize = 64;
    this.maxSyncRetries = 5;
    this.requireAck = true;
    this.autoQueue = true;

    this.enableTransport = false;
    this.transportHost = "0.0.0.0";
    this.transportPort = 0;

    this.enableDiscovery = false;
    this.discoveryHost = "0.0.0.0";
    this.discoveryPort = 0;

    this.discoveryBroadcastHost = "0.0.0.0";
    this.discoveryBroadcastPort = 0;

    this.displayName = this.nodeId;
    this.version = "0.1.0";
  }

  /**
   * Creates local memory-only client options.
   *
   * @param {string} nodeId
   * @returns {ClientOptions}
   */
  static local(nodeId) {
    return ClientOptions.memoryOnly(nodeId);
  }

  /**
   * Creates memory-only options.
   *
   * @param {string} nodeId
   * @returns {ClientOptions}
   */
  static memoryOnly(nodeId) {
    const options = new ClientOptions(nodeId);
    options.enableStoreWal = false;
    options.enableWal = false;
    options.autoFlush = false;
    options.requireAck = false;
    return options;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} nodeId
   * @returns {ClientOptions}
   */
  static memory_only(nodeId) {
    return ClientOptions.memoryOnly(nodeId);
  }

  /**
   * Creates durable production-oriented options.
   *
   * @param {string} nodeId
   * @param {string} [walPath]
   * @returns {ClientOptions}
   */
  static durable(nodeId, walPath = "data/sdk-store.wal") {
    const options = new ClientOptions(nodeId);
    options.storeWalPath = walPath;
    options.walPath = walPath;
    options.enableStoreWal = true;
    options.enableWal = true;
    options.autoFlush = true;
    options.initialStoreCapacity = 1024;
    options.syncBatchSize = 64;
    options.maxSyncRetries = 5;
    options.requireAck = true;
    options.autoQueue = true;
    return options;
  }

  /**
   * Creates persistent WAL-backed options.
   *
   * Developer-friendly alias for durable().
   *
   * @param {string} nodeId
   * @param {string} [walPath]
   * @returns {ClientOptions}
   */
  static persistent(nodeId, walPath = "data/sdk-store.wal") {
    return ClientOptions.durable(nodeId, walPath);
  }

  /**
   * Creates fast local options for tests or demos.
   *
   * @param {string} nodeId
   * @param {string} [walPath]
   * @returns {ClientOptions}
   */
  static fast(nodeId, walPath = "data/sdk-store.wal") {
    const options = new ClientOptions(nodeId);
    options.storeWalPath = walPath;
    options.walPath = walPath;
    options.enableStoreWal = true;
    options.enableWal = true;
    options.autoFlush = false;
    options.initialStoreCapacity = 1024;
    options.syncBatchSize = 128;
    options.maxSyncRetries = 2;
    options.requireAck = false;
    options.autoQueue = true;
    return options;
  }

  /**
   * Enables transport and returns this options object.
   *
   * @param {string} host
   * @param {number} port
   * @returns {ClientOptions}
   */
  withTransport(host, port) {
    this.enableTransport = true;
    this.transportHost = String(host);
    this.transportPort = Number(port);
    return this;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} host
   * @param {number} port
   * @returns {ClientOptions}
   */
  with_transport(host, port) {
    return this.withTransport(host, port);
  }

  /**
   * Enables local transport and returns this options object.
   *
   * @param {number} port
   * @returns {ClientOptions}
   */
  withLocalTransport(port) {
    return this.withTransport("127.0.0.1", port);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {number} port
   * @returns {ClientOptions}
   */
  with_local_transport(port) {
    return this.withLocalTransport(port);
  }

  /**
   * Enables discovery and returns this options object.
   *
   * @param {string} host
   * @param {number} port
   * @returns {ClientOptions}
   */
  withDiscovery(host, port) {
    this.enableDiscovery = true;
    this.discoveryHost = String(host);
    this.discoveryPort = Number(port);
    this.discoveryBroadcastHost = String(host);
    this.discoveryBroadcastPort = Number(port);
    return this;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} host
   * @param {number} port
   * @returns {ClientOptions}
   */
  with_discovery(host, port) {
    return this.withDiscovery(host, port);
  }

  /**
   * Enables local discovery and returns this options object.
   *
   * @param {number} port
   * @returns {ClientOptions}
   */
  withLocalDiscovery(port) {
    return this.withDiscovery("127.0.0.1", port);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {number} port
   * @returns {ClientOptions}
   */
  with_local_discovery(port) {
    return this.withLocalDiscovery(port);
  }

  /**
   * Sets display metadata and returns this options object.
   *
   * @param {string} name
   * @param {string} [version]
   * @returns {ClientOptions}
   */
  withMetadata(name, version = "0.1.0") {
    this.displayName = String(name);
    this.version = String(version);
    return this;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} name
   * @param {string} [version]
   * @returns {ClientOptions}
   */
  with_metadata(name, version = "0.1.0") {
    return this.withMetadata(name, version);
  }

  /**
   * Returns the effective WAL path.
   *
   * @returns {string}
   */
  effectiveStoreWalPath() {
    if (this.storeWalPath !== "data/sdk-store.wal") {
      return this.storeWalPath;
    }

    return this.walPath;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {string}
   */
  effective_store_wal_path() {
    return this.effectiveStoreWalPath();
  }

  /**
   * Returns true when store WAL should be enabled.
   *
   * @returns {boolean}
   */
  effectiveEnableStoreWal() {
    return Boolean(this.enableStoreWal && this.enableWal);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  effective_enable_store_wal() {
    return this.effectiveEnableStoreWal();
  }

  /**
   * Converts SDK options to a plain store config object.
   *
   * @returns {{ enableWal: boolean, walPath: string, autoFlush: boolean, initialCapacity: number }}
   */
  toStoreConfig() {
    return {
      enableWal: this.effectiveEnableStoreWal(),
      walPath: this.effectiveStoreWalPath(),
      autoFlush: this.autoFlush,
      initialCapacity: this.initialStoreCapacity,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ enableWal: boolean, walPath: string, autoFlush: boolean, initialCapacity: number }}
   */
  to_store_config() {
    return this.toStoreConfig();
  }

  /**
   * Converts SDK options to a plain sync config object.
   *
   * @returns {{ nodeId: string, batchSize: number, maxRetries: number, requireAck: boolean, autoQueue: boolean }}
   */
  toSyncConfig() {
    return {
      nodeId: this.nodeId,
      batchSize: this.syncBatchSize,
      maxRetries: this.maxSyncRetries,
      requireAck: this.requireAck,
      autoQueue: this.autoQueue,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ nodeId: string, batchSize: number, maxRetries: number, requireAck: boolean, autoQueue: boolean }}
   */
  to_sync_config() {
    return this.toSyncConfig();
  }

  /**
   * Converts SDK options to a plain transport config object.
   *
   * @returns {{ host: string, port: number }}
   */
  toTransportConfig() {
    return {
      host: this.transportHost,
      port: this.transportPort,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ host: string, port: number }}
   */
  to_transport_config() {
    return this.toTransportConfig();
  }

  /**
   * Converts SDK options to a plain discovery config object.
   *
   * @returns {{ nodeId: string, bindHost: string, bindPort: number, broadcastHost: string, broadcastPort: number }}
   */
  toDiscoveryOptions() {
    return {
      nodeId: this.nodeId,
      bindHost: this.discoveryHost,
      bindPort: this.discoveryPort,
      broadcastHost: this.discoveryBroadcastHost,
      broadcastPort: this.discoveryBroadcastPort,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ nodeId: string, bindHost: string, bindPort: number, broadcastHost: string, broadcastPort: number }}
   */
  to_discovery_options() {
    return this.toDiscoveryOptions();
  }

  /**
   * Converts SDK options to a plain metadata options object.
   *
   * @returns {{ nodeId: string, displayName: string, version: string }}
   */
  toMetadataOptions() {
    return {
      nodeId: this.nodeId,
      displayName: this.displayName || this.nodeId,
      version: this.version,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ nodeId: string, displayName: string, version: string }}
   */
  to_metadata_options() {
    return this.toMetadataOptions();
  }

  /**
   * Returns true if the options are usable.
   *
   * @returns {boolean}
   */
  isValid() {
    if (this.nodeId.length === 0) {
      return false;
    }

    if (this.version.length === 0) {
      return false;
    }

    if (this.initialStoreCapacity <= 0) {
      return false;
    }

    if (
      this.effectiveEnableStoreWal() &&
      this.effectiveStoreWalPath().length === 0
    ) {
      return false;
    }

    if (this.syncBatchSize <= 0) {
      return false;
    }

    if (
      this.enableTransport &&
      (this.transportHost.length === 0 || this.transportPort === 0)
    ) {
      return false;
    }

    if (
      this.enableDiscovery &&
      (this.discoveryHost.length === 0 || this.discoveryPort === 0)
    ) {
      return false;
    }

    return true;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  is_valid() {
    return this.isValid();
  }

  /**
   * Backward-compatible valid alias.
   *
   * @returns {boolean}
   */
  valid() {
    return this.isValid();
  }

  /**
   * Creates options from a plain object.
   *
   * @param {Partial<ClientOptions>} object
   * @returns {ClientOptions}
   */
  static fromJSON(object = {}) {
    const options = new ClientOptions(
      object.nodeId ?? object.node_id ?? "node-1",
    );

    options.storeWalPath =
      object.storeWalPath ??
      object.store_wal_path ??
      object.walPath ??
      object.wal_path ??
      options.storeWalPath;

    options.walPath = object.walPath ?? object.wal_path ?? options.storeWalPath;

    options.enableStoreWal =
      object.enableStoreWal ??
      object.enable_store_wal ??
      object.enableWal ??
      object.enable_wal ??
      options.enableStoreWal;

    options.enableWal =
      object.enableWal ?? object.enable_wal ?? options.enableStoreWal;

    options.autoFlush =
      object.autoFlush ?? object.auto_flush ?? options.autoFlush;

    options.initialStoreCapacity =
      object.initialStoreCapacity ??
      object.initial_store_capacity ??
      options.initialStoreCapacity;

    options.syncBatchSize =
      object.syncBatchSize ?? object.sync_batch_size ?? options.syncBatchSize;

    options.maxSyncRetries =
      object.maxSyncRetries ??
      object.max_sync_retries ??
      options.maxSyncRetries;

    options.requireAck =
      object.requireAck ?? object.require_ack ?? options.requireAck;

    options.autoQueue =
      object.autoQueue ?? object.auto_queue ?? options.autoQueue;

    options.enableTransport =
      object.enableTransport ??
      object.enable_transport ??
      options.enableTransport;

    options.transportHost =
      object.transportHost ?? object.transport_host ?? options.transportHost;

    options.transportPort =
      object.transportPort ?? object.transport_port ?? options.transportPort;

    options.enableDiscovery =
      object.enableDiscovery ??
      object.enable_discovery ??
      options.enableDiscovery;

    options.discoveryHost =
      object.discoveryHost ?? object.discovery_host ?? options.discoveryHost;

    options.discoveryPort =
      object.discoveryPort ?? object.discovery_port ?? options.discoveryPort;

    options.discoveryBroadcastHost =
      object.discoveryBroadcastHost ??
      object.discovery_broadcast_host ??
      options.discoveryBroadcastHost;

    options.discoveryBroadcastPort =
      object.discoveryBroadcastPort ??
      object.discovery_broadcast_port ??
      options.discoveryBroadcastPort;

    options.displayName =
      object.displayName ?? object.display_name ?? options.displayName;

    options.version = object.version ?? options.version;

    return options;
  }

  /**
   * Converts options to a plain JSON-compatible object.
   *
   * @returns {Record<string, string | number | boolean>}
   */
  toJSON() {
    return {
      nodeId: this.nodeId,
      storeWalPath: this.storeWalPath,
      walPath: this.walPath,
      enableStoreWal: this.enableStoreWal,
      enableWal: this.enableWal,
      autoFlush: this.autoFlush,
      initialStoreCapacity: this.initialStoreCapacity,
      syncBatchSize: this.syncBatchSize,
      maxSyncRetries: this.maxSyncRetries,
      requireAck: this.requireAck,
      autoQueue: this.autoQueue,
      enableTransport: this.enableTransport,
      transportHost: this.transportHost,
      transportPort: this.transportPort,
      enableDiscovery: this.enableDiscovery,
      discoveryHost: this.discoveryHost,
      discoveryPort: this.discoveryPort,
      discoveryBroadcastHost: this.discoveryBroadcastHost,
      discoveryBroadcastPort: this.discoveryBroadcastPort,
      displayName: this.displayName,
      version: this.version,
    };
  }
}
