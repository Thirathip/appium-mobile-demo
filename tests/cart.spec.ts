import { cents, products } from '../src/data.ts';
import { cartWith } from '../src/flows.ts';
import { cart } from '../src/screens/CartScreen.ts';

const { name, price } = products.backpack;

describe('Cart', () => {
  it('shows the product and its price', async () => {
    await cartWith(name);
    expect(await cart.names()).toEqual([name]);
    expect(await cart.quantity()).toBe('1');
    expect(await cart.total()).toBe(`$ ${price}`);
  });

  it('multiplies the price by the quantity', async () => {
    await cartWith(name, 3);
    expect(await cart.quantity()).toBe('3');
    expect(cents(await cart.total())).toBe(3 * 2999);
  });

  it('updates the total when the quantity changes', async () => {
    await cartWith(name);
    await cart.increase();
    expect(await cart.quantity()).toBe('2');
    expect(cents(await cart.total())).toBe(2 * 2999);
  });

  it('is empty after removing the only product', async () => {
    await cartWith(name);
    await cart.removeItem();
    await cart.waitUntilEmpty();
    expect(await cart.names()).toEqual([]);
  });
});
