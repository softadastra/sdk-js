/**
 * @file store-conversions.js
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

import { Key } from "../key.js";
import { Value } from "../value.js";

/**
 * Converts an SDK key to a plain store key object.
 *
 * @param {Key | string} key
 * @returns {{ value: string }}
 */
export function keyToStore(key) {
  const sdkKey = key instanceof Key ? key : new Key(key);
  return sdkKey.toStore();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {Key | string} key
 * @returns {{ value: string }}
 */
export function key_to_store(key) {
  return keyToStore(key);
}

/**
 * Converts a plain store key object to an SDK key.
 *
 * @param {{ value?: string, key?: string } | string} key
 * @returns {Key}
 */
export function keyFromStore(key) {
  return Key.fromStore(key);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ value?: string, key?: string } | string} key
 * @returns {Key}
 */
export function key_from_store(key) {
  return keyFromStore(key);
}

/**
 * Converts an SDK value to a plain store value object.
 *
 * @param {Value | string | Uint8Array | ArrayBuffer | number[]} value
 * @returns {{ bytes: number[] }}
 */
export function valueToStore(value) {
  const sdkValue = value instanceof Value ? value : new Value(value);
  return sdkValue.toStore();
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {Value | string | Uint8Array | ArrayBuffer | number[]} value
 * @returns {{ bytes: number[] }}
 */
export function value_to_store(value) {
  return valueToStore(value);
}

/**
 * Converts a plain store value object to an SDK value.
 *
 * @param {{ data?: number[] | Uint8Array, bytes?: number[] | Uint8Array, value?: string } | string | Uint8Array | ArrayBuffer | number[]} value
 * @returns {Value}
 */
export function valueFromStore(value) {
  return Value.fromStore(value);
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ data?: number[] | Uint8Array, bytes?: number[] | Uint8Array, value?: string } | string | Uint8Array | ArrayBuffer | number[]} value
 * @returns {Value}
 */
export function value_from_store(value) {
  return valueFromStore(value);
}

/**
 * Converts an SDK store entry to a plain store entry object.
 *
 * @param {{ key: Key | string, value: Value | string | Uint8Array | ArrayBuffer | number[], version?: number }} entry
 * @returns {{ key: { value: string }, value: { bytes: number[] }, version: number }}
 */
export function entryToStore(entry) {
  return {
    key: keyToStore(entry.key),
    value: valueToStore(entry.value),
    version: Number(entry.version ?? 0),
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ key: Key | string, value: Value | string | Uint8Array | ArrayBuffer | number[], version?: number }} entry
 * @returns {{ key: { value: string }, value: { bytes: number[] }, version: number }}
 */
export function entry_to_store(entry) {
  return entryToStore(entry);
}

/**
 * Converts a plain store entry object to an SDK-friendly entry.
 *
 * @param {{ key?: { value?: string } | string, value?: object | string | Uint8Array | ArrayBuffer | number[], version?: number }} entry
 * @returns {{ key: Key, value: Value, version: number }}
 */
export function entryFromStore(entry = {}) {
  return {
    key: keyFromStore(entry.key ?? ""),
    value: valueFromStore(entry.value ?? new Uint8Array()),
    version: Number(entry.version ?? 0),
  };
}

/**
 * Backward-compatible snake_case alias.
 *
 * @param {{ key?: { value?: string } | string, value?: object | string | Uint8Array | ArrayBuffer | number[], version?: number }} entry
 * @returns {{ key: Key, value: Value, version: number }}
 */
export function entry_from_store(entry = {}) {
  return entryFromStore(entry);
}
