# appium-mobile-demo

[![tests](https://github.com/Thirathip/appium-mobile-demo/actions/workflows/tests.yml/badge.svg)](https://github.com/Thirathip/appium-mobile-demo/actions/workflows/tests.yml)

Android tests in Appium + TypeScript, run against
[My Demo App](https://github.com/saucelabs/my-demo-app-android), a public practice shop by Sauce Labs.

**[Latest test report](https://thirathip.github.io/appium-mobile-demo/)** ·
**[Bugs found](docs/BUGS.md)** · [Web and API tests](https://github.com/Thirathip/playwright-e2e-demo)

<img src="docs/bolt-shirt.png" width="260" alt="Cart after adding one Bolt T-Shirt: quantity 10, total $ 159.90">

One Bolt T-Shirt was added. The cart shows ten. In the default order this product crashes the app
before it can be added, so the second bug only shows up after sorting by price.

## Run it

You need Node 22, Java 17 and an Android emulator that is already running, with `ANDROID_HOME` and
`JAVA_HOME` set.

```bash
npm ci
npm run app
npm test
```

`npm run app` downloads the app from its GitHub release and checks its SHA-256. The app is not
stored here. `npm run report` builds the HTML report in `report/`.

## What is covered

| Area       | Checks                                                             |
| ---------- | ------------------------------------------------------------------ |
| Catalog    | sorting by name and price, opening a product                       |
| Cart       | contents, totals after changing the quantity, removing             |
| Login      | valid user, missing username or password, locked user              |
| Checkout   | full order, total = product + delivery, required address fields    |
| Known bugs | six open bugs, each with a test that asserts the correct behaviour |

## Design decisions

**Known bugs run instead of being skipped.** Each test expects the correct behaviour. Only a failed
assertion counts as the known bug: if the screen never opens, the test fails like any other. When
the bug is fixed the test fails too, and says so.

**A crash is read from the device log.** After a crash Android can restart the app on its first
screen, which looks like a tap that did nothing. BUG-01 checks the log, so a missed tap cannot pass
for the crash.

**Every test starts by restarting the app.** The cart and the sign-in live in memory, so a restart
clears both and is much faster than reinstalling.

**No retries.** The first test after an install once failed because its tap did nothing. The device
log showed the app freezing on its first start, and Android dropping the tap. The suite now opens the
app once before testing instead of retrying and hiding it.

**Labels first, then ids.** Elements are found by accessibility label where the label is unique, then
by resource id. There are no screen coordinates. Fixed waits are rejected by lint.

**Money is compared in cents**, so the test does not add rounding errors of its own.

## Structure

```text
src/screens    screen objects: locators and actions, no assertions
src/flows.ts   the shortest way to a screen, for test setup
src/knownBug.ts, src/app.ts, src/data.ts
tests          catalog, cart, login, checkout, known-bugs
```

## Use of AI

Built with Claude Code as a pair programmer. I read the app's public source for likely causes, and
every bug was confirmed by running the app.
