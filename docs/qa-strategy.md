# Task 2 — QA Strategy & Thinking

## The Scenario
> New QA Engineer. Day one. Mobile trading app (iOS + Android). Two weeks to public release. No test suite. No QA documentation. Real user funds.

---

### 1. Where do I start?

The two-week clock makes prioritisation the first and most important decision. On day one I would do three things in parallel:

**Map the risk surface.** I'd spend the first few hours walking through the app as a user with no context — not looking for bugs yet, just understanding what the product does and where money moves. For a trading app that means: account creation, deposit flows, placing a trade, withdrawals, portfolio view, and session/authentication state. These paths carry the highest consequence if they fail.

**Talk to the dev team.** I'd ask three questions: what changed most recently, what do they know is fragile, and what has never been manually tested end-to-end. Developers almost always know where the bodies are buried — this is the fastest way to find the highest-risk areas without reading every PR.

**Review recent changes.** Without a test suite, recent commits and the changelog are the closest thing to a risk map. I'd look for any feature that touched funds, authentication, or data persistence in the last sprint.

With that information I'd produce a rough risk-priority map within 24 hours, share it with the team, and start testing the riskiest flows immediately — not writing test plans.

---

### 2. How would I approach testing this app?

**Funds first, features second.** Any flow where a user's money can be lost, duplicated, or delayed gets tested first and most deeply — deposits, withdrawals, trade execution, and fee calculations. These are also the scenarios most likely to have legal and regulatory consequences.

**Risk-based coverage.** With two weeks I cannot test everything. I'd rank scenarios by: likelihood × impact × recency of change. High likelihood of user interaction + high impact if wrong + recently modified = tested first.

**Exploratory testing for an untested app.** With no historical test cases, structured exploratory sessions are faster and higher-yield than scripted test cases initially. I'd time-box sessions to 90 minutes per risk area, take notes, and file bugs in real time.

**Platform parity.** iOS and Android share a backend but can behave differently at the UI layer, especially around gestures, keyboard behaviour, permissions (biometrics, notifications), and OS-specific date/number formatting. I'd test every critical flow on at least one device from each platform — emulators for breadth, physical devices for the funds flows.

**Boundary and negative cases.** Trading apps attract edge inputs: zero amounts, negative amounts, amounts exceeding balance, extremely long symbol names, switching app to background mid-transaction, loss of connectivity during a trade confirmation. I'd include at least one negative case per critical flow.

**No automation in week one.** With a two-week window and no existing suite, writing automation competes directly with finding release-blocking bugs. I'd do manual testing first, file bugs, and begin building a regression harness once the critical paths are stable.

---

### 3. QA inside a sprint — from ticket to regression

**Ticket creation:** I'd be in refinement. Before a ticket is estimated I want it to have clear acceptance criteria that include: the happy path, at least one unhappy path, and any explicit out-of-scope statements. If a ticket touches money movement it should also include a rollback or recovery note.

**Development:** I'd review the PR or design spec before code is written for any critical feature. Catching an incorrect assumption at design time costs nothing; catching it in QA costs a sprint.

**QA sign-off:** When a ticket moves to QA, I test the AC, plus any adjacent behaviour that a focused developer might not have considered — concurrent sessions, stale tokens, what happens if the network drops mid-flow. I link failing behaviour to tickets with reproduction steps, expected vs actual, and environment/device details.

**Done:** A ticket is done when: AC is met, no P1/P2 bugs are open against it, it's been verified on both iOS and Android, and any monitoring or alerting that should exist does exist.

**Regression:** Every time a new build ships to staging I run a regression pass over the critical funds flows and auth paths. Initially this is manual. Over time, as the app stabilises, I'd automate the regression suite and run it on every build.

---

### 4. Ideal regression suite

A regression suite for a mobile trading app should be **fast, deterministic, and ruthlessly prioritised**.

**Tier 1 — Smoke (runs on every build, ~5 minutes):**
Login → view portfolio → view a trading pair → place a paper/simulated trade → logout. If any of these fail, the build doesn't go to QA.

**Tier 2 — Critical path (runs daily, ~30 minutes):**
Full deposit flow, full withdrawal flow, trade execution (buy + sell), fee calculation accuracy, session expiry and re-authentication, account settings changes, push notification delivery for trade confirmation.

**Tier 3 — Regression (runs before each release candidate, ~2 hours):**
All Tier 1 + Tier 2 plus: edge-case inputs on trade forms, low-balance behaviour, concurrent session handling, all supported payment methods, localisation spot-check (if multi-locale), permission revocation (camera, biometrics, notifications), force-close during critical flows, deep-link handling.

**What stays manual:** exploratory edge cases, new feature testing, anything involving real payment instruments that can't be safely automated in a sandbox.

The suite lives in version control alongside the app code. Every test is independent (no shared state), deterministic (no time-sensitive waits), and tagged so any tier can be run in isolation.

---

### 5. What would keep me up at night about this app specifically?

**Funds loss or duplication.** If a network timeout causes a trade to be submitted twice, or a withdrawal to process twice, users lose money. This is the scenario I'd test most aggressively — specifically: submit a transaction, kill the network at the exact moment of confirmation, and observe what happens on retry.

**Authentication and session security.** A trading app is a high-value target. I'd want to verify: tokens expire properly, re-authentication is required after a timeout, a logged-out session cannot access portfolio data, and biometric bypass is not possible via obvious means.

**Regulatory compliance.** The app is backed by a globally regulated institution. Incorrect fee disclosures, missing risk warnings, or missing KYC gates are not just bugs — they are legal exposure. I'd want a compliance checklist reviewed against the spec before release.

**Untested happy paths.** The team has been "shipping fast" with no QA. The scariest thing about a no-test-suite app is not the known bugs — it's the critical flows that have never been exercised end-to-end with real-looking data. The first week I'd prioritise getting eyes on every flow that touches money.

**Race conditions under load.** A trading platform at public release will receive traffic spikes. A UI that works in manual testing can fail when multiple transactions are in flight. I'd push for at least a basic load test of the trade execution endpoint before go-live.

**App store rejection.** iOS and Android have review processes that can add days to a release. Any feature using camera, microphone, location, biometrics, or in-app payments needs to comply with platform guidelines — reviewing that before submission is cheaper than a rejection.

---

