const TOUR_STATE_KEY = "caElNino.videoTour.state.v1";
export const NARRATION_KEY = "caElNino.videoTour.narration.v1";
export const SAFE_ACTIONS = Object.freeze(["showVideo", "showSummary", "showConditions", "showRisk", "showSources", "showHelp"]);
const prohibitedTerms = () => ["apply" + "Edits", "geo" + "code", "solve" + "Route", "print-polygon-" + "report", "submit-" + "triage", "logoUpload" + ".click", "window" + ".print" + "(", "report-emergency-" + "infographic"];

const q = (selector) => document.querySelector(selector);
const pageName = () => location.pathname.split("/").pop() || "index.html";
const text = (value) => String(value || "").trim();
const escapeCss = (value) => globalThis.CSS?.escape ? CSS.escape(value) : String(value).replace(/[^a-z0-9_-]/gi, "\\$&");

export const TOUR_STEPS = Object.freeze([
  { page: "settings.html", chapter: "Welcome", video: "00:00", target: ["#help-start-video-tour", "#start-video-tour", "#videoPanel"], action: "showVideo", title: "Follow the planning workflow", text: "This guided tour follows the recorded demonstration while keeping every operational, write, report, and credit-consuming action manual.", narration: "Welcome. We'll follow the El Niño planning demonstration without creating, editing, submitting, or generating anything." },
  { page: "index.html", chapter: "Planning map", video: "00:00–00:40", target: [".workspace", "#map-region"], title: "Start with the operational picture", text: "The Planning Map keeps the county queue, 2D or 3D map, and capability detail together. The saved map extent opens with no county selected.", narration: "Start with the operational picture. The county queue, map, and capability detail stay together, and no county is selected for you." },
  { page: "index.html", chapter: "Planning map", video: "00:40–01:35", target: ["#county-list", ".threat-panel"], title: "Choose a county when you are ready", text: "The queue contains Marin, Santa Cruz, Los Angeles, and San Diego. The tour only points to the queue; it does not select a county or run its map updates.", narration: "Choose a county when you're ready. This tour points out the queue but won't select a county or run map updates." },
  { page: "index.html", chapter: "Planning map", video: "01:35–02:20", target: ["#planning-map", "#map-region"], title: "Inspect the mapped context", text: "Visible public layers provide weather, fire, hydrology, facilities, transportation, and risk context. A map click can consolidate visible records into one popup.", narration: "Use the map to inspect public planning context. A map click can combine visible records into one popup for review." },
  { page: "index.html", chapter: "Planning map", video: "02:20–03:10", target: [".layers-expand", ".legend-expand", "#planning-map"], title: "Use map tools deliberately", text: "Search, Home, bookmarks, measurement, time, basemaps, layers, legend, and the dual-unit scale bar are available. The tour does not activate a tool or run a search.", narration: "Map tools include search, bookmarks, measurement, time, layers, and legend. We'll leave them inactive so no search or analysis runs." },
  { page: "index.html", chapter: "Planning map", video: "03:10–03:45", target: [".view-mode-toggle", "#planning-map"], title: "Compare 2D and 3D", text: "Use 2D for the saved Web Map and 3D for the Web Scene with elevation. Switching views remains an operator choice.", narration: "You can compare the saved two dimensional map with the three dimensional scene. Switching views remains your choice." },
  { page: "index.html", chapter: "County capabilities", video: "03:45–05:10", target: [".detail-panel", "#detail-content"], title: "Review the county profile", text: "After a county is selected, Overview, Readiness, Community, and Sources separate threats, planning indicators, demographics, capabilities, and provenance.", narration: "A selected county opens a profile with overview, readiness, community, and source information." },
  { page: "index.html", chapter: "County capabilities", video: "05:10–06:35", target: ["#readinessTab", ".detail-panel"], title: "Screen post-fire rainfall readiness", text: "The Readiness tab compares USGS assessment perimeters with a chosen NOAA outlook and labels intersections as monitoring-priority context, not predictions. The tour runs no query.", narration: "Readiness compares post-fire assessments with a NOAA outlook. Intersections support monitoring priorities; they are not debris-flow predictions." },
  { page: "index.html", chapter: "Reports and operations", video: "07:15–09:35", target: [".header-report-group", "#report-menu"], title: "Keep report generation manual", text: "Reports can summarize a chosen polygon or open emergency triage and audit views. Drawing, querying, creating PDFs, infographics, records, or Workflow Manager jobs is never automatic in this tour.", narration: "Reports can summarize a polygon or support emergency workflows. Drawing, querying, PDFs, infographics, records, and workflow jobs all remain manual." },
  { page: "index.html", chapter: "Reports and operations", video: "09:35–11:15", target: [".em-manager-link", ".header-actions"], title: "Continue only with authorized operations", text: "The recorded workflow moves into Emergency Information Manager and Workflow Manager. Open those systems only when signed in, authorized, and ready to make operational changes.", narration: "The demonstration continues into operational systems. Open them only when you're authorized and ready to make real changes." },
  { page: "index.html", chapter: "Regional analysis", video: "11:15", target: ["a[href='./analysis.html']", ".app-nav"], title: "Move from county detail to regional analysis", text: "Analysis brings forecasts, observations, recent incidents, and planning baselines together while preserving their different meanings.", narration: "Next, regional analysis brings forecasts, observations, incidents, and planning baselines together without treating them as the same kind of evidence." },
  { page: "analysis.html", chapter: "Regional analysis", video: "11:20–11:55", target: [".analysis-controls", "#region-filter"], title: "Set a bounded analysis scope", text: "Choose a county, planning region, or area of interest and a historical window. This tour does not change a filter or refresh data.", narration: "Set the region and historical window deliberately. The tour won't change a filter or refresh the data." },
  { page: "analysis.html", chapter: "Regional analysis", video: "11:55–12:20", target: [".analysis-tabs", "#summaryTab"], action: "showSummary", title: "Use the analysis tabs", text: "Summary, Forecast & Gauges, Risk & Timeline, and Sources move from headline conditions to detail and accountability.", narration: "The analysis tabs move from headline conditions into forecast detail, risk history, and source accountability." },
  { page: "analysis.html", chapter: "Regional analysis", video: "12:20–12:45", target: [".analysis-kpis", "#summaryPanel"], action: "showSummary", title: "Read indicators as screening context", text: "The KPI row reports precipitation, advisories, gauge freshness, elevated gauges, recent fire footprint, and FEMA risk. Values are not validated exposure counts or operational triggers.", narration: "Read the indicators as screening context, not as validated exposure counts or operational triggers." },
  { page: "analysis.html", chapter: "Regional analysis", video: "12:45–13:10", target: [".summary-map-card", "#summary-map"], action: "showSummary", title: "Relate KPIs to the map", text: "Map modes isolate forecast, advisories, gauges, fire history, and FEMA risk. The current region and historical window also constrain the map.", narration: "Use the KPI map to relate indicators to place. The selected region and time window also constrain the map." },
  { page: "analysis.html", chapter: "Regional analysis", video: "13:10–13:28", target: ["#conditionsTab", ".analysis-tabs"], title: "Open forecast and gauge detail manually", text: "Forecast periods and gauge observations can be expanded and cross-filtered. The tour leaves the tab and live queries unchanged.", narration: "Forecast periods and gauge observations can be expanded and cross-filtered. We'll leave the live analysis unchanged." },
  { page: "analysis.html", chapter: "Regional analysis", video: "13:28–13:42", target: ["#riskTab", ".analysis-tabs"], title: "Separate past, current, and future evidence", text: "Risk & Timeline distinguishes fire history, advisory windows, gauge observations, forecasts, and the static FEMA baseline.", narration: "Risk and Timeline keeps past incidents, current observations, forecasts, and the FEMA baseline distinct." },
  { page: "analysis.html", chapter: "Regional analysis", video: "13:42–13:55", target: ["#sourcesAnalysisTab", ".analysis-tabs"], title: "Check source accountability", text: "Sources documents each dataset's role, temporal treatment, and connection status so missing or stale evidence is visible rather than estimated.", narration: "Check Sources to understand each dataset's role, timing, and connection status. Missing evidence is shown, not estimated." },
  { page: "settings.html", chapter: "Help and configuration", video: "13:55–14:35", target: ["#helpPanel", "#helpTab"], action: "showHelp", title: "Use Help before changing configuration", text: "The operator guide documents map, analysis, reporting, triage, audit, settings, sign-in, and limitations. Configuration changes remain outside the tour.", narration: "Use the operator guide before changing configuration. It documents the workflows, sign-in needs, and important limitations." },
  { page: "settings.html", chapter: "Finish", video: "14:35–14:54", target: ["#videoPanel", "#videoTab"], action: "showVideo", title: "Tour complete", text: "You can replay this tour or open the source video. Narration is optional, all instructions remain visible, and no production content was changed.", narration: "That's the tour. You can replay it or open the source video. No production content was changed." }
]);

