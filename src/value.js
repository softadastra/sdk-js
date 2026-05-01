/**
 * @file value.js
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
 * Public SDK value type.
 *
 * Value stores binary-safe data exposed by the SDK client.
 *
 * It is intentionally a small wrapper over bytes:
 * - strings are stored as UTF-8 bytes
 * - binary payloads are supported
 * - empty values are allowed
 */
export class Value {
  /**
   * @param {Uint8Array | ArrayBuffer | string | number[]} [data]
   */
  constructor(data = new Uint8Array()) {
    this.data = Value.normalizeBytes(data);
  }

  /**
   * Creates a value from bytes.
   *
   * @param {Uint8Array | ArrayBuffer | number[]} data
   * @returns {Value}
   */
  static fromBytes(data) {
    return new Value(data);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {Uint8Array | ArrayBuffer | number[]} data
   * @returns {Value}
   */
  static from_bytes(data) {
    return Value.fromBytes(data);
  }

  /**
   * Creates a value from text.
   *
   * @param {string} data
   * @returns {Value}
   */
  static fromString(data) {
    return new Value(String(data ?? ""));
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} data
   * @returns {Value}
   */
  static from_string(data) {
    return Value.fromString(data);
  }

  /**
   * Creates a value from a plain store value object.
   *
   * @param {{ data?: number[] | Uint8Array, bytes?: number[] | Uint8Array, value?: string } | string | Uint8Array | ArrayBuffer | number[]} value
   * @returns {Value}
   */
  static fromStore(value) {
    if (
      typeof value === "string" ||
      value instanceof Uint8Array ||
      value instanceof ArrayBuffer ||
      Array.isArray(value)
    ) {
      return new Value(value);
    }

    if (value?.bytes !== undefined) {
      return new Value(value.bytes);
    }

    if (value?.data !== undefined) {
      return new Value(value.data);
    }

    if (value?.value !== undefined) {
      return Value.fromString(value.value);
    }

    return new Value();
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {{ data?: number[] | Uint8Array, bytes?: number[] | Uint8Array, value?: string } | string | Uint8Array | ArrayBuffer | number[]} value
   * @returns {Value}
   */
  static from_store(value) {
    return Value.fromStore(value);
  }

  /**
   * Normalizes supported input values to Uint8Array.
   *
   * @param {Uint8Array | ArrayBuffer | string | number[]} data
   * @returns {Uint8Array}
   */
  static normalizeBytes(data) {
    if (data instanceof Uint8Array) {
      return new Uint8Array(data);
    }

    if (data instanceof ArrayBuffer) {
      return new Uint8Array(data);
    }

    if (Array.isArray(data)) {
      return new Uint8Array(data);
    }

    if (typeof data === "string") {
      return new TextEncoder().encode(data);
    }

    return new Uint8Array();
  }

  /**
   * Returns the stored bytes.
   *
   * @returns {Uint8Array}
   */
  bytes() {
    return new Uint8Array(this.data);
  }

  /**
   * Returns a byte view over the stored data.
   *
   * @returns {Uint8Array}
   */
  span() {
    return this.bytes();
  }

  /**
   * Returns true if the value has no bytes.
   *
   * @returns {boolean}
   */
  empty() {
    return this.data.length === 0;
  }

  /**
   * Returns the number of stored bytes.
   *
   * @returns {number}
   */
  size() {
    return this.data.length;
  }

  /**
   * Clears the value.
   */
  clear() {
    this.data = new Uint8Array();
  }

  /**
   * Converts the value bytes to a string.
   *
   * @returns {string}
   */
  toString() {
    return new TextDecoder().decode(this.data);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {string}
   */
  to_string() {
    return this.toString();
  }

  /**
   * Converts this SDK value to a plain store value object.
   *
   * @returns {{ bytes: number[] }}
   */
  toStore() {
    return {
      bytes: Array.from(this.data),
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ bytes: number[] }}
   */
  to_store() {
    return this.toStore();
  }

  /**
   * Compares two values for equality.
   *
   * @param {Value | Uint8Array | ArrayBuffer | string | number[]} other
   * @returns {boolean}
   */
  equals(other) {
    const otherValue = other instanceof Value ? other : new Value(other);

    if (this.data.length !== otherValue.data.length) {
      return false;
    }

    for (let i = 0; i < this.data.length; ++i) {
      if (this.data[i] !== otherValue.data[i]) {
        return false;
      }
    }

    return true;
  }

  /**
   * Converts the value to JSON.
   *
   * @returns {{ bytes: number[] }}
   */
  toJSON() {
    return this.toStore();
  }
}
