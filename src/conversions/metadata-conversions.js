/**
 * @file metadata-conversions.js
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

import { NodeInfo } from "../node-info.js";

/**
 * Converts a metadata-like object to SDK NodeInfo.
 *
 * @param {object} metadata
 * @returns {NodeInfo}
 */
export function nodeInfoFromMetadata(metadata = {}) {
  return NodeInfo.fromMetadata(metadata);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} metadata
 * @returns {NodeInfo}
 */
export function node_info_from_metadata(metadata = {}) {
  return nodeInfoFromMetadata(metadata);
}

/**
 * Converts SDK NodeInfo to a metadata-like object.
 *
 * @param {NodeInfo | object} nodeInfo
 * @returns {object}
 */
export function nodeInfoToMetadata(nodeInfo = {}) {
  if (nodeInfo instanceof NodeInfo) {
    return nodeInfo.toMetadata();
  }

  return new NodeInfo(nodeInfo).toMetadata();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {NodeInfo | object} nodeInfo
 * @returns {object}
 */
export function node_info_to_metadata(nodeInfo = {}) {
  return nodeInfoToMetadata(nodeInfo);
}

/**
 * Converts metadata options to a normalized plain object.
 *
 * @param {{
 *   nodeId?: string,
 *   node_id?: string,
 *   displayName?: string,
 *   display_name?: string,
 *   version?: string
 * }} options
 * @returns {{
 *   nodeId: string,
 *   node_id: string,
 *   displayName: string,
 *   display_name: string,
 *   version: string
 * }}
 */
export function metadataOptionsToPlain(options = {}) {
  const nodeId = String(options.nodeId ?? options.node_id ?? "node-1");

  const displayName = String(
    options.displayName ?? options.display_name ?? nodeId,
  );

  const version = String(options.version ?? "0.1.0");

  return {
    nodeId,
    node_id: nodeId,
    displayName,
    display_name: displayName,
    version,
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} options
 * @returns {object}
 */
export function metadata_options_to_plain(options = {}) {
  return metadataOptionsToPlain(options);
}

/**
 * Builds local metadata from metadata options.
 *
 * @param {object} options
 * @returns {NodeInfo}
 */
export function buildLocalNodeInfo(options = {}) {
  const normalized = metadataOptionsToPlain(options);

  return new NodeInfo({
    nodeId: normalized.nodeId,
    displayName: normalized.displayName,
    hostname: "localhost",
    osName: typeof process !== "undefined" ? process.platform : "unknown",
    version: normalized.version,
    startedAt: new Date(),
    uptimeMs: 0,
    capabilities: ["store", "sync", "metadata"],
  });
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} options
 * @returns {NodeInfo}
 */
export function build_local_node_info(options = {}) {
  return buildLocalNodeInfo(options);
}
