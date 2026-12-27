import { products, users } from '../src/data.ts';
import { toLogin } from '../src/flows.ts';
import { shipping } from '../src/screens/CheckoutScreens.ts';
import { login } from '../src/screens/LoginScreen.ts';

describe('Login', () => {
  it('continues to the shipping address', async () => {
    await toLogin(products.backpack.name);
    await login.signIn(users.valid);
    await shipping.waitUntilOpen();
  });

  it('asks for a username', async () => {
    await toLogin(products.backpack.name);
    await login.signIn({ name: '', password: users.valid.password });
    await expect(login.nameError()).toHaveText('Username is required');
  });

  it('asks for a password', async () => {
    await toLogin(products.backpack.name);
    await login.signIn({ name: users.valid.name, password: '' });
    await expect(login.passwordError()).toHaveText('Enter Password');
  });

  it('refuses a locked user', async () => {
    await toLogin(products.backpack.name);
    await login.signIn(users.locked);
    await expect(login.passwordError()).toHaveText('Sorry this user has been locked out.');
  });
});
