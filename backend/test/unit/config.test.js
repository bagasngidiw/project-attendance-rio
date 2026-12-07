/**
 * Config defaults (FR-060): the company work-day timezone used by attendance
 * day boundaries and punctuality defaults to WIB (UTC+7) without requiring a
 * platform-settings entry or UI.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");

const { createConfig } = require("../../src/infrastructure/config");

const ENV_KEY = "COMPANY_TIMEZONE_OFFSET_MS";

function withEnv(value, fn) {
  const previous = process.env[ENV_KEY];
  if (value === undefined) delete process.env[ENV_KEY];
  else process.env[ENV_KEY] = value;
  try {
    return fn();
  } finally {
    if (previous === undefined) delete process.env[ENV_KEY];
    else process.env[ENV_KEY] = previous;
  }
}

test("company timezone defaults to WIB (UTC+7)", () => {
  withEnv(undefined, () => {
    const config = createConfig();
    assert.equal(config.security.companyTimezoneOffsetMs, 7 * 60 * 60 * 1000);
  });
});

test("company timezone can be overridden with COMPANY_TIMEZONE_OFFSET_MS", () => {
  withEnv("0", () => {
    const config = createConfig();
    assert.equal(config.security.companyTimezoneOffsetMs, 0);
  });
  withEnv("-21600000", () => {
    const config = createConfig();
    assert.equal(config.security.companyTimezoneOffsetMs, -6 * 60 * 60 * 1000);
  });
});
