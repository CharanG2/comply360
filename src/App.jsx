import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Organization from './pages/Organization';
import Departments from './pages/Departments';
import Checklists from './pages/Checklists';
import Regulations from './pages/Regulations';
import Audits from './pages/Audits';
import Evidence from './pages/Evidence';
import Risks from './pages/Risks';
import CorrectiveActions from './pages/CorrectiveActions';
import Reports from './pages/Reports';
import { useApp } from './context/AppContext';

function ProtectedRoute({ children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/organization" element={<Organization />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/checklists" element={<Checklists />} />
        <Route path="/regulations" element={<Regulations />} />
        <Route path="/audits" element={<Audits />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/risks" element={<Risks />} />
        <Route path="/actions" element={<CorrectiveActions />} />
        <Route path="/reports" element={<Reports />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}