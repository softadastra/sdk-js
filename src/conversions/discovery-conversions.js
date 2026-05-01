/**
 * @file discovery-conversions.js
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

import { Peer } from "../peer.js";

/**
 * Converts an SDK peer to a plain discovery peer object.
 *
 * @param {Peer | object} peer
 * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
 */
export function peerToDiscovery(peer) {
  const sdkPeer = peer instanceof Peer ? peer : Peer.fromJSON(peer);

  return sdkPeer.toDiscovery();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {Peer | object} peer
 * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
 */
export function peer_to_discovery(peer) {
  return peerToDiscovery(peer);
}

/**
 * Converts a plain discovery peer object to an SDK peer.
 *
 * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
 * @returns {Peer}
 */
export function peerFromDiscovery(peer) {
  return Peer.fromDiscovery(peer);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
 * @returns {Peer}
 */
export function peer_from_discovery(peer) {
  return peerFromDiscovery(peer);
}

/**
 * Converts a discovery config object to a normalized plain object.
 *
 * @param {{
 *   nodeId?: string,
 *   node_id?: string,
 *   bindHost?: string,
 *   bind_host?: string,
 *   bindPort?: number,
 *   bind_port?: number,
 *   discoveryHost?: string,
 *   discovery_host?: string,
 *   discoveryPort?: number,
 *   discovery_port?: number,
 *   broadcastHost?: string,
 *   broadcast_host?: string,
 *   broadcastPort?: number,
 *   broadcast_port?: number,
 *   discoveryBroadcastHost?: string,
 *   discovery_broadcast_host?: string,
 *   discoveryBroadcastPort?: number,
 *   discovery_broadcast_port?: number
 * }} config
 * @returns {{
 *   nodeId: string,
 *   node_id: string,
 *   bindHost: string,
 *   bind_host: string,
 *   bindPort: number,
 *   bind_port: number,
 *   broadcastHost: string,
 *   broadcast_host: string,
 *   broadcastPort: number,
 *   broadcast_port: number
 * }}
 */
export function discoveryOptionsToPlain(config = {}) {
  const nodeId = String(config.nodeId ?? config.node_id ?? "node-1");

  const bindHost = String(
    config.bindHost ??
      config.bind_host ??
      config.discoveryHost ??
      config.discovery_host ??
      "0.0.0.0",
  );

  const bindPort = Number(
    config.bindPort ??
      config.bind_port ??
      config.discoveryPort ??
      config.discovery_port ??
      0,
  );

  const broadcastHost = String(
    config.broadcastHost ??
      config.broadcast_host ??
      config.discoveryBroadcastHost ??
      config.discovery_broadcast_host ??
      bindHost,
  );

  const broadcastPort = Number(
    config.broadcastPort ??
      config.broadcast_port ??
      config.discoveryBroadcastPort ??
      config.discovery_broadcast_port ??
      bindPort,
  );

  return {
    nodeId,
    node_id: nodeId,
    bindHost,
    bind_host: bindHost,
    bindPort,
    bind_port: bindPort,
    broadcastHost,
    broadcast_host: broadcastHost,
    broadcastPort,
    broadcast_port: broadcastPort,
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} config
 * @returns {object}
 */
export function discovery_options_to_plain(config = {}) {
  return discoveryOptionsToPlain(config);
}

/**
 * Builds a discovery bind address string.
 *
 * @param {object} config
 * @returns {string}
 */
export function discoveryBindAddress(config = {}) {
  const normalized = discoveryOptionsToPlain(config);
  return `${normalized.bindHost}:${normalized.bindPort}`;
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} config
 * @returns {string}
 */
export function discovery_bind_address(config = {}) {
  return discoveryBindAddress(config);
}

/**
 * Builds a discovery broadcast target address string.
 *
 * @param {object} config
 * @returns {string}
 */
export function discoveryBroadcastAddress(config = {}) {
  const normalized = discoveryOptionsToPlain(config);
  return `${normalized.broadcastHost}:${normalized.broadcastPort}`;
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} config
 * @returns {string}
 */
export function discovery_broadcast_address(config = {}) {
  return discoveryBroadcastAddress(config);
}
