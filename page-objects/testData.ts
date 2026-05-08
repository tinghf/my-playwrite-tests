import { RegistrationData } from './RegisterPage';
import { PayeeData } from './BillPayPage';

export const validUser = {
  username: 'john',
  password: 'demo',
};

export const invalidUser = {
  username: 'invaliduser',
  password: 'wrongpassword',
};

export function makeRegistrationData(): RegistrationData {
  const ts = Date.now();
  return {
    firstName: 'Test',
    lastName: 'User',
    address: '123 Test St',
    city: 'Testville',
    state: 'CA',
    zipCode: '12345',
    phone: '555-123-4567',
    ssn: '123-45-6789',
    username: `testuser_${ts}`,
    password: 'Password123',
  };
}

export const transferAmount = '100.00';

export const payeeData: PayeeData = {
  name: 'Electric Company',
  address: '456 Power Dr',
  city: 'Energyville',
  state: 'NY',
  zipCode: '54321',
  phone: '555-987-6543',
  account: '12345',
  amount: '75.00',
};
