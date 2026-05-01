/**
 * @file node-info.js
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
 * Public SDK node information.
 *
 * NodeInfo exposes a simplified view of a Softadastra node.
 *
 * It is built from metadata-like objects but hides internal metadata details
 * from SDK users.
 */
export class NodeInfo {
  /**
   * @param {object} [options]
   * @param {string} [options.nodeId]
   * @param {string} [options.node_id]
   * @param {string} [options.displayName]
   * @param {string} [options.display_name]
   * @param {string} [options.hostname]
   * @param {string} [options.osName]
   * @param {string} [options.os_name]
   * @param {string} [options.version]
   * @param {number | Date | string} [options.startedAt]
   * @param {number | Date | string} [options.started_at]
   * @param {number} [options.uptimeMs]
   * @param {number} [options.uptime_ms]
   * @param {string[]} [options.capabilities]
   */
  constructor(options = {}) {
    this.nodeId = String(options.nodeId ?? options.node_id ?? "");
    this.node_id = this.nodeId;

    this.displayName = String(
      options.displayName ?? options.display_name ?? this.nodeId,
    );
    this.display_name = this.displayName;

    this.hostname = String(options.hostname ?? "");
    this.osName = String(options.osName ?? options.os_name ?? "");
    this.os_name = this.osName;

    this.version = String(options.version ?? "");

    this.startedAt = NodeInfo.normalizeDate(
      options.startedAt ?? options.started_at,
    );
    this.started_at = this.startedAt;

    this.uptimeMs = Number(options.uptimeMs ?? options.uptime_ms ?? 0);
    this.uptime_ms_value = this.uptimeMs;

    this.capabilities = Array.isArray(options.capabilities)
      ? [...options.capabilities]
      : [];
  }

  /**
   * Creates SDK node info from a metadata-like object.
   *
   * @param {object} metadata
   * @returns {NodeInfo}
   */
  static fromMetadata(metadata = {}) {
    const identity = metadata.identity ?? {};
    const runtime = metadata.runtime ?? {};

    return new NodeInfo({
      nodeId:
        metadata.nodeId ??
        metadata.node_id ??
        identity.nodeId ??
        identity.node_id,
      displayName:
        metadata.displayName ??
        metadata.display_name ??
        identity.displayName ??
        identity.display_name,
      hostname: metadata.hostname ?? runtime.hostname,
      osName:
        metadata.osName ??
        metadata.os_name ??
        runtime.osName ??
        runtime.os_name,
      version: metadata.version ?? runtime.version,
      startedAt:
        metadata.startedAt ??
        metadata.started_at ??
        runtime.startedAt ??
        runtime.started_at,
      uptimeMs:
        metadata.uptimeMs ??
        metadata.uptime_ms ??
        runtime.uptimeMs ??
        runtime.uptime_ms,
      capabilities:
        metadata.capabilities?.values ?? metadata.capabilities ?? [],
    });
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {object} metadata
   * @returns {NodeInfo}
   */
  static from_metadata(metadata = {}) {
    return NodeInfo.fromMetadata(metadata);
  }

  /**
   * Converts this SDK node info to a metadata-like object.
   *
   * @returns {object}
   */
  toMetadata() {
    return {
      identity: {
        nodeId: this.nodeId,
        node_id: this.nodeId,
        displayName: this.displayName,
        display_name: this.displayName,
      },
      runtime: {
        hostname: this.hostname,
        osName: this.osName,
        os_name: this.osName,
        version: this.version,
        startedAt: this.startedAt.toISOString(),
        started_at: this.startedAt.toISOString(),
        uptimeMs: this.uptimeMs,
        uptime_ms: this.uptimeMs,
      },
      capabilities: {
        values: [...this.capabilities],
      },
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {object}
   */
  to_metadata() {
    return this.toMetadata();
  }

  /**
   * Returns the best display label.
   *
   * @returns {string}
   */
  label() {
    return this.displayName.length > 0 ? this.displayName : this.nodeId;
  }

  /**
   * Returns true if a capability is present.
   *
   * @param {string} capability
   * @returns {boolean}
   */
  hasCapability(capability) {
    return this.capabilities.includes(capability);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} capability
   * @returns {boolean}
   */
  has_capability(capability) {
    return this.hasCapability(capability);
  }

  /**
   * Returns true if foundation runtime capabilities are present.
   *
   * @returns {boolean}
   */
  hasFoundationCapabilities() {
    return this.capabilities.some((capability) =>
      String(capability).startsWith("foundation"),
    );
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_foundation_capabilities() {
    return this.hasFoundationCapabilities();
  }

  /**
   * Returns uptime in milliseconds.
   *
   * @returns {number}
   */
  uptimeMsValue() {
    return this.uptimeMs;
  }

  /**
   * C++-style alias.
   *
   * @returns {number}
   */
  uptime_ms() {
    return this.uptimeMsValue();
  }

  /**
   * Returns true if node info is usable.
   *
   * @returns {boolean}
   */
  isValid() {
    return (
      this.nodeId.length > 0 &&
      this.hostname.length > 0 &&
      this.osName.length > 0 &&
      this.version.length > 0
    );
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
   * Clears the node info.
   */
  clear() {
    this.nodeId = "";
    this.node_id = "";
    this.displayName = "";
    this.display_name = "";
    this.hostname = "";
    this.osName = "";
    this.os_name = "";
    this.version = "";
    this.startedAt = new Date(0);
    this.started_at = this.startedAt;
    this.uptimeMs = 0;
    this.uptime_ms_value = 0;
    this.capabilities = [];
  }

  /**
   * Converts this node info to JSON.
   *
   * @returns {object}
   */
  toJSON() {
    return {
      nodeId: this.nodeId,
      node_id: this.nodeId,
      displayName: this.displayName,
      display_name: this.displayName,
      hostname: this.hostname,
      osName: this.osName,
      os_name: this.osName,
      version: this.version,
      startedAt: this.startedAt.toISOString(),
      started_at: this.startedAt.toISOString(),
      uptimeMs: this.uptimeMs,
      uptime_ms: this.uptimeMs,
      capabilities: [...this.capabilities],
    };
  }

  /**
   * Creates node info from JSON.
   *
   * @param {object} object
   * @returns {NodeInfo}
   */
  static fromJSON(object = {}) {
    return new NodeInfo(object);
  }

  /**
   * Normalizes a date-like value.
   *
   * @param {number | Date | string | undefined} value
   * @returns {Date}
   */
  static normalizeDate(value) {
    if (value instanceof Date) {
      return new Date(value.getTime());
    }

    if (typeof value === "number" || typeof value === "string") {
      const date = new Date(value);

      if (!Number.isNaN(date.getTime())) {
        return date;
      }
    }

    return new Date();
  }
}
