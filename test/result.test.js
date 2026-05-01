/**
 * result.test.js
 */

import test from "node:test";
import assert from "node:assert/strict";

import { Result } from "../src/index.js";

test("Result.ok creates a successful result", () => {
  const result = Result.ok("value");

  assert.equal(result.isOk(), true);
  assert.equal(result.isErr(), false);
  assert.equal(result.is_ok(), true);
  assert.equal(result.is_err(), false);
  assert.equal(result.value(), "value");
});

test("Result.err creates an error result", () => {
  const result = Result.err("error");

  assert.equal(result.isOk(), false);
  assert.equal(result.isErr(), true);
  assert.equal(result.is_ok(), false);
  assert.equal(result.is_err(), true);
  assert.equal(result.error(), "error");
});

test("Result.value throws when result is an error", () => {
  const result = Result.err("error");

  assert.throws(() => result.value(), /cannot read value from an error result/);
});

test("Result.error throws when result is successful", () => {
  const result = Result.ok("value");

  assert.throws(
    () => result.error(),
    /cannot read error from a successful result/,
  );
});

test("Result.valueOr returns value or fallback", () => {
  assert.equal(Result.ok("value").valueOr("fallback"), "value");
  assert.equal(Result.err("error").valueOr("fallback"), "fallback");
});

test("Result.map maps successful values", () => {
  const result = Result.ok(10).map((value) => value * 2);

  assert.equal(result.isOk(), true);
  assert.equal(result.value(), 20);
});

test("Result.map keeps errors unchanged", () => {
  const result = Result.err("error").map((value) => value * 2);

  assert.equal(result.isErr(), true);
  assert.equal(result.error(), "error");
});

test("Result.mapError maps error values", () => {
  const result = Result.err("error").mapError((error) => `mapped:${error}`);

  assert.equal(result.isErr(), true);
  assert.equal(result.error(), "mapped:error");
});

test("Result.inspect runs callback only on success", () => {
  let called = false;

  Result.ok("value").inspect((value) => {
    called = value === "value";
  });

  assert.equal(called, true);
});

test("Result.inspectError runs callback only on error", () => {
  let called = false;

  Result.err("error").inspectError((error) => {
    called = error === "error";
  });

  assert.equal(called, true);
});
