import { AssertionError } from 'node:assert';
import allure from '@wdio/allure-reporter';

/**
 * Runs a check for the correct behaviour that is known to fail today.
 * Only a failed assertion counts as the bug: a missing element or a lost session still fails
 * the test. When the check passes, the test fails, so a fix is noticed.
 */
export async function knownBug(id: string, check: () => Promise<void>): Promise<void> {
  await allure.addIssue(id);
  try {
    await check();
  } catch (error) {
    if (!(error instanceof AssertionError)) throw error;
    await allure.addAttachment(`${id} is still open`, error.message, 'text/plain');
    return;
  }
  throw new Error(
    `${id} looks fixed: the correct behaviour was seen. Turn this into a normal test.`,
  );
}
