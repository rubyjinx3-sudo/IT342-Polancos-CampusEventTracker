import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './shared/context/AuthContext';
import ProtectedRoute from './shared/components/ProtectedRoute';
import Navbar from './shared/components/Navbar';
import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';
import DashboardPage from './features/events/pages/DashboardPage';
import EventDetailPage from './features/events/pages/EventDetailPage';
import ProfilePage from './features/profile/pages/ProfilePage';
import OrganizerPage from './features/organizer/pages/OrganizerPage';
import './index.css';

function WithNav({ children }) {
  return (
    <>
      <Navbar />
      <div className="app-shell">
        {children}
      </div>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/dashboard"
            element={(
              <ProtectedRoute requiredRole="student">
                <WithNav><DashboardPage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route
            path="/dashboard/events"
            element={(
              <ProtectedRoute requiredRole="student">
                <WithNav><DashboardPage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route
            path="/dashboard/my-events"
            element={(
              <ProtectedRoute requiredRole="student">
                <WithNav><DashboardPage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route
            path="/dashboard/event/:eventId"
            element={(
              <ProtectedRoute>
                <WithNav><EventDetailPage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route
            path="/admin"
            element={(
              <ProtectedRoute requiredRole="admin">
                <WithNav><OrganizerPage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route path="/organizer" element={<Navigate to="/admin" replace />} />

          <Route
            path="/profile"
            element={(
              <ProtectedRoute>
                <WithNav><ProfilePage /></WithNav>
              </ProtectedRoute>
            )}
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
