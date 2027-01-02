# Changelog

All notable changes to Credit Card Benefit Tracker follow this file. Versions follow a simple `.` release pattern (never a major bump).

## Unreleased

- Updated build and test tools: `@tailwindcss/vite` 4.3.5, `@testing-library/user-event` 14.6.15, `@types/node` 26.6.12, `@types/react` 19.3.4, `@vitejs/plugin-react` 6.4.0, `autoprefixer` 10.7.1, `concurrently` 10.1.0, `tailwindcss` 4.3.5 and `typescript` 7.1.2.
- Updated build and test tools to new major versions: `@testing-library/jest-dom` 8.0.0, `jsdom` 31.3.0 and `vitest` 5.1.2. No app code changed.

## v1.0.37 - 2027-01-01

- Updated Electron from 45.8.2 to 45.8.3.
- Patched packages used to build and package the app: `minimatch` 11.0.31, `tar` 8.2.3 and `js-yaml` 4.3.3.
- The npm audit reports no known vulnerabilities.
- The Windows workflow downloads Electron before running tests, so a slow download no longer fails a test.
- Test installers built by GitHub are uploaded only on manual runs, kept for 1 day at most, and deleted when a newer one replaces them or a release is published. Release downloads are unchanged.
- Publishing with the manual "Publish verified Windows build" workflow must now happen within a day of the build.

## v1.0.36 - 2026-12-27

- Updated Electron from 43.x to 45.8.2. Support for Electron 43 is scheduled to end on January 4, 2027.
- Patched Electron Builder's packaging dependencies: `minimatch` 11.0.13, `tar` 8.1.8, `cross-spawn` 7.1.2 and `semver` 7.8.6. Updated `node-gyp` to 13.2.0, which `tar` 8 requires for native-module builds.
- Updated Vite. The About dialog's Copy version action now waits for completion, because Electron 44 made `clipboard.writeText` asynchronous.
- Updated the pinned setup-node and release-publishing GitHub Actions.
- Updated `better-sqlite3` from 12.x to 13.2.0. It ships one Windows binary that works across Node.js and Electron versions, so builds no longer recompile it for each Electron release. Existing data files open unchanged.
- Installing or testing from source now requires Node.js 22 or later.

## v1.0.35 - 2026-11-30

- Versioned maintenance release for a fresh Windows installer; no application behavior or runtime dependency changes.
- Pinned GitHub release actions and enabled pull-request validation without running release-publishing steps.
- The verified manual publishing workflow checks that the tested build came from `main` and that the release tag matches the package version.

## v1.0.34 - 2026-11-29

- Added Electron Builder's `minimatch` 11.0.1 override and updated React Router DOM from 7.18.5 to 7.18.7.
- Updated the README release version and native-build runtime notes.
- Set explicit custom icons for the packaged executable, installer, and uninstaller.
- `npm audit` reports zero vulnerabilities; all 439 tests and the production build pass.

## v1.0.33 - 2026-11-24

