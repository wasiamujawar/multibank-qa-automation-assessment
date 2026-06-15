# Sample Test Execution Report

> Generate the final HTML report locally before submission using:
>
> ```bash
> npm install
> npx playwright install --with-deps
> npm test
> npm run test:report
> ```

## Cross-browser coverage

The framework is configured to run against:

| Project | Purpose |
|---|---|
| chromium | Primary desktop browser coverage |
| firefox | Cross-browser desktop coverage |
| webkit | Safari/WebKit desktop coverage |
| Mobile Chrome | Mobile viewport regression coverage |

## Evidence to include before final GitHub submission

After a successful local/CI run, commit or attach:

- `playwright-report/` screenshot or exported report evidence
- GitHub Actions run screenshot showing Chromium, Firefox, WebKit, and Mobile Chrome jobs
- Any failure screenshots/traces if a real product defect is found and intentionally documented

## Notes

This public production website may change without notice. Tests intentionally avoid account creation, login, personal information, and financial submissions.
