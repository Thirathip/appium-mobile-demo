# Bugs found

Found on version 2.3.0 (27) of the app, on an Android emulator. Each bug has a test that asserts
the correct behaviour and reports when the bug is fixed.

My Demo App is a practice app, and its source is public. I read it to find likely causes, then
confirmed every bug by using the app. **Planted** means a comment in the source says the bug is
there on purpose.

| ID     | Where             | Severity | Summary                                          | Planted  |
| ------ | ----------------- | -------- | ------------------------------------------------ | -------- |
| BUG-01 | Product list      | Critical | Opening most products crashes the app            | In part  |
| BUG-02 | Login             | High     | Any username and password are accepted           | Not said |
| BUG-03 | Checkout, payment | High     | A one-digit, expired card is accepted            | Not said |
| BUG-04 | Checkout complete | High     | Ordered products stay in the cart                | Not said |
| BUG-05 | Product           | High     | Adding one Bolt T-Shirt puts ten in the cart     | Yes      |
| BUG-06 | Cart              | Medium   | Removing a product freezes the app for 5 seconds | Yes      |

## BUG-01 Opening most products crashes the app

1. Open the app. 2. Scroll to _Sauce Labs Bike Light_, the seventh product. 3. Tap its picture.

**Expected:** the product opens.
**Actual:** the app crashes with `ArrayIndexOutOfBoundsException: length=6; index=6`.

**Likely cause:** `ProductCatalogFragment.setAdapter()` looks up each product in a fixed list of
six values, but the catalog has 24 products. Everything from the seventh place on is out of range.
I opened every product in turn: 19 of the 24 crash the app.
The second place crashes too (`NullPointerException`); that one is the planted part.

The crash follows the **place in the list, not the product**. Sorted by price, Bike Light moves up
to second place and still crashes, while Bolt T-Shirt moves from eighth to third and opens. A test
that always opens the first product never sees it.

**Suggested fix:** remove the lookup, or build it from the product list.

## BUG-02 Any username and password are accepted

1. Add a product and go to checkout. 2. Sign in as `nobody@example.com` with the password `wrong`.

**Expected:** an error. **Actual:** the shipping address opens. Only an empty field or the locked
user is refused.

## BUG-03 A one-digit, expired card is accepted

1. Go to payment. 2. Enter card number `1`, expiry `01/20`, security code `1`.
2. Choose **Review Order**.

**Expected:** the fields are marked "Value looks invalid."
**Actual:** the order review opens and the order can be placed. The form only checks for empty fields.

## BUG-04 Ordered products stay in the cart

1. Place an order. 2. On **Checkout Complete**, tap the cart instead of **Continue Shopping**.

**Expected:** the cart is empty. **Actual:** the ordered product is still there and can be ordered again.

**Likely cause:** the cart is cleared by the **Continue Shopping** button, not by placing the order.

## BUG-05 Adding one Bolt T-Shirt puts ten in the cart

1. Sort by **Price - Ascending**. 2. Open _Sauce Labs Bolt T-Shirt_ and add one.

**Expected:** quantity 1, `$ 15.99`. **Actual:** quantity 10, `$ 159.90`.

BUG-01 hides this one: in the default order the same product crashes before it can be added.

## BUG-06 Removing a product freezes the app

1. Add a product and open the cart. 2. Choose **Remove Item**.

**Expected:** the product goes at once. **Actual:** the app does not respond for 5 seconds.
