import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const html = read("settings.html");
const source = read("settings.js");
const css = read("settings.css");

function handlerBody(id, nextId) {
  const start = source.indexOf(`$("${id}").addEventListener`);
  const end = source.indexOf(`$("${nextId}").addEventListener`, start + 1);
  assert.ok(start >= 0 && end > start, `${id} handler is bounded`);
  return source.slice(start, end);
}

test("four accessible workspaces retain stable tab and panel contracts", () => {
  for (const [key, label] of [
    ["preferences", "Appearance &amp; Defaults"],
    ["configuration", "Connections &amp; Diagnostics"],
    ["help", "Help &amp; How-to"],
    ["video", "Demo &amp; Guided Tour"]
  ]) {
    assert.match(html, new RegExp(`id="${key}Tab"[\\s\\S]*?aria-controls="${key}Panel"[\\s\\S]*?>${label}</button>`));
    assert.match(html, new RegExp(`id="${key}Panel"[\\s\\S]*?role="tabpanel"[\\s\\S]*?aria-labelledby="${key}Tab"`));
  }
  assert.match(source, /ArrowLeft", "ArrowRight", "Home", "End"/);
  assert.match(source, /tab\.tabIndex = active \? 0 : -1/);
  assert.match(source, /settingsActions"\)\.hidden = name === "help" \|\| name === "video"/);
});

test("review is temporary and only explicit save persists", () => {
  const review = handlerBody("applyReview", "discardReview");
  assert.match(review, /validateSettings\(values\(\)\)/);
  assert.match(review, /applyPreferences\(draft\)/);
  assert.doesNotMatch(review, /savePreferences|localStorage|reload/);
  const save = handlerBody("save", "reset");
  assert.match(save, /savePreferences\(next\)/);
  assert.match(save, /window\.location\.reload/);
  assert.match(source, /draft: \["Unsaved draft"/);
  assert.match(source, /review: \["Review applied"/);
  assert.match(html, /<strong>Saved<\/strong>/);
});

test("discard and confirmed reset restore safe states", () => {
  const discard = handlerBody("discardReview", "save");
  assert.match(discard, /populate\(savedPreferences\)/);
  assert.match(discard, /setStatus\("saved"\)/);
  assert.doesNotMatch(discard, /savePreferences|clearPreferences/);
  const resetStart = source.indexOf('$("reset").addEventListener');
  const reset = source.slice(resetStart, source.indexOf("function printHelp", resetStart));
  assert.match(reset, /window\.confirm/);
  assert.match(reset, /if \(!confirmed\)/);
  assert.match(reset, /clearPreferences\(\)/);
  assert.match(html, /Reset to base defaults/);
});

test("Help exposes the same tour, topic printing, troubleshooting, and quick reference", () => {
  assert.match(html, /id="help-start-video-tour"/);
  assert.match(html, /id="help-quick-reference"/);
  assert.match(html, /id="help-troubleshooting"/);
  assert.match(source, /button\.dataset\.printHelpTopic = card\.id/);
  assert.match(source, /window\.addEventListener\("afterprint", cleanup/);
  assert.match(source, /for \(const \[card, open\] of openState\) card\.open = open/);
  assert.match(css, /body\.print-help-topic \.help-card:not\(\.print-target\)/);
  assert.match(css, /\.help-card-actions/);
});

test("desktop and mobile layouts preserve visible actions and focus", () => {
  assert.match(css, /\.settings-actions \{ position: sticky/);
  assert.match(css, /@media \(max-width: 800px\)/);
  assert.match(css, /\.settings-tabs \{ grid-template-columns: repeat\(2, minmax\(0, 1fr\)\); overflow: visible; \}/);
  assert.match(css, /@media \(max-width: 520px\)/);
  assert.match(css, /\.settings-tab \{ min-width: 0; white-space: normal;/);
  assert.match(css, /\.settings-action-buttons \{ display: grid; grid-template-columns: 1fr; \}/);
  assert.match(css, /\.settings-tab:focus-visible/);
  assert.match(css, /outline: 3px solid var\(--focus\)/);
});

test("participating pages use the updated tour cache key", () => {
  for (const page of ["index.html", "analysis.html", "settings.html"]) {
    const pageHtml = read(page);
    assert.match(pageHtml, /guided-tour\.css\?v=tour-help1/);
    assert.match(pageHtml, /guided-tour\.js\?v=tour-help1/);
  }
  assert.match(html, /settings\.css\?v=settings-review2/);
  assert.match(html, /settings\.js\?v=settings-review1/);
});