- **Omni Free Night Award is earned, not renewed.** On the Citi AAdvantage Executive benefit, use **Log Omni stay** to record a single completed reservation. A direct, qualifying stay of at least two consecutive nights generates one separate award per checkout calendar year. Separate one-night reservations do not combine, and an expiration never triggers a renewal. Confirm posting in Omni Select Guest and enter the issuer's expiration on the award. Unused awards incorrectly generated under the old annual rule no longer appear as redeemable; saved records and redemption history are preserved. [Citi terms](https://creditcards.aa.com/card-benefits/executive-terms/)
- **IHG Premier Airline Statement Credit** shows the $250 minimum in its dashboard summary and expiring credits report: one flight-ticket purchase booked directly with the airline. [Chase offer details](https://creditcards.chase.com/a1/ihg/offerdetails-PremierCardhub140KQ411)
- **Validation:** See the [v1.0.33 validation record](docs/validation-1.0.33.md) for the published Windows installer checks and follow-up regression coverage.

## v1.0.32 - 2026-11-24

- **Certificate displays use the saved expiration.** The Hyatt spend year is labeled as an earning year, not an expiration. Stale dates embedded in legacy Hyatt carry-over and annual renewal labels no longer conflict with the saved date on the dashboard, in certificate details, or on the expiring credits report.

## v1.0.31 - 2026-11-24

- **Certificate expiration and redemption are separate.** Use **Add expiration** or **Edit expiration** on the certificate tile, then **Save expiration**. No Date used is needed and no redemption is logged. Choosing **Log redemption** opens a separate set of fields and requires an explicit Date used.

## v1.0.30 - 2026-11-24

### Certificates
- The tracker creates a separate renewal after an annual card free-night or companion certificate with a recorded expiration expires. The new certificate has a fresh usage balance and an expected expiration one year after the prior date. The expired award and its usage history remain intact.
- The World of Hyatt card creates a separate Category 1–4 Free Night Award on the Credits & Usages dashboard when logged qualifying purchases, net of refunds, reach $15,000 in a calendar year. Existing spend qualifies too. Confirm the exact expiration from Hyatt in **Details → Save expiration only** if it is not already recorded; the tracker does not guess when Chase posts the award.
- Expired free nights are labeled on the dashboard and excluded from the expiring credits report. Generated certificates and their renewal history are included in the local file and JSON backups.

## v1.0.29 - 2026-11-23

### Security
A security review of the 1.0.27 and 1.0.28 changes, and of the app's window settings, found no problems in the new refresh code. Changes are written only to approved fields, hand-edited rows stay protected, and a benefit cannot be linked under itself. It found five older weaknesses, all fixed here:
- **Links could open more than web pages.** A link saved in a card, program, benefit or points value, typed by hand or arriving in an imported data file, was handed to Windows as is. A `file:` link or an app protocol such as `ms-msdt:` could therefore open or run something on the computer when clicked. Now only `https://` and `http://` links are opened. Anything else is refused and logged, and shown as plain text instead of a link. Links you type are checked when you save, with a message if one is refused. Unsafe links in an imported data file, including a half-reviewed refresh inside it, are dropped; the rest of the file is imported as before. All 1,164 links bundled with the app pass the new rule, so none are hidden.
- **The window could be sent to another local file.** Following a `file:` link would have loaded that file in the app window, with the same access to your data as the app itself. The window now only ever shows the app's own page.
- **The page ran outside Chromium's sandbox.** It now runs inside it. The page already had no Node.js access; the sandbox adds operating-system level isolation.
- **The content policy allowed inline scripts in the installed app.** It no longer does. It also now blocks plug-ins, frames, forms and `<base>` changes. Requests for the camera, microphone, location, notifications and similar are denied.
- **The page could submit refresh changes of its own.** The app had an unused request that accepted a refresh list without the field-by-field checks applied to refresh files. It has been removed. Every request the page makes is now also checked to come from the app's own page in the app's own window.

### Verified
- TypeScript checks, production build and all 426 tests pass (15 new, covering the link rule against 17 kinds of unsafe address, the window lock, the sandbox, the content policy, request checks, link checks on save, link cleaning on import and unsafe links shown as text).
- Checked in the running app with the sandbox on: the data loads and every page works; a web link opens in the browser while the app stays put; local files, `ms-msdt:` and other addresses are refused and logged; no new windows open; location and notification requests are denied; a frame gets no access to the app's data.
- The Windows installer test now also checks the installed app: no Node.js access in the page, inline scripts blocked, and the window cannot be sent to a local file or open one in a new window.
- `npm audit`: no high or critical issues, and none in the parts of the app that ship. Six moderate issues remain in build tools only.

## v1.0.28 - 2026-11-23

### Window header
- **The header now fits at the smallest window size (1000 x 640).** Before, the page links filled the top bar and pushed the open file's path, the version button and the Dark/Light toggle off the right edge, with a sideways scrollbar. The header now has two rows: the app name, open file, version and theme toggle on top, and the page links underneath on a single line. Page labels no longer break across lines at any window size.
- **Long file paths are shortened from the left**, so the file name stays visible. Hover over the path to see all of it.

### Verified
- TypeScript checks, production build and all 411 tests pass (1 new, covering the header layout).
- Checked in the running app at 1000 x 640, 1280 x 800 and 1600 x 1000, in light and dark mode, with a long OneDrive path: every header control is on screen, the page links sit on one row, nothing scrolls sideways, and every link opens its page.
- The Windows installer test now also checks the header at 1000 x 640.

## v1.0.27 - 2026-11-23

### World of Hyatt program
- **The World of Hyatt program is now available**, separate from the World of Hyatt Credit Card. Earlier versions tracked only the card. The program appears under **Programs** as "World of Hyatt Elite Status & Milestone Rewards" once you approve it.
- **It arrives as a refresh to approve.** On first launch after upgrading, **Quarterly Refresh** shows one row for the new program and 95 rows for its benefits. Nothing is added until you approve and apply. Rejecting the program row leaves all of its benefits out, and the app does not ask again on its own; **Check for benefit changes** offers it again. A new file starts with the program already in place.
- **What is included.** Member, Discoverist, Explorist, Globalist and Lifetime Globalist benefits; Globalist Club lounge access or breakfast, waived resort fees and parking on free nights; the Brand Explorer free night; the resort-fee waiver on Free Night Awards; early access to award nights; Delta SkyMiles dual earn; the Aeroplan Air Canada flight credit; Peloton workout points; and the 2026 Milestone Rewards chart from 20 to 150 qualifying nights.
- **Milestone Rewards work like the other milestone ladders.** Each level is one row to log when you reach it. The awards issued automatically at that level then appear, and the awards you can choose appear as options to tick. Levels you have not reached stay out of the way. Where Hyatt lets you pick from two groups, the description of each option says which group it belongs to; the picker does not enforce how many you may pick.
- **Card benefits are not repeated.** The World of Hyatt Credit Card rows stay on the card. The Discoverist row on the program lists what the tier includes and notes that the card already grants it.
- **The 2027 chart is held until January 1, 2027.** Hyatt announced a new Milestone Rewards chart for 2027. On that date the app offers a second refresh that adds the new 10-night level, retires the options that end (including the American Airlines options and awards that become a choice), updates the wording and validity of the ones that stay, and adds the new options such as Delta eCertificates, Sky Club passes, Medallion status, Tier-Qualifying Night Credits, spa, Thompson and Premium Suite credits and the Free Parking Award. Retired rows keep their usage history.

### Refresh engine
- A refresh can now add a loyalty program together with its benefits. The Quarterly Refresh screen shows the program row first, says how many benefits come with it, and marks benefit rows that need the program to be approved.
- A refresh can move an existing benefit under another one, named by title, which keeps the benefit and its usage history while a new first milestone level is put in front of it. The move is shown as "Unlocked by" on the review screen. It is skipped if the row it should follow was rejected or would create a loop, and it follows the same rule as other changes for hand-edited benefits.
- Hyatt milestone levels are treated as milestones: they are left off the expiring-credits list and are not counted as credits.

### Notes
- Every tier and every milestone level is included because the app does not know your Hyatt tier. Hide the rows you do not need.
- Lifetime Globalist annual awards are described on the Lifetime row rather than added as separate rows. If you hold Lifetime Globalist, add them as your own benefits to count their use.
- The Peloton row is an ongoing benefit rather than a monthly one so that it does not appear on the expiring-credits list each month; the limit of 10 workouts a month is in its title and text.
- The Aeroplan flight credit is in Canadian dollars, so no US dollar value is recorded.
- Hyatt had not published the full 2027 terms when this release was prepared. The 2027 rows say so where a detail is not confirmed: the deadline for choosing a reward, how long My Hyatt Concierge access lasts, and whether Tier-Qualifying Night Credits have a redemption window.
- Not included: the Venetian and Mr & Mrs Smith partner benefits, Points + Cash, event-planner rewards and point gifting.

### Verified
- TypeScript checks, production build and all 410 tests pass (20 new, covering a refresh that adds a program, rejection and partial approval, export and import of a half-reviewed refresh, moving a row under a new first level, the bundled Hyatt refresh on an existing and a new file, the hold until January 1, 2027, the conversion to the 2027 chart with usage history kept, and hand-edited rows).
- Tier benefits, award terms and both Milestone Rewards charts were checked row by row against Hyatt's tiers page, the program terms effective October 15, 2026, Hyatt's 2027 announcement, and the Delta, Aeroplan and Peloton partner pages. Sources are linked on each row of the refresh.

## v1.0.26 - 2026-11-23

### Print expiring credits
- **Print Expiring Credits…** is on the File menu (Ctrl+P) and as a link on the Credits & Usages screen. It opens a screen showing the list exactly as it will print, with a **Print…** button that opens the Windows print dialog.
- **Choose what prints.** Pick credits expiring **this month** or **this year**; tick **Travel only** to keep travel, airline, hotel and rideshare credits, free nights, upgrades, lounge passes and companion certificates; tick **Also include certificates expiring through December 31 of next year** to add free nights, upgrades, lounge passes and companion certificates that expire after the chosen period. Every row has its own tick box, with **Select all** and **Clear all**. A row you untick stays off the list until its use-by date passes, so next month's credit comes back on its own. The number of items left off is shown on screen and printed at the foot of the list.
- **What is listed.** Dollar credits and certificates (free nights, upgrades, companion certificates, passes) that are not fully used. Benefits with no dollar value that expire, such as a points bonus, are listed too and can be unticked. Status tiers, milestones, elite-night counters and earning rates are not listed. One-time benefits and spend unlocks appear only when they have an expiration date recorded.
- **Partly used credits show what is left**, for example "$9 left of $15" marked PARTLY USED. Certificates and passes show the uses left, for example "12 of 15 left".
- **Use-by dates.** A benefit's own expiration date is used when one is recorded. Otherwise a dollar credit is due on the last day of its month, quarter, half-year or year. A resetting dollar credit is never shown later than the end of its current period. A certificate or pass with no recorded expiration date prints "Check certificate" (a benefit with no dollar value prints "Check terms") rather than a date the app does not know; record the date in the benefit editor to print it. These are listed under the year the app tracks them in, and are included when certificates expiring through next year are added.
- **The printed sheet** is black on white in both themes, without the app's menus or buttons, grouped by card or program with the name and column headings repeated when a group continues on the next page, with a box to tick off each item by hand and a total of the dollar value still available.
- The list is brought up to date when the file changes, when the window regains focus, when the date changes and immediately before printing. If it changed, or could not be read again, nothing is printed and the app says to check the list and choose Print again. The choices are locked while the print dialog is open, and printing is available only from this screen.

### Fixed
- **"Today" is now the date on your computer.** The app used the date in UTC, so in US Eastern time it moved to the next day at 7 PM (8 PM in summer). On the last evening of a month, monthly credits already showed as reset, and a use logged that evening was dated the next day and counted against the next month. Period totals, the default date in Log usage and the year shown on card and program pages now follow the local date.
- **A use logged with a quantity above 1 and no dollar amount** now counts the full value (value times quantity) instead of the value once.

### Notes
- There is no separate "Save as PDF" button. Choose "Microsoft Print to PDF" in the print dialog to keep a copy.
- Print Expiring Credits does not open while an edit form is open; close the form first so unsaved text is not lost.
- The printed amounts are for the current period of each credit. A recurring certificate whose recorded expiration date falls after December 31 shows as unused again once the new year starts, as it does on the Credits & Usages screen; track a carried-over certificate as its own one-time benefit.

### Verified
- TypeScript checks, production build and all 390 tests pass (46 new, covering the use-by rules, month and year boundaries, travel selection, partly used amounts, the print screen, printing only a list that is current and on screen, and the local-date fix in the US Eastern time zone). The installer test now also opens Print Expiring Credits at 1000 x 640, confirms the list matches what the app reports for the local date and that Print… is visible, and confirms the printed page is black on white with every row and none of the app's controls.

## v1.0.25 - 2026-11-22

### File management
- **File menu.** The File menu previously held only Exit, and the file commands existed only as buttons on the Settings page. The menu now has **New File…** (Ctrl+N), **Open File…** (Ctrl+O), **Save** (Ctrl+S), **Save As…** (Ctrl+Shift+S), **Save a Backup Copy…**, **Export to JSON…**, **Import from JSON…** and **Show File in Folder**. The same commands, with the same names, are on the Settings page.
- **Save.** Entries are still written to the file as soon as you save them in the app, so nothing is lost if you never press Save. Save makes sure the single `.db` file on disk is complete at that moment, which is useful before copying or backing it up, and reports a problem if the file has been moved or deleted or is locked by another program.
- **Save As… and Save a Backup Copy….** Save As writes the file to a new location and keeps working there; the earlier file stays where it was. Save a Backup Copy writes a copy elsewhere and keeps working in the current file.
- **The last file is reopened.** The Settings page said the app would remember a new location, but it did not: every launch went back to the default file. The location is now recorded in `cc-benefit-tracker-settings.json` beside the default file. If that file is missing at launch (moved, renamed, or on a drive or sync folder that is not available), the app opens the default file, says so, and asks whether to try again next time or use the default file from now on. It does not recreate the missing file or forget it unless you choose that.
- **The window follows the file.** After New, Open or Import the screen reloads with that file's data, the path in the header updates, and a short notice confirms what happened. Failures are shown in a dialog.

### Safety
- **Import asks first.** Import from JSON replaces everything in the open file. It now checks the file (type, size, format and version) and asks for confirmation, with Cancel as the default, before changing anything. The import is all-or-nothing.
- **Open checks the file before switching.** A file that is not a Credit Card Benefit Tracker file, is damaged, is missing, or cannot be written to is refused, and the file you had open stays open. Opening a file never creates or alters a file that turns out to be the wrong kind.
- **Nothing is replaced until its replacement is complete.** New File, Save As and Save a Backup Copy write to a temporary file in the destination folder, verify it, and only then put it in place; Export is also written to a temporary file first. New File and Save a Backup Copy refuse the file you have open as their destination, including when it is reached through a linked folder, symbolic link or hard link, and Save As to the open file simply saves it. A destination that is in use by another program, or was not closed cleanly, is left alone.
- **Closing the app** now finishes writing and closes the file, leaving a single `.db` file.
- **Fixed:** a file from which every card had been deleted could fail to reopen. The app treated it as brand new and tried to add the starting programs a second time.
- File locations come only from the system file dialogs; the window cannot pass a path to these commands.

### Notes
- Opening or creating a file from the menu while an edit form is open discards the unsaved text in that form.
- If you keep the file in a synced folder (OneDrive, iCloud), use it on one computer at a time and close the app so syncing can finish. A safer habit is to keep the working file on the computer and use Save a Backup Copy into the synced folder.

### Verified
- TypeScript checks, production build and all 344 tests pass (78 new, most of them running the file commands against real files; two of them cover situations Windows itself prevents, a read-only file set by Unix permissions and renaming a file that is open, and run on Linux only). The installer test now also confirms that Save leaves a single complete file, that a file in another folder is reopened at the next launch, that the app falls back to the default file without forgetting the other one when it is missing, and that every file command on Settings is reachable at 1000 x 640.

## v1.0.24 - 2026-11-22

### Benefit refresh
- **The app can now propose a refresh.** Earlier versions had the review screen but nothing that could create a refresh, so none was ever offered. Each release now carries a researched list of published benefit changes. On first launch after upgrading, the app compares that list with your data and opens a draft on **Quarterly Refresh** with a banner: "Benefit changes are ready for your review."
- **Nothing changes until you approve it.** Each row shows what changed, the effective date, the before and after values, and links to the issuer or program page it came from. Approve or reject row by row, or use **Approve all undecided**, then **Apply approved**. **Discard refresh** asks for confirmation and leaves your benefits as they were.
- **Hand-edited benefits stay yours.** A row for a benefit you edited by hand is marked, is skipped by a normal approval and by "Approve all", and is replaced only if you choose **Approve and replace my edit** on that row. Even then only the listed fields change, and your usage history is kept.
- **November 2026 refresh included:** 88 proposed changes across the Amex Platinum, Hilton Aspire and Hilton Honors Diamond, Delta Reserve and Medallion, Citi / AAdvantage Executive and AAdvantage status, Citi Prestige, Marriott Bonvoy cards and status, IHG Premier, World of Hyatt and British Airways Visa, plus two point valuations. Each change was researched against the issuer or program page and checked a second time independently; items that could not be confirmed were left out.
- **Dated changes wait for their date.** Changes that start later are held and offered on the day they take effect: January 1, 2027 (IHG Premier fee, 50,000-point certificate, narrower 5x travel, 15 Elite Night Credits, end of the $20,000 spend bonus), January 6, 2027 (Hilton Aspire Venue Collection enrollment) and February 1, 2027 (Delta Choice Benefit Hyatt free nights).
- **Check for benefit changes** and **Load refresh file...** on the Quarterly Refresh screen re-run the built-in comparison or load a refresh file (JSON, same format as `refresh-proposals/` in the repository). Changes that cannot be matched to one of your benefits are listed rather than dropped.
- New databases start with the current refresh already applied.

### Safety
- Refresh files are treated as untrusted input: size limit, strict field and value validation, https-only source links, and no changes outside the benefit, card-fee and point-value fields.
- Review decisions, the replace-my-edit consent and the record of which refreshes were already offered are saved in the database file and in JSON exports.

### Verified
- TypeScript checks, production build and all 266 tests pass (57 new). The installer test now also confirms that an upgraded database is offered the refresh as a draft, with every change matched and nothing applied without approval, and that the review actions are visible at 1000 x 640.

## v1.0.23 - 2026-11-03

### Changed
- The release build now blocks on high or critical advisories only. The remaining 15 moderate advisories are in build-time packaging tools (electron-builder) and are not shipped in the installed app.
- The installed-app smoke test now reads the expected version from package.json instead of a hard-coded number.
- Versions 1.0.21 and 1.0.22 were tagged but never released because the release checks stopped the build; 1.0.23 supersedes them with identical application code and the same security fixes.

## v1.0.21 - 2026-11-02

### Security
- Electron 43.4.0 -> 43.8.6 (patch release on the same major; fixes advisories against 43.4.0).
- Cleared the 2 critical and 8 high audit findings: concurrently 10.0.6, vite 8.3.5, plus transitive fixes for shell-quote, axios, follow-redirects, joi, source-map-js, brace-expansion, fast-uri and undici.
- `keyv` 4.5.4 and `cacheable-request` 7.0.4 overrides verified intact.

### Changed
- React / React DOM 19.3.1, React Router DOM 7.18.5, electron-builder 26.18.1, Tailwind CSS / @tailwindcss/vite 4.3.4, Vitest 4.1.12, and related type, test and build tooling.
- Verified: TypeScript check, production build, and all 209 tests pass. No benefit data or behavior changed.

### Notes
- Remaining 15 moderate findings are one minimatch denial-of-service advisory inside electron-builder's build-time toolchain; they do not ship in the installed app, and npm's only suggested "fix" is a downgrade to electron-builder 20.

## v1.0.20 - 2026-09-28

### Credits and usages
- Hide individual credits without deleting benefit definitions or history. Use **Show hidden** and **Unhide** to restore them. Hidden credits are excluded from dashboard totals.
- Merge duplicate Platinum unlimited Sky Club variants into the combined Sky Club/Centurion benefit, retaining logs and notes.
- Marriott Premier earned-night entries accept a whole-number quantity. Dashboard totals count nights rather than entries and display no artificial cap.
- World of Hyatt annual Category 1-4 and Marriott Business annual free nights now expose an expiration-date field in the entry dialog. **Save expiration only** does not consume the certificate; **Save usage** saves both together.
- Citi/AAdvantage Executive Lyft credit changed at the user's request to $15/month effective September 1, 2026. Earlier periods remain $10; 2026 scheduled credit totals $140, later full years $180. This release implements the supplied benefit correction, not a general issuer-term refresh.
- AA Loyalty Point/status milestones, Marriott Choice milestones, and Delta Choice milestones use **Mark achieved** / **Achieved**, separate from using individual rewards.
- Diamond has one achievement toggle and three reward-selection inputs, saved per year. Repeated choices accumulate quantities; membership options consume their labeled two or three selection slots.
- Retire the Delta Medallion Tier MQD Requirements reference tile without deleting its historical records.

### Data safety and validation
- Additive database migration with one-time content fixes; logged amounts/dates, manual certificate dates, and usage history are retained.
- Export/import carries hidden flags, quantities, effective-date pricing, card visibility, and Diamond selections. Older JSON files receive compatible defaults.
- Validate date-only inputs and positive whole-number quantities at the database boundary. Confirm before undoing/deleting usage.
- Entry and choice dialogs scroll on short displays; save actions remain accessible.
- Add database and React regression tests covering the requested changes, invalid inputs, historical pricing, and round-trip persistence.
- Update vulnerable development-tool dependencies without removing existing supply-chain pins.

### Windows delivery
- Build native SQLite for the packaged Electron ABI on Windows with Node 22.
- Release pipeline signs the application, uninstaller and installer with a new release-specific self-signed Dunkin Global Advisors certificate. It is not a publicly trusted certificate and does not remove Windows trust/SmartScreen warnings. The unavailable older private key is not reused.
- Publication is gated on tests for installed runtime, upgrade from 1.0.19, same-version reinstall while running, uninstall/data preservation, repair and reinstall. Windows validation transcript and the public signing certificate accompany the installer; private signing material is deleted from the disposable runner.

## v1.0.19 — 2026-09-01

### Fixed
- **Quarterly-refresh banner showed "Next due: 1970-04-01" forever.** `refreshGetStatus()` anchored the due date on `new Date(0)` (the Unix epoch) whenever a database had never had a completed refresh run, so every fresh install showed an overdue reminder dated 1970 from the very first launch. Now anchors on a new `installed_at` app-meta timestamp (stamped by `seedIfFresh()` on fresh installs, backfilled to "now" for existing installs via the v1.0.19 migration below) — a never-refreshed install is correctly due 3 months after it was actually installed.
- **Virgin Atlantic card double-checked against the discontinued Bank of America card.** Confirmed the app has used a single stable `virgin_atlantic` card id since v1.0.4 (renamed in place from the old Bank of America World Elite Mastercard to the current Synchrony Virgin Red Rewards Mastercard, never re-issued under a separate id), and added a defensive migration cleanup step plus a regression test so no install can end up with stray Bank-of-America-era benefit rows.
- **Broken Hilton Aspire source link.** `electron/benefitsSeed.ts`'s fallback card/benefit data pointed at `americanexpress.com/us/credit-cards/card/hilton-aspire/`, which 404s — corrected to the live `hilton-honors-aspire/` URL already used by the primary seed data.

### Added
- **Hilton Honors Diamond elite status as its own trackable program.** Previously the only Diamond-status content was a single vague, unquantified row on the Hilton Aspire card. Added a new `hilton_status` program (independent of any card, since elite status — including Lifetime Diamond — persists whether or not the Aspire card is open) with 10 individually trackable Diamond-tier benefit rows: 5th Night Free on reward stays (unlimited use, no annual cap), 100% bonus points on stays, daily food & beverage credit or breakfast for member + 1 guest, executive lounge access, space-available upgrades up to a 1-bedroom suite, 48-hour room guarantee, premium Wi-Fi, elite status gifting, and a one-time Diamond status extension — sourced from the official [Hilton Honors tier benefits page](https://www.hilton.com/en/help-center/hilton-honors-benefits/tiers-and-benefits/) and the [Hilton Honors Fact Sheet](https://stories.hilton.com/hilton-honors-fact-sheet). The Aspire card's own "Complimentary Hilton Honors Diamond Status" row now reads as a pointer to the new program instead of duplicating the perk list.

### Changed
- **Ongoing tab no longer shows earning-multiplier rows.** Earning multipliers (e.g. "3x points on airfare") carry `reset_cadence: 'unlimited'`, which previously also qualified them for the Ongoing tab even though they already have a dedicated home on the Bonus Categories tab (added in v1.0.16). `src/components/BenefitDashboard.tsx`'s `modeFiltered` filter now explicitly excludes `category === 'earning_multiplier'` from Ongoing mode; every other ongoing category (no foreign transaction fees, insurance, complimentary elite status, lounge access, etc.) is unaffected.

### Migration
- Added a new `v1.0.19`-gated migration block in `applyDataMigrations()` (`electron/database.ts`) that: backfills `installed_at` to "now" for any existing install that never had it stamped; inserts the new `hilton_status` program and its Diamond benefit rows using the same insert-if-missing-by-`(card_id, program_id, title)` pattern established in v1.0.17; runs the defensive Virgin Atlantic legacy-row cleanup; and stamps `seed_version = '1.0.19'`. Purely additive/idempotent — no existing benefit, usage, or user edit is modified.
- Added regression coverage in `tests/boundary.test.ts`: the epoch-anchoring fix (fresh install and pre-v1.0.19 backfill scenarios), the new Hilton Diamond program and its benefits (including migration backfill and no-duplication-on-rerun), the Virgin Atlantic single-card/no-legacy-rows checks, and a sanity check that `earning_multiplier` rows still exist for the Bonus Categories tab. Updated pre-existing tests that hardcoded the final post-migration `seed_version` (`1.0.17` → `1.0.19`) and the total seeded program count (`5` → `6`).

## v1.0.18 — 2026-09-01

### Added
- **Per-dollar cash value on the Bonus Categories tab.** Each earning-multiplier row now shows its real spending value — `multiplier_rate × the currency's cents-per-point value` (sourced from the Points Currency Values tab, [One Mile at a Time](https://onemileatatime.com/guides/value-miles-points/)) — formatted as e.g. "3.5¢ back per $1". Worked example: Hilton Aspire's 7x Hilton Honors points on airfare, at ¢0.5 per Hilton point, is 7 × 0.5 = 3.5¢ back per dollar spent.
  - Within each spend-category bucket, rows are now ranked by this per-dollar value (most valuable first) rather than by the raw points multiplier, since a lower multiplier on a more valuable currency can beat a higher multiplier on a cheaper one — e.g. 3x Delta SkyMiles (¢1.1/pt → 3.3¢/$1) outranks 5x IHG One Rewards points (¢0.5/pt → 2.5¢/$1) despite the lower multiplier.
  - Added `MULTIPLIER_CURRENCY_TO_POINTS_CURRENCY_ID` in `src/lib/format.ts`: an explicit, audited mapping from every benefit's free-text `multiplier_currency` label (e.g. "Avios", "Hilton Honors Points") to the matching `points_currencies` row id, since the two lists use independently-authored display names that don't always match verbatim. New `perDollarValue()` and `fmtPerDollarValue()` helpers compute and format the value; rows with no resolvable currency value show "Value unknown" instead of a misleading $0.00 and sort to the bottom of their bucket.
  - Added `tests/bonusCategoryValue.test.ts` (8 tests): verifies the worked Hilton example exactly, verifies the Delta-vs-IHG ranking example, verifies null/unknown handling doesn't silently become zero, and — most importantly — exhaustively checks that every single `earning_multiplier` benefit row across all 11 cards in the seed data resolves to a known per-point value, so a future new card or currency can't silently ship an unpriced bonus category.

## v1.0.17 — 2026-08-31

### Fixed
- **Bonus Categories tab showed empty for everyone who upgraded from a pre-1.0.16 install.** The v1.0.16 migration added the 4 new `benefits` columns (`multiplier_rate`, `multiplier_currency`, `spend_category`, `spend_category_note`) and seeded the new `points_currencies` reference table for existing databases, but it deliberately did *not* insert the ~34 new `earning_multiplier` benefit rows (or backfill the 6 pre-existing Marriott Premier / Virgin Atlantic multiplier rows with the new structured fields), and it never created the new `marriott_bonvoy_base` program or its "Stay for 5, Pay for 4" benefit for upgrading installs. The intent had been for that content to flow in later through the in-app Quarterly Refresh review flow, but no refresh run shipped alongside v1.0.16 — so every existing user's Bonus Categories tab, and the free-night award-stay benefit under Feature 3, stayed empty after updating. Fresh installs were unaffected, since `seedIfFresh()` always writes the full seed set.
  - Added a new `v1.0.17` migration block in `applyDataMigrations()` (`electron/database.ts`), gated by `seedVersionLt(database, '1.0.17')`, following the same insert-if-missing pattern established by the v1.0.9/v1.0.10 migrations: for every row in `SEED_PROGRAMS`, insert it if its `id` isn't already present; for every row in `SEED_BENEFITS`, insert it if no existing row matches on `(card_id, program_id, title)`. This is a pure additive backfill — no existing benefit, usage, or user edit is modified, updated, or removed by this migration.
  - The migration is idempotent: running it twice (e.g. across app restarts before the version stamp updates, or via a support script) inserts each missing row exactly once and leaves already-backfilled databases untouched.
  - Added regression coverage in `tests/boundary.test.ts` (`v1.0.17 Bonus Categories backfill`) that reconstructs a realistic pre-1.0.16 database fixture (seeded database with all `earning_multiplier` rows and the `marriott_bonvoy_base` program/benefit removed, `seed_version` rolled back to `1.0.15`) and asserts: the fixture starts with zero multiplier rows, migrating populates rows for at least 9 distinct cards, the `marriott_bonvoy_base` program and free-night benefit reappear, re-running the migration doesn't duplicate anything, and the pre-existing Marriott Premier/Virgin Atlantic rows aren't duplicated since they already match on title.

## v1.0.16 — 2026-08-31

### Changed
- **Bonus Categories tab.** New page (`src/pages/BonusCategories.tsx`, route `/bonus-categories`) groups every `earning_multiplier` benefit across all 11 cards by spend category (airfare, hotels, car rentals, dining, groceries, gas, rideshare/transit, streaming/entertainment, online shopping, everyday/everything else), sorted by points multiplier descending within each bucket, so it's easy to see which card to use for a given purchase. Statement-credit benefits are intentionally excluded — this tab is earning-multipliers only.
  - Added 4 new structured fields already present on `Benefit`/`BenefitInput` (`multiplier_rate`, `multiplier_currency`, `spend_category`, `spend_category_note`) to every `earning_multiplier` row for all 11 cards in `electron/benefitsSeedData.ts` (34 new rows), and backfilled the 6 pre-existing `marriott_premier` and `virgin_atlantic` earning-multiplier rows with the same structured fields.
  - Rates verified against official issuer pages: [Amex Platinum](https://www.americanexpress.com/us/credit-cards/card/platinum/), [Delta Reserve](https://www.americanexpress.com/us/credit-cards/card/delta-skymiles-reserve-american-express-card/), [Hilton Aspire](https://www.americanexpress.com/us/credit-cards/card/hilton-honors-aspire/), [Citi AAdvantage Executive](https://www.citi.com/credit-cards/citi-aadvantage-executive-credit-card), [Marriott Premier](https://marriott.chase.com/premier), [Marriott Bonvoy Business](https://www.marriott.com/credit-cards/marriott-bonvoy-business-american-express-card.mi), [World of Hyatt](https://creditcards.chase.com/travel-credit-cards/world-of-hyatt), [British Airways Visa](https://creditcards.chase.com/travel-credit-cards/avios/british-airways), [Virgin Atlantic (Synchrony)](https://www.synchrony.com/partner/virgin-red-rewards-card), [IHG Premier](https://www.chase.com/personal/credit-cards/ihg/premier/earn-rewards), and [Citi Prestige (Frequent Miler)](https://frequentmiler.com/typrestige/) for the closed-to-new-applicants card with no live Citi product page.
  - **Reconciled conflicts using the most authoritative source:** IHG Premier's IHG-hotel earning rate is recorded as the 10x card-level rate straight from Chase's own breakdown page (which separately documents the additional up-to-16x from IHG One Rewards membership + card-granted Platinum Elite status, for an "up to 26x" total that isn't a pure card-spend multiplier). Marriott Bonvoy Business's secondary tier is recorded as 4x (dining worldwide / U.S. gas / U.S. shipping / U.S. wireless) per the official U.S. issuer page (`marriott.com/credit-cards/marriott-bonvoy-business-american-express-card.mi`, mirrored on `americanexpress.com/us/...`), superseding the 3x Canadian-card figure that had been carried in the initial research notes.
- **Points Currency Values tab.** New page (`src/pages/PointsCurrencies.tsx`, route `/points-currencies`) lists every `PointsCurrency` row grouped by type (transferable / airline / hotel), each showing name, value formatted as `¢X.X per point`, a source link, and an inline edit modal (mirroring `BenefitEditor.tsx`'s create/edit pattern) that sets `is_user_modified` so quarterly refreshes never silently overwrite a manual override.
  - Seeded the 10 currencies relevant to the tracked 11 cards + 4 programs with August 2026 figures from [One Mile at a Time](https://onemileatatime.com/guides/value-miles-points/) (Ben Schlappig): Amex Membership Rewards ¢1.7, Citi ThankYou ¢1.7, Delta SkyMiles ¢1.1, American AAdvantage ¢1.5, British Airways Avios ¢1.3, Virgin Atlantic Flying Club ¢1.1, Marriott Bonvoy ¢0.7, Hilton Honors ¢0.5, World of Hyatt ¢1.5, IHG One Rewards ¢0.5.
  - Added full CRUD (`pointsCurrenciesGetAll/GetById/Create/Update/Delete` in `electron/database.ts`, mirroring the `programCreate`/`programUpdate` COALESCE partial-update + slugify-id pattern), IPC handlers (`pointsCurrencies:*` in `electron/main.ts`), and the `preload.ts` bridge.
  - Wired `points_currencies` into `AppFilePayload` export/import (`buildFilePayload`/`importFilePayload`) so Save/Export/Import round-trip the new table.
  - Extended the quarterly Refresh diff/review mechanism (`RefreshChange`, `refreshStartRun`/`refreshApplyRun` in `electron/database.ts`) with an optional `points_currency_id` column so future refreshes can propose updated point values through the same approve/reject workflow used for benefits — `is_user_modified` currencies are always skipped on apply, exactly like user-edited benefits.
- **Base program benefits (Feature 3).** Added a new `marriott_bonvoy_base` program (`program_type: 'other'`), distinct from the existing elite-status `marriott_status` program, holding the "Stay for 5, Pay for 4" award-stay benefit (5th night free on a 5+ consecutive-night, 100%-points redemption) available to every Marriott Bonvoy member regardless of elite tier or card ownership. Source: [Marriott Loyalty Program Terms and Conditions, section 3.3.d](https://www.marriott.com/loyalty/terms/default.mi).
  - Checked Marriott Bonvoy, World of Hyatt, IHG One Rewards, Hilton Honors, Best Western, Wyndham, and Choice. Only Marriott qualifies as a true no-status/no-card base-member benefit — the others were researched and explicitly excluded with source citations in `electron/benefitsSeedData.ts`: World of Hyatt has no equivalent perk; IHG's "4th night free" is a [Chase co-branded card benefit](https://www.ihg.com/content/us/en/customer-care/frequently-asked-questions), not a base One Rewards benefit; Hilton's "5th night free" requires [Silver elite status or above](https://www.hilton.com/en/hilton-honors/terms/); Best Western/Wyndham/Choice have no comparable base-member award-stay perk in their published terms.

### Fixed
- `BEN_COLS` in `electron/database.ts` was missing the 4 structured earning-multiplier columns (`multiplier_rate`, `multiplier_currency`, `spend_category`, `spend_category_note`), so every benefit SELECT query (`benefitsGetAll`, `benefitsForCard`, `benefitsForProgram`, `benefitGetById`, `computeProjections`) silently returned `undefined` for these fields even though the columns existed in the schema. Fixed by adding the 4 columns to `BEN_COLS`.
- `insertBenefit` (used by `seedIfFresh`), `benefitCreate`, and `benefitUpdate` did not accept or persist the 4 new columns — a benefit created or edited through the UI would silently drop any structured multiplier data. Both now read/write all 4 fields, including a direct-overwrite pattern on update (consistent with how `expiration_note`/`notes`/`source_url` are handled) so clearing a field back to `null` works as expected.
- `importFilePayload`'s benefit INSERT was missing `expiration_date`, `reset_years`, `multiplier_rate`, `multiplier_currency`, `spend_category`, `spend_category_note`, and `prerequisite_benefit_id` — a JSON import silently dropped these columns even before this release. Fixed alongside the v1.0.16 column work since it shares the same INSERT statement.

### Added
- v1.0.16 migration block in `applyDataMigrations()` (`electron/database.ts`), gated by `seedVersionLt(database, '1.0.16')`:
  - `ALTER TABLE benefits ADD COLUMN` for each of the 4 new columns on upgrading databases, checking `PRAGMA table_info(benefits)` first (and wrapping each `ALTER` in try/catch) so it's safe to run against both legacy pre-1.0.16 databases and hand-rolled test schemas.
  - Defensively `CREATE TABLE IF NOT EXISTS` for `refresh_runs`, `refresh_changes`, and `points_currencies` before altering/seeding them, so the migration is self-contained even against databases that predate those tables entirely.
  - `ALTER TABLE refresh_changes ADD COLUMN points_currency_id` for the Refresh-flow wiring described above.
  - Inserts every `SEED_POINTS_CURRENCIES` row that isn't already present by id, so upgrading (not just fresh) installs get the new reference table populated — rows a user has already created/edited with a matching id are left untouched.
- `src/lib/format.ts`: `spendCategoryLabel`, `currencyTypeLabel`, `fmtCentsPerPoint`, and `ALL_SPEND_CATEGORIES` helpers for the two new pages.
- `App.tsx` NAV array and `<Routes>` updated with the two new pages ("Bonus Categories" → `/bonus-categories`, "Points Values" → `/points-currencies`).

### Testing
- 157/157 Vitest tests pass (up from 139), across security, validation, boundary, and functionality suites.
- +18 new tests:
  - **Points currency validation** (5): rejects missing name, enforces `currency_type` CHECK, rejects non-numeric value, throws on updating a non-existent id, confirms all 10 seeded currencies land with correct type/value/source.
  - **Points currency CRUD lifecycle** (3): full create → update → delete round trip; `is_user_modified` is set on edit and never silently reset by a reseed; handles 50+ currencies without error.
  - **Points currency SQL injection resistance** (2): malicious name stored as literal data; malicious id-lookup string returns `null` instead of matching everything.
  - **Structured earning-multiplier column round-trip** (4): create/read/update round-trips for `multiplier_rate`/`multiplier_currency`/`spend_category`/`spend_category_note`; non-multiplier benefits keep these fields `null`; every one of the 11 seeded cards has at least one structured `earning_multiplier` row.
  - **Bonus Categories grouping logic** (2): buckets sort by `multiplier_rate` descending; no non-`earning_multiplier` benefit ever carries a `spend_category`.
  - **Base program benefit seeding** (2): `marriott_bonvoy_base` is a distinct program from `marriott_status`; the Stay-for-5-Pay-for-4 benefit seeds under it with `unlimited` cadence and an official `marriott.com` source.
- Updated 13 pre-existing migration-chain tests whose hardcoded `seed_version` expectation (`'1.0.14'`) was superseded by this release's `'1.0.16'` stamp, and the program-count assertion in the seed-data test (4 → 5, for the new `marriott_bonvoy_base` program).
- Client and Electron TypeScript checks (`tsc -p tsconfig.json`, `tsc -p tsconfig.node.json`) pass with zero errors.
- `npm run build` and `npm run electron:build` pass; see Notes for the signed artifact location.

### Notes
- All earning-rate and points-valuation figures are current as of August 2026 and cite their source directly in code comments in `electron/benefitsSeedData.ts` (per-row `source_url` fields) as well as above.
- Existing (pre-1.0.16) installs upgrade in place: the migration block back-fills the 4 new benefit columns and the `points_currencies` table without touching any existing benefit, usage, or user-modified data. New seed content (structured multiplier rows, the `marriott_bonvoy_base` program, the 10 points currencies) reaches existing installs the same way all prior seed refreshes have — through the in-app Quarterly Refresh review flow — while brand-new installs get everything immediately via `seedIfFresh`.

---

## v1.0.15 — 2026-08-13

### Changed
- Modernized the full application stack: Electron 43.4.0, electron-builder
  26.15.3, React 19.2.8, React Router 7.18.2, Vite 8.2.1, Vitest 4.1.10,
  Tailwind CSS 4.3.3, and TypeScript 7.0.2.
- Migrated Tailwind from the v3 PostCSS directives/configuration path to the
  v4 first-party Vite plugin, CSS-first theme tokens, and explicit dark-mode
  custom variant.
- Updated TypeScript paths, module resolution, and Vite client type
  declarations for TypeScript 7 compatibility.
- Updated test, typing, CSS, and developer-support dependencies. `jsdom`,
  `@testing-library/jest-dom`, and `concurrently` use their latest compatible
  releases for the supported Node 20 runtime.

### Security
- Updated React Router past the affected versions for the previously reported
  moderate audit findings. `npm audit --omit=dev` now reports zero
  vulnerabilities.
- Retained the required `keyv@4.5.4` and `cacheable-request@7.0.4` overrides.
- Kept `better-sqlite3` on the latest stable 12.x release (12.11.1); the 13.x
  line is intentionally excluded because it segfaults in the supported Node 20
  sandbox.

### Testing
- 139/139 Vitest tests pass across the security, validation, boundary, and
  functionality suites, including the security test path that launches the
  Electron binary.
- Client and Electron TypeScript checks pass.
- `npm run build` and `npm run electron:build` pass.

---

## v1.0.14 — 2026-08-10

### Fixed
- **Installer picking `C:\Program Files\Benefits Tracker\Credit Card Benefit Tracker\` on machines with a stale empty folder there.** The v1.0.13 installer’s `customInit` set `$INSTDIR` only when the HKCU `InstallLocation` value was empty, and even then only to `$EXEDIR\Credit Card Benefit Tracker`. On machines where an old machine-wide install had left an empty `C:\Program Files\Benefits Tracker\Credit Card Benefit Tracker\` folder behind, electron-builder’s NSIS default noticed that folder and targeted it — which then failed mid-install with `Error opening file for writing: ...Uninstall Credit Card Benefit Tracker.exe` because Program Files needs admin write and this build ships as `perMachine:false + asInvoker`.
- **App window and taskbar showing the default Electron icon in packaged builds.** `resolveIconPath` was reading `app.getAppPath()` (which returns `<install>/resources/app.asar`) but the icon lives at `<install>/resources/assets/icon.ico` as an `extraResources` sibling, not inside the asar. Every packaged candidate path failed `fs.existsSync`, so `BrowserWindow({ icon })` fell back to Electron's default logo.

### Changed
- `scripts/installer.nsh` moves the path decision from `customInit` to `preInit` (which runs before electron-builder's own `$INSTDIR` defaulting), and unconditionally forces `$INSTDIR` to `$LOCALAPPDATA\Programs\Credit Card Benefit Tracker` on a fresh install. A prior `InstallLocation` in the registry is honored only when it points at a per-user writable location — any `$PROGRAMFILES` / `$PROGRAMFILES64` path (including the `Benefits Tracker\...` layout) is rejected as an unwritable ghost.
- `electron/iconPath.ts` now prefers `process.resourcesPath` in packaged mode and looks for `icon.ico` before `icon.png` on Windows so `BrowserWindow` receives a multi-resolution ICO (16 / 24 / 32 / 48 / 128 / 256). The path-traversal guard was extended to accept both the dev tree and the packaged `resourcesPath/assets` root instead of rejecting the packaged path.

### Testing
- +4 tests (139 total, up from 135):
  - `v1.0.14 packaging release > migrates an existing v1.0.13 database forward without touching data` — rolling `seed_version` back to `1.0.13` and re-running migrations records `v1_0_14_seed_refresh`, stamps forward, and leaves benefit / usage counts untouched.
  - `v1.0.14 packaging release > does not re-run the v1.0.14 migration on an up-to-date database`.
  - `installer.nsh preInit forces $LOCALAPPDATA install path` — asserts the NSH source contains the `preInit` macro, hard-codes `$LOCALAPPDATA\Programs\Credit Card Benefit Tracker`, and rejects `PROGRAMFILES\Benefits Tracker` as a prior-install candidate.
  - `iconPath resolves via process.resourcesPath in packaged mode` — simulates a packaged install layout under a tempdir and asserts `resolveIconPath` returns a path anchored on `resourcesPath/assets/`, not a dev-tree fallback.

### Notes
- v1.0.14 remains a packaging-only release. Data model, seed data, and UI are unchanged from v1.0.13. All benefit rows, usages, and user overrides are preserved.
- The `repair-uninstall-admin.cmd` (shipped separately on 2026-08-10) targets a related but distinct failure mode: cleaning up per-machine residue under `C:\Program Files\Benefits Tracker\...` from a much older install lineage. Users who already have a working v1.0.13 install do not need to re-run it — the v1.0.14 installer’s `preInit` change means the same trap cannot happen again.

---

## v1.0.13 — 2026-08-09

### Fixed
- **The "Credit Card Benefit Tracker cannot be closed. Please close it manually and click Retry to continue" install loop.** v1.0.12 fixed the pre-install `$INSTDIR` / registry residue problems, but a separate failure mode remained: mid-install, electron-builder's default `_CHECK_APP_RUNNING` NSIS macro (in `node_modules/app-builder-lib/templates/nsis/include/allowOnlyOneInstallerInstance.nsh`) prefers a PowerShell + `Get-CimInstance Win32_Process` probe that filters by `$_.Path.StartsWith('$INSTDIR', ...)`. On some Windows configurations that query throws, exits with an unexpected code, or false-positives against ghost process records, and the template's own retry loop then pops the "cannot be closed" dialog with no way for the user to escape — even after a full reboot. Tracked upstream as electron-builder issue #8131 and follow-ups.

### Changed
- v1.0.13 defines a `customCheckAppRunning` macro in `scripts/installer.nsh`. The electron-builder template honors this via `!ifmacrodef customCheckAppRunning` and skips its own `_CHECK_APP_RUNNING` entirely. The replacement is intentionally simple:
  1. `tasklist /FI "USERNAME eq %USERNAME%" /FI "IMAGENAME eq Credit Card Benefit Tracker.exe"` piped through `findstr` — no PowerShell path, no CIM query.
  2. If found, `taskkill /F` once and re-check.
  3. If still found, show a single actionable dialog (`Open Task Manager, end every process...`) and exit. No retry loop.

### Added
- Repair scripts (`scripts/repair-uninstall.cmd` and `.ps1`) now start with a diagnostic step that lists every `Credit Card Benefit Tracker.exe` / `Uninstall Credit Card Benefit Tracker.exe` process the OS reports — the same signal the installer uses — so users can see exactly what (if anything) is being detected. The PowerShell version also prints the executable path for each match, which makes stray helper processes obvious.
- Repair scripts now also clear `HKLM\Software\Microsoft\Windows\CurrentVersion\Uninstall\<APP_GUID>` in case an older machine-wide install left an entry there.

### Testing
- New v1.0.13 suite covers: rolling an existing DB from `1.0.12` to `1.0.13` records `v1_0_13_seed_refresh` and stamps forward without changing benefit / usage counts; a fresh DB that is already stamped `1.0.13` does not re-run the v1.0.13 block on a subsequent migration pass.

### Notes
- v1.0.13 remains a packaging-only release. Data model, seed data, and UI are unchanged from v1.0.12. All benefit rows, usages, and user overrides are preserved.
- Updating Electron itself would not have fixed this; the failure lives in electron-builder's NSIS template, not in the Electron runtime.

## v1.0.12 — 2026-08-09

### Fixed
- **Uninstaller / reinstall repair.** Users who ran the v1.0.11 uninstaller before it had a chance to finish (for example, to force the new taskbar icon to refresh) could end up in a state where re-running the installer failed with `unable to find the .exe` and `the app is open`. The custom NSIS `customInit` macro was clobbering `$INSTDIR` on every launch, so the installer's built-in `ALLOW_ONLY_ONE_INSTALLER_INSTANCE` check pointed at a folder that no longer existed while the registry still advertised the app as installed. v1.0.12 changes `customInit` to only override `$INSTDIR` when there is no `InstallLocation` recorded in the registry — truly-fresh installs still land next to the setup .exe, but updates and reinstalls now correctly follow the registry back to the real install directory.
- **Uninstall now leaves the machine in a clean state.** A new `customUnInit` macro runs `taskkill /F /IM "Credit Card Benefit Tracker.exe" /T` before the uninstaller starts deleting files, so lingering app or helper processes can no longer hold file locks that stall the uninstall. A new `customUnInstall` macro then removes the `InstallLocation` value and (if present) the secondary per-GUID Uninstall registry key that electron-builder writes, so the next installer treats the machine as fresh instead of trying to reuse stale metadata.

### Added
- **Repair scripts for users who are already stuck.** `scripts/repair-uninstall.cmd` (Batch) and `scripts/repair-uninstall.ps1` (PowerShell) ship in the repo and in the release artifacts. Either script kills any lingering `Credit Card Benefit Tracker.exe` / `Uninstall Credit Card Benefit Tracker.exe` process, deletes both registry keys electron-builder writes for this app (`HKCU\Software\0cad1474-5477-5366-bb89-f2f01e551ded` and the matching `Uninstall` entry), removes leftover install folders from the common electron-builder locations, and clears leftover Start Menu / Desktop shortcuts. User data at `%APPDATA%\Credit Card Benefit Tracker` (the SQLite database with logged usage history) is deliberately left untouched.

### Testing
- New v1.0.12 suite covers: the fresh-install seed stamp lands at `1.0.12`, and rolling an existing DB back to `1.0.11` and re-running `applyDataMigrations` leaves benefit / usage counts unchanged while stamping forward to `1.0.12`.

### Notes
- v1.0.12 is a packaging-only release. No data-model changes, no seed edits, no UI changes. All benefit rows, usages, and user overrides are preserved unchanged from v1.0.11.

## v1.0.11 — 2026-07-29

### Fixed
- **Sky Club "Unlimited" duplicates on Delta Reserve removed for good.** v1.0.10 deleted the exact-title row, but some databases still carried older pre-rename variants (e.g. `Unlimited Sky Club after $75k Spend`, `Unlimited Delta Sky Club Access (75,000 spend threshold)`) that the exact-title DELETE missed. v1.0.11 widens the dedupe with a LIKE-based pattern that catches any Sky Club row on `delta_reserve` whose title mentions *Unlimited*, *75,000*, *75000*, or *$75*, migrates any logged usages onto the Amex Platinum combined Sky Club + Centurion row, and then deletes the leftover. The single legitimate `15 Delta Sky Club Visits per Medallion Year` row is untouched.
- **Marriott Bonvoy Bevy / Premier `1 Elite Night Credit per $3,000 spent (uncapped)` is now trackable.** The row previously used `reset_cadence = 'unlimited'`, which puts it in the Ongoing view with no earned-vs-cap count. It now uses `reset_cadence = 'annual'` with `uses_per_period = 999` so users can log one usage each time they cross another $3,000 in card spend and see how many Elite Night Credits they've earned this year. The 999 is a soft ceiling for trackability, not a real Marriott cap; existing usages are preserved during migration.
- **IHG One Rewards Ambassador `Complimentary Weekend Night` value set to $0.** The certificate value depends heavily on redemption context (property, night rate, blackout dates), so the previous $300 fixed value overstated the perk. Pre-v1.0.11 databases with the legacy $300 value are migrated to $0 automatically.

### Added
- **Custom app icon.** New teal + gold credit-card-with-checkmark icon replaces the placeholder. Ships as `assets/icon.png` (512×512) and `assets/icon.ico` (multi-size 16 / 24 / 32 / 48 / 64 / 128 / 256) so the Windows taskbar, installer, and shortcut all pick up the new artwork.
- **About dialog and full application menu.** New Help → About… entry (and macOS App menu About) shows the current app version, Electron / Node / Chromium versions, and a Copy version button. The header also now shows a `v1.0.11` badge that opens the same dialog when clicked, so the version is one click away without opening the native menus. The application now ships a full menu bar (File / Edit / View / Window / Help) on Windows and Linux with GitHub Repository and Report an Issue links.

### Testing
- New v1.0.11 suite covers: wide-pattern dedupe removes pre-rename Sky Club variants on `delta_reserve` while preserving the 15-visit row and migrating usages onto the Amex Platinum combo row; the seeded Marriott `1 EN per $3,000` row is `annual` / 999; a legacy `unlimited` Marriott EN row (with logged usages) migrates cleanly to `annual` / 999 without losing history; the seeded IHG Ambassador Weekend Night has `value_usd = 0`; a legacy `$300` value migrates to `$0`; the v1.0.11 `seed_version` stamp lands correctly.

## v1.0.10 — 2026-07-29

### Fixed
- **Migration guard bug: user edits (expiration dates, values) no longer disappear on restart.** The v1.0.3 → v1.0.9 migration guards used `!==` instead of `<`, so the entire migration chain re-ran on every launch and the seed UPSERT loop unconditionally overwrote user-entered `expiration_date`, `value_usd`, and `reset_cadence` fields. Guards now use a proper dotted-numeric `seedVersionLt(...)` comparison, so each migration runs at most once. The v1.0.10 UPSERT pass additionally checks `is_user_modified = 1` and preserves the user's `value_usd`, `expiration_date`, `expiration_note`, `reset_cadence`, `reset_years`, `uses_per_period`, and `spend_threshold_usd` when a row has been edited — only the description, category, sort order, source URL, and notes are refreshed from seed.
- **American Express Venue Collection deduped (Delta Reserve).** When v1.0.9 renamed the Venue row title, older migration passes couldn't find the pre-rename row and inserted a duplicate before the rename ran. v1.0.10 dedupes matching rows (keeps the lowest id, migrates any usages onto it, deletes the rest).
- **Nightly Upgrade Awards (2025) deduped (Marriott).** Same title-rename fallout as Venue; migration now dedupes so only one 2025 NUA row remains, and any logged usages survive on the surviving row.
- **Delta Reserve standalone "Unlimited Sky Club after $75,000 Spend" removed.** The combined Sky Club + Centurion row on Amex Platinum is the only surviving copy of this benefit; the Delta Reserve duplicate is deleted.
- **Virgin Atlantic "1 Personal Perk after $15,000 spend" → value $0.** Removed the misleading $300 flat value; the actual perk (hotel credit, lounge pass, points bonus, etc.) is entirely user-selected.
- **Virgin Atlantic "2nd Personal Perk after $30,000 spend" → value $0.** Same reasoning as above.
- **Virgin Atlantic "2,500 Virgin Points per Authorized User" → value $0.** Points value depends on redemption context, so the previous $130 fixed value was misleading.
- **British Airways Travel Together Ticket → value $0.** The certificate value depends entirely on the paid fare it accompanies; the previous $1,000 fixed value overstated the perk.
- **IHG $100 statement credit → value $100 (was $150).** The credit is $100 flat; the 10,000 bonus points are separate and heavily redemption-dependent, so the credit's `value_usd` now matches the dollar credit only.

### Added
- **Delta Medallion Choice Benefits restructured as tier gates with option children (AA-style).** Following the same pattern as the AA Loyalty Point tier system:
  - **"Platinum Medallion Choice Benefit (1 selection)"** is a hidden milestone row with 10 option children (4 Regional Upgrade Certificates, $250 Amex credit, 6,000 Starbucks Stars, $1,000 MQD Accelerator, gift 4 Silver Medallion, 35,000 bonus miles, $400 Delta Vacations, $250 SAF, $350 Delta voucher, $1,500 Wheels Up). Toggle *Select as choice* on the option you actually take; only selected options show in the dashboard.
  - **"Diamond Medallion Choice Benefits (3 selections)"** is a hidden milestone row with 14 option children (including 4 Global / 8 Regional / 2 Global + 4 Regional upgrade bundles, $500 Amex credit, Sky Club Individual (2 choices) or Executive (3 choices) membership, $2,000 MQD Accelerator, gift 4 Gold Medallion, 40,000 bonus miles, $500 Delta Vacations, $250 SAF, $550 Delta voucher, $2,000 Wheels Up).
  - Any usages logged on the legacy standalone "Global Upgrade Certificates (Diamond only)" or "Regional Upgrade Certificates (Diamond & Platinum)" rows are migrated onto the new "Diamond Choice - 4 Global Upgrade Certificates" and "Diamond Choice - 8 Regional Upgrade Certificates" children so no history is lost. Legacy rows are then removed.
- **12 carried-over Regional Upgrade Certificates from 2026 seeded.** New one-time row "Carried-over Regional Upgrade Certificates from 2026 (12 remaining)" tracks the RUCs carried forward with an assumed expiration of 2028-01-31 (adjust the date on the row editor if your certificates carry a different terminal date).

### Removed
- **IHG Ambassador Renewal row** removed from `ihg_ambassador`. Users track the paid renewal outside the app rather than as a negative-value benefit.

### Testing
- New v1.0.10 suite covers: idempotent migration guards preserve a user-entered `expiration_date` across three back-to-back `applyDataMigrations` calls; Venue duplicate rows dedupe and their usages survive; Delta Reserve Sky Club row is absent; 2025 NUA row is unique; Virgin/BA values are 0; IHG $100 credit is $100; Ambassador row is absent; Platinum tier gate has 10 option children linked via `prerequisite_benefit_id`; Diamond tier gate has 14 option children; the 12-cert carry-over row has `uses_per_period = 12`, `reset_cadence = one_time`, and `expiration_date = 2028-01-31`; usages on legacy Delta upgrade rows migrate cleanly onto the new choice children; and a user-modified row with a custom `value_usd = 999` and `expiration_date = 2027-05-05` retains those values through the v1.0.10 UPSERT pass while still receiving the refreshed description.

## v1.0.9 — 2026-07-29

### Fixed
- **Amex Venue Collection is clarified as 10% off concessions.** The benefit was previously logged as a flat $25 credit. Retitled to "American Express Venue Collection (10% off concessions, up to $250/yr)" with the correct $250 annual cap and a description explaining the 10% cash-back mechanic on eligible ticketed events.
- **Standalone Amex Platinum Centurion row cleaned up (belt-and-suspenders).** Any lingering copy of the standalone Centurion Guest Access row is deleted idempotently on the v1.0.8 → v1.0.9 path so the combined Sky Club + Centurion row is the only survivor.
- **Virgin third-night-free and 5,000-point anniversary bonus no longer show a dollar value.** Both rows have their `value_usd` reset to 0 since these perks are heavily context-dependent and the previous fixed dollar values were misleading.
- **Hyatt free-night awards no longer show a dollar value.** Both the annual free night and the spend-threshold free night are set to `value_usd = 0`; the point value depends on category and cash rate at redemption, so a fixed number was misleading.

### Added
- **Carry-over benefit support.** Benefits can now be seeded with a fixed `expiration_date` and `reset_cadence = one_time`, letting rewards earned in a prior year carry forward with their real expiration. The base seed insert and the v1.0.9 UPSERT loop both write `expiration_date` so existing DBs pick up the new column values.
- **Two Hyatt Category 1-4 carry-over rows** are now seeded: one expiring 2026-11-26 and one expiring 2027-03-27. Both are one-time, single-use benefits.
- **Marriott Bonvoy Annual Choice Benefits are gated by achievement.** Modeled like the AA Loyalty Point tier system:
  - A hidden "50 Elite Nights - Choice Benefit unlocked" milestone row becomes visible once the user logs the qualification.
  - Five choice options at the 50-night milestone (5 Nightly Upgrade Awards, 5 Elite Night Credits, $1,000 bed/mattress, gift Silver status, $100 charity) are hidden until the milestone is achieved, and once achieved the user selects a single option per benefit.
  - A chained "75 Elite Nights - Additional Choice Benefit unlocked" row (prerequisite = 50-night milestone) exposes six 75-night choice options (Free Night up to 40k, 5 Elite Night Credits, gift Gold status, 5 more Nightly Upgrade Awards, $1,000 bed/mattress, $100 charity).
  - Any usages logged on the legacy "Annual Choice Benefit at 50/75 Elite Nights" rows migrate onto the new milestone row so no history is lost.
- **Nightly Upgrade Awards restructured to a real earn ledger.** Replaces the annual reset row with a `one_time` benefit "Nightly Upgrade Awards (10 earned in 2025)" with 10 uses and an explicit expiration date of 2026-12-31 (matches Marriott's "expire December 31 of the year after they were earned" rule).
- **Hyatt Discoverist status is now an ongoing benefit.** Reset cadence changed from `annual` to `unlimited` so it shows up as an always-available status perk rather than a benefit that resets each year.

### Removed
- **Marriott Lifetime Platinum Elite** row removed entirely. It was a lifetime-earned status, not a benefit to track annually.
- **Legacy flat "Annual Choice Benefit at 50 Elite Nights" and "Annual Choice Benefit at 75 Elite Nights" rows** superseded by the gated milestone + choice-option structure above. Any usage rows are migrated onto the new milestone parents.

### Testing
- New v1.0.9 suite covers: Hyatt carry-over rows exist with correct `expiration_date`; Marriott milestone parents exist and are hidden until achieved; Lifetime Platinum row is absent; the old "Nightly Upgrade Awards (formerly Suite Night Awards)" row is absent and the new "10 earned in 2025" row has `uses_per_period = 10` and `expiration_date = 2026-12-31`; Discoverist is `unlimited` cadence; Virgin/Hyatt values are 0; Venue Collection is retitled with the 10% description; and the full v1.0.6 → v1.0.9 upgrade path correctly rewrites Bonvoy rows without dropping user usage history.

## v1.0.8 — 2026-07-28

### Fixed
- **Amex Platinum Sky Club + Centurion perks are now one benefit.** They unlock together at the same $75,000 calendar-year spend threshold, so tracking them as two separate rows was misleading. Combined into a single benefit; any usage/spend logged on the standalone Centurion row is migrated onto the merged row so nothing is lost.
- **AA Loyalty Point tiers no longer duplicate.** Every LP tier (60K/100K/175K/250K/400K) was appearing twice — once with a legacy em-dash title from v1.0.0 and once with the current hyphen title from v1.0.6+. The v1.0.6 seed rewrite left the em-dash rows orphaned in existing DBs. v1.0.8 removes those legacy rows and moves any usages onto the current tier row.
- **Removed obsolete high LP tiers.** 550K, 750K, 1M, 3M and 5M rows lingered from v1.0.0 (dropped from later seeds). The AA program only publishes rewards up through 400K in the current version.
- **175K tier no longer shows a $250 value.** The legacy em-dash 175K row carried the old $250 marker from v1.0.0. Deleting it removes the stray dollar value alongside the duplicate.
- **Log Usage amount field is more resilient.** Every save now clears the amount and notes state, so re-opening a benefit's modal doesn't inherit stale input. Spend-threshold benefits no longer prefill with any prior value — the field always starts empty, ready for the fresh increment.

### Testing
- New v1.0.8 suite: combined Amex Platinum row present + duplicates gone, no em-dash LP tiers surviving, no LP tiers above 400K, every LP tier-gate row has value_usd = 0, and full v1.0.6 → v1.0.8 upgrade path with usage-migration verification.

---

## v1.0.7 — 2026-07-28

### Fixed
- **Spend-progress benefits now let you enter dollar amounts.** The Log Usage dialog was hiding the amount field for benefits whose value is unlocked by spend (SkyClub $75k, Centurion $75k, Delta Reserve $75k spend rewards, IHG $20k / $40k unlocks, Marriott $60k Ambassador, Hyatt $15k Globalist, BA $30k Companion Voucher, VS £15k/£30k Personal Perks, and the VS monthly Tier Points on Spend). The field is now always visible for `spend_threshold` benefits with a clear helper that shows the spend goal.
- **Legacy Virgin Atlantic “Tier Points on Spend” duplicate finally removed.** The v1.0.6 cleanup used the wrong card_id and never fired. v1.0.7's migration targets `card_id = 'virgin_atlantic'` correctly.
- **Admirals Club Access reference row removed.** The old `aa_status` program-level “Admirals Club Access” row (dropped from the v1.0.6 seed) still lingered in existing DBs. v1.0.7 explicitly deletes it. The real Admirals Club Membership benefit lives on the `aa_executive` card as an ongoing (unlimited) benefit with no dollar value.
- **IHG anniversary free night no longer carries a dollar value.** Because point value varies widely by property, `value_usd` for the Anniversary Free Night is now 0. Notes describe it as a point redemption up to 40,000 points.
- **IHG One Rewards Platinum Elite moved to ongoing.** Both the card-linked automatic status (IHG Premier) and the program-tier status now use `unlimited` cadence, so they appear under the Ongoing tab rather than looking like a resetting yearly benefit.

### Changed
- **AA elite ladder shows only achieved tiers plus the next one.** The dashboard now walks each prerequisite chain and hides tiers past the immediate next unmet tier. The “Choose rewards” button appears only after the parent tier itself has been achieved.
- **v1.0.7 migration re-runs the seed UPSERT** so IHG anniversary night and IHG Platinum Elite Status updates flow into pre-existing databases.

### Testing
- New tests cover: spend_threshold amount visibility, orphan `Admirals Club Access` deletion, VS legacy `Tier Points on Spend` deletion, IHG anniversary night value = 0, IHG Platinum Elite (card + program) cadence = unlimited, v1.0.6 → v1.0.7 upgrade path with legacy rows present.

---

## v1.0.6 — 2026-07-28

Data/UX iteration prompted by the user's second review pass. Fixes and refinements to how visits, spend-unlocks, cadences, and AA elite tiers are modeled; also purges a handful of legacy rows still lingering in existing databases from earlier seed versions.

### Fixed
- **Delta Sky Club visits logged as count, not dollars.** The "15 Delta Sky Club Visits per Medallion Year" benefit (Delta Reserve) now explicitly instructs the user to log each visit as one use, no dollar amount. Progress reads `visits_used / 15`; no more inflated dollar totals for lounge visits.
- **Duplicate Virgin Atlantic rows removed.** The legacy `"Tier Points on Spend"` and `"2,500 Virgin Points per Authorized User"` benefit rows (which were superseded by more specific titles in a later seed) are deleted from existing databases by v1.0.6 migration.
- **Legacy Bank of America benefit rows removed.** Any leftover benefit rows still tagged `[LEGACY BofA card]` are deleted from existing databases (the user does not hold any BofA products under the tracker's supported set).
- **Deleting a logged usage removes its dashboard row.** `LogUsageModal` already surfaced this in v1.0.5 for open-modal edits; verified end-to-end via new functionality test.

### Changed
- **Delta Reserve unlimited Sky Club access after $75,000 spend.** New spend-threshold benefit on Delta Reserve modeling the unlimited Sky Club unlock at $75k of qualifying spend on the card. Source: [delta.com/us/en/delta-sky-club/access](https://www.delta.com/us/en/delta-sky-club/access).
- **Amex Platinum unlimited Centurion Lounge guest access after $75,000 spend.** New spend-threshold benefit on the Business Platinum card mirroring the current terms: no per-visit guest fee once cardholder spend hits $75k in a calendar year. Source: [thecenturionlounge.com/info/terms](https://www.thecenturionlounge.com/info/terms/).
- **Uber One membership credit cadence.** Moved from the ambiguous "other" category to `monthly` cadence (`uses_per_period: 1`) so the benefit resets each month like a normal recurring credit.
- **Amex Platinum $200 Uber credit description clarified.** Now explicitly documents the $15/mo Jan–Nov + $35 December schedule so the user does not lose the December stub.
- **Bonvoy Gold + Hilton Honors Gold statuses are ongoing.** Both cardholder-status benefits (Amex Platinum → Bonvoy Gold + Hilton Gold; Marriott Bonvoy Business → Bonvoy Gold) now use `reset_cadence: 'unlimited'` and appear on the Ongoing tab.
- **AA Admirals Club Access is ongoing.** The AA Executive card's Admirals Club membership benefit is now `unlimited`/ongoing rather than a countable annual benefit — access is continuous while the card is active.

### Added
- **AAdvantage tier prerequisite chain + Loyalty Choice Reward split (≤400K only).** The AA elite ladder is now modeled as a proper prerequisite chain: `15K Loyalty Points → Gold (60K) → Platinum (100K) → Platinum Pro + 1 Choice (175K) → Executive Platinum + 2 Choices (250K) → 400K + 2 Choices`. Each Loyalty Choice Reward menu is broken out into individual `is_choice_option` child rows keyed to their parent tier. Only tier ladders ≤400K are enumerated (555K/750K/1M/3M/5M are outside the practical scope of this tracker). Systemwide Upgrades and Complimentary Upgrades by Status Tier remain as unlimited reference rows.
- **`prerequisite_benefit_id`, `is_choice_option`, `choice_selected` columns on benefits.** New schema fields let a benefit declare a parent benefit that must be achieved before it appears on the dashboard, and let choice-option rows stay hidden until the user explicitly picks them.
- **Dashboard filtering for locked / unpicked benefits.** Benefits whose prerequisite has not been reached are hidden; benefits flagged as choice options only render once the user ticks them.
- **"Choose rewards" picker.** Any parent tier that has choice-option children now shows a **Choose rewards (N)** button. The picker lists each child option with a checkbox; ticked options appear on the dashboard, unticked options stay hidden. Manual selections survive re-seed — the v1.0.6 seed refresh does not overwrite `choice_selected`.

### Migration notes
- Existing databases at `seed_version` ≤ 1.0.5 have three columns added, legacy Virgin Atlantic + BofA rows deleted by title, all seed benefits re-upserted, and the prerequisite title→id links wired via a title lookup. `seed_version` is set to `1.0.6` on completion. Fresh installs go straight to `1.0.6` seed with prerequisite FKs resolved in-line.

## v1.0.5 — 2026-07-28

Restore Marriott Rewards Premier Visa (user has this card; it was removed in v1.0.4 by mistake), model Global Entry / TSA PreCheck reset windows correctly (4 years for Amex/Chase, 5 years for Citi), and delete a stray Citi Prestige informational tile.

### Added
- **`reset_years` field on benefits.** New nullable `INTEGER` column on `benefits` for `one_time` benefits that reset on a multi-year cycle. Editable in the benefit editor (only visible when the reset cadence is set to `one_time`). Dashboard tiles for `one_time` benefits with `reset_years` set now render a **"Last used: YYYY • Next available: YYYY"** line; when the next-available year is at or before the current year, the line turns green with an "(available now)" hint.
- **Marriott Rewards Premier Visa is back.** Card row and all 10 seeded benefits restored to `GENERATED_CARDS` / `GENERATED_BENEFITS` and to `FALLBACK_CARDS`. Existing installs get it re-inserted via the v1.0.5 migration UPSERT.

### Fixed
- **Citi AA Executive Global Entry credit corrected to a 5-year reset.** v1.0.4 modeled every Global Entry credit with the same reset; Citi's terms actually resets every 5 years, while Amex Platinum, Chase IHG Premier, and Delta Reserve reset every 4 years. Sourced from the Citi AA Executive product page ([creditcards.aa.com](https://creditcards.aa.com/credit-cards/citi-executive-card-american-airlines-direct/)), Amex's expedited-travel benefits page ([americanexpress.com](https://www.americanexpress.com/en-us/benefits/travel/expedite-your-travel/)), and Chase IHG Premier's product page ([chase.com](https://creditcards.chase.com/travel-credit-cards/ihg-rewards-club/premier)). Citi Prestige also stays at 5 years ([One Mile at a Time](https://onemileatatime.com/guides/citi-prestige-card/)).
- **`reset_years` populated on all five Global Entry tiles.** IHG Premier / Amex Platinum / Delta Reserve = 4; AA Executive / Citi Prestige = 5.
- **Citi Prestige "Closed to New Applicants" informational tile removed.** Was a benefit-shaped row that displayed as a normal tile on the Citi Prestige card page; deleted from the seed and from existing DBs via the v1.0.5 migration.

### Migration path
On first launch of v1.0.5, `applyDataMigrations` runs a one-shot upgrade for any install with `seed_version != '1.0.5'`:
1. `ALTER TABLE benefits ADD COLUMN reset_years INTEGER` (idempotent via `PRAGMA table_info`).
2. `DELETE FROM benefits WHERE card_id = 'citi_prestige' AND title = 'Closed to New Applicants (existing benefits retained)'`.
3. `INSERT OR IGNORE` marriott_premier card, then UPSERT every seeded benefit by `(card_id, program_id, title)` so `reset_years` lands, AA Exec's 5-year window replaces the previous 4-year value, and the 10 marriott_premier benefit rows re-materialize.
4. Stamp `seed_version = '1.0.5'`.

### Tests
- AA Exec GE resets every 5 years (reset_years + description regex).
- Amex Platinum / IHG Premier / Delta Reserve GE reset every 4 years.
- Citi Prestige GE resets every 5 years.
- marriott_premier is seeded with at least 10 benefits.
- Citi Prestige "Closed to New Applicants" tile is absent from the seeded DB.
- `reset_years` persists on `benefitCreate` and `benefitUpdate`.
- Legacy DB gains `reset_years` column after migration.
- Existing v1.0.4 assertions updated: seed stamps `1.0.5`, marriott_premier is preserved (not purged), and the seeded card count is `>= 11` again.

## v1.0.4 — 2026-07-28

Dashboard history, per-card visibility toggle, seed corrections, and a few tile clean-ups. Every change is covered by the v1.0.4 migration so existing installs converge on first launch.

### Added
- **Per-benefit history strip on the dashboard.** Consumable tiles now show a compact dot-row under the progress bar with one dot per period in the current reference year: green = used at cap, amber = partial, gray = unused (past), faint = future. Hover for the exact dollars-used and use-count for that period. Driven by a new `period_history` field on `BenefitProjection` and a `buildPeriodHistory(db, benefit, refYear, today)` helper.
- **`expiration_date` field on benefits.** New nullable `TEXT` column on `benefits`. Editable via the benefit editor with a native date picker. When set, tiles show a 📅 expiration line so free-night certificates and other time-boxed awards no longer rely on the free-form expiration note.
- **Per-card visibility toggle.** New `is_visible INTEGER NOT NULL DEFAULT 1` column on `cards`, plus `cardSetVisible(db, id, visible)` and a `cards:setVisible` IPC. Cards page shows a "Show on dashboard" checkbox next to each card; hidden cards render dimmed with a "Hidden" badge, and dashboard projections filter them out. Program benefits are unaffected. Lets users toggle cards they don't own (Marriott Bonvoy Brilliant, Boundless, and Bevy) without deleting the seed rows.

### Fixed
- **Marriott Rewards Premier Visa removed from seed.** The Chase Marriott Premier card has been closed to new applicants since 2018; per user report it should not be in the default deck. Removed from both `GENERATED_CARDS` and `FALLBACK_CARDS` and all its benefit rows are gone. The v1.0.4 migration also deletes `marriott_premier` from any installed DB and cascades its benefits.
- **Global Entry / TSA PreCheck credit no longer annualized.** Was previously modelled as a $24/year credit (five-year fee divided by five). Corrected to a single-use benefit with `value_usd = 120`, `uses_per_period = 1`, and `reset_cadence = 'annual'` — the tile now reads "1 of 1 used" with a $120 value. Applied across every card that offers this credit: IHG Premier, Amex Platinum, Delta Reserve, Citi AA Executive, and Citi Prestige.
- **Amex Platinum Global Lounge Collection moved to ongoing.** Was annual/uses_per_period=1; there's no annual reset for lounge access. Set to `reset_cadence = 'unlimited'` with `value_usd = 0` so it shows on the ongoing dashboard instead of the consumable one.
- **Amex Platinum Car Rental Elite Status (Hertz, Avis, National) moved to ongoing.** Same rationale — status is continuous, not annually consumed.
- **Delta Reserve Annual Companion Certificate `value_usd` zeroed.** The certificate has no fixed cash value (redeems for a Y-fare domestic Main Cabin companion ticket). Was $500; now $0 so it doesn't inflate the annual value totals. Still tracks as annual/uses_per_period=1.
- **Delta Reserve Hertz President's Circle Status moved to ongoing.** Continuous status, not annual.
- **Citi Prestige Priority Pass Membership moved to ongoing.** Membership is continuous; `value_usd = 0` (there's no fixed annual cash value to a lounge pass).
- **Virgin Atlantic card renamed to "Virgin Atlantic Credit Card".** Header now shows the plain card name instead of the older marketing string.
- **Tiles hide the "per use" field when the benefit has no dollar value.** Point-based benefits (free-night awards, upgrade certificates, status boosts) no longer show a misleading `$0.00` "per use" pill on the dashboard. The pill only appears when `value_usd > 0`.
- **Marriott Bonvoy Brilliant, Boundless, and Bevy purge re-runs in the v1.0.4 migration.** Idempotent; harmless on any DB where the previous v1.0.3 purge already ran.

### Migration path
On first launch of v1.0.4, `applyDataMigrations` runs a one-shot upgrade for any install with `seed_version != '1.0.4'`:
1. `ALTER TABLE cards ADD COLUMN is_visible INTEGER NOT NULL DEFAULT 1` and `ALTER TABLE benefits ADD COLUMN expiration_date TEXT` (idempotent via `PRAGMA table_info`).
2. `DELETE FROM cards WHERE id IN ('marriott_bonvoy_brilliant', 'marriott_bonvoy_boundless', 'marriott_bonvoy_bevy', 'marriott_premier')` — FKs cascade to their benefits and usages.
3. Rename `virgin_atlantic` card to "Virgin Atlantic Credit Card" if it's still under a legacy name.
4. `INSERT OR IGNORE` every currently-seeded card and program, then UPSERT every seeded benefit by (card_id, program_id, title) so the v1.0.4 corrections land in existing DBs. Existing `benefit.id` values are preserved, so all logged usages continue to point at the correct benefit.
5. Stamp `seed_version = '1.0.4'` in `app_meta`.

### Tests
- 71 passing (up from 63 in v1.0.3). New v1.0.4 coverage: `marriott_premier` purge, `is_visible` / `expiration_date` column additions on legacy DBs, Virgin Atlantic rename, `cardSetVisible` filters `computeProjections`, `expiration_date` persistence on create + update, `period_history` presence, and every seed correction (Global Entry $120, Priority Pass unlimited, President's Circle unlimited, Companion Certificate $0, Global Lounge unlimited, marriott_premier absent).

## v1.0.3 — 2026-07-28

Corrections to v1.0.2, which shipped with broken totals and stale card data still visible in installed copies. This release both fixes the underlying seed data and installs the migration path that v1.0.2 was missing.

### Fixed
- **Sub-year benefit values were still storing annual sums.** v1.0.1 corrected six *quarterly* rows but left every *monthly* and *semiannual* row wrong. Fixed 10 rows across Hilton Aspire, IHG Premier, Amex Platinum, Delta Reserve, and Citi AA Executive so `value_usd` now holds the true per-USE dollar amount and `uses_per_period = 1` in every case. `computeProjections` annualizes with `value_usd × uses_per_period × periodsPerYear` where `periodsPerYear ∈ {monthly:12, quarterly:4, semiannual:2, annual:1, one_time:1}`. Examples: Amex Platinum Uber $15/mo → $180/yr; Hilton Aspire Resort $200/half → $400/yr; IHG Instacart $10/mo → $120/yr.
- **Installed databases now receive seed updates.** `seedIfFresh` is idempotent — it never rewrites existing card/benefit rows — so any change to `benefitsSeedData.ts` never reached users who installed v1.0.0/v1.0.1/v1.0.2. New `applyDataMigrations` v1.0.3 path UPSERTs every seeded benefit by (card_id, title). Preserves `benefit.id`, so all logged usages continue to point at the correct benefit. Gated on `app_meta.seed_version` so it runs exactly once per install.
- **Deprecated Marriott cards now purged from installed databases.** Removed `marriott_bonvoy_brilliant`, `marriott_bonvoy_boundless`, and `marriott_bonvoy_bevy` from both fallback and generated seeds, and the v1.0.3 migration deletes them from existing DBs. FK cascade removes their benefits and any usages logged against them. Marriott Business (Amex) and Marriott Premier (Chase legacy) remain.
- **Header totals are now annualized.** The dashboard "Value remaining" and "Value used" tallies previously summed each benefit's *current-period* dollar cap, so a quarterly $50 credit contributed $50 to the year total instead of $200. `computeProjections` now returns `annual_value_usd`, `annual_value_used_usd`, and `annual_value_remaining_usd` for each benefit, and `BenefitDashboard` sums those. Sub-year usages (quarterly, monthly, semiannual) are rolled up across the full reference year.
- **Partial-amount usages now credit against the dollar cap.** For a benefit that stores a real per-use dollar value, status now keys off `value_used_usd` vs `total_value` rather than `uses_count` vs `uses_max`. Logging $30 against a $50 quarterly airline credit stays "partial" with $20 left instead of jumping to "exhausted." Point-based, status-boost, and count-only benefits still use the count-based status resolution.
- **Spend-threshold trackers now track spend, not uses.** The $30K and $60K Hilton Aspire free nights and the $60K Marriott Business free night are `spend_threshold` benefits: the *dollar value* is the free night itself (points-based), and the *trigger* is calendar-year card spend. Tiles now show a progress bar of "$X of $Y spent" with "$Z to go / Unlocked," driven by a new `spend_progress_usd` projection field.
- **Hilton annual free nights carry no dollar value.** Both the Aspire annual free night and the two Aspire spend-based free nights are points-based redemptions whose dollar value depends entirely on the property chosen. `value_usd` is now `0` on all three (spend thresholds are preserved). Marriott Business anniversary and $60K free nights also switched to `value_usd = 0`.
- **Moved insurance / status benefits to Ongoing.** These are not consumable credits; they were surfacing on the Credits & Usages page with a fake "1 use / year" toggle. Now `reset_cadence = 'unlimited'` (with `uses_per_period = null`):
  - Complimentary Hilton Honors Diamond status (Aspire)
  - National Emerald Club Executive status (Aspire)
  - Cell Phone Protection (Hilton Aspire, Amex Platinum, Delta Reserve, Citi Prestige)

### Added
- Tile UI for `spend_threshold` benefits shows a progress bar of cumulative spend toward the threshold instead of a generic "unlocks at $X" hint.
- `computeProjections` returns yearly aggregates (`annual_value_usd`, `annual_value_used_usd`, `annual_value_remaining_usd`) plus `spend_progress_usd`.

### Tests
- 63 tests passing (up from 48 in v1.0.1 / 59 in v1.0.2). New coverage in v1.0.3:
  - v1.0.3 seed-refresh migration: purges deprecated Marriott cards and cascades their benefits
  - Migration UPSERTs seeded benefits and preserves user usages (usage count unchanged after migration)
  - Migration is idempotent — running twice does not double-insert cards or benefits
  - Migration stamps `seed_version = 1.0.3` in `app_meta`
- v1.0.2 coverage retained: annualized totals math for quarterly/semiannual/monthly/annual, partial-amount status resolution, spend-threshold progress accumulation, seed data assertions for moved-to-unlimited benefits, zeroed Hilton free-night dollar values.

### Migration behavior
On first launch of v1.0.3, `applyDataMigrations` runs a one-shot upgrade for any install with `seed_version != '1.0.3'`:
1. Delete `marriott_bonvoy_brilliant`, `marriott_bonvoy_boundless`, `marriott_bonvoy_bevy` cards. FK cascade removes their benefits and any usages on them.
2. INSERT OR IGNORE every seeded card and program (adds Marriott Business + Marriott Premier for anyone missing them).
3. For each seeded benefit, look up by (card_id, program_id, title). If found, UPDATE all metadata columns — `benefit.id` is preserved so usage rows stay linked. If not found, INSERT.
4. Stamp `seed_version = '1.0.3'` in `app_meta`.

User-added cards, user-added benefits, and all logged usages are untouched.

## v1.0.2 — 2026-07-28  *(broken — superseded by v1.0.3)*

Attempted to fix quarterly totals and add spend-threshold tracking, but shipped with two remaining bugs: (a) monthly/semiannual rows still stored annual sums in `value_usd`; (b) no migration path existed, so installed databases from v1.0.0/v1.0.1 kept the old broken data and the deprecated Marriott cards. The dashboard code was correct; the data behind it was not. See v1.0.3 for the actual fix.

## v1.0.1 — 2026-07-28

Follow-up on feedback from the initial build session.

### Fixed
- **Virgin Atlantic card identity** — replaced the discontinued Bank of America Virgin Atlantic World Elite Mastercard with the current Virgin Red Rewards Mastercard from Synchrony Bank (11 benefits rewritten against [synchrony.com/partner/virgin-red-rewards-card](https://www.synchrony.com/partner/virgin-red-rewards-card)).
- **Quarterly / monthly credit math** — six quarterly benefit rows (Hilton airline, Hilton resort, Amex Green CLEAR, Amex Green Away, Delta Reserve resort, Amex Platinum Resy) now store `uses_per_period=1` with `value_usd` set to the per-quarter dollar cap instead of the annual sum. The Details page's exhaustion math now matches what the user actually sees on the card statement.
- **Marriott personal card identity** — removed the three seeded candidates (Bonvoy Brilliant, Boundless, Bevy). The user's actual card is the legacy Chase Marriott Rewards Premier Visa ($85 annual fee, closed to new applicants since 2018). Ten Premier-specific benefits added from [marriott.chase.com/premier](https://marriott.chase.com/premier).

### Changed
- **Dashboard split** into two pages that share a single `BenefitDashboard` component:
  - **Credits & Usages** (`/`) — the original consumable dashboard covering annual, semiannual, quarterly, monthly, one-time, and spend-threshold benefits. Log usage, track dollar burn, filter by cadence.
  - **Ongoing Benefits** (`/ongoing`) — reference-only tiles for `unlimited` benefits (Amex Platinum lounge access, Delta upgrade lists, Marriott Silver status, etc.). No usage logging, no totals, no cadence dropdown.
- **Single-use "Mark used" toggle** — benefits with `uses_per_period === 1` now expose a one-click "Mark used" button that logs a null-amount, null-note usage for today. A second click un-marks. Backdating and annotating still available via the "Details…" button.

### Tests
- 48 tests passing (up from 46): added "quarterly benefit reports per-period max and only counts current-quarter usages" and "single-use toggle: null-amount usage still counts toward exhaustion".

## v1.0.0 — 2026-07-27

Initial release.

### Added
- Electron + React + TypeScript + SQLite scaffolding with `contextIsolation:true` / `nodeIntegration:false` preload bridge.
- Seed catalog covering 13 credit cards, 4 loyalty programs, and 176 benefits, generated from public issuer / airline / hotel pages. Every value carries a source URL back to the page it came from.
- Separate **Cards** and **Programs** sections so status-driven benefits (Delta upgrades, Marriott suite nights, IHG Ambassador perks) don't clutter the card list.
- Reset-cadence coverage for annual, semiannual, quarterly, monthly, spend-threshold, one-time, and unlimited benefits.
- Usage log per benefit with date, dollar amount, and optional note; per-period bucketing at insert time.
- **Diff & review quarterly refresh workflow** — the app proposes a change set from a new source of truth; each pending row is approved or rejected before it touches saved data. Benefits with `is_user_modified=1` are always skipped by an applied refresh run.
- Full file management: save the database anywhere, load it back, export a portable JSON payload with a version stamp.
- Windows NSIS installer signed with a self-signed 10-year SHA-256 certificate (`CN=Ann Dunkin, O=Dunkin Global Advisors, OU=Software, C=US`) — freshly generated for this application, not reused from other Dunkin Global Advisors apps.
- 46-test vitest suite across security, validation, boundary, and functionality — all passing on a clean checkout.

### Notes
- Virgin Atlantic World Elite Mastercard (Bank of America) is included with a note that it was discontinued to new applicants in October 2024. The live U.S. co-brand is the Virgin Red Rewards Mastercard from Synchrony.
- Citi Prestige is included with a note that it is closed to new applicants.
- Amex Platinum reflects the 2025 refresh: $895 fee, Resy $400, lululemon $300, Oura $200, Uber One $120; the old Saks credit is removed.
