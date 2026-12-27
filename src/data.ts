export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
  boltShirt: { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
} as const;

export const users = {
  valid: { name: 'bod@example.com', password: '10203040' },
  locked: { name: 'alice@example.com', password: '10203040' },
} as const;

export const address = {
  fullName: 'Ann Lee',
  street: '1 Test Road',
  city: 'Bangkok',
  zip: '10110',
  country: 'Thailand',
} as const;

/** A public test number, not a real card. */
export const card = {
  name: 'Ann Lee',
  number: '4111111111111111',
  expires: '1230',
  code: '123',
} as const;

/** `$ 29.99` -> 2999. Cents avoid rounding errors when prices are added. */
export function cents(text: string): number {
  const match = /^\$ ?(\d+)\.(\d{2})$/.exec(text.trim());
  if (!match) throw new Error(`Not a price: "${text}"`);
  return Number(match[1]) * 100 + Number(match[2]);
}
