import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { TOUR_STEPS, SAFE_ACTIONS, NARRATION_KEY, createNarrator, rankVoice, validateTourSafety } from "../guided-tour.js";

const root = path.resolve(import.meta.dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

function memoryStorage(seed = {}) {
  const values = new Map(Object.entries(seed));
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key), values };
}
function speechHarness(voices = []) {
  const calls = { cancel: 0, speak: [] };
  const synth = { getVoices: () => voices, cancel: () => { calls.cancel += 1; }, speak: (utterance) => calls.speak.push(utterance), addEventListener() {}, removeEventListener() {} };
  class Utterance { constructor(value) { this.text = value; } }
  return { synth, Utterance, calls };
}

test("tour is video ordered and every step has complete narration", () => {
  assert.equal(TOUR_STEPS.length, 20);
  assert.equal(TOUR_STEPS[0].video, "00:00");
  assert.equal(TOUR_STEPS.at(-1).video, "14:35–14:54");
  for (const [index, step] of TOUR_STEPS.entries()) {
    assert.ok(step.page && step.chapter && step.video && step.target && step.title && step.text && step.narration, `step ${index + 1}`);
    assert.ok(step.narration.length >= 35, `human-friendly narration ${index + 1}`);
    if (step.action) assert.ok(SAFE_ACTIONS.includes(step.action));
  }
});

test("preferred Mark ranking and explicit voice fallback are deterministic", () => {
  const voices = [
    { name: "Ava Natural", lang: "en-US", default: true },
    { name: "Mark", lang: "en-GB" },
    { name: "Microsoft Mark Neural", lang: "en-US" },
    { name: "Marc", lang: "fr-FR" }
  ];
  assert.equal(rankVoice(voices, { language: "en-US" }).name, "Microsoft Mark Neural");
  assert.equal(rankVoice(voices, { selectedName: "Ava Natural", language: "en-US" }).name, "Ava Natural");
  assert.equal(rankVoice([{ name: "Default", lang: "fr-FR", default: true }], { language: "en-US" }).name, "Default");
});

test("narration is opt-in, uses calm rate, cancels before speech, and persists only approved preferences", () => {
  const storage = memoryStorage();
  const voice = { name: "Mark", lang: "en-US", default: true };
  const { synth, Utterance, calls } = speechHarness([voice]);
  const narrator = createNarrator({ synth, Utterance, storage, language: "en-US" });
  assert.equal(narrator.getState().enabled, false);
  assert.equal(narrator.speak("Not yet"), false);
  narrator.update({ enabled: true, voiceName: "Mark" });
  assert.equal(narrator.speak("Safe narration"), true);
  assert.equal(calls.speak[0].rate, 0.95);
  assert.ok(calls.cancel >= 2);
  assert.deepEqual(Object.keys(JSON.parse(storage.getItem(NARRATION_KEY))).sort(), ["enabled", "language", "rate", "voiceName"]);
  narrator.update({ enabled: false });
  assert.equal(narrator.speak("Still off"), false);
});

test("unsupported speech API keeps visible tour usable", () => {
  const narrator = createNarrator({ synth: null, Utterance: null, storage: memoryStorage() });
  assert.equal(narrator.supported, false);
  assert.equal(narrator.speak("Visible text remains"), false);
  assert.equal(narrator.replay("Visible text remains"), false);
});

test("step changes, navigation, exit, and unload are wired to cancellation", () => {
  const source = read("guided-tour.js");
  assert.match(source, /narrator\.cancel\(\)/);
  assert.match(source, /beforeunload/);
  assert.match(source, /pagehide/);
  assert.match(source, /event\.key === "Escape"/);
  assert.match(source, /aria-modal", "false"/);
  assert.match(source, /Back/);
  assert.match(source, /Finish/);
});

test("launcher and shared page wiring are present", () => {
  const settings = read("settings.html");
  assert.match(settings, /id="start-video-tour"/);
  assert.match(settings, /id="help-start-video-tour"/);
  const tour = read("guided-tour.js");
  assert.match(tour, /#start-video-tour, #help-start-video-tour/);
  assert.match(tour, /hiddenPanel\.id\.replace\(\/Panel\$\/, "Tab"\)/);
  for (const file of ["index.html", "analysis.html", "settings.html"]) {
    const html = read(file);
    assert.match(html, /guided-tour\.css/);
    assert.match(html, /guided-tour\.js/);
  }
});

test("tour source contains only allowlisted reveal actions and no prohibited calls", () => {
  const source = read("guided-tour.js");
  assert.deepEqual(validateTourSafety(source), []);
  assert.doesNotMatch(source, /\.submit\(|showOpenFilePicker|FileReader|applyEdits|geocode|route\(|enrich|print\(/i);
  assert.deepEqual([...new Set(TOUR_STEPS.map((step) => step.action).filter(Boolean).filter((action) => !SAFE_ACTIONS.includes(action)))], []);
});
