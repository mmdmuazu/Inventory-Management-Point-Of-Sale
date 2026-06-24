import { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { TransactionProvider } from "./context/TransactionContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ProductProvider } from "./context/ProductContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ContactProvider } from "./context/ContactContext";
import Layout from "./components/Layout";
import Loader from "./components/Loader";

// lazily load heavy pages to split the bundle
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Transactions = lazy(() => import("./pages/Transactions"));
const Settings = lazy(() => import("./pages/Settings"));
const Profile = lazy(() => import("./pages/Profile"));
const ProfileEdit = lazy(() => import("./pages/ProfileEdit"));
const Products = lazy(() => import("./pages/Products"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const Contacts = lazy(() => import("./pages/Contacts"));
const PricingCalculator = lazy(() => import("./pages/PricingCalculator"));

// Lazy load settings subpages
const GeneralSettings = lazy(() => import("./pages/settings/General"));
const NotificationsSettings = lazy(() =>
  import("./pages/settings/Notifications"),
);
const PrivacySecuritySettings = lazy(() =>
  import("./pages/settings/PrivacySecurity"),
);
const TeamSettings = lazy(() => import("./pages/settings/Team"));

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return <Loader />;
  }

  return isAuthenticated ? children : null;
};

function AppContent() {
  return (
    <Router>
      <Suspense
        fallback={
          <div className="p-8 ">
            <Loader />
          </div>
        }
      >
        <Routes>
          {/* Authentication routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected routes with layout */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/transactions" element={<Transactions />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route
                      path="/tools/pricing"
                      element={<PricingCalculator />}
                    />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/profile/edit" element={<ProfileEdit />} />
                    <Route
                      path="/profile/general"
                      element={<GeneralSettings />}
                    />
                    <Route
                      path="/profile/notifications"
                      element={<NotificationsSettings />}
                    />
                    <Route
                      path="/profile/privacy"
                      element={<PrivacySecuritySettings />}
                    />
                    <Route path="/profile/team" element={<TeamSettings />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <TransactionProvider>
            <ContactProvider>
              <AppContent />
            </ContactProvider>
          </TransactionProvider>
        </ProductProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
