import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { X } from 'lucide-react';
import './App.css';

// Toast component
const Toast = ({ message, type, onClose }) => {
  const bgColor = {
    success: 'bg-green-100 border-green-400 text-green-700',
    error: 'bg-red-100 border-red-400 text-red-700',
    warning: 'bg-yellow-100 border-yellow-400 text-yellow-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700'
  }[type] || 'bg-gray-100 border-gray-400 text-gray-700';

  return (
    <div className={`${bgColor} border-l-4 p-4 mb-2 rounded shadow-md flex justify-between items-center animate-fade-in`}>
      <p className="text-sm">{message}</p>
      <button 
        onClick={onClose}
        className="ml-4 text-gray-500 hover:text-gray-700 focus:outline-none"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

// Toast container component
const ToastContainer = ({ toasts, onClose }) => (
  <div className="fixed top-4 right-4 z-50 w-full max-w-xs space-y-2">
    {toasts.map((toast) => (
      <Toast
        key={toast.id}
        message={toast.message}
        type={toast.type}
        onClose={() => onClose(toast.id)}
      />
    ))}
  </div>
);

function App() {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-remove toast after 5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Add global error handler
  useEffect(() => {
    const handleGlobalError = (error) => {
      console.error('Global error caught:', error);
      addToast('An unexpected error occurred', 'error');
    };

    window.addEventListener('error', handleGlobalError);
    return () => window.removeEventListener('error', handleGlobalError);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <AuthProvider>
          <TaskProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login addToast={addToast} />} />
              <Route path="/register" element={<Register addToast={addToast} />} />
              <Route path="/" element={<Home addToast={addToast} />} />

              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Dashboard addToast={addToast} />
                    </Layout>
                  </ProtectedRoute>
                }
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            {/* Toast Container */}
            <ToastContainer toasts={toasts} onClose={removeToast} />
          </TaskProvider>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
