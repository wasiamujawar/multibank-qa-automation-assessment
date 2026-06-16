# MultiBank QA Automation Framework

Playwright + TypeScript automation framework for the public MultiBank trading platform: **https://trade.mb.io/**.

This repository was prepared for the **MultiBank Group QA Engineer assessment**. It covers the requested web UI automation scenarios, bonus API/network checks, cross-browser execution, CI configuration, and written QA strategy deliverables.

---

## Latest execution result

Latest local execution completed successfully:

```text
132 passed
0 failed
0 skipped
```

Validated across:

- Chromium
- Firefox
- Mobile Chrome emulation

To view the local Playwright report after running the suite:

```bash
npx playwright show-report
```

---

## What is covered

### Task 1 — Web UI Automation Framework

| Area | Coverage |
|---|---|
| Navigation & Layout | Header/navigation rendering, expected navigation entry points, href validation, desktop viewport coverage |
| Trading Functionality | Trading page availability, market/trading content signals, grouped trading/category structure, trading CTA/page-shell checks |
| Content & Links | Homepage hero/marketing content, download-link discovery/resolution checks, About/Why MultiBank content validation |
| Negative / Edge Cases | Invalid routes, page-level internal link checks, mobile viewport regression, live-site loading threshold |
| Bonus | API/network validation, HTTPS checks, unauthenticated API response handling, console error monitoring, GitHub Actions CI |

### Task 2 — QA Strategy & Thinking

Written responses are included in:

```text
docs/qa-strategy.md
```

Additional assessment documents are included in:

```text
docs/test-plan.md
docs/release-readiness-checklist.md
docs/risk-matrix.md
docs/sample-execution-report.md
```

---

## Tech stack

- **Playwright** for browser automation
- **TypeScript** for maintainable test code
- **Page Object Model** for separation of concerns
- **Playwright HTML report** for execution evidence
- **GitHub Actions** for CI execution
- **Cross-browser projects** for Chromium, Firefox, WebKit in CI, and Mobile Chrome emulation

---

## Project structure

```text
multibank-qa-final-no-skip/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   ├── qa-strategy.md
│   ├── release-readiness-checklist.md
│   ├── risk-matrix.md
│   ├── sample-execution-report.md
│   └── test-plan.md
├── fixtures/
│   ├── index.ts
│   └── testData.ts
├── pages/
│   ├── AboutPage.ts
│   ├── BasePage.ts
│   ├── HomePage.ts
│   └── TradePage.ts
├── tests/
│   ├── api/
│   │   └── network.spec.ts
│   └── e2e/
│       ├── content.spec.ts
│       ├── edge-cases.spec.ts
│       ├── navigation.spec.ts
│       └── trading.spec.ts
├── utils/
│   └── linkChecker.ts
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

---

## Setup and execution

### 1. Install dependencies

```bash
npm install
```

### 2. Install browsers

For local execution on macOS:

```bash
npx playwright install chromium firefox
```

Or use the package script:

```bash
npm run install:browsers
```

> Note: WebKit is intentionally not part of the default local install command because some older macOS versions do not support the current Playwright WebKit build. WebKit is still configured in GitHub Actions on Ubuntu.

### 3. Run the full assessment suite

```bash
npm test
```

### 4. Open the HTML report

```bash
npm run test:report
```

---

## Useful commands

| Command | Purpose |
|---|---|
| `npm test` | Runs the full local suite across Chromium, Firefox, and Mobile Chrome |
| `npm run test:chrome` | Runs Chromium only |
| `npm run test:firefox` | Runs Firefox only |
| `npm run test:mobile` | Runs Mobile Chrome only |
| `npm run test:headed` | Runs tests in headed browser mode |
| `npm run test:ui` | Opens Playwright UI mode |
| `npm run test:report` | Opens the last HTML report |
| `npm run typecheck` | Runs TypeScript validation |
| `npm run lint` | Runs ESLint |

Example targeted runs:

```bash
npx playwright test tests/e2e/navigation.spec.ts
npx playwright test tests/e2e/trading.spec.ts
npx playwright test --grep "Negative"
```

---

## Framework design decisions

### 1. Playwright + TypeScript

Playwright was selected because it provides reliable browser automation, cross-browser support, mobile emulation, trace/video/screenshot artifacts, and network-level validation capabilities. TypeScript improves maintainability by catching type issues early and making page objects and fixtures easier to extend.

### 2. Page Object Model

The framework uses page objects under the `pages/` directory. This keeps selectors and page-level actions away from the test files, making the tests easier to read and reducing maintenance when the UI changes.

### 3. Fixture-based test setup

Custom fixtures are used to create reusable page objects. This allows test files to focus on test intent rather than setup details.

### 4. Data-driven structure

Reusable test data is stored under `fixtures/testData.ts`. This makes navigation entries, routes, viewport data, and other constants easier to maintain from one place.

### 5. Live public site stability

The target application is a public production website, not a controlled staging environment. Because of that, the framework avoids brittle checks such as exact marketing copy or overly strict assumptions about dynamically loaded content. Assertions focus on user-observable outcomes, page availability, valid structure, expected navigation behaviour, and trading/content signals.

For link checks, the suite validates internal links using deterministic sampling and handles expected live-site behaviours such as redirects, mobile routing differences, and protected/WAF responses without creating false failures.

---

## Assumptions

- The test target is the public site: `https://trade.mb.io/`.
- No login, account creation, personal details, or financial information are used.
- Exact marketing text, trading instruments, banners, and links may change because this is a live public site.
- Tests therefore validate stable user-facing behaviour and structure rather than hardcoding every content string.
- Mobile checks validate responsive behaviour using Playwright Mobile Chrome emulation.
- WebKit is included in CI, but local execution defaults to Chromium, Firefox, and Mobile Chrome due to macOS compatibility considerations.

---

## Test reporting and evidence

The framework uses Playwright's HTML reporter. After running the suite, open the report with:

```bash
npx playwright show-report
```

The report provides:

- Test status per browser/project
- Execution duration
- Failure traces, screenshots, and videos when applicable
- Cross-browser evidence

For the assessment submission, include screenshots showing:

1. Terminal output with `132 passed`
2. Playwright HTML report summary
3. Browser/project coverage, especially Chromium, Firefox, and Mobile Chrome

---

## CI configuration

GitHub Actions was considered as an optional bonus item. Since the target application is a live public trading platform, CI environments can behave differently due to network, browser, region, or bot-protection constraints.

For this submission, the suite has been validated through stable local cross-browser execution across Chromium, Firefox, and Mobile Chrome.

Latest local execution result:

```text
132 passed
0 failed
0 skipped


---

## Quality practices demonstrated

- Page Object Model for maintainability
- Fixture-based test setup
- Cross-browser execution
- Mobile viewport coverage
- Internal link validation
- API/network validation
- Negative route handling
- Console error monitoring
- HTML reporting
- CI readiness
- Clear documentation and assumptions
- Risk-based QA strategy documents

---

## Repository deliverables checklist

- [x] Production-grade Playwright + TypeScript UI automation framework
- [x] Navigation and layout tests
- [x] Trading functionality tests
- [x] Content and links tests
- [x] Negative and edge-case tests
- [x] Bonus API/network checks
- [x] Cross-browser execution evidence
- [x] GitHub Actions workflow
- [x] README with setup and run instructions
- [x] QA strategy response
- [x] Test plan
- [x] Release readiness checklist
- [x] Risk matrix
- [x] Sample execution report guidance

---

## Submission note

The suite is designed to be run with a single command after dependencies and browsers are installed:

```bash
npm test
```

Latest local result:

```text
132 passed
0 failed
0 skipped
```
