import { rmSync } from 'node:fs';
import allure from '@wdio/allure-reporter';
import { restartApp } from './src/app.ts';
import { catalog } from './src/screens/CatalogScreen.ts';

const inCI = Boolean(process.env.CI);

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./tests/**/*.spec.ts'],
  // One device: the spec files share it one after another.
  maxInstances: 1,
  // No browser here. On Linux without a display, WebdriverIO would start its workers through
  // `xvfb-run`, which breaks their connection to the main process.
  autoXvfb: false,
  services: [['appium', { command: 'appium', args: { port: 4799 } }]],
  port: 4799,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      ...(process.env.UDID && { 'appium:udid': process.env.UDID }),
      'appium:app': `${import.meta.dirname}/app/mda-2.3.0-27.apk`,
      // Tests restart the app themselves, and nothing they change is stored on the device.
      'appium:noReset': true,
      'appium:autoLaunch': false,
      'appium:disableWindowAnimation': true,
      'appium:uiautomator2ServerLaunchTimeout': 90_000,
      'appium:adbExecTimeout': 60_000,
    },
  ],
  onPrepare: () => rmSync('results', { recursive: true, force: true }),
  logLevel: 'error',
  waitforTimeout: inCI ? 30_000 : 10_000,
  connectionRetryTimeout: 180_000,
  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: inCI ? 300_000 : 120_000 },
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'results',
        issueLinkTemplate:
          'https://github.com/Thirathip/appium-mobile-demo/blob/main/docs/BUGS.md?bug={}',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true,
      },
    ],
  ],
  // The first start after an install freezes for a moment, and Android drops taps made then.
  before: async () => {
    await restartApp();
    await catalog.waitUntilOpen();
  },
  // Runs after Mocha's `beforeEach`, so setup belongs inside the tests.
  beforeTest: restartApp,
  afterTest: async () => {
    const picture = await driver.takeScreenshot();
    await allure.addAttachment('Last screen', Buffer.from(picture, 'base64'), 'image/png');
  },
};
