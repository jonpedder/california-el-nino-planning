# El Niño video-aligned guided tour

## Source review

- **App:** Production California El Niño Planning static application
- **Repository:** `C:\ExBLocal\Git_Clones\california-el-nino-planning`
- **Video:** `El Nino Planning and Capabilities.mp4`
- **Authenticated source:** Esri SharePoint / Stream URL supplied for this work
- **Duration:** 14:54.939 (player display: 14:54)
- **Reviewed:** 2026-12-30
- **Captions/transcript:** Unavailable. The Stream player explicitly reported that the video does not contain closed captions; its text track contained no cues.
- **Review method and limitations:** The workflow was inferred from visible screen activity, not quoted narration. A 12-frame coarse contact sheet and two 30-second focused contact sheets were reviewed in the authenticated player. Small labels and spoken rationale could not be recovered reliably. Temporary contact-sheet overlays were removed, and the player was restored to a paused 00:00 state.

## Narration design

- Narration uses only the browser Web Speech API. It is optional and defaults off.
- Every one of the 20 steps has complete visible instructions and a separate conversational narration script.
- An explicit voice choice wins. Automatic ranking prefers a same-language Natural/Neural/Enhanced/Premium **Mark**, then an ordinary same-language **Mark**, then a same-language default, another same-language voice, the browser default, or the first available voice.
- The picker exposes the browser-provided voice name and locale. **Preview voice** and **Replay step** require a user gesture.
- Speech uses rate `0.95`, pitch `1.0`, and volume `1.0`.
- Only `enabled`, `voiceName`, `language`, and `rate` are stored locally under `caElNino.videoTour.narration.v1`. No narration content, audio, identity, token, or sensitive value is stored.
- Speech is cancelled before a new utterance and on Back, Next, cross-page navigation, narration off, Exit, Finish, Escape, `pagehide`, and `beforeunload`.
- When speech synthesis is unavailable, narration controls are disabled and the full visible instructions remain available.

## Video-to-tour mapping

| Step | Video reference | Observed activity | Current target | Tour intent / safe behavior |
|---:|---|---|---|---|
| 1 | 00:00 | Planning console opens | Demo Video launcher | Explain safety boundary before cross-page navigation. |
| 2 | 00:00–00:40 | County queue, map, and detail layout | Planning workspace | Orient to the three-part operational picture. |
| 3 | 00:40–01:35 | County choices reviewed | Threat queue | Point to counties; do not select one. |
| 4 | 01:35–02:20 | Weather and context layers inspected | Planning map | Explain consolidated inspection; do not click the map. |
| 5 | 02:20–03:10 | Map controls and layers opened | Layers/legend/map fallback | Describe tools; do not search, measure, or alter layers. |
| 6 | 03:10–03:45 | 2D/3D views compared | View-mode toggle | Keep view switching manual. |
| 7 | 03:45–05:10 | County capability details shown | Detail panel | Explain Overview, Readiness, Community, and Sources. |
| 8 | 05:10–06:35 | Forecast, fire, and readiness context reviewed | Readiness tab/detail fallback | Explain monitoring context; run no query. |
| 9 | 07:15–09:35 | Polygon report and report output reviewed | Reports control | Keep drawing, queries, PDFs, and infographics manual. |
| 10 | 09:35–11:15 | Emergency Information Manager and Workflow Manager shown | EM Manager link | Keep operational-system entry and changes manual. |
| 11 | 11:15 | Transition to regional analysis | Analysis navigation | Navigate only to the app-owned Analysis page. |
| 12 | 11:20–11:55 | Region and time scope shown | Analysis filters | Do not change filters or refresh. |
| 13 | 11:55–12:20 | Analysis sections reviewed | Analysis tabs | Reveal Summary only; no data-changing action. |
| 14 | 12:20–12:45 | Headline indicators reviewed | KPI row | Explain screening versus operational triggers. |
| 15 | 12:45–13:10 | KPI map modes shown | Summary map | Explain spatial comparison; do not switch map modes. |
| 16 | 13:10–13:28 | Forecast and gauge detail shown | Forecast & Gauges tab | Point to the tab; do not expand or cross-filter live results. |
| 17 | 13:28–13:42 | Risk/timeline content shown | Risk & Timeline tab | Explain evidence timing distinctions. |
| 18 | 13:42–13:55 | Source status reviewed | Sources tab | Emphasize provenance, missing data, and staleness. |
| 19 | 13:55–14:35 | Settings/help content reviewed | Help & How-to panel | Safely reveal Help; do not change configuration or save. |
| 20 | 14:35–14:54 | Demo returns to planning context | Demo Video panel | Finish with replay/video options and no-change confirmation. |

## Current-app alignment

The recording reflects an earlier screen state in several places. The tour intentionally uses current production selectors and current operator guidance:

- The current Planning Map preserves its saved extent and starts with no county selected.
- Current Readiness language distinguishes monitoring-priority intersections from predictions.
- Current reports include Polygon Summary, Emergency triage, and Workflow audit, but the tour does not open or run them.
- Current Analysis includes KPI map modes, area-of-interest controls, source accountability, and explicit stale/partial-source handling.
- Current Settings & Help includes the SharePoint demo link and now provides the tour launcher.

## Safety boundary

The tour may navigate among `settings.html`, `index.html`, and `analysis.html`; reveal a Help, Video, or Summary tab; highlight an existing control; and speak a reviewed script after opt-in. Its action allowlist contains only `showVideo`, `showHelp`, `showSummary`, `showConditions`, `showRisk`, and `showSources`.

The tour does **not** automatically save, edit, delete, submit, approve, publish, share, upload, open a file picker, geocode, route, enrich, run analysis, generate a report, create a PDF or infographic, create an incident or Workflow Manager job, request device permissions, or consume credits.

## Controls and accessibility

- Progress and video reference are shown on every step.
- Back, Next, Finish, Exit, and Escape are supported.
- The card is a nonmodal `role="dialog"` with `aria-modal="false"`.
- CSS selector arrays and function-valued targets are supported; lookup is bounded to eight seconds.
- Missing targets produce a visible message and do not block progress.
- Cross-page state is stored only while active and cleared on Exit or Finish.
- Focus returns to the launcher when the tour ends on the launcher page.
- The layout is responsive, and scrolling/transition behavior respects reduced motion.

## Validation

Run from the repository root:

```shell
npm test
npm run validate
npm run smoke
node --check guided-tour.js
node --check scripts/validate-static.js
git diff --check
```

The Node harness is zero-dependency and does not alter deployment. It checks step order and narration completeness, Mark ranking and fallback, opt-in/persistence, cancellation wiring, unsupported speech, launcher/shared-page wiring, safe actions, and prohibited-call absence. The static validator checks local references on all three production pages.
and starts an ephemeral repository-local HTTP server, fetches the launcher page and tour assets, then stops it.
