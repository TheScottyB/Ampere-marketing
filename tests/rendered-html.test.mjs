import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the marketing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Ampere — Interactive Plasma Lab<\/title>/i);
  assert.match(html, /Plasma physics/);
  assert.match(html, /made explorable/);
  assert.match(html, /Works offline/);
});

test("server-renders the public policy and support routes", async () => {
  const [privacy, support, packageJson] = await Promise.all([
    render("/privacy/").then((response) => response.text()),
    render("/support/").then((response) => response.text()),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(privacy, /does not collect, store, sell, or transmit personal information/i);
  assert.match(privacy, /beilsco@gmail\.com/);
  assert.match(support, /Email support/);
  assert.match(support, /equipment design/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
