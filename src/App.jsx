import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Healthcare from './pages/Healthcare';
import Medicines from './pages/Medicines';
import Emergency from './pages/Emergency';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import { AuthProvider, ProtectedRoute } from './context/AuthContext';
import Navbar from './components/Navbar';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { LocationProvider } from './context/LocationContext';

const Orders = () => <div className="container" style={{ paddingTop: '100px' }}><h1>My Orders</h1></div>;

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <CartProvider>
            <LocationProvider>
              <Navbar />
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/healthcare" element={<Healthcare />} />
                <Route path="/medicines" element={<Medicines />} />
                <Route path="/emergency" element={<Emergency />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </LocationProvider>
          </CartProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  )
}

export default App
