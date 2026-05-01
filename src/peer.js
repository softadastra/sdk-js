/**
 * @file peer.js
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
 * Public SDK peer representation.
 *
 * Peer describes a remote or local node that the SDK can discover,
 * connect to, or exchange sync data with.
 */
export class Peer {
  /**
   * @param {string} [nodeId]
   * @param {string} [host]
   * @param {number} [port]
   */
  constructor(nodeId = "", host = "127.0.0.1", port = 0) {
    this.nodeId = String(nodeId ?? "");
    this.host = String(host ?? "127.0.0.1");
    this.port = Number(port ?? 0);
  }

  /**
   * Creates a localhost peer.
   *
   * @param {string} nodeId
   * @param {number} port
   * @returns {Peer}
   */
  static local(nodeId, port) {
    return new Peer(nodeId, "127.0.0.1", port);
  }

  /**
   * Creates a peer from a discovery peer object.
   *
   * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
   * @returns {Peer}
   */
  static fromDiscovery(peer) {
    return new Peer(
      peer?.nodeId ?? peer?.node_id ?? "",
      peer?.host ?? "127.0.0.1",
      peer?.port ?? 0,
    );
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
   * @returns {Peer}
   */
  static from_discovery(peer) {
    return Peer.fromDiscovery(peer);
  }

  /**
   * Creates a peer from a transport peer object.
   *
   * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
   * @returns {Peer}
   */
  static fromTransport(peer) {
    return new Peer(
      peer?.nodeId ?? peer?.node_id ?? "",
      peer?.host ?? "127.0.0.1",
      peer?.port ?? 0,
    );
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
   * @returns {Peer}
   */
  static from_transport(peer) {
    return Peer.fromTransport(peer);
  }

  /**
   * Converts this SDK peer to a plain discovery peer object.
   *
   * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
   */
  toDiscovery() {
    return {
      nodeId: this.nodeId,
      node_id: this.nodeId,
      host: this.host,
      port: this.port,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
   */
  to_discovery() {
    return this.toDiscovery();
  }

  /**
   * Converts this SDK peer to a plain transport peer object.
   *
   * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
   */
  toTransport() {
    return {
      nodeId: this.nodeId,
      node_id: this.nodeId,
      host: this.host,
      port: this.port,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
   */
  to_transport() {
    return this.toTransport();
  }

  /**
   * Returns true if this peer points to localhost.
   *
   * @returns {boolean}
   */
  isLocalhost() {
    return this.host === "127.0.0.1" || this.host === "localhost";
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  is_localhost() {
    return this.isLocalhost();
  }

  /**
   * Returns true if the peer is usable.
   *
   * @returns {boolean}
   */
  isValid() {
    return this.nodeId.length > 0 && this.host.length > 0 && this.port !== 0;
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
   * Clears the peer.
   */
  clear() {
    this.nodeId = "";
    this.host = "";
    this.port = 0;
  }

  /**
   * Compares two peers for equality.
   *
   * @param {Peer | { nodeId?: string, node_id?: string, host?: string, port?: number }} other
   * @returns {boolean}
   */
  equals(other) {
    const peer = other instanceof Peer ? other : Peer.fromDiscovery(other);

    return (
      this.nodeId === peer.nodeId &&
      this.host === peer.host &&
      this.port === peer.port
    );
  }

  /**
   * Converts this peer to a readable address.
   *
   * @returns {string}
   */
  address() {
    return `${this.host}:${this.port}`;
  }

  /**
   * Converts this peer to a string.
   *
   * @returns {string}
   */
  toString() {
    return `${this.nodeId} ${this.address()}`;
  }

  /**
   * Converts this peer to JSON.
   *
   * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
   */
  toJSON() {
    return {
      nodeId: this.nodeId,
      node_id: this.nodeId,
      host: this.host,
      port: this.port,
    };
  }

  /**
   * Creates a peer from JSON.
   *
   * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} object
   * @returns {Peer}
   */
  static fromJSON(object) {
    return Peer.fromDiscovery(object);
  }
}
