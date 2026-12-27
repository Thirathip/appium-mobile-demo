import type { address, card } from '../data.ts';
import { Screen } from './Screen.ts';

type Text<T> = { [K in keyof T]: string };

class ShippingScreen extends Screen {
  protected readonly anchor = 'enterShippingAddressTV';

  async submit(to: Text<typeof address>): Promise<void> {
    await this.fill('fullNameET', to.fullName);
    await this.fill('address1ET', to.street);
    await this.fill('cityET', to.city);
    await this.fill('zipET', to.zip);
    await this.fill('countryET', to.country);
    await this.submitEmpty();
  }

  async submitEmpty(): Promise<void> {
    await this.tap('paymentBtn');
  }

  async error(field: 'fullName' | 'address1' | 'city' | 'zip' | 'country') {
    return this.reveal(`${field}ErrorTV`);
  }
}

class PaymentScreen extends Screen {
  protected readonly anchor = 'enterPaymentMethodTV';

  async submit(using: Text<typeof card>): Promise<void> {
    await this.fill('nameET', using.name);
    await this.fill('cardNumberET', using.number);
    await this.fill('expirationDateET', using.expires);
    await this.fill('securityCodeET', using.code);
    await this.tap('paymentBtn');
  }

  async hasCardError(): Promise<boolean> {
    return this.id('cardNumberErrorTV').isDisplayed();
  }
}

class ReviewScreen extends Screen {
  protected readonly anchor = 'totalAmountTV';

  async total(): Promise<string> {
    return this.id('totalAmountTV').getText();
  }

  async deliveryFee(): Promise<string> {
    return (await this.reveal('amountTV')).getText();
  }

  async recipient(): Promise<string> {
    return (await this.reveal('fullNameTV')).getText();
  }

  async placeOrder(): Promise<void> {
    await this.id('paymentBtn').click();
  }
}

class CompleteScreen extends Screen {
  protected readonly anchor = 'completeTV';

  async message(): Promise<string> {
    return this.id('thankYouTV').getText();
  }

  async continueShopping(): Promise<void> {
    await this.tap('shoopingBt'); // spelled this way in the app
  }
}

export const shipping = new ShippingScreen();
export const payment = new PaymentScreen();
export const review = new ReviewScreen();
export const complete = new CompleteScreen();
