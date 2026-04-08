import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateTicket from './pages/CreateTicket';
import TicketDetail from './pages/TicketDetail';
import authService from './services/authService';

const PrivateRoute = ({ children, roles }) => {
  const user = authService.getCurrentUser();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && roles.indexOf(user.role) === -1) {
    return <Navigate to="/" />;
  }

  return children;
};

// Home route dynamically redirects to Admin or User dashboard
const HomeRoute = () => {
  const user = authService.getCurrentUser();
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'ADMIN') return <AdminDashboard />;
  return <UserDashboard />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<HomeRoute />} />

        <Route path="/tickets/new" element={
          <PrivateRoute>
            <CreateTicket />
          </PrivateRoute>
        } />
        
        <Route path="/tickets/:id" element={
          <PrivateRoute>
            <TicketDetail />
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}