export function rankVoice(voices, { selectedName = "", language = "en-US" } = {}) {
  const list = Array.from(voices || []);
  if (selectedName) {
    const selected = list.find((voice) => voice.name === selectedName);
    if (selected) return selected;
  }
  const base = String(language).toLowerCase().split("-")[0];
  const same = list.filter((voice) => String(voice.lang || "").toLowerCase().startsWith(base));
  const mark = (voice) => /\bmark\b/i.test(voice.name || "");
  const premiumMark = (voice) => mark(voice) && /(natural|neural|enhanced|premium)/i.test(voice.name || "");
  return same.find(premiumMark)
    || same.find(mark)
    || same.find((voice) => voice.default)
    || same[0]
    || list.find((voice) => voice.default)
    || list[0]
    || null;
}

function clamp(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

export function createNarrator({ synth = globalThis.speechSynthesis, Utterance = globalThis.SpeechSynthesisUtterance, storage = globalThis.localStorage, language = globalThis.document?.documentElement?.lang || globalThis.navigator?.language || "en-US", storageKey = NARRATION_KEY, onChange = () => {} } = {}) {
  const supported = Boolean(synth && Utterance);
  const defaults = { enabled: false, voiceName: "", language, rate: 0.95 };
  let state = { ...defaults };
  let voices = [];
  try {
    const saved = JSON.parse(storage?.getItem(storageKey) || "null");
    if (saved && typeof saved === "object") state = { enabled: saved.enabled === true, voiceName: typeof saved.voiceName === "string" ? saved.voiceName : "", language: typeof saved.language === "string" ? saved.language : language, rate: clamp(saved.rate, 0.8, 1.15, 0.95) };
  } catch { state = { ...defaults }; }
  const notify = () => onChange({ ...state, supported, voices: [...voices] });
  const refresh = () => { voices = supported ? Array.from(synth.getVoices?.() || []) : []; notify(); return voices; };
  const persist = () => { try { storage?.setItem(storageKey, JSON.stringify(state)); } catch {} };
  const cancel = () => { if (supported) synth.cancel(); };
  const speak = (script, force = false) => {
    cancel();
    if (!supported || (!state.enabled && !force) || !text(script)) return false;
    const utterance = new Utterance(text(script));
    utterance.lang = state.language;
    utterance.rate = state.rate;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.voice = rankVoice(voices.length ? voices : refresh(), { selectedName: state.voiceName, language: state.language });
    synth.speak(utterance);
    return true;
  };
  const update = (patch = {}) => {
    state = { enabled: patch.enabled === undefined ? state.enabled : patch.enabled === true, voiceName: patch.voiceName === undefined ? state.voiceName : String(patch.voiceName || ""), language: patch.language === undefined ? state.language : String(patch.language || language), rate: clamp(patch.rate ?? state.rate, 0.8, 1.15, 0.95) };
    if (!state.enabled) cancel();
    persist();
    notify();
    return { ...state };
  };
  if (supported) { refresh(); synth.addEventListener?.("voiceschanged", refresh); }
  else notify();
  return { supported, cancel, speak, replay: (script) => speak(script, true), preview: () => speak("Hi. I'll guide you through the California El Niño planning workflow, one safe step at a time.", true), update, refresh, getState: () => ({ ...state }), getVoices: () => [...voices], destroy: () => { cancel(); synth?.removeEventListener?.("voiceschanged", refresh); } };
}

export function validateTourSafety(source = "") {
  return prohibitedTerms().filter((term) => source.includes(term));
}

function readTourState() {
  try { return JSON.parse(localStorage.getItem(TOUR_STATE_KEY) || "null"); } catch { return null; }
}
function writeTourState(state) { localStorage.setItem(TOUR_STATE_KEY, JSON.stringify(state)); }
function clearTourState() { localStorage.removeItem(TOUR_STATE_KEY); }

async function resolveTarget(target, timeoutMs = 8000) {
  const deadline = Date.now() + timeoutMs;
  const candidates = Array.isArray(target) ? target : [target];
  do {
    for (const candidate of candidates) {
      const value = typeof candidate === "function" ? await candidate() : candidate;
      const node = value instanceof Element ? value : typeof value === "string" ? q(value) : null;
      if (node && !node.hidden) return node;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  } while (Date.now() < deadline);
  return null;
}

function runSafeAction(name) {
  if (!name || !SAFE_ACTIONS.includes(name)) return;
  const ids = { showVideo: "videoTab", showHelp: "helpTab", showSummary: "summaryTab", showConditions: "conditionsTab", showRisk: "riskTab", showSources: "sourcesAnalysisTab" };
  q(`#${escapeCss(ids[name])}`)?.click();
}

function pageUrl(page, index) { return `./${page}?tour=1&step=${index}`; }

function buildCard(narrator) {
  const card = document.createElement("section");
  card.id = "video-guided-tour";
  card.className = "guided-tour-card";
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-modal", "false");
  card.setAttribute("aria-labelledby", "guided-tour-title");
  card.innerHTML = `<header><div><span id="guided-tour-chapter"></span><strong id="guided-tour-title"></strong></div><button type="button" data-tour="exit" aria-label="Exit guided tour">Exit</button></header><p id="guided-tour-progress"></p><p id="guided-tour-copy"></p><p id="guided-tour-target-status" role="status"></p><details class="guided-tour-narration"><summary>Narration options</summary><label><input id="tour-narration-enabled" type="checkbox"> Narration on</label><label>Voice<select id="tour-voice"><option value="">Preferred Mark / browser default</option></select></label><div><button type="button" data-tour="preview">Preview voice</button><button type="button" data-tour="replay">Replay step</button></div><p id="tour-speech-status"></p></details><footer><button type="button" data-tour="back">Back</button><button type="button" data-tour="next">Next</button></footer>`;
  document.body.append(card);
  const renderNarrator = () => {
    const state = narrator.getState();
    const enabled = q("#tour-narration-enabled");
    const picker = q("#tour-voice");
    const status = q("#tour-speech-status");
    enabled.checked = state.enabled;
    enabled.disabled = !narrator.supported;
    picker.disabled = !narrator.supported;
    picker.replaceChildren(new Option("Preferred Mark / browser default", ""));
    for (const voice of narrator.getVoices()) picker.add(new Option(`${voice.name} (${voice.lang || "unknown locale"})${voice.default ? " — default" : ""}`, voice.name));
    picker.value = narrator.getVoices().some((voice) => voice.name === state.voiceName) ? state.voiceName : "";
    status.textContent = narrator.supported ? "Speech stays in this browser. Rate 0.95." : "Narration is unavailable in this browser. All tour text remains visible.";
  };
  renderNarrator();
  return { card, renderNarrator };
}

function installTour() {
  const launchers = [...document.querySelectorAll("#start-video-tour, #help-start-video-tour")];
  const defaultLaunch = q("#start-video-tour") || launchers[0] || null;
  let index = 0;
  let card = null;
  let highlighted = null;
  let renderToken = 0;
  let launcher = null;
  let launcherId = "start-video-tour";
  const narrator = createNarrator({ onChange: () => card?.renderNarrator() });

  const clearHighlight = () => { highlighted?.classList.remove("guided-tour-target"); highlighted = null; };
  const stop = () => {
    renderToken += 1;
    narrator.cancel();
    clearHighlight();
    card?.card.remove();
    card = null;
    clearTourState();
    history.replaceState(null, "", location.pathname + location.hash);
    const restore = q(`#${escapeCss(launcherId)}`) || launcher || defaultLaunch;
    const hiddenPanel = restore?.closest("[role='tabpanel'][hidden]");
    if (hiddenPanel?.id) q(`#${escapeCss(hiddenPanel.id.replace(/Panel$/, "Tab"))}`)?.click();
    restore?.focus?.();
  };
  const navigate = (nextIndex) => {
    narrator.cancel();
    writeTourState({ active: true, index: nextIndex, launcherId });
    location.assign(pageUrl(TOUR_STEPS[nextIndex].page, nextIndex));
  };
  const render = async () => {
    narrator.cancel();
    const token = ++renderToken;
    const step = TOUR_STEPS[index];
    if (step.page !== pageName()) return navigate(index);
    if (!card) {
      card = buildCard(narrator);
      card.card.addEventListener("click", (event) => {
        const action = event.target.closest("[data-tour]")?.dataset.tour;
        if (action === "exit") stop();
        if (action === "back" && index > 0) { index -= 1; void render(); }
        if (action === "next") { if (index === TOUR_STEPS.length - 1) stop(); else { index += 1; void render(); } }
        if (action === "preview") narrator.preview();
        if (action === "replay") narrator.replay(TOUR_STEPS[index].narration);
      });
      q("#tour-narration-enabled").addEventListener("change", (event) => { narrator.update({ enabled: event.target.checked }); if (event.target.checked) narrator.speak(TOUR_STEPS[index].narration); });
      q("#tour-voice").addEventListener("change", (event) => narrator.update({ voiceName: event.target.value }));
    }
    writeTourState({ active: true, index, launcherId });
    q("#guided-tour-chapter").textContent = step.chapter;
    q("#guided-tour-title").textContent = step.title;
    q("#guided-tour-progress").textContent = `Step ${index + 1} of ${TOUR_STEPS.length} · Video reference ${step.video}`;
    q("#guided-tour-copy").textContent = step.text;
    q("[data-tour='back']").disabled = index === 0;
    q("[data-tour='next']").textContent = index === TOUR_STEPS.length - 1 ? "Finish" : "Next";
    q("#guided-tour-target-status").textContent = "Locating this control…";
    runSafeAction(step.action);
    clearHighlight();
    const target = await resolveTarget(step.target);
    if (token !== renderToken) return;
    if (target) {
      highlighted = target;
      highlighted.classList.add("guided-tour-target");
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center", inline: "nearest" });
      q("#guided-tour-target-status").textContent = "The highlighted area is available.";
    } else q("#guided-tour-target-status").textContent = "This control is unavailable in the current data or layout. You can continue safely.";
    narrator.speak(step.narration);
    card.card.focus({ preventScroll: true });
  };
  const start = (event) => {
    launcher = event?.currentTarget || document.activeElement || defaultLaunch;
    launcherId = launcher?.id || "start-video-tour";
    index = 0;
    writeTourState({ active: true, index, launcherId });
    void render();
  };
  launchers.forEach((button) => button.addEventListener("click", start));
  addEventListener("keydown", (event) => { if (event.key === "Escape" && card) { event.preventDefault(); stop(); } });
  addEventListener("beforeunload", () => narrator.cancel());
  addEventListener("pagehide", () => narrator.cancel());
  const saved = readTourState();
  const params = new URLSearchParams(location.search);
  if (saved?.active && (params.get("tour") === "1" || Number.isInteger(saved.index))) {
    index = Math.max(0, Math.min(TOUR_STEPS.length - 1, Number(params.get("step") ?? saved.index) || 0));
    launcherId = saved.launcherId || "start-video-tour";
    launcher = q(`#${escapeCss(launcherId)}`);
    void render();
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installTour, { once: true });
  else installTour();
}
