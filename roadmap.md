# Repository app import

## International Fresh TV
- [ ] Generate an uncapped static IPTV-org snapshot, preserving Uganda presets.
- [ ] Add country/category browsing, search and incremental channel display without changing persistent playback.
- [ ] Verify catalog rules, player regressions and international playback on desktop and phone.

## International Fresh Radio
- [x] Expand the compact JSON snapshot to all 47,907 qualifying stations, with no country quota, all 85 Uganda presets retained and 38 additional Uganda streams.
- [x] Verify byte-identical durable restoration and public asset access; bundle the snapshot during tooling without browser catalog requests, and pass 48 focused tests.
- [x] Pass 42 focused tests; verify country browsing, 24-to-48 pagination, search/reset on phone and desktop, and real MANGORADIO playback without runtime directory requests.
- [x] Compile the initial static Radio Browser catalog with 3,097 stations, preserving all 85 Uganda presets.
- [x] Add 249 country categories, search and genre filtering to live radio; 229 categories have stations.
- [x] Pass 26 focused tests and verify country selection and real international playback on phone and desktop.

## Current verification
- [x] Align movie and live-TV tests with root-owned playback; all 91 suites pass (526 tests, 4 skipped).
- [x] Verify real TV West yields to Galaxy FM in the browser, including delayed autoplay, without replacing the video node.

## Playback improvements
- [x] Pause any playing movie or TV channel when radio or music starts, including delayed video startup.
- [x] Remove the station website link and keep the compact audio panel above bottom navigation.
- [x] Add native Picture-in-Picture and lock-screen controls to persistent video.
- [x] Test media switching, phone sizing, Picture-in-Picture wiring and focused regressions.
- [x] Keep the floating video header opaque across modules and restore audio control styling in the Library.
- [x] Verify both styling fixes through real cross-page playback on phone and desktop, audio menus, and four focused player tests.
- [x] Keep the compact video in the native top layer above navigation, ads and document viewers.
- [x] Preserve one movie/live-TV instance during minimisation and expansion.
- [x] Make Back minimise the audio dialog without navigating or stopping playback.
- [x] Verify real movie minimisation/expansion and 20 focused regression tests; live-TV continuity and audio Back covered by tests.

- [x] Copy the complete application, catalogs, files, styles and tests.
- [x] Install missing packages.
- [x] Run the migrated tests and confirm the build.
- [x] Verify the library, documents and search on desktop and phone.
- [x] Verify radio, movie and live-TV playback.
- [x] Verify the sitemap and movie-data endpoint behavior.
- [ ] Optional online movie details — waiting on the existing TMDB API key, which the user skipped.
- [ ] Publish and choose the final domain — waiting on the user.

## Floating-player audit and fixes
- [ ] Audit performance and missing mobile/external controls.
- [ ] Keep Picture-in-Picture pause/play and app closing linked to the same media.
- [ ] Add channel switching to mini/external windows without reopening the guide.
- [ ] Verify focused tests and real browser playback on phone and desktop.
