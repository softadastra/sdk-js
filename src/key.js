/**
 * @file key.js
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
 * Public SDK key type.
 *
 * Key identifies a value stored through the SDK client.
 *
 * Rules:
 * - a valid key must not be empty
 * - keys are stable and safe to persist
 * - keys are compared as strings
 */
export class Key {
  /**
   * @param {string} [value]
   */
  constructor(value = "") {
    this.value = String(value ?? "");
  }

  /**
   * Creates a key from a string.
   *
   * @param {string} value
   * @returns {Key}
   */
  static from(value) {
    return new Key(value);
  }

  /**
   * Creates a key from a string-like value.
   *
   * @param {string} value
   * @returns {Key}
   */
  static fromView(value) {
    return new Key(value);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} value
   * @returns {Key}
   */
  static from_view(value) {
    return Key.fromView(value);
  }

  /**
   * Creates a key from a plain store key object.
   *
   * @param {{ value?: string, key?: string } | string} key
   * @returns {Key}
   */
  static fromStore(key) {
    if (typeof key === "string") {
      return new Key(key);
    }

    return new Key(key?.value ?? key?.key ?? "");
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {{ value?: string, key?: string } | string} key
   * @returns {Key}
   */
  static from_store(key) {
    return Key.fromStore(key);
  }

  /**
   * Returns the key string.
   *
   * @returns {string}
   */
  str() {
    return this.value;
  }

  /**
   * Returns true if the key is empty.
   *
   * @returns {boolean}
   */
  empty() {
    return this.value.length === 0;
  }

  /**
   * Returns true if the key can be used by the SDK.
   *
   * @returns {boolean}
   */
  isValid() {
    return !this.empty();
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
   * Clears the key.
   */
  clear() {
    this.value = "";
  }

  /**
   * Converts this SDK key to a plain store key object.
   *
   * @returns {{ value: string }}
   */
  toStore() {
    return {
      value: this.value,
    };
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {{ value: string }}
   */
  to_store() {
    return this.toStore();
  }

  /**
   * Compares two keys for equality.
   *
   * @param {Key | string} other
   * @returns {boolean}
   */
  equals(other) {
    const otherKey = other instanceof Key ? other : new Key(other);
    return this.value === otherKey.value;
  }

  /**
   * Converts the key to a string.
   *
   * @returns {string}
   */
  toString() {
    return this.value;
  }

  /**
   * Converts the key to JSON.
   *
   * @returns {string}
   */
  toJSON() {
    return this.value;
  }
}
