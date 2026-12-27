import assert from 'node:assert/strict';
import { appCrash } from '../src/app.ts';
import { card, products } from '../src/data.ts';
import { cartWith, toLogin, toPayment, toReview } from '../src/flows.ts';
import { knownBug } from '../src/knownBug.ts';
import { cart } from '../src/screens/CartScreen.ts';
import { catalog } from '../src/screens/CatalogScreen.ts';
import { complete, payment, review, shipping } from '../src/screens/CheckoutScreens.ts';
import { login } from '../src/screens/LoginScreen.ts';
import { product } from '../src/screens/ProductScreen.ts';

// Each test asserts the correct behaviour. See docs/BUGS.md.
describe('Known bugs', () => {
  it('BUG-01 a product further down the list opens', async () => {
    await catalog.waitUntilOpen();
    await appCrash(); // forget anything logged before this test
    await catalog.open(products.bikeLight.name);

    let crash: string | undefined;
    await driver.waitUntil(
      async () => (crash = await appCrash()) !== undefined || (await product.isOpen()),
      { timeoutMsg: 'The product did not open and the app did not crash' },
    );
    await knownBug('BUG-01', async () => assert.equal(crash, undefined));
  });

  it('BUG-02 a wrong password is refused', async () => {
    await toLogin(products.backpack.name);
    await login.signIn({ name: 'nobody@example.com', password: 'wrong' });

    await driver.waitUntil(
      async () => (await shipping.isOpen()) || (await login.passwordError().isDisplayed()),
      { timeoutMsg: 'Login neither continued nor showed an error' },
    );
    const signedIn = await shipping.isOpen();
    await knownBug('BUG-02', async () => assert.equal(signedIn, false));
  });

  it('BUG-03 an impossible card is refused', async () => {
    await toPayment(products.backpack.name);
    await payment.submit({ ...card, number: '1', expires: '0120', code: '1' });

    await driver.waitUntil(async () => (await review.isOpen()) || (await payment.hasCardError()), {
      timeoutMsg: 'Payment neither continued nor showed an error',
    });
    const accepted = await review.isOpen();
    await knownBug('BUG-03', async () => assert.equal(accepted, false));
  });

  it('BUG-04 the cart is empty after an order', async () => {
    await toReview(products.backpack.name);
    await review.placeOrder();
    await complete.waitUntilOpen();

    await catalog.openCart();
    await driver.waitUntil(async () => (await cart.isOpen()) || (await cart.isEmpty()), {
      timeoutMsg: 'The cart did not open',
    });
    const names = await cart.names();
    await knownBug('BUG-04', async () => assert.deepEqual(names, []));
  });

  it('BUG-05 one Bolt T-Shirt adds one to the cart', async () => {
    await catalog.waitUntilOpen();
    await catalog.sortBy('price ascending'); // in name order this product crashes (BUG-01)
    await cartWith(products.boltShirt.name);
    assert.deepEqual(await cart.names(), [products.boltShirt.name]);

    const quantity = await cart.quantity();
    await knownBug('BUG-05', async () => assert.equal(quantity, '1'));
  });

  it('BUG-06 removing a product does not freeze the app', async () => {
    await cartWith(products.backpack.name);
    const start = Date.now();
    await cart.removeItem();
    await cart.waitUntilEmpty();
    const seconds = (Date.now() - start) / 1000;
    await knownBug('BUG-06', async () => assert.ok(seconds < 3, `Took ${seconds} s`));
  });
});
