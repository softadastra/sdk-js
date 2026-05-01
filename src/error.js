/**
 * @file error.js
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
 * Stable SDK error codes.
 *
 * @readonly
 * @enum {string}
 */
export const ErrorCode = Object.freeze({
  NONE: "none",
  UNKNOWN: "unknown",
  INVALID_ARGUMENT: "invalid_argument",
  INVALID_STATE: "invalid_state",
  NOT_FOUND: "not_found",
  ALREADY_EXISTS: "already_exists",
  IO_ERROR: "io_error",
  STORE_ERROR: "store_error",
  SYNC_ERROR: "sync_error",
  TRANSPORT_ERROR: "transport_error",
  DISCOVERY_ERROR: "discovery_error",
  METADATA_ERROR: "metadata_error",
  INTERNAL_ERROR: "internal_error",
});

/**
 * Public SDK error object.
 *
 * SoftadastraError is the developer-facing error type returned by SDK
 * operations.
 *
 * It keeps a small stable surface:
 * - code
 * - message
 * - optional context
 */
export class SoftadastraError {
  /**
   * @param {string} code
   * @param {string} message
   * @param {string} [context]
   */
  constructor(code = ErrorCode.UNKNOWN, message = "", context = "") {
    this.code = code;
    this.message = message;
    this.context = context;
  }

  /**
   * Creates an empty success-like error.
   *
   * @returns {SoftadastraError}
   */
  static none() {
    return new SoftadastraError(ErrorCode.NONE, "");
  }

  /**
   * Creates an SDK error from explicit fields.
   *
   * @param {string} code
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static make(code, message, context = "") {
    return new SoftadastraError(code, message, context);
  }

  /**
   * Creates an invalid argument error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static invalidArgument(message, context = "") {
    return SoftadastraError.make(ErrorCode.INVALID_ARGUMENT, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static invalid_argument(message, context = "") {
    return SoftadastraError.invalidArgument(message, context);
  }

  /**
   * Creates an invalid state error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static invalidState(message, context = "") {
    return SoftadastraError.make(ErrorCode.INVALID_STATE, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static invalid_state(message, context = "") {
    return SoftadastraError.invalidState(message, context);
  }

  /**
   * Creates a not found error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static notFound(message, context = "") {
    return SoftadastraError.make(ErrorCode.NOT_FOUND, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static not_found(message, context = "") {
    return SoftadastraError.notFound(message, context);
  }

  /**
   * Creates an I/O error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static ioError(message, context = "") {
    return SoftadastraError.make(ErrorCode.IO_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static io_error(message, context = "") {
    return SoftadastraError.ioError(message, context);
  }

  /**
   * Creates a store error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static storeError(message, context = "") {
    return SoftadastraError.make(ErrorCode.STORE_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static store_error(message, context = "") {
    return SoftadastraError.storeError(message, context);
  }

  /**
   * Creates a sync error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static syncError(message, context = "") {
    return SoftadastraError.make(ErrorCode.SYNC_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static sync_error(message, context = "") {
    return SoftadastraError.syncError(message, context);
  }

  /**
   * Creates a transport error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static transportError(message, context = "") {
    return SoftadastraError.make(ErrorCode.TRANSPORT_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static transport_error(message, context = "") {
    return SoftadastraError.transportError(message, context);
  }

  /**
   * Creates a discovery error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static discoveryError(message, context = "") {
    return SoftadastraError.make(ErrorCode.DISCOVERY_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static discovery_error(message, context = "") {
    return SoftadastraError.discoveryError(message, context);
  }

  /**
   * Creates a metadata error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static metadataError(message, context = "") {
    return SoftadastraError.make(ErrorCode.METADATA_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static metadata_error(message, context = "") {
    return SoftadastraError.metadataError(message, context);
  }

  /**
   * Creates an internal SDK error.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static internalError(message, context = "") {
    return SoftadastraError.make(ErrorCode.INTERNAL_ERROR, message, context);
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @param {string} message
   * @param {string} [context]
   * @returns {SoftadastraError}
   */
  static internal_error(message, context = "") {
    return SoftadastraError.internalError(message, context);
  }

  /**
   * Returns true when diagnostic context is available.
   *
   * @returns {boolean}
   */
  hasContext() {
    return this.context.length > 0;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_context() {
    return this.hasContext();
  }

  /**
   * Returns true if this object represents success.
   *
   * @returns {boolean}
   */
  ok() {
    return this.code === ErrorCode.NONE;
  }

  /**
   * Returns true if this object represents an error.
   *
   * @returns {boolean}
   */
  hasError() {
    return this.code !== ErrorCode.NONE;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {boolean}
   */
  has_error() {
    return this.hasError();
  }

  /**
   * Clears the error and resets it to success.
   */
  clear() {
    this.code = ErrorCode.NONE;
    this.message = "";
    this.context = "";
  }

  /**
   * Returns the stable string representation of the current error code.
   *
   * @returns {string}
   */
  codeString() {
    return this.code;
  }

  /**
   * Backward-compatible snake_case alias.
   *
   * @returns {string}
   */
  code_string() {
    return this.codeString();
  }

  /**
   * Converts the error to a plain JSON-compatible object.
   *
   * @returns {{ code: string, message: string, context: string }}
   */
  toJSON() {
    return {
      code: this.code,
      message: this.message,
      context: this.context,
    };
  }

  /**
   * Creates an SDK error from a plain object.
   *
   * @param {{ code?: string, message?: string, context?: string }} object
   * @returns {SoftadastraError}
   */
  static fromJSON(object) {
    return new SoftadastraError(
      object?.code ?? ErrorCode.UNKNOWN,
      object?.message ?? "",
      object?.context ?? "",
    );
  }
}
