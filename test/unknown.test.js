import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("unknown options fail before a WebSocket is constructed", () => {
  const guard = "globalThis.WebSocket = class { constructor() { process.exit(91); } };";
  for (const [flag, value] of [["--min-devbuy", "5"], ["--exlude", "rug"]]) {
    const result = spawnSync(process.execPath, [
      "--import", "data:text/javascript," + encodeURIComponent(guard),
      "bin/pump-fun-tracker.js", flag, value,
    ], { encoding: "utf8", timeout: 5000, env: { ...process.env, NO_COLOR: "1" } });
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes("Unknown option " + flag + ". Run with --help to see the options."));
    assert.equal(result.stdout, "");
  }
});
