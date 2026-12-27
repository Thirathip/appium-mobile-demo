import { address, cents, products } from '../src/data.ts';
import { toReview, toShipping } from '../src/flows.ts';
import { cart } from '../src/screens/CartScreen.ts';
import { catalog } from '../src/screens/CatalogScreen.ts';
import { complete, review, shipping } from '../src/screens/CheckoutScreens.ts';

describe('Checkout', () => {
  it('orders a product and empties the cart', async () => {
    await toReview(products.backpack.name);
    // Read the total first: it stays on screen while the rest scrolls.
    const total = cents(await review.total());
    expect(await review.recipient()).toBe(address.fullName);
    expect(total).toBe(2999 + cents(await review.deliveryFee()));

    await review.placeOrder();
    await complete.waitUntilOpen();
    expect(await complete.message()).toBe('Thank you for your order');

    await complete.continueShopping();
    await catalog.waitUntilOpen();
    await catalog.openCart();
    await cart.waitUntilEmpty();
  });

  it('names every required address field', async () => {
    await toShipping(products.backpack.name);
    await shipping.submitEmpty();
    for (const field of ['fullName', 'address1', 'city', 'zip', 'country'] as const) {
      await expect(await shipping.error(field)).toHaveText(/^Please provide your/);
    }
  });
});
