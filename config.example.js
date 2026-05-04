export const config = {
  formData: {
    '#firstName': 'John',
    '#lastName': 'Doe',
    '#email': 'john.doe@example.com',
    '#phone': '555-1234',
    'select[name="country"]': 'US',
    'input[name="agree"]': true,
  },
  
  selectors: {
    submitButton: 'button[type="submit"]',
    confirmButton: '#confirmBtn',
    startTransactionButton: '.start-transaction',
  },
  
  urls: {
    dashboard: 'https://example.com/dashboard',
    transactions: 'https://example.com/transactions',
    newTransaction: 'https://example.com/transactions/new',
  }
};
