import { Screen } from './Screen.ts';

class ProductScreen extends Screen {
  protected readonly anchor = '~Displays selected product';

  async name(): Promise<string> {
    return this.id('productTV').getText();
  }

  async price(): Promise<string> {
    return this.id('priceTV').getText();
  }

  async addToCart(quantity = 1): Promise<void> {
    for (let count = 1; count < quantity; count += 1) await this.tap('plusIV');
    await this.tap('cartBt');
  }
}

export const product = new ProductScreen();
