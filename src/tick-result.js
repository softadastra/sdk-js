/**
 * @file tick-result.js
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
 * Public SDK result of one synchronization tick.
 *
 * TickResult describes what happened when the SDK manually advanced the
 * sync pipeline once.
 */
export class TickResult {
  /**
   * @param {object} [options]
   * @param {number} [options.retriedCount]
   * @param {number} [options.retried_count]
   * @param {number} [options.prunedCount]
   * @param {number} [options.pruned_count]
   * @param {number} [options.batchSize]
   * @param {number} [options.batch_size]
   */
  constructor(options = {}) {
    this.retriedCount = Number(
      options.retriedCount ?? options.retried_count ?? 0,
    );
    this.retried_count = this.retriedCount;

    this.prunedCount = Number(options.prunedCount ?? options.pruned_count ?? 0);
    this.pruned_count = this.prunedCount;

    this.batchSize = Number(options.batchSize ?? options.batch_size ?? 0);
    this.batch_size = this.batchSize;
  }

  /**
   * Creates an SDK tick result from a scheduler-like result.
   *
   * @param {object} result
   * @returns {TickResult}
   */
  static fromScheduler(result = {}) {
    return new TickResult(result);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {object} result
   * @returns {TickResult}
   */
  static from_scheduler(result = {}) {
    return TickResult.fromScheduler(result);
  }

  /**
   * Returns true if the tick produced any work.
   *
   * @returns {boolean}
   */
  hasWork() {
    return this.retriedCount > 0 || this.prunedCount > 0 || this.batchSize > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_work() {
    return this.hasWork();
  }

  /**
   * Returns true if retry work happened.
   *
   * @returns {boolean}
   */
  retried() {
    return this.retriedCount > 0;
  }

  /**
   * Returns true if pruning happened.
   *
   * @returns {boolean}
   */
  pruned() {
    return this.prunedCount > 0;
  }

  /**
   * Returns true if outbound sync work was produced.
   *
   * @returns {boolean}
   */
  producedBatch() {
    return this.batchSize > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  produced_batch() {
    return this.producedBatch();
  }

  /**
   * Clears all counters.
   */
  clear() {
    this.retriedCount = 0;
    this.retried_count = 0;

    this.prunedCount = 0;
    this.pruned_count = 0;

    this.batchSize = 0;
    this.batch_size = 0;
  }

  /**
   * Converts this result to a plain object.
   *
   * @returns {object}
   */
  toScheduler() {
    return {
      retriedCount: this.retriedCount,
      retried_count: this.retriedCount,
      prunedCount: this.prunedCount,
      pruned_count: this.prunedCount,
      batchSize: this.batchSize,
      batch_size: this.batchSize,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {object}
   */
  to_scheduler() {
    return this.toScheduler();
  }

  /**
   * Converts this result to JSON.
   *
   * @returns {object}
   */
  toJSON() {
    return this.toScheduler();
  }

  /**
   * Creates a tick result from JSON.
   *
   * @param {object} object
   * @returns {TickResult}
   */
  static fromJSON(object = {}) {
    return new TickResult(object);
  }
}
