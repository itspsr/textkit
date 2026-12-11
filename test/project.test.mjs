import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const root = new URL("../", import.meta.url);
test("Manifest V3 and popup are configured", () => {
  const manifest = JSON.parse(readFileSync(new URL("manifest.json", root), "utf8"));
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.action.default_popup, "popup.html");
});
test("Product documentation and brand assets exist", () => {
  for (const file of ["README.md","PRIVACY.md","CONTRIBUTING.md","assets/logo.svg","assets/hero.svg","assets/textkit-loop.svg","assets/social-preview.svg","assets/textkit-promo.gif","docs/index.html"]) {
    assert.ok(existsSync(new URL(file, root)), "Missing " + file);
  }
});
