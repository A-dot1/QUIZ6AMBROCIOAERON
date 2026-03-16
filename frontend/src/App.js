import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { Provider } from 'react-redux';
import { useSelector, useDispatch } from 'react-redux';
import store from './store';
import './App.css';
import SignIn from './screens/SignIn';
import SignUp from './screens/SignUp';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import ApplySeller from './screens/ApplySeller';
import SellerDashboard from './screens/SellerDashboard';
import UserProfile from './screens/UserProfile';
import UserScreen from './screens/UserScreen';
import ProtectedRoute from './components/ProtectedRoute';
import Chatbot from './components/Chatbot';
import { logout } from './actions/userActions';

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.userLogin);
  const location = useLocation();

  const getLinkClass = (path) => {
    if (location.pathname === path) {
      return 'nav-link nav-link-active';
    }
    return 'nav-link';
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/signin');
  };

  return (
    <header className="app-header fade-in-up">
      <div className="nav-shell">
        <div className="brand-block">
          <p className="brand-eyebrow">Appliance Repair Marketplace</p>
          <Link to="/" className="brand-link">ServiceHub</Link>
        </div>
        <nav className="nav-links">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          {userInfo ? <Link to="/profile" className={getLinkClass('/profile')}>Profile</Link> : <Link to="/signin" className={getLinkClass('/signin')}>Sign In</Link>}
          {!userInfo && <Link to="/register" className={getLinkClass('/register')}>Register</Link>}
          {userInfo && <Link to="/apply" className={getLinkClass('/apply')}>Apply Seller</Link>}
          {userInfo?.role === 'seller' && <Link to="/seller/dashboard" className={getLinkClass('/seller/dashboard')}>Seller Dashboard</Link>}
          {userInfo?.role === 'admin' && <Link to="/admin/users" className={getLinkClass('/admin/users')}>Admin</Link>}
          {userInfo && <button type="button" className="nav-link nav-link-button" onClick={handleLogout}>Logout</button>}
        </nav>
      </div>
    </header>
  );
};

const App = () => (
  <Provider store={store}>
    <Router>
      <div className="app-shell">
        <Header />
        <main className="main-shell fade-in-up">
          <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/register" element={<SignUp />} />
            <Route path="/services/:id" element={<DetailScreen />} />
            <Route
              path="/apply"
              element={(
                <ProtectedRoute>
                  <ApplySeller />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/seller/dashboard"
              element={(
                <ProtectedRoute requiredRole="seller">
                  <SellerDashboard />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/admin/users"
              element={(
                <ProtectedRoute requiredRole="admin">
                  <UserScreen />
                </ProtectedRoute>
              )}
            />
            <Route
              path="/profile"
              element={(
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              )}
            />
            <Route path="/" element={<HomeScreen />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
      <Chatbot />
    </Router>
  </Provider>
);

export default App;
