import { APP_ID } from '../app.ts';

/** Shared element lookups. Screens hold locators and actions; checks stay in the tests. */
export abstract class Screen {
  /** What shows that this screen is open: a resource id, or `~` and an accessibility label. */
  protected abstract readonly anchor: string;

  protected id(name: string) {
    return $(`id=${APP_ID}:id/${name}`);
  }

  protected ids(name: string) {
    return $$(`id=${APP_ID}:id/${name}`);
  }

  private anchorElement() {
    return this.anchor.startsWith('~') ? $(this.anchor) : this.id(this.anchor);
  }

  async isOpen(): Promise<boolean> {
    return this.anchorElement().isDisplayed();
  }

  async waitUntilOpen(): Promise<void> {
    await this.anchorElement().waitForDisplayed({
      timeoutMsg: `${this.constructor.name} did not open`,
    });
  }

  /** Returns the element, scrolling to it only when it is not on screen yet. */
  protected async reveal(name: string) {
    const element = await this.id(name);
    if (!(await element.isDisplayed())) {
      await $(
        `android=new UiScrollable(new UiSelector().scrollable(true)).setMaxSearchSwipes(5).scrollIntoView(new UiSelector().resourceId("${APP_ID}:id/${name}"))`,
      ).isExisting();
      await element.waitForDisplayed();
    }
    return element;
  }

  protected async fill(name: string, value: string): Promise<void> {
    const field = await this.reveal(name);
    await field.setValue(value);
  }

  protected async tap(name: string): Promise<void> {
    const element = await this.reveal(name);
    await element.click();
  }
}
