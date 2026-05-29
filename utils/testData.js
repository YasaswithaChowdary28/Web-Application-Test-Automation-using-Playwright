const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce',
  },
  locked: {
    username: 'locked_out_user',
    password: 'secret_sauce',
  },
  invalid: {
    username: 'invalid_user',
    password: 'wrong_password',
  },
};

const shippingDetails = {
  valid: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '10001',
  },
  invalid: {
    firstName: '',
    lastName: '',
    postalCode: '',
  },
};

const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
  boltTShirt: 'Sauce Labs Bolt T-Shirt',
  fleeceJacket: 'Sauce Labs Fleece Jacket',
};

module.exports = { users, shippingDetails, products };
