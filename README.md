# 📊 FINdash - Frontend Finance Dashboard

##  Overview
FINdash is a responsive, interactive frontend finance dashboard built to evaluate frontend development, UI/UX design, and state management skills. It allows users to track financial activity, view transaction histories, analyze spending patterns via charts, and dynamically switch between Admin and Viewer roles.

This project was built with a focus on **clean architecture, component reusability, and professional user experience**.

---

##  Key Features Implemented

* **Dynamic Dashboard:** Real-time calculation of Total Balance, Income, and Expenses based on transaction data.
* **Data Visualizations:** Utilizes Recharts for an interactive Category Pie Chart and a Balance Trend Line Chart.
* **Role-Based Access Control (RBAC):** Simulated frontend roles. 
  * **Admins** can Add, Edit, and Delete transactions. 
  * **Viewers** are restricted to read-only access.
* **Smart AI Insights:** Automatically calculates Month-over-Month (MoM) spending. Intelligently applies color coding (Green for decreased expenses, Red for increased expenses) and displays a 3-month rolling history.
* **Advanced Global Search & Filtering:** Filter transactions by date range, income/expense type, and category, alongside a global search bar in the navbar.
* **Persistent State:** Uses `localStorage` to persist transactions across browser refreshes, providing a realistic app feel.
* **Light/Dark Mode:** Full theme toggling implemented using Tailwind CSS transition utility classes.

---

##  Tech Stack & Dependencies

* **Framework:** React.js (via Vite for fast compilation)
* **Styling:** Tailwind CSS (For rapid, responsive, and maintainable styling)
* **Icons:** Lucide-React (Clean, consistent SVG icons)
* **Charts:** Recharts (Declarative, responsive React charting library)
* **State Management:** React Hooks (`useState`, `useEffect`)
* **Routing/View Handling:** Conditional rendering based on active tabs (Dashboard, Transactions, Analytics).

---

##  Architecture & Data Flow

### 1. State Management Approach
For this scope, I chose a **Top-Down Data Flow** using React's built-in `useState` and `useEffect` at the highest level (`App.jsx`), rather than introducing external libraries like Redux or Zustand. 
* **Why?** It keeps the application lightweight and avoids over-engineering. `App.jsx` acts as the "Single Source of Truth", managing the `transactions`, `role`, `theme`, and `filters` state, which are then passed down as props to presentation components (`SummaryCard`, `TransactionTable`, `ChartSection`).

### 2. Component Structure
The UI is broken down into modular, single-responsibility components:
* `App.jsx`: The main layout shell (Sidebar + Navbar) and state controller.
* `components/summaryCard.jsx`: Reusable stat cards.
* `components/chartSection.jsx`: Isolates the Recharts logic to keep the main app clean.
* `components/insights.jsx`: Contains the heavy business logic for date parsing, grouping, and Month-over-Month calculations.
* `components/transactionTable.jsx` & `transactionForm.jsx`: Handles the CRUD UI, with conditional rendering based on the `role` prop.

### 3. Data Persistence
On the initial load, the app checks `localStorage`. If empty, it injects **4 months of realistic mock data** to immediately demonstrate the dashboard's analytics capabilities. Any subsequent changes trigger a `useEffect` that saves the updated array back to `localStorage`.

---

##  "Why I Built It This Way" (Design Decisions)

1. **Tailwind over CSS/SCSS:** Tailwind allowed me to build a highly customized, pixel-perfect layout that matches standard SaaS dashboards much faster than writing custom CSS. It also made implementing the Light/Dark mode seamless by passing an `isDark` boolean to conditionally render Tailwind utility classes.
2. **Recharts over Chart.js:** Recharts is built specifically for React. It uses declarative components (`<LineChart>`, `<Pie>`) which perfectly fit into the React component lifecycle and automatically react to state changes without needing imperative canvas updates.
3. **UX Attention to Detail:**
   * **Empty States:** Handled gracefully. If you filter out all data, the charts and tables don't break; they show a contextual message.
   * **Expense Logic:** In the Insights tab, I specifically programmed the logic so that an *increase* in expenses shows up in Red, and a *decrease* in Green, mimicking real-world financial software.
   * **Form Validation:** Prevented the submission of empty transactions to ensure data integrity.

---