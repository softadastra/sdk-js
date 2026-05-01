/**
 * @file result.js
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
 * Public SDK result type.
 *
 * Result represents either a successful value or an error.
 *
 * It keeps SDK operations explicit:
 * - ok(value) for success
 * - err(error) for failure
 *
 * @template T
 * @template E
 */
export class Result {
  /**
   * @param {boolean} ok
   * @param {T | undefined} value
   * @param {E | undefined} error
   */
  constructor(ok, value, error) {
    this._ok = ok;
    this._value = value;
    this._error = error;
  }

  /**
   * Creates a successful result.
   *
   * @template T
   * @template E
   * @param {T} [value]
   * @returns {Result<T, E>}
   */
  static ok(value = undefined) {
    return new Result(true, value, undefined);
  }

  /**
   * Creates a failed result.
   *
   * @template T
   * @template E
   * @param {E} error
   * @returns {Result<T, E>}
   */
  static err(error) {
    return new Result(false, undefined, error);
  }

  /**
   * Returns true if the result is successful.
   *
   * @returns {boolean}
   */
  isOk() {
    return this._ok;
  }

  /**
   * Returns true if the result is an error.
   *
   * @returns {boolean}
   */
  isErr() {
    return !this._ok;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  is_ok() {
    return this.isOk();
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  is_err() {
    return this.isErr();
  }

  /**
   * Returns the success value.
   *
   * @returns {T}
   * @throws {Error} If the result is an error.
   */
  value() {
    if (this.isErr()) {
      throw new Error("cannot read value from an error result");
    }

    return this._value;
  }

  /**
   * Returns the error value.
   *
   * @returns {E}
   * @throws {Error} If the result is successful.
   */
  error() {
    if (this.isOk()) {
      throw new Error("cannot read error from a successful result");
    }

    return this._error;
  }

  /**
   * Returns the success value or a fallback value.
   *
   * @param {T} fallback
   * @returns {T}
   */
  valueOr(fallback) {
    return this.isOk() ? this._value : fallback;
  }

  /**
   * Maps the success value.
   *
   * @template U
   * @param {(value: T) => U} mapper
   * @returns {Result<U, E>}
   */
  map(mapper) {
    if (this.isErr()) {
      return Result.err(this._error);
    }

    return Result.ok(mapper(this._value));
  }

  /**
   * Maps the error value.
   *
   * @template F
   * @param {(error: E) => F} mapper
   * @returns {Result<T, F>}
   */
  mapError(mapper) {
    if (this.isOk()) {
      return Result.ok(this._value);
    }

    return Result.err(mapper(this._error));
  }

  /**
   * Runs a function when the result is successful.
   *
   * @param {(value: T) => void} callback
   * @returns {Result<T, E>}
   */
  inspect(callback) {
    if (this.isOk()) {
      callback(this._value);
    }

    return this;
  }

  /**
   * Runs a function when the result is an error.
   *
   * @param {(error: E) => void} callback
   * @returns {Result<T, E>}
   */
  inspectError(callback) {
    if (this.isErr()) {
      callback(this._error);
    }

    return this;
  }
}
