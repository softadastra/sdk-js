/**
 * @file sync-conversions.js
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

import { SyncResult } from "../sync-result.js";
import { TickResult } from "../tick-result.js";

/**
 * Converts a sync-state-like object to an SDK SyncResult.
 *
 * @param {object} state
 * @returns {SyncResult}
 */
export function syncResultFromState(state = {}) {
  return SyncResult.fromState(state);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} state
 * @returns {SyncResult}
 */
export function sync_result_from_state(state = {}) {
  return syncResultFromState(state);
}

/**
 * Converts an SDK SyncResult to a sync-state-like object.
 *
 * @param {SyncResult | object} result
 * @returns {object}
 */
export function syncResultToState(result = {}) {
  if (result instanceof SyncResult) {
    return result.toState();
  }

  return new SyncResult(result).toState();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {SyncResult | object} result
 * @returns {object}
 */
export function sync_result_to_state(result = {}) {
  return syncResultToState(result);
}

/**
 * Converts a scheduler-like tick result to an SDK TickResult.
 *
 * @param {object} result
 * @returns {TickResult}
 */
export function tickResultFromScheduler(result = {}) {
  return TickResult.fromScheduler(result);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} result
 * @returns {TickResult}
 */
export function tick_result_from_scheduler(result = {}) {
  return tickResultFromScheduler(result);
}

/**
 * Converts an SDK TickResult to a scheduler-like object.
 *
 * @param {TickResult | object} result
 * @returns {object}
 */
export function tickResultToScheduler(result = {}) {
  if (result instanceof TickResult) {
    return result.toScheduler();
  }

  return new TickResult(result).toScheduler();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {TickResult | object} result
 * @returns {object}
 */
export function tick_result_to_scheduler(result = {}) {
  return tickResultToScheduler(result);
}

/**
 * Builds a compact local sync operation object.
 *
 * @param {object} options
 * @param {string} options.type
 * @param {string} options.key
 * @param {unknown} [options.value]
 * @param {number} [options.version]
 * @returns {{ type: string, key: string, value: unknown, version: number }}
 */
export function makeLocalOperation(options) {
  return {
    type: String(options.type ?? "put"),
    key: String(options.key ?? ""),
    value: options.value,
    version: Number(options.version ?? 0),
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {object} options
 * @returns {{ type: string, key: string, value: unknown, version: number }}
 */
export function make_local_operation(options) {
  return makeLocalOperation(options);
}
