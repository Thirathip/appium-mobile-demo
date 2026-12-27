import { Screen } from './Screen.ts';

class CartScreen extends Screen {
  protected readonly anchor = 'totalPriceTV';

  async names(): Promise<string[]> {
    return this.ids('titleTV').map((title) => title.getText());
  }

  async quantity(): Promise<string> {
    return this.id('noTV').getText();
  }

  async itemCount(): Promise<string> {
    return this.id('itemsTV').getText();
  }

  async total(): Promise<string> {
    return this.id('totalPriceTV').getText();
  }

  async increase(): Promise<void> {
    await $('~Increase item quantity').click();
  }

  async removeItem(): Promise<void> {
    await $('~Removes product from cart').click();
  }

  async isEmpty(): Promise<boolean> {
    return this.id('noItemTitleTV').isDisplayed();
  }

  async waitUntilEmpty(): Promise<void> {
    await this.id('noItemTitleTV').waitForDisplayed();
  }

  async checkout(): Promise<void> {
    await this.tap('cartBt');
  }
}

export const cart = new CartScreen();
