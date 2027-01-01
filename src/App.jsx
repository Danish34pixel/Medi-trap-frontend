import React from "react";
import Nav from "./componenets/Nav";
import Dashboard from "./componenets/Dashboard";
import RoleSelector from "./componenets/Role";
import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./componenets/Routes/Login";
import Signup from "./componenets/Routes/Signup";
import CompanyResult from "./componenets/Routes/CompanyResult";
import CompanyProducts from "./componenets/Routes/CompanyProducts";
import MedicineRes from "./componenets/MedicineRes";
import Profile from "./componenets/Profile";
import AdminPanel from "./componenets/AdminPanel";
import AdminCreateStockist from "./componenets/Stockist/AdminCreateStockist";
import AdminCreateCompany from "./componenets/AdminCreateCompany";
import AdminCreateMedicine from "./componenets/AdminCreateMedicine";
import AdminBulkMedicineImport from "./componenets/AdminBulkMedicineImport";
import PurchaserDetails from "./componenets/PurchaserDetails";
import StaffList from "./componenets/staff/StaffList";
import StaffCreate from "./componenets/staff/StaffCreate";
import StaffDetails from "./componenets/staff/StaffDetails";
import StaffLogin from "./componenets/staff/StaffLogin";
import StaffVerification from "./componenets/staff/StaffVerification";
import Demand from "./componenets/Demand";
import StockistLogin from "./componenets/Stockist/StockistLogin";
import Stockistoutcode from "./componenets/Stockist/Stockistoutcode";
import StockistCardView from "./componenets/Stockist/StockistCardView";
import Verification from "./componenets/Stockist/Verification";
import ApproveFromEmail from "./componenets/Stockist/ApproveFromEmail";
import ForgotPassword from "./componenets/Routes/ForgotPassword";
import ResetPassword from "./componenets/Routes/ResetPassword";
import PurchaserSignup from "./componenets/purchaser/PurchaserSignup";
import AdminPage from "./componenets/Routes/AdminPage";
import MedicalMiddle from "./componenets/Routes/medicalmiddle";
import UserAdmin from "./componenets/Routes/UserAdmin";
import PrivacyPolicy from "./componenets/Routes/PrivacyPolicy";
import PurchaserLogin from "./componenets/purchaser/PurchaserLogin";
import PurchserVerfifcation from "./componenets/purchaser/PurchserVerfifcation";
import PublicRoute from "./componenets/Routes/PublicRoute";
import PaymentPending from "./componenets/Routes/PaymentPending";
import SubscriptionPlans from "./componenets/Routes/SubscriptionPlans";
import AdsManagement from "./componenets/AdsManagement";
import AdModal from "./componenets/AdModal";
import AnnouncementModal from "./componenets/AnnouncementModal";
import AnnouncementsManagement from "./componenets/AnnouncementsManagement";
import AnnouncementButton from "./componenets/AnnouncementButton";
import DemandNotificationButton from "./componenets/DemandNotificationButton";
import AnnouncementCenter from "./componenets/AnnouncementCenter";
import AdminPurchasers from "./componenets/Routes/AdminPurchasers";
import InstantDemand from "./componenets/InstantDemand";
import UrgentRequestOwner from "./componenets/urgentRequest/UrgentRequestOwner";
import UrgentRequestPurchaser from "./componenets/urgentRequest/UrgentRequestPurchaser";
import UrgentRequestChat from "./componenets/urgentRequest/UrgentRequestChat";
import { RequireAuth, RequireRole } from "./componenets/Routes/RouteGuards";

// Admin-only screens: every API they call is isAdmin-gated in Monster.
const admin = (el) => <RequireRole roles={["admin"]}>{el}</RequireRole>;
const authed = (el) => <RequireAuth>{el}</RequireAuth>;

const App = () => {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<RoleSelector />} />
        <Route path="/dashboard" element={authed(<Dashboard />)} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route path="/CompanyResult" element={<CompanyResult />} />
        <Route path="/company/:id/products" element={<CompanyProducts />} />
        <Route path="/MedicineRes" element={<MedicineRes />} />
        <Route path="/profile" element={authed(<Profile />)} />
        <Route path="/adminpanel" element={admin(<AdminPanel />)} />
        <Route path="/admin/ads" element={admin(<AdsManagement />)} />
        <Route
          path="/admin/announcements"
          element={admin(<AnnouncementsManagement />)}
        />
        <Route path="/announcement" element={authed(<AnnouncementCenter />)} />
        <Route path="/adminCreateStockist" element={<AdminCreateStockist />} />
        <Route path="/stockist-login" element={<StockistLogin />} />
        <Route path="/stockist-outcode" element={<Stockistoutcode />} />
        <Route path="/stockist-card" element={<StockistCardView />} />
        <Route path="/approve" element={<ApproveFromEmail />} />
        <Route path="/stockist/verification" element={<Verification />} />
        <Route path="/adminCreateCompany" element={admin(<AdminCreateCompany />)} />
        <Route path="/adminCreateMedicine" element={admin(<AdminCreateMedicine />)} />
        <Route
          path="/admin/bulk-medicine-import"
          element={admin(<AdminBulkMedicineImport />)}
        />
        <Route path="/adminCreateStaff" element={<StaffCreate />} />
        <Route path="/staff-login" element={<StaffLogin />} />
        <Route path="/staff-verification" element={<StaffVerification />} />
        <Route path="/staffs" element={authed(<StaffList />)} />
        <Route path="/staff/:id" element={authed(<StaffDetails />)} />
        {/* Redirect legacy or accidental /staff/create to the admin create form */}
        <Route
          path="/staff/create"
          element={<Navigate to="/adminCreateStaff" replace />}
        />
        <Route path="/purchaser-signup" element={<PurchaserSignup />} />
        <Route path="/purchaser/:id" element={<PurchaserDetails />} />
        <Route path="/demand" element={<Demand />} />
        <Route path="/admin/stockists" element={admin(<AdminPage />)} />
        <Route path="/admin/purchasers" element={admin(<AdminPurchasers />)} />
        <Route path="/instant-demand" element={authed(<InstantDemand />)} />
        <Route
          path="/MedicalOwner/urgent-request"
          element={authed(<UrgentRequestOwner />)}
        />
        <Route
          path="/purchaser/urgent-requests"
          element={
            <RequireRole roles={["purchaser"]}>
              <UrgentRequestPurchaser />
            </RequireRole>
          }
        />
        <Route
          path="/urgent-request-chat/:id"
          element={authed(<UrgentRequestChat />)}
        />
        <Route path="/medical-middle" element={<MedicalMiddle />} />
        <Route path="/user-admin" element={admin(<UserAdmin />)} />
        <Route path="/purchaserLogin" element={<PurchaserLogin />} />
        <Route path="/purchasermiddle" element={<PurchserVerfifcation />} />
        <Route path="/payment-pending" element={<PaymentPending />} />
        <Route path="/SubscriptionPlans" element={<SubscriptionPlans />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/privacy-policy/*" element={<PrivacyPolicy />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <AdModal />
      <AnnouncementModal />
      <AnnouncementButton />
      <DemandNotificationButton />
    </div>
  );
};

export default App;
