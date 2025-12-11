export const APP_CONSTANTS = {
  MONTH_LABELS: [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ],
  AVAILABLE_YEARS: [2025, 2024, 2023, 2022, 2021],
  API_STATES: {
    INIT: 'INIT',
    PENDING: 'PENDING',
    DONE: 'DONE',
    FAIL: 'FAIL'
  },
  DEFAULT_YEAR: 2025,
  DEFAULT_MONTH: "ALL",
  TRANSACTIONS_PER_PAGE: 5,
};

// Simple object defining transaction field names for reuse in PropTypes.
export const TRANSACTION_FIELD_NAMES = { 
    customerId: 'customerId',
    name: 'name',
    transactionId: 'transactionId',
    amount: 'amount',
    date: 'date',
};