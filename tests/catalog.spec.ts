import { cents, products } from '../src/data.ts';
import { catalog } from '../src/screens/CatalogScreen.ts';
import { product } from '../src/screens/ProductScreen.ts';

describe('Catalog', () => {
  it('sorts by name, Z to A', async () => {
    await catalog.waitUntilOpen();
    const before = await catalog.visibleNames();
    await catalog.sortBy('name descending');
    const names = await catalog.visibleNames();
    expect(names).not.toEqual(before);
    expect(names).toEqual([...names].sort().reverse());
  });

  for (const order of ['price ascending', 'price descending'] as const) {
    it(`sorts by ${order}`, async () => {
      await catalog.waitUntilOpen();
      await catalog.sortBy(order);
      const prices = (await catalog.visiblePrices()).map(cents);
      const sorted = [...prices].sort((a, b) => (order === 'price ascending' ? a - b : b - a));
      expect(prices).toEqual(sorted);
      // $7.99 and $49.99 are the lowest and highest prices in the shop.
      expect(prices[0]).toBe(order === 'price ascending' ? 799 : 4999);
    });
  }

  it('opens a product with the price shown in the list', async () => {
    await catalog.waitUntilOpen();
    await catalog.open(products.backpack.name);
    await product.waitUntilOpen();
    expect(await product.name()).toBe(products.backpack.name);
    expect(await product.price()).toBe(`$ ${products.backpack.price}`);
  });
});
