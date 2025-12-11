# Rewards Program App

A React application to calculate customer reward points based on transaction history.

## Setup Instructions

1.  **Clone the repository**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the application:**
    ```bash
    npm run dev
    ```
4.  **Run Unit Tests:**
    ```bash
    npm test
    ```

## Project Overview

- **Framework:** React + Vite
- **Styling:** Styled Components
- **Logging:** Pino
- **Data:** Local JSON Mock (simulated Async API)

## Features

- **Customer Selection:** Dropdown to view specific customer data.
- **Reward Calculation:**
  - 2 points for every dollar spent over $100.
  - 1 point for every dollar spent between $50 and $100.
- **Filtering:** Filter by Year and Month.
- **Summary:** View monthly and total reward points.
- **Drill-down:** View detailed transaction history per month.

## API Simulation
Data is fetched from `public/data/transactions.json` with a simulated delay and logging via `src/api/mockApi.js`.

## Component Details

### `App.jsx`
- **Role:** Main container. Handles API fetching, manages all global state (customer ID, filters), and implements the core filtering logic (`viewData` memo).
- **Key Logic:** Data filtering is optimized using `useMemo` to prevent unnecessary recalculations on re-renders.

### `UserDropdown.jsx`
- **Role:** Allows customer selection.
- **Key Logic:** Extracts a unique list of customers from the full transaction dataset before rendering the dropdown.

### `DateFilter.jsx`
- **Role:** Provides dropdowns for selecting the year and month to filter the transactions.
- **Key Logic:** Uses constants for year ranges and month labels.

### `PointsCard.jsx`
- **Role:** Displays the rewards summary (Total Points and Points per Month).
- **Key Logic:** Uses `useMemo` to efficiently group transactions by month and calculate points based on `pointLogic.js`.

### `HistoryTable.jsx`
- **Role:** Displays the transaction records for the selected filtered view.
- **Key Logic:** Implements local state for pagination using the `TRANSACTIONS_PER_PAGE` constant and utilizes the dedicated `PaginationControls` component.

### `PaginationControls.jsx`
- **Role:** Dedicated component to render and manage page navigation buttons and status.

## Working Screenshots of the Application
![App Screenshot](assets/images/dashboard-screenshot.png)
![App No Transaction Screenshot](assets/images/no-transaction-screenshot.png)
![Month Dropdown Screenshot](assets/images/month-dropdown-screenshot.png)
![Year Dropdown Screenshot](assets/images/year-dropdown-screenshot.png)
![Customer Dropdown Screenshot](assets/images/customer-dropdown-screenshot.png)

## Success Screenshots of the Test Cases
![Test Screenshot](assets/images/test-screenshot.png)
