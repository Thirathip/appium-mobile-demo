import { APP_ID } from '../app.ts';
import { Screen } from './Screen.ts';

const sortOptions = {
  'name descending': 'nameDesCL',
  'price ascending': 'priceAscCL',
  'price descending': 'priceDesCL',
} as const;

class CatalogScreen extends Screen {
  protected readonly anchor = 'productRV';

  async sortBy(order: keyof typeof sortOptions): Promise<void> {
    const [first] = await this.visibleNames();
    await $('~Shows current sorting order and displays available sorting options').click();
    await this.id(sortOptions[order]).click();
    await driver.waitUntil(async () => (await this.visibleNames())[0] !== first, {
      timeoutMsg: `The list did not change after sorting by ${order}`,
    });
  }

  /** Names or prices of the products on screen, top to bottom. */
  async visibleNames(): Promise<string[]> {
    return this.ids('titleTV').map((title) => title.getText());
  }

  async visiblePrices(): Promise<string[]> {
    return this.ids('priceTV').map((price) => price.getText());
  }

  async open(name: string): Promise<void> {
    const found = await $(
      `android=new UiScrollable(new UiSelector().resourceId("${APP_ID}:id/productRV")).setMaxSearchSwipes(12).scrollIntoView(new UiSelector().text("${name}"))`,
    ).isExisting();
    if (!found) throw new Error(`"${name}" is not in the catalog`);
    // The picture is the tap target and has the same label for every product,
    // so it is found through the title it belongs to.
    await $(`//*[@text="${name}"]/..//*[@content-desc="Product Image"]`).click();
  }

  async openCart(): Promise<void> {
    await $('~View cart').click();
  }
}

export const catalog = new CatalogScreen();
