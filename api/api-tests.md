# API Tests

API automation covers selected Swagger Petstore Pet endpoints with Jest, Axios, and TypeScript.

Target API:

```text
https://petstore.swagger.io/v2
```

## Tools and Frameworks

- Jest for API test execution
- Axios inside `PetClient` for HTTP calls
- TypeScript for test and client code
- ts-jest for TypeScript support in Jest
- dotenv for `PETSTORE_BASE_URL`

## How to Run

```bash
npm run test:api
```

The API base URL is read from `PETSTORE_BASE_URL`. If it is not set, tests default to:

```text
https://petstore.swagger.io/v2
```

## Scope Rationale

Coverage targets the Pet resource lifecycle as the minimal meaningful set: full CRUD
(`POST` / `GET` / `PUT` / `DELETE`), one collection/query endpoint (`findByStatus`), and a
negative not-found case. This exercises the main success paths, a read filter, and error
behavior without over-testing a shared public demo API where exhaustive cases add flakiness
rather than confidence. Store, User, and image-upload endpoints are intentionally excluded.

## Endpoints Covered

- `POST /pet`
- `GET /pet/{petId}`
- `PUT /pet`
- `DELETE /pet/{petId}`
- `GET /pet/findByStatus`

## Tests Covered

- Create pet: creates a unique pet and asserts response status, id, name, and status.
- Get created pet by id: creates a unique pet, retrieves it, and asserts id, name, and status.
- Update pet: creates a unique pet, updates name/status, retrieves it again, and asserts updated values.
- Find pets by status: creates a unique pet with a known status, then polls `findByStatus` a bounded number of times until the created pet appears, and validates only that pet's fields. The polling absorbs Petstore's eventual-consistency lag; the shared global collection itself is not asserted on.
- Delete pet: creates a unique pet, deletes it, and verifies subsequent retrieval returns not found behavior.
- Get non-existing pet: requests a very unlikely pet id and asserts not found behavior.

## Test Data Strategy

- Tests create unique pet payloads at runtime.
- Tests do not rely on pre-existing public Petstore data.
- Cleanup deletes pets created by the test when practical.
- Cleanup is best-effort so shared API delete instability does not mask the primary assertion.
- Tests do not depend on execution order.
- Collection assertions avoid exact array sizes and item ordering.

## Limitations

Swagger Petstore is a shared public demo API. Data can be changed by other users, responses may be unstable, and tests avoid exact array size assertions or assumptions about global state.

Known constraints:

- Public shared state can include data pollution from other users.
- Validation and error behavior can be inconsistent.
- `findByStatus` returns shared, mutable global state, so the suite only asserts that the created pet appears (with bounded retries for indexing lag) and does not assert on the rest of the collection.
- Not-found coverage expects HTTP 404 with `Pet not found`, which is the practical behavior observed for `GET /pet/{petId}`.
- Store endpoints are out of scope.
- User endpoints are out of scope.
- Validation edge cases are intentionally limited because Swagger Petstore can accept invalid payloads inconsistently.
