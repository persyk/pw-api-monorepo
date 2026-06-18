# Quality Engineering Practical Task

TypeScript automation project for:

- UI tests against [SauceDemo / Swag Labs](https://www.saucedemo.com/) using Playwright Test
- API tests against [Swagger Petstore](https://petstore.swagger.io/v2) Pet endpoints using Jest and Axios

## Tech Stack

- TypeScript
- Playwright Test
- Jest + ts-jest
- Axios
- dotenv

## Install

```bash
npm install
```

## Environment

Defaults are provided in code. To override locally, copy `.env.example` to `.env`.

```bash
SAUCEDEMO_BASE_URL=https://www.saucedemo.com
PETSTORE_BASE_URL=https://petstore.swagger.io/v2
```

## Run Tests

```bash
npm test
```

```bash
npm run test:ui
npm run test:ui:headed
npm run test:api
npm run typecheck
```

## Reports

Playwright uses built-in console and HTML reporting:

```bash
npx playwright show-report
```

API test results are reported by Jest in the terminal.

## Project Structure

```text
.
├── README.md
├── flows.txt
├── api/
│   ├── api-tests.md
│   ├── assertions/
│   ├── clients/
│   ├── config/
│   ├── factories/
│   ├── models/
│   └── tests/
└── ui/
    ├── fixtures/
    ├── pages/
    ├── tests/
    └── utils/
```

## Scope Notes

- UI scenarios are listed in `flows.txt`.
- API endpoints and test coverage are listed in `api/api-tests.md`.
- SauceDemo and Swagger Petstore are demo systems, so coverage is risk-based rather than exhaustive.
- Petstore Store, User, and image upload endpoints are out of scope.
