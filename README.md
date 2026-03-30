# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Flow (Application Behavior)

### 1. Entry / Routing
- `/` renders `Splash`.
- `/login` renders `Login`, where successful login navigates to `/dashboard`.
- `/dashboard` renders `Dashboard`.
- Additional pages: `/transaction-reports`, `/language-update`, `/qr-details`, `/help-support`, `/ticket-details`.

### 2. Dashboard initial load
- `Dashboard` opens with a modal forcing VPA selection (`showModal` true).
- User picks VPA from the radio list (`vpaList`).
- `selectedVpa` state tracks choice.

### 3. Proceed logic
- On `Proceed`, validate selection then close modal and set loading.
- Simulate API call using `setTimeout` (400ms).
- Fill `activeVpa` and `stats` from `mockStats`.
- Clear loading, display dashboard cards.

### 4. Profile and logout
- User badge toggles profile menu (`showProfileMenu`).
- `View Profile` opens `ProfileDetails` modal.
- `Logout` uses `useNavigate` to redirect to `/login`.

### 5. UI details
- Sidebar nav uses `NavLink` and active item styling.
- The main page shows total transactions and amount from selected VPA.
- Modal can be cancelled (close modal, preserves any selected VPA).

## Component docs / comment coverage
This project now includes inline comments in all major components, with top-level purpose annotations. Key components:

- `src/main.jsx`: React entry point rendering `<App />`.
- `src/App.jsx`: Route definitions and page mapping.
- `src/pages/Splash.jsx`: splash screen timer redirect to login.
- `src/pages/Login.jsx`: login form, password toggle, navigation to dashboard.
- `src/pages/ChangePassword.jsx`: password reset form with validation and redirect to verification flow.
- `src/dashboard/Dashboard.jsx`: VPA selection modal, stats display, profile menu, logout.
- `src/transactionReportsComponents/TransactionReports.jsx`: transaction filtering, pagination, profile and dashboard nav.
- `src/qrComponents/QRDetails.jsx`: static/dynamic QR generation, countdown timer, profile actions.
- `src/languageUpdateComponents/LanguageUpdate.jsx`: language selection form, success flow, profile actions.
- `src/helpSupportComponents/HelpSupport.jsx`: ticket list and Raise Ticket modal.
- `src/helpSupportComponents/TicketDetails.jsx`: support ticket conversation details and reply.
- `src/helpSupportComponents/RaiseTicketModal.jsx`: raise ticket form modal.
- `src/profileDetailsComponents/ProfileDetails.jsx`: profile details modal.
- `src/sidebarComponents/Sidebar.jsx`: sidebar nav links.

> Tip: Keep this section in sync when adding new screens to the app.
