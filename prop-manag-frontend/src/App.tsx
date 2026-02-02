import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard'; // Will create this next

function AppContent() {
  const { isAuthenticated, login } = useAuth();

  return isAuthenticated ? <Dashboard /> : <LoginScreen onLoginSuccess={login} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
