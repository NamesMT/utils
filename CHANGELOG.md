# Changelog


## v0.5.23

[compare changes](https://github.com/NamesMT/utils/compare/v0.5.22...v0.5.23)

### 🩹 Fixes

- Isolate pending calls by wrapper and receiver and format signed durations ([0301f88](https://github.com/NamesMT/utils/commit/0301f88))
- Insert replacement values literally and match Object.prototype names ([a36c3d9](https://github.com/NamesMT/utils/commit/a36c3d9))
- Repeat replacements when recursive is set ([592a050](https://github.com/NamesMT/utils/commit/592a050))
- Stop isValidUrl hanging on long invalid hosts ([900d196](https://github.com/NamesMT/utils/commit/900d196))
- Honour infinite and very long whileWithTimeout deadlines ([cef1965](https://github.com/NamesMT/utils/commit/cef1965))
- Keep the cause passed to DetailedError ([6151424](https://github.com/NamesMT/utils/commit/6151424))
- Make escapeRegex output valid with the u and v flags ([e5eefb2](https://github.com/NamesMT/utils/commit/e5eefb2))
- Return undefined when objectGet reads past a falsy value ([b17a1d9](https://github.com/NamesMT/utils/commit/b17a1d9))
- Name the blocked key when objectSet crosses a primitive ([db906c1](https://github.com/NamesMT/utils/commit/db906c1))
- Let reactive proxies track keys added by objectSet ([5fd9d48](https://github.com/NamesMT/utils/commit/5fd9d48))
- Keep sharing pending uniquify calls when the function calls itself ([df9eeca](https://github.com/NamesMT/utils/commit/df9eeca))
- Ignore an already removed link in browserDownloadFile ([bdd5dd2](https://github.com/NamesMT/utils/commit/bdd5dd2))
- Keep calling untyped replacer functions ([962ec0f](https://github.com/NamesMT/utils/commit/962ec0f))

### 📖 Documentation

- Describe replacements and correct the import example ([4284df0](https://github.com/NamesMT/utils/commit/4284df0))
- Remove dead pointers and shorten a comment ([30289ef](https://github.com/NamesMT/utils/commit/30289ef))

### 🤖 CI

- Check npm provenance metadata and support guarded publish-only retries ([5547266](https://github.com/NamesMT/utils/commit/5547266))
- Update Node actions and limit checkout credentials to read-only fetches ([5b3623c](https://github.com/NamesMT/utils/commit/5b3623c))

### ❤️ Contributors

- Trung Dang ([@NamesMT](https://github.com/NamesMT))

## v0.5.22

[compare changes](https://github.com/NamesMT/utils/compare/v0.5.21...v0.5.22)

### 🩹 Fixes

- **release:** Validate canonical versions and order prereleases with semver ([5e01402](https://github.com/NamesMT/utils/commit/5e01402))
- **release:** Validate notes before pushing the commit and tag atomically ([46d09dc](https://github.com/NamesMT/utils/commit/46d09dc))
- Isolate object writes and keyed promises and remove original array positions ([f2bd173](https://github.com/NamesMT/utils/commit/f2bd173))
- Enforce loop deadlines and clear timers on early completion ([7c162d8](https://github.com/NamesMT/utils/commit/7c162d8))
- Reject failed canvas encodes and preserve data URL bytes ([acb260a](https://github.com/NamesMT/utils/commit/acb260a))
- Rebuild distribution files when packing local tarballs ([12560ca](https://github.com/NamesMT/utils/commit/12560ca))
- Mark GitHub prereleases and publish them to npm next ([e5624a1](https://github.com/NamesMT/utils/commit/e5624a1))

### 📖 Documentation

- Add the working-method, conciseness and user-docs rules ([6ebddec](https://github.com/NamesMT/utils/commit/6ebddec))
- Fix an invented README description in AGENTS.md ([f5617f1](https://github.com/NamesMT/utils/commit/f5617f1))
- Add the three-tier docs convention ([112c7c0](https://github.com/NamesMT/utils/commit/112c7c0))
- **agent:** Canonical section names and order, and the method inline ([c10b27e](https://github.com/NamesMT/utils/commit/c10b27e))
- **agents:** Bound code-comment length, not just its topic ([0b4fc74](https://github.com/NamesMT/utils/commit/0b4fc74))
- Re-baseline agent docs onto canonical blocks ([59902c8](https://github.com/NamesMT/utils/commit/59902c8))

### 🏡 Chore

- **devcontainer:** Migrate pnpm store mount to XDG ~/.local/share/pnpm ([6768baa](https://github.com/NamesMT/utils/commit/6768baa))
- Upgrade TypeScript and Vitest and use native Vite reload in the playground ([52b6b4b](https://github.com/NamesMT/utils/commit/52b6b4b))

### ✅ Tests

- **release:** Distinguish invalid versions from non-increasing updates ([de96965](https://github.com/NamesMT/utils/commit/de96965))

### ❤️ Contributors

- Trung Dang ([@NamesMT](https://github.com/NamesMT))
- Codex
- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.21

[compare changes](https://github.com/NamesMT/utils/compare/v0.5.20...v0.5.21)

### 🩹 Fixes

- Exclude playground from tsconfig typecheck ([5b3d603](https://github.com/NamesMT/utils/commit/5b3d603))

### 📖 Documentation

- Add npm metadata and correct repository URL casing ([dce04bc](https://github.com/NamesMT/utils/commit/dce04bc))

### 🏡 Chore

- **devcontainer:** Migrate from Alpine (musl) to Arch (glibc) image ([41b30a0](https://github.com/NamesMT/utils/commit/41b30a0))
- **devcontainer:** Bootstrap pnpm via corepack when missing ([93fd576](https://github.com/NamesMT/utils/commit/93fd576))

### 🤖 CI

- **release:** Dispatch releases by hand and add an AGENTS.md ([9c1a76b](https://github.com/NamesMT/utils/commit/9c1a76b))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.20

[compare changes](https://github.com/namesmt/utils/compare/v0.5.19...v0.5.20)

### 📖 Documentation

- Fix README badge URLs ([1380a20](https://github.com/namesmt/utils/commit/1380a20))

### 📦 Build

- ⚠️  Migrate to tsdown with native import maps ([0f0a8c5](https://github.com/namesmt/utils/commit/0f0a8c5))

### 🏡 Chore

- Move ignoreWorkspaceRootCheck into pnpm-workspace.yaml ([159c6b4](https://github.com/namesmt/utils/commit/159c6b4))

### 🤖 CI

- Add CI workflow ([f03b3b2](https://github.com/namesmt/utils/commit/f03b3b2))

#### ⚠️ Breaking Changes

- ⚠️  Migrate to tsdown with native import maps ([0f0a8c5](https://github.com/namesmt/utils/commit/0f0a8c5))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.19

[compare changes](https://github.com/namesmt/utils/compare/v0.5.18...v0.5.19)

### 🩹 Fixes

- Use relative paths (drop deprecated `baseUrl`) ([310928b](https://github.com/namesmt/utils/commit/310928b))

### 💅 Refactors

- Improve types and JSDoc accuracy ([bcb1be8](https://github.com/namesmt/utils/commit/bcb1be8))

### 🏡 Chore

- Migrate to pnpm 12 ([e326d04](https://github.com/namesmt/utils/commit/e326d04))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.18

[compare changes](https://github.com/namesmt/utils/compare/v0.5.17...v0.5.18)

### 🏡 Chore

- Update deps ([6aca420](https://github.com/namesmt/utils/commit/6aca420))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.17

[compare changes](https://github.com/namesmt/utils/compare/v0.5.16...v0.5.17)

### 🏡 Chore

- ⚠️  Set `DetailedError`.name ([9e187ee](https://github.com/namesmt/utils/commit/9e187ee))
- Update deps ([bdbe6a1](https://github.com/namesmt/utils/commit/bdbe6a1))

#### ⚠️ Breaking Changes

- ⚠️  Set `DetailedError`.name ([9e187ee](https://github.com/namesmt/utils/commit/9e187ee))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.16

[compare changes](https://github.com/namesmt/utils/compare/v0.5.15...v0.5.16)

### 🚀 Enhancements

- Add `browserDownloadFile` ([d692281](https://github.com/namesmt/utils/commit/d692281))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.15

[compare changes](https://github.com/namesmt/utils/compare/v0.5.14...v0.5.15)

### 🏡 Chore

- Update deps ([251858d](https://github.com/namesmt/utils/commit/251858d))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.14

[compare changes](https://github.com/namesmt/utils/compare/v0.5.13...v0.5.14)

### 🌊 Types

- **variablePrefix:** Support for readonly arrays ([aded43c](https://github.com/namesmt/utils/commit/aded43c))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.13

[compare changes](https://github.com/namesmt/utils/compare/v0.5.12...v0.5.13)

### 🌊 Types

- **keyBy:** Should works with `ReadonlyArray`s ([f99b039](https://github.com/namesmt/utils/commit/f99b039))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.12

[compare changes](https://github.com/namesmt/utils/compare/v0.5.11...v0.5.12)

### 🔥 Performance

- Only create `mirror` if needed ([ec7f8da](https://github.com/namesmt/utils/commit/ec7f8da))

### 🏡 Chore

- `pnpm approve-builds` ([30d7ec5](https://github.com/namesmt/utils/commit/30d7ec5))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.11

[compare changes](https://github.com/namesmt/utils/compare/v0.5.10...v0.5.11)

### 🚀 Enhancements

- **replaceMap:** Rename to `replaceByMap`, add `recursive` arg ([9589aa8](https://github.com/namesmt/utils/commit/9589aa8))
- Add `replaceByArray` fn ([653ac1c](https://github.com/namesmt/utils/commit/653ac1c))

### 🌊 Types

- **keyBy:** Should works with `ReadonlyArray`s ([488421a](https://github.com/namesmt/utils/commit/488421a))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.10

[compare changes](https://github.com/namesmt/utils/compare/v0.5.9...v0.5.10)

### 🏡 Chore

- Commit lockfile ([3fb5e06](https://github.com/namesmt/utils/commit/3fb5e06))
- Housekeeping (align with starter-ts) ([f6c5ceb](https://github.com/namesmt/utils/commit/f6c5ceb))
- Update deps ([8d8c549](https://github.com/namesmt/utils/commit/8d8c549))

### ❤️ Contributors

- NamesMT ([@NamesMT](https://github.com/NamesMT))

## v0.5.9

[compare changes](https://github.com/namesmt/utils/compare/v0.5.8...v0.5.9)

## v0.5.8

[compare changes](https://github.com/namesmt/utils/compare/v0.5.7...v0.5.8)

### 🚀 Enhancements

- **array:** Add `removeItemsByIndexes()` ([2e1784a](https://github.com/namesmt/utils/commit/2e1784a))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.7

[compare changes](https://github.com/namesmt/utils/compare/v0.5.6...v0.5.7)

### 🚀 Enhancements

- Add `string` module: `replaceMap()` ([15ff95c](https://github.com/namesmt/utils/commit/15ff95c))

### 🏡 Chore

- Update deps ([1a7a0c2](https://github.com/namesmt/utils/commit/1a7a0c2))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.6

[compare changes](https://github.com/namesmt/utils/compare/v0.5.5...v0.5.6)

### 🚀 Enhancements

- Add `dequal` re-export ([3a4b5f3](https://github.com/namesmt/utils/commit/3a4b5f3))

### 🌊 Types

- **promise:** Improve return types ([2e30cb0](https://github.com/namesmt/utils/commit/2e30cb0))

### 🏡 Chore

- Update deps, apply lint fixes ([d3fa277](https://github.com/namesmt/utils/commit/d3fa277))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.5

[compare changes](https://github.com/namesmt/utils/compare/v0.5.4...v0.5.5)

### 💅 Refactors

- **keyBy:** ⚠️  Improve types, move from `object` to `array`, added `KeyedBy` ([d362b5c](https://github.com/namesmt/utils/commit/d362b5c))

#### ⚠️ Breaking Changes

- **keyBy:** ⚠️  Improve types, move from `object` to `array`, added `KeyedBy` ([d362b5c](https://github.com/namesmt/utils/commit/d362b5c))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.4

[compare changes](https://github.com/namesmt/utils/compare/v0.5.3...v0.5.4)

### 🏡 Chore

- Housekeeping ([426f1da](https://github.com/namesmt/utils/commit/426f1da))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.3

[compare changes](https://github.com/namesmt/utils/compare/v0.5.2...v0.5.3)

### 🚀 Enhancements

- **asyncToBlob:** Better types and asserts truthy blob ([c637e91](https://github.com/namesmt/utils/commit/c637e91))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.2

[compare changes](https://github.com/namesmt/utils/compare/v0.5.1...v0.5.2)

### 🩹 Fixes

- **objectSet:** Should not mutate path array ([741bb38](https://github.com/namesmt/utils/commit/741bb38))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.1

[compare changes](https://github.com/namesmt/utils/compare/v0.5.0...v0.5.1)

### 🚀 Enhancements

- Add `toUnix` ([f5fc639](https://github.com/namesmt/utils/commit/f5fc639))

### 🏡 Chore

- Deprecate `toBase64` ([094e88f](https://github.com/namesmt/utils/commit/094e88f))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.5.0

[compare changes](https://github.com/namesmt/utils/compare/v0.4.1...v0.5.0)

### 💅 Refactors

- ⚠️  Remove `logger` from package ([e28e48e](https://github.com/namesmt/utils/commit/e28e48e))

#### ⚠️ Breaking Changes

- ⚠️  Remove `logger` from package ([e28e48e](https://github.com/namesmt/utils/commit/e28e48e))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.4.1

[compare changes](https://github.com/namesmt/utils/compare/v0.4.0...v0.4.1)

### 🏡 Chore

- Update deps, lockfile ([9c6523a](https://github.com/namesmt/utils/commit/9c6523a))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.4.0

[compare changes](https://github.com/namesmt/utils/compare/v0.3.1...v0.4.0)

### 💅 Refactors

- **logger:** ⚠️  Exports `createLogger` instead of pre-created `logger` ([4ddafa3](https://github.com/namesmt/utils/commit/4ddafa3))

#### ⚠️ Breaking Changes

- **logger:** ⚠️  Exports `createLogger` instead of pre-created `logger` ([4ddafa3](https://github.com/namesmt/utils/commit/4ddafa3))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.3.1

[compare changes](https://github.com/namesmt/utils/compare/v0.3.0...v0.3.1)

### 🚀 Enhancements

- **base:** Add `DetailedError` class ([483c3ca](https://github.com/namesmt/utils/commit/483c3ca))

### 💅 Refactors

- **arrayFromIndexes:** Use `map` instead of loop ([30953df](https://github.com/namesmt/utils/commit/30953df))

### 🏡 Chore

- Remove `unocss` from eslint config ([95f3e12](https://github.com/namesmt/utils/commit/95f3e12))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.3.0

[compare changes](https://github.com/namesmt/utils/compare/v0.2.6...v0.3.0)

### 💅 Refactors

- ⚠️  Restructure the purpose of the package ([026938e](https://github.com/namesmt/utils/commit/026938e))

#### ⚠️ Breaking Changes

- ⚠️  Restructure the purpose of the package ([026938e](https://github.com/namesmt/utils/commit/026938e))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.6

[compare changes](https://github.com/namesmt/utils/compare/v0.2.5...v0.2.6)

### 🏡 Chore

- Align with base `starter-ts` ([3f0d84a](https://github.com/namesmt/utils/commit/3f0d84a))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.5

[compare changes](https://github.com/namesmt/utils/compare/v0.2.4...v0.2.5)

### 🚀 Enhancements

- Add `escapeRegex`, `variablePrefix` ([0404855](https://github.com/namesmt/utils/commit/0404855))

### 🏡 Chore

- Update deps ([0fa2e75](https://github.com/namesmt/utils/commit/0fa2e75))

### 🎨 Styles

- Lint:fix ([fe296ac](https://github.com/namesmt/utils/commit/fe296ac))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.4

[compare changes](https://github.com/namesmt/utils/compare/v0.2.3...v0.2.4)

### 🩹 Fixes

- Ambiguous re-exports build bug ([27c77d2](https://github.com/namesmt/utils/commit/27c77d2))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.3

[compare changes](https://github.com/namesmt/utils/compare/v0.2.2...v0.2.3)

### 🩹 Fixes

- **toBase64:** Import 'buffer' causes error in frontend apps build ([2b81d9d](https://github.com/namesmt/utils/commit/2b81d9d))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.2

[compare changes](https://github.com/namesmt/utils/compare/v0.2.1...v0.2.2)

### 🩹 Fixes

- **toBase64:** Typo, function should not be async ([0aaefa9](https://github.com/namesmt/utils/commit/0aaefa9))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.1

[compare changes](https://github.com/namesmt/utils/compare/v0.2.0...v0.2.1)

### 🚀 Enhancements

- **base:** Add `toBase64()` ([ea5e24e](https://github.com/namesmt/utils/commit/ea5e24e))

### 📖 Documentation

- **README:** Fix version badge ([e5ad029](https://github.com/namesmt/utils/commit/e5ad029))

### 🏡 Chore

- Update deps ([4f2112e](https://github.com/namesmt/utils/commit/4f2112e))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.2.0

[compare changes](https://github.com/namesmt/utils/compare/v0.1.0...v0.2.0)

### 🚀 Enhancements

- **base:** Adds whileWithTimeout ([7a20d4b](https://github.com/namesmt/utils/commit/7a20d4b))
- **types:** Adds Wrapped ([75c8d44](https://github.com/namesmt/utils/commit/75c8d44))
- **promise:** Adds `uniquePromise`, `uniquify` ([fbaa5e4](https://github.com/namesmt/utils/commit/fbaa5e4))
- **object:** Adds `objectGet`, `objectSet`, `object_Get` ([8f2ddc3](https://github.com/namesmt/utils/commit/8f2ddc3))
- **object:** Adds `objectGet`, `objectSet`, `object_Get` ([cfafd92](https://github.com/namesmt/utils/commit/cfafd92))

### 💅 Refactors

- ⚠️  File rename blob.ts > uri.ts, adds isValidUrl ([4f149bf](https://github.com/namesmt/utils/commit/4f149bf))
- ⚠️  Rename promiseList > PromiseList (PascalCase for class) ([e83e976](https://github.com/namesmt/utils/commit/e83e976))

#### ⚠️ Breaking Changes

- ⚠️  File rename blob.ts > uri.ts, adds isValidUrl ([4f149bf](https://github.com/namesmt/utils/commit/4f149bf))
- ⚠️  Rename promiseList > PromiseList (PascalCase for class) ([e83e976](https://github.com/namesmt/utils/commit/e83e976))

### ❤️ Contributors

- NamesMT ([@NamesMT](http://github.com/NamesMT))

## v0.1.0


### 🏡 Chore

- Init ([f931080](https://github.com/namesmt/utils/commit/f931080))

### ❤️ Contributors

- Trung Dang <trung.dangquoc@gameloft.com>

