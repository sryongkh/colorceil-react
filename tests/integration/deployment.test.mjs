import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createDeploymentHandler } from "../../src/server/deployment.js";

const exampleCount = JSON.parse(
  readFileSync(new URL("../../src/data/example-palettes.json", import.meta.url), "utf8"),
).length;

test("deployment works as a read-only showcase without credentials and never fakes saves", async () => {
  const server = createServer(createDeploymentHandler({ env: {} }));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const url = `http://127.0.0.1:${server.address().port}`;
  try {
    const response = await fetch(`${url}/api/palettes`);
    assert.equal(response.status, 200);
    const library = await response.json();
    assert.equal(library.demo, true);
    assert.equal(library.palettes.length, exampleCount);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const limited = await fetch(`${url}/api/palettes?limit=2`);
    assert.equal((await limited.json()).palettes.length, 2);
    assert.equal((await fetch(`${url}/api/auth/me`)).status, 401);
    const save = await fetch(`${url}/api/palettes`, {
      method: "POST",
      body: "{}",
    });
    assert.equal(save.status, 503);
    assert.match(
      (await save.json()).message,
      /Personal color collections are coming soon/,
    );
    assert.equal((await fetch(`${url}/api/health`)).status, 503);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
