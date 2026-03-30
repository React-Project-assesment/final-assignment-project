// App component: central router configuration for all public and authenticated pages.
//  - Defines app routes and their corresponding page components.
//  - Keep route paths and route components up-to-date when adding new features.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import ChangePassword from "./pages/ChangePassword";
import Dashboard from "./dashboard/Dashboard";
import TransactionReports from "./transactionReportsComponents/TransactionReports";
import VerificationCode from "./verificationCodeComponents/VerificationCode";
import PasswordChangedSuccess from "./verificationCodeComponents/PasswordChangedSuccess";
import LanguageUpdate from "./languageUpdateComponents/LanguageUpdate";
import QRDetails from "./qrComponents/QRDetails";
import HelpSupport from "./helpSupportComponents/HelpSupport";
import TicketDetails from "./helpSupportComponents/TicketDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* This component sets up routing for the application, defining navigation paths */}
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/verification-code" element={<VerificationCode />} />
        <Route path="/password-changed-success" element={<PasswordChangedSuccess />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transaction-reports" element={<TransactionReports />} />
        <Route path="/language-update" element={<LanguageUpdate />} />
        <Route path="/qr-details" element={<QRDetails />} />
        <Route path="/help-support" element={<HelpSupport />} />
        <Route path="/ticket-details" element={<TicketDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
