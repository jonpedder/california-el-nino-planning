# California El Niño Planning in Microsoft Teams

California El Niño Planning runs in a browser at
`https://jonpedder.github.io/california-el-nino-planning/` and as a Microsoft
Teams personal app and channel tab.

## Teams configuration

| Area | Setting |
| --- | --- |
| ArcGIS OAuth client | Production client `2eURPxapfMdaZiS7` on `https://publicsafety.maps.arcgis.com` (`config.js`, `src/teams-oauth.js`) |
| Teams app | App ID `5a5c4753-2a8e-4755-89f5-c1fc491d6531`, named **El Niño Planning**, with a personal app and a channel tab |
| Browser storage | Preference key and SDK namespace `california-el-nino-planning` |
| ArcGIS components | Geometry operators replace `geometryEngine`; the 2D distance and area and 3D direct-line and area measurement components replace the `arcgis-measurement` wrapper |
| Sign-in in Teams | The Teams host signs in once and renews the session (below). Each page shows **Checking your ArcGIS session?** until the credential arrives |

Outside Teams the pages behave as before: signing in is optional and the gate
in `src/teams-gate.js` stays inactive.

## Sign-in and session renewal

The Teams tab opens `teams-host.html`. It shows **Restoring your ArcGIS
session?**, signs in once with the ArcGIS authorization-code flow (PKCE) and
passes the credential in memory to the Planning Map, Analysis and Settings
pages, which load in its iframe.

- The refresh token is limited to 12 hours, so users sign in about once a day.
- The host renews the access token before it expires and when the tab becomes
  visible, Teams resumes the app or a page asks for the credential.
- Signing out removes the saved state and revokes the refresh token.

Storage risk: pages on `jonpedder.github.io` share one browser origin, so any
page there could read the saved refresh token. The 12-hour limit and
revocation on sign-out reduce, but do not remove, that risk.

## OAuth redirect URIs

The production OAuth registration (`2eURPxapfMdaZiS7`) must include:

- `https://jonpedder.github.io/california-el-nino-planning/teams-oauth-callback.html`
- `https://jonpedder.github.io/california-el-nino-planning/` (standalone use)
- `https://jonpedder.github.io/california-el-nino-planning/index.html`
- `https://jonpedder.github.io/california-el-nino-planning/analysis.html`
- `https://jonpedder.github.io/california-el-nino-planning/settings.html`

## Install in Teams

1. Zip `teams-app/manifest.json`, `teams-app/color.png` and
   `teams-app/outline.png` with the files at the ZIP root
   (`california-el-nino-planning-teams.zip`).
2. In Teams, select **Apps** > **Manage your apps** > **Upload an app** >
   **Upload a custom app** (or publish through the Teams admin center), choose
   the ZIP and select **Add**.
3. In a channel select **+**, choose **El Niño Planning** and **Save**.
4. Select **Sign in with ArcGIS** and confirm the Planning Map opens.

When the manifest changes, increase its `version` before uploading again.

## Verification checklist

1. **Navigation**: move between Planning Map, Analysis and Settings without
   another sign-in.
2. **Tab switching**: switch to other Teams tabs and back; the app restores
   without asking for sign-in.
3. **Measurement**: Distance, Area and Clear work in the 2D map and 3D scene.
4. **Analysis**: area and population estimates are unchanged.
5. **Console**: no ArcGIS deprecation warnings.
6. **Sign-out**: Settings or the header sign-out returns the tab to the sign-in
   card.
