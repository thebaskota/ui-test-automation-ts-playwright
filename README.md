# TypeScript Playwright UI Test Automation

Browser tests for DemoQA using TypeScript, Playwright Test, and page objects. Start with the Practice Form smoke tests. They check a successful submission and the validation shown when a required field is missing. [Practice Form tests](src/tests/practice-form.page.spec.ts) · [DemoQA](https://demoqa.com/)

## Quick start

Use Node.js 22. Playwright installs its matching Chromium build. Running the tests requires access to the live DemoQA site. [Node version](.nvmrc)

```bash
git clone https://github.com/thebaskota/ui-test-automation-ts-playwright.git
cd ui-test-automation-ts-playwright
npm ci
npx playwright install chromium
npm run test:smoke
```

| Command | What it runs |
| --- | --- |
| `npm run test:smoke` | The two Practice Form checks in headless Chromium |
| `npm test` | All 13 tests in headless Chromium |
| `npm run test:headed` | All tests with the browser window open |
| `npm run typecheck` | TypeScript checks for the suite |

## Test coverage

| Feature | What the tests verify |
| --- | --- |
| [Practice Form](src/tests/practice-form.page.spec.ts) | The confirmation shows the exact submitted name, email, and phone. A missing phone or malformed email prevents confirmation and flags the field. |
| [Homepage](src/tests/demoqa.page.spec.ts) and [Elements](src/tests/elements.page.spec.ts) | Category cards are visible, selected cards open their destination, and the Elements menu opens Text Box. |
| [Text Box](src/tests/textbox.page.spec.ts) | A valid submission shows the name and email. A malformed email is flagged and the result stays hidden. |
| [Radio Button](src/tests/radiobutton.page.spec.ts) | Yes and Impressive appear as the selected result. No is disabled. |
| [Drag and drop](src/tests/droppable.page.spec.ts) | The target displays `Dropped!` after receiving the draggable element. |

Page objects own the routes, locators, and browser actions. The specs assert the outcomes. Each test uses Playwright’s `page` fixture, which gives it an isolated browser context. `DEMOQA_BASE_URL` can override the default site URL for a run. [Page objects](src/pages/) · [Test data](src/testdata/demoqa.data.ts) · [Playwright config](playwright.config.ts)

## Reports and CI

Run `npm run report` to open the report in `playwright-report/`. Failed cases retain screenshots and traces under `test-results/`. Open the trace from the HTML report to inspect the failed action, the page snapshot, and the assertion. [Playwright Trace Viewer](https://playwright.dev/docs/trace-viewer)

GitHub Actions runs the same two smoke tests on pull requests targeting `main` and on pushes to `main`. Download `playwright-smoke-results` from the run summary to get the HTML report and test artifacts. From the repository root, open the extracted report with `npm run report -- /path/to/playwright-report`. [Workflow](.github/workflows/playwright-smoke.yml)
