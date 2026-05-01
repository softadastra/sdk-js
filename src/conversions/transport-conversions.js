/**
 * @file transport-conversions.js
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
 * Converts an SDK peer to a plain transport peer object.
 *
 * @param {Peer | object} peer
 * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
 */
export function peerToTransport(peer) {
  const sdkPeer = peer instanceof Peer ? peer : Peer.fromJSON(peer);

  return sdkPeer.toTransport();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {Peer | object} peer
 * @returns {{ nodeId: string, node_id: string, host: string, port: number }}
 */
export function peer_to_transport(peer) {
  return peerToTransport(peer);
}

/**
 * Converts a plain transport peer object to an SDK peer.
 *
 * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
 * @returns {Peer}
 */
export function peerFromTransport(peer) {
  return Peer.fromTransport(peer);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ nodeId?: string, node_id?: string, host?: string, port?: number }} peer
 * @returns {Peer}
 */
export function peer_from_transport(peer) {
  return peerFromTransport(peer);
}

/**
 * Converts a transport config object to a normalized plain object.
 *
 * @param {{ host?: string, port?: number, transportHost?: string, transport_host?: string, transportPort?: number, transport_port?: number }} config
 * @returns {{ host: string, port: number }}
 */
export function transportConfigToPlain(config = {}) {
  return {
    host: String(
      config.host ?? config.transportHost ?? config.transport_host ?? "0.0.0.0",
    ),
    port: Number(
      config.port ?? config.transportPort ?? config.transport_port ?? 0,
    ),
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ host?: string, port?: number, transportHost?: string, transport_host?: string, transportPort?: number, transport_port?: number }} config
 * @returns {{ host: string, port: number }}
 */
export function transport_config_to_plain(config = {}) {
  return transportConfigToPlain(config);
}

/**
 * Builds a transport address string.
 *
 * @param {{ host?: string, port?: number }} config
 * @returns {string}
 */
export function transportAddress(config = {}) {
  const normalized = transportConfigToPlain(config);
  return `${normalized.host}:${normalized.port}`;
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ host?: string, port?: number }} config
 * @returns {string}
 */
export function transport_address(config = {}) {
  return transportAddress(config);
}
