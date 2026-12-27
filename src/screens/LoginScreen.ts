import { Screen } from './Screen.ts';

class LoginScreen extends Screen {
  protected readonly anchor = 'loginBtn';

  async signIn(user: { name: string; password: string }): Promise<void> {
    if (user.name) await this.fill('nameET', user.name);
    if (user.password) await this.fill('passwordET', user.password);
    await this.tap('loginBtn');
  }

  nameError() {
    return this.id('nameErrorTV');
  }

  passwordError() {
    return this.id('passwordErrorTV');
  }
}

export const login = new LoginScreen();
