import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("FEED_URL" in api, "missing export FEED_URL");
  assert.ok("cleanText" in api, "missing export cleanText");
  assert.ok("parseLaunch" in api, "missing export parseLaunch");
  assert.ok("parseMigration" in api, "missing export parseMigration");
  assert.ok("makeFilter" in api, "missing export makeFilter");
  assert.ok("connect" in api, "missing export connect");
});

test("CLI --version and -v print package version", () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const bin = fileURLToPath(new URL("../bin/pump-fun-tracker.js", import.meta.url));
  for (const flag of ["--version", "-v"]) {
    const r = spawnSync(process.execPath, [bin, flag], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), version);
  }
});
