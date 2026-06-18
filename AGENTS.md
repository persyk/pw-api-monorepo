# AGENTS.md

## Project Overview

This repository is a Quality Engineering automation project covering:

- Playwright UI tests for SauceDemo / Swag Labs
- Jest + Axios API tests for Swagger Petstore Pet endpoints

It is a clean, maintainable, and runnable suite with a clear project structure, a clear test
data strategy, concise documentation, and pragmatic risk-based test selection.

Prefer simple, explicit, readable code over generic framework abstractions.

## Target Systems

UI:

- https://www.saucedemo.com/

API:

- https://petstore.swagger.io/v2

## Required Deliverables

Keep these files present and accurate:

- README.md
- flows.txt
- api/api-tests.md
- `ui/` Playwright tests
- `api/` Jest + Axios tests

## Tech Stack

Use:

- TypeScript
- Playwright Test for UI automation
- Jest for API test execution
- Axios for API HTTP calls
- dotenv for environment-based config
- ts-jest for TypeScript Jest support
- ts-node to load TypeScript config files (`jest.config.ts`, `playwright.config.ts`)

Do not add:

- Cucumber/Gherkin
- Allure
- third-party reporting tools unless explicitly requested
- Docker
- LangChain
- OpenAI SDK
- AI runtime dependencies
- AI service calls, AI keys, or AI-based pass/fail logic
- self-healing locator logic
- custom test framework layers

## Repository Structure

Expected high-level structure:

```text
.
├── README.md
├── flows.txt
├── AGENTS.md
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── jest.config.ts
├── .env.example
├── ui/
│   ├── tests/
│   ├── pages/
│   ├── fixtures/
│   └── utils/
└── api/
    ├── api-tests.md
    ├── assertions/
    ├── clients/
    ├── config/
    ├── factories/
    ├── models/
    └── tests/
```

Do not restructure the project without a clear reason.

## Commands

Use these commands when validating changes:

Install:

```bash
npm install
```

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run UI tests headed:

```bash
npm run test:ui:headed
```

Run API tests:

```bash
npm run test:api
```

Typecheck:

```bash
npm run typecheck
```

Show Playwright report:

```bash
npx playwright show-report
```

Reporting:

- Playwright's built-in list/HTML reporting is acceptable.
- The built-in `list` and `html` reporters are intentionally enabled in `playwright.config.ts`; keep them.
- Jest terminal output is enough for API tests unless the user explicitly asks for an additional report format.
- Do not add Allure, JUnit reporters, HTML reporter packages, or CI artifact wiring by default.

## UI Automation Rules

Use Playwright Test.

Use Page Object Model, but keep it simple.

Page objects may contain:

- locators
- user actions
- page-specific assertions

Avoid:

- BasePage unless clearly necessary
- generic component abstractions
- hardcoded waits
- XPath unless there is no stable alternative
- test logic hidden behind unclear helpers

Prefer:

- data-test selectors
- readable test steps
- independent tests
- direct user-facing assertions

SauceDemo predefined users should be treated as behavior personas, not as a full test matrix.

Use:

- standard_user for stable happy paths
- locked_out_user for login negative coverage
- problem_user, error_user, visual_user only for selected defect-oriented checks if stable and useful
- performance_glitch_user only when intentionally testing performance/resilience behavior

Do not create Playwright projects per SauceDemo user.

## API Automation Rules

Use Jest + Axios.

Axios should be used inside API client classes only. Tests should not call Axios directly unless there is a strong reason.

Keep PetClient thin and resource-specific.

Petstore is a public shared demo API, so tests must:

- create unique test data
- avoid relying on pre-existing data
- avoid exact array size assertions
- avoid test order dependency
- clean up created pets where practical
- document unstable behavior instead of forcing flaky tests

Bounded polling/retries for documented eventual-consistency behavior (e.g. `findByStatus`) are allowed to absorb propagation lag; fixed sleeps used to mask real failures are not.

Focus on Pet endpoints only:

- POST /pet
- GET /pet/{petId}
- PUT /pet
- DELETE /pet/{petId}
- GET /pet/findByStatus

Do not add `/pet/{petId}/uploadImage` by default. It can be added only when explicitly requested or clearly justified as a small multipart-upload extension.

## Documentation Rules

README.md should explain:

- project overview
- tech stack
- install command
- run commands
- reporting approach
- folder structure
- assumptions and limitations

flows.txt should explain:

- selected UI scenarios
- why they were selected
- assumptions and scope limits

api/api-tests.md should explain:

- API tools/frameworks
- how to run API tests
- endpoints covered
- tests covered
- test data strategy
- limitations of public Swagger Petstore

## AI-Agent Behavior Rules

When working in this repo:

- make minimal, focused changes
- do not rewrite unrelated files
- do not introduce new tools without justification
- do not add dependencies unless they directly support the task
- run the relevant test command after changes when possible
- update documentation when behavior, commands, or scope changes
- prefer small maintainable code over clever abstractions
- keep automated tests deterministic
- do not add runtime AI dependencies, AI-generated assertions, or AI-based pass/fail logic

## Anti-Overengineering Rules

- Keep page objects and API clients thin and explicit.
- Prefer readable tests over generic helpers or framework layers.
- Do not add dependencies unless they directly support the requested task.
- Do not add CI, external reporting tools, Docker, or new test frameworks by default.
- Do not restructure folders unless the current structure blocks the task.
- Do not introduce broad try/catch blocks or arbitrary waits to hide real failures.

## Final Validation Checklist

Before finishing a task, check:

- relevant tests pass
- TypeScript compiles or tests run without type/runtime errors
- README and task-specific docs are not stale
- no hardcoded waits were introduced to mask failures (bounded eventual-consistency polling is allowed)
- no unnecessary framework layer was added
- generated API test data is unique
- created API data is cleaned up where practical
- Axios remains encapsulated in API client classes
- no unrelated files were rewritten
