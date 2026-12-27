import { address, card, users } from './data.ts';
import { cart } from './screens/CartScreen.ts';
import { catalog } from './screens/CatalogScreen.ts';
import { payment, review, shipping } from './screens/CheckoutScreens.ts';
import { login } from './screens/LoginScreen.ts';
import { product } from './screens/ProductScreen.ts';

export async function cartWith(name: string, quantity = 1): Promise<void> {
  await catalog.waitUntilOpen();
  await catalog.open(name);
  await product.waitUntilOpen();
  await product.addToCart(quantity);
  await catalog.openCart();
  await cart.waitUntilOpen();
}

export async function toLogin(name: string): Promise<void> {
  await cartWith(name);
  await cart.checkout();
  await login.waitUntilOpen();
}

export async function toShipping(name: string): Promise<void> {
  await toLogin(name);
  await login.signIn(users.valid);
  await shipping.waitUntilOpen();
}

export async function toPayment(name: string): Promise<void> {
  await toShipping(name);
  await shipping.submit(address);
  await payment.waitUntilOpen();
}

export async function toReview(name: string): Promise<void> {
  await toPayment(name);
  await payment.submit(card);
  await review.waitUntilOpen();
}
