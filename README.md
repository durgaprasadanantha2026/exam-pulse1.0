# ExamPulse

Zero-bloat exam sprint planner. Built with Expo (React Native + Web). Runs fully on the device — no account, no subscription, no backend.

Live web build: https://exampulse-oa6ant-preview.freebuff.site
Android APK: `ExamPulse.apk` (project root)

## Features

- First-run name gate; the name titles the daily mission and stays on the device.
- Unlimited subjects, each with an exam date, module count, daily study time and revision passes. ExamPulse splits modules across the days left and books revision passes.
- Seasonal backgrounds (Spring / Summer / Autumn / Winter) selectable by the user.
- Light/dark theme toggled by pulling the pendulum cord.
- Attached notes and PDFs are **copied onto the device** and open offline:
  - 100 MB budget **per subject**.
  - On native: opened with the system viewer via `expo-file-system`.
  - On web: stored in IndexedDB and opened via a download fallback when pop-ups are blocked.
- Reset clears all subjects, tasks and documents while keeping the name, theme and season.
- Empty default board on first run.

## Design

Brutalist Swiss grid: `#FAFAFA` surface, `#09090B` ink, 0px radius, 1px borders, no gradients, monospace (JetBrains Mono) for timers/metrics, Space Grotesk for titles. See `design_gidelines.json`.

## Run (web)

```bash
npm install
npm run web          # dev server
npm run build:web    # production export -> dist/
npm run build:web:deploy   # export + clean for hosting (removes source maps, renames node_modules assets)
```

## Build (Android)

The release APK is built from `/c/ep-build` (a space-free copy of this project) with Gradle:

```bash
bash /tmp/androidbuild/rebuild3.sh
```

Output: `/c/ep-build/android/app/build/outputs/apk/release/app-release.apk`, copied to `ExamPulse.apk`. Signed with the Android debug key (SHA-256 `fac61745dc0903786fb9ede62a962b399f7348f0bb6f899b8332667591033b9c`), minSdk 24, targetSdk 36, arm64-v8a + armeabi-v7a.

## Deploy (web)

Hosting uses Freebuff Sites. The deployable artifact is `dist/` plus `worker.js` and `deploy-manifest.json`:

```bash
npm run build:web:deploy
# then deploy with the Sites tooling using ./deploy-manifest.json
```

Site id is stored in `freebuff.site.json`. Preview URL: https://exampulse-oa6ant-preview.freebuff.site

## Storage

- Per subject: 100 MB (`DOCUMENT_SUBJECT_LIMIT` in `src/document-storage.ts`).
- Native: files are copied into `Paths.document/documents` via `expo-file-system` (`File.copy`).
- Web: files are stored in the `exampulse-files` IndexedDB store; metadata in `AsyncStorage` under `exampulse.documents`.
- The UI shows `ON THIS DEVICE — {used} / 100.0 MB` per subject.

## Lint / typecheck

```bash
npx tsc --noEmit
npx expo lint   # 8 pre-existing errors in lamp-cord.tsx, press-button.tsx, subject-sheet.tsx, theme-transition.ts
```
