# Android E2E Test Automation Demo

End-to-end tests for an Android app using **TypeScript, WebdriverIO and Appium (UiAutomator2)**, with the Page Object Model and a **GitHub Actions** pipeline that runs the suite on an Android emulator.

Tests run against the built-in Android Settings app, so no APK is needed.

![Android E2E](https://github.com/hadianoor-hub/android-wdio-demo/actions/workflows/e2e.yml/badge.svg)

## Setup
1. Install Node.js 20+, Java 17 and Android Studio (create an emulator in Device Manager).
2. Set `ANDROID_HOME` (macOS: `$HOME/Library/Android/sdk`).
3. `npm install`
4. `npx appium driver install uiautomator2`
5. Start the emulator, then run `npm test`

## Structure
- `wdio.conf.ts`: capabilities, Appium service, reporter
- `test/pageobjects/`: Page Objects (selectors and actions)
- `test/specs/`: test cases
- `.github/workflows/e2e.yml`: CI pipeline
