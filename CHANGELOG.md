# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.0]
### Security
- `axios` upgraded from `^0.18.1` to `^0.33.0`. `axios@0.18.1` pinned `follow-redirects` to the exact
  version `1.5.10`, so `npm audit` reported `fixAvailable: false` for the whole tree. `axios@0.33.0`
  depends on `follow-redirects: "^1.15.4"` (a range), which closes the axios advisories *and* the
  five follow-redirects ones. Production `npm audit` goes from 2 high-severity findings
  (24 axios + 5 follow-redirects advisories) to 0.

### Changed
- **BREAKING (transitive)**: the public API of this package is unchanged, but `axios` behaviour
  between `0.18` and `0.33` differs enough to warrant a major signal to consumers. The delta that
  is visible through this wrapper: **request header values are now sanitized** — control characters
  are removed and leading/trailing whitespace is stripped before the value reaches the transport
  (header-injection hardening). Middleware that builds header values by accumulation
  (`headers['x-foo'] += ' bar'`) will now send the trimmed value.
- `nock` upgraded from `^9.6.1` to `^13.5.6` (dev only). `nock@9` (2018) is not compatible with
  Node >= 12: intercepted responses crash with `ERR_INVALID_ARG_TYPE` in `IncomingMessage._destroy`,
  which made the `ClientWrapper` suite hang indefinitely against modern axios.
- `license` changed from `ISC` to `MIT` and a `LICENSE` file added. `ISC` was the `npm init` default
  left in place by the 2017 initial commit; every other published `@paysera/*` package is `MIT`.

### Added
- `src/__tests__/smoke.test.js` - an end-to-end test against a real HTTP server (no mocking), so the
  suite proves the wrapper works against a socket and not only against `nock`.

## [2.6.4]
### Added
- type declarations for the production build

## [2.6.3]
### Fixed
- `JWTAuthenticationMiddleware.onResponseError` do not repeat request if there is no `jwtAuthenticationConfig`

## [2.6.1]
### Changed
- create of `cancellationTokenSource` moved a little below
- when `JWTAuthenticationMiddleware.onResponseError` calls `resendRequest`, it provides only necessary data

## [2.6.0]
### Added
- `File` entity was added

## [2.5.0]
### Added
- `ClientWrapper` methods now returns Promise with custom property `cancellationTokenSource`. Use it to cancel pending promise, see: https://github.com/axios/axios#cancellation

### Fixed
- `createClient` now sets `maxRedirects` to 0

## [2.4.0]
### Added
- `performBaseRequest` returns full response

### Changed
- `createRequest` expanded to support object without entity
