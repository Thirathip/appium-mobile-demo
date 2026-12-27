export const APP_ID = 'com.saucelabs.mydemoapp.android';

/** Cart and sign-in live in memory, so a restart gives every test a clean start. */
export async function restartApp(): Promise<void> {
  await driver.terminateApp(APP_ID);
  await driver.activateApp(APP_ID);
}

/** The first crash of the app since the last call, read from the device log. */
export async function appCrash(): Promise<string | undefined> {
  const log = (await driver.getLogs('logcat')) as { message: string }[];
  const start = log.findIndex(({ message }) => message.includes(`Process: ${APP_ID}`));
  if (start === -1) return undefined;
  return log[start + 1]?.message.replace(/^.*AndroidRuntime:\s*/, '');
}
