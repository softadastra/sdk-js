/**
 * @file sync-result.js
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
 * Public SDK synchronization result.
 *
 * SyncResult exposes a compact view of the current synchronization state.
 *
 * It is returned by SDK methods that submit, tick, retry, prune, or inspect
 * synchronization work without exposing internal sync engine details.
 */
export class SyncResult {
  /**
   * @param {object} [options]
   * @param {number} [options.outboxSize]
   * @param {number} [options.outbox_size]
   * @param {number} [options.queuedCount]
   * @param {number} [options.queued_count]
   * @param {number} [options.inFlightCount]
   * @param {number} [options.in_flight_count]
   * @param {number} [options.acknowledgedCount]
   * @param {number} [options.acknowledged_count]
   * @param {number} [options.failedCount]
   * @param {number} [options.failed_count]
   * @param {number} [options.lastSubmittedVersion]
   * @param {number} [options.last_submitted_version]
   * @param {number} [options.lastAppliedRemoteVersion]
   * @param {number} [options.last_applied_remote_version]
   * @param {number} [options.totalRetries]
   * @param {number} [options.total_retries]
   */
  constructor(options = {}) {
    this.outboxSize = Number(options.outboxSize ?? options.outbox_size ?? 0);
    this.outbox_size = this.outboxSize;

    this.queuedCount = Number(options.queuedCount ?? options.queued_count ?? 0);
    this.queued_count = this.queuedCount;

    this.inFlightCount = Number(
      options.inFlightCount ?? options.in_flight_count ?? 0,
    );
    this.in_flight_count = this.inFlightCount;

    this.acknowledgedCount = Number(
      options.acknowledgedCount ?? options.acknowledged_count ?? 0,
    );
    this.acknowledged_count = this.acknowledgedCount;

    this.failedCount = Number(options.failedCount ?? options.failed_count ?? 0);
    this.failed_count = this.failedCount;

    this.lastSubmittedVersion = Number(
      options.lastSubmittedVersion ?? options.last_submitted_version ?? 0,
    );
    this.last_submitted_version = this.lastSubmittedVersion;

    this.lastAppliedRemoteVersion = Number(
      options.lastAppliedRemoteVersion ??
        options.last_applied_remote_version ??
        0,
    );
    this.last_applied_remote_version = this.lastAppliedRemoteVersion;

    this.totalRetries = Number(
      options.totalRetries ?? options.total_retries ?? 0,
    );
    this.total_retries = this.totalRetries;
  }

  /**
   * Creates an SDK sync result from a sync-state-like object.
   *
   * @param {object} state
   * @returns {SyncResult}
   */
  static fromState(state = {}) {
    return new SyncResult(state);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {object} state
   * @returns {SyncResult}
   */
  static from_state(state = {}) {
    return SyncResult.fromState(state);
  }

  /**
   * Converts this SDK result to a sync-state-like object.
   *
   * @returns {object}
   */
  toState() {
    return {
      outboxSize: this.outboxSize,
      outbox_size: this.outboxSize,
      queuedCount: this.queuedCount,
      queued_count: this.queuedCount,
      inFlightCount: this.inFlightCount,
      in_flight_count: this.inFlightCount,
      acknowledgedCount: this.acknowledgedCount,
      acknowledged_count: this.acknowledgedCount,
      failedCount: this.failedCount,
      failed_count: this.failedCount,
      lastSubmittedVersion: this.lastSubmittedVersion,
      last_submitted_version: this.lastSubmittedVersion,
      lastAppliedRemoteVersion: this.lastAppliedRemoteVersion,
      last_applied_remote_version: this.lastAppliedRemoteVersion,
      totalRetries: this.totalRetries,
      total_retries: this.totalRetries,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {object}
   */
  to_state() {
    return this.toState();
  }

  /**
   * Returns true if there are queued operations.
   *
   * @returns {boolean}
   */
  hasQueued() {
    return this.queuedCount > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_queued() {
    return this.hasQueued();
  }

  /**
   * Returns true if there are in-flight operations.
   *
   * @returns {boolean}
   */
  hasInFlight() {
    return this.inFlightCount > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_in_flight() {
    return this.hasInFlight();
  }

  /**
   * Returns true if there are failed operations.
   *
   * @returns {boolean}
   */
  hasFailed() {
    return this.failedCount > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_failed() {
    return this.hasFailed();
  }

  /**
   * Returns true if the sync pipeline has pending work.
   *
   * @returns {boolean}
   */
  hasWork() {
    return (
      this.queuedCount > 0 || this.inFlightCount > 0 || this.failedCount > 0
    );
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
   * Returns true if no sync work is tracked.
   *
   * @returns {boolean}
   */
  empty() {
    return (
      this.outboxSize === 0 &&
      this.queuedCount === 0 &&
      this.inFlightCount === 0 &&
      this.acknowledgedCount === 0 &&
      this.failedCount === 0 &&
      this.lastSubmittedVersion === 0 &&
      this.lastAppliedRemoteVersion === 0 &&
      this.totalRetries === 0
    );
  }

  /**
   * Returns the number of tracked operation states.
   *
   * @returns {number}
   */
  totalTracked() {
    return (
      this.queuedCount +
      this.inFlightCount +
      this.acknowledgedCount +
      this.failedCount
    );
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {number}
   */
  total_tracked() {
    return this.totalTracked();
  }

  /**
   * Clears all counters.
   */
  clear() {
    this.outboxSize = 0;
    this.outbox_size = 0;

    this.queuedCount = 0;
    this.queued_count = 0;

    this.inFlightCount = 0;
    this.in_flight_count = 0;

    this.acknowledgedCount = 0;
    this.acknowledged_count = 0;

    this.failedCount = 0;
    this.failed_count = 0;

    this.lastSubmittedVersion = 0;
    this.last_submitted_version = 0;

    this.lastAppliedRemoteVersion = 0;
    this.last_applied_remote_version = 0;

    this.totalRetries = 0;
    this.total_retries = 0;
  }

  /**
   * Converts this result to JSON.
   *
   * @returns {object}
   */
  toJSON() {
    return this.toState();
  }

  /**
   * Creates a sync result from JSON.
   *
   * @param {object} object
   * @returns {SyncResult}
   */
  static fromJSON(object = {}) {
    return new SyncResult(object);
  }
}
