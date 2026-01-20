import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import RoleSelection from './pages/RoleSelection';
import Dashboard from './pages/Dashboard';
import VerificationPanel from './pages/VerificationPanel';
import Analytics from './pages/Analytics';
import BlockchainPage from './pages/Blockchain';
import SubmitData from './components/SubmitData';
import MyProjects from './components/MyProjects';
import Status from './components/Status';
import ProjectsOverview from './components/ProjectsOverview';
import VerificationRequests from './components/VerificationRequests';
import Reports from './components/Reports';
import AllProjects from './components/AllProjects';
import ProjectList from './components/ProjectList';
import AdminDashboard from './components/AdminDashboard';
import CredentialForm from "./pages/CredentialForm";
import RegisterNGO from './pages/RegisterNGO';
import RegisterFieldStaff from './pages/RegisterFieldStaff';
import RegisteredNGOs from './pages/RegisteredNGOs';
import { NGOProvider } from './context/NGOContext';


// Placeholder components for other routes
const Unauthorized = () => (
  <div className="min-h-screen flex items-center justify-center bg-government-light">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-government-dark mb-4">403</h1>
      <p className="text-secondary-600 mb-4">Unauthorized Access</p>
      <p className="text-sm text-secondary-500">You don't have permission to access this page.</p>
    </div>
  </div>
);

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <RoleSelection />}
      />
      <Route
          path="/auth/:roleId"
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <CredentialForm />}
      />
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/verification-panel" 
        element={
          <PrivateRoute requiredRole="nccr-admin">
            <VerificationPanel />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/analytics" 
        element={
          <PrivateRoute>
            <Analytics />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/blockchain" 
        element={
          <PrivateRoute requiredRole="nccr-admin">
            <BlockchainPage />
          </PrivateRoute>
        } 
      />
      {/* Field Worker Routes */}
      <Route 
        path="/submit-data" 
        element={
          <PrivateRoute requiredRole="field-worker">
            <SubmitData />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/my-projects" 
        element={
          <PrivateRoute requiredRole="field-worker">
            <MyProjects />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/status" 
        element={
          <PrivateRoute requiredRole="field-worker">
            <Status />
          </PrivateRoute>
        } 
      />

      {/* NGO Routes */}
      <Route 
        path="/projects" 
        element={
          <PrivateRoute requiredRole="ngo">
            <ProjectsOverview />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/verification" 
        element={
          <PrivateRoute requiredRole="ngo">
            <VerificationRequests />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/reports" 
        element={
          <PrivateRoute requiredRole="ngo">
            <Reports />
          </PrivateRoute>
        } 
      />
      <Route 
        path="/project-list" 
        element={
          <PrivateRoute requiredRole="ngo">
            <ProjectList />
          </PrivateRoute>
        } 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin-dashboard" 
        element={
          <PrivateRoute requiredRole="nccr-admin">
            <AdminDashboard />
          </PrivateRoute>
        } 
      />

      {/* NCCR Admin Routes */}
      <Route 
        path="/all-projects" 
        element={
          <PrivateRoute requiredRole="nccr-admin">
            <AllProjects />
          </PrivateRoute>
        } 
      />
        <Route
            path="/register-ngo"
            element={
                <PrivateRoute requiredRole="nccr-admin">
                    <RegisterNGO />
                </PrivateRoute>
            }
        />
        <Route
            path="/register-field-staff"
            element={
                <PrivateRoute requiredRole="ngo">
                    <RegisterFieldStaff />
                </PrivateRoute>
            }
        />
        <Route
            path="/registered-ngos"
            element={
                <PrivateRoute>
                    <RegisteredNGOs />
                </PrivateRoute>
            }
        />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
    <NGOProvider>
      <Router>
        <div className="App">
          <AppRoutes />
        </div>
      </Router>
    </NGOProvider>
    </AuthProvider>
  );
}

export default App;
