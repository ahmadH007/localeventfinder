// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage         from './pages/HomePage';
import EventDetailPage  from './pages/EventDetailPage';
import CreateEventPage  from './pages/CreateEventPage';
import EditEventPage    from './pages/EditEventPage';
import LoginPage        from './pages/LoginPage';
import RegisterPage     from './pages/RegisterPage';
import ProfilePage      from './pages/ProfilePage';

const App = () => (
  <AuthProvider>
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Public routes */}
          <Route path="/"                element={<HomePage />} />
          <Route path="/events/:id"      element={<EventDetailPage />} />
          <Route path="/login"           element={<LoginPage />} />
          <Route path="/register"        element={<RegisterPage />} />

          {/* Protected routes — must be logged in */}
          <Route
            path="/events/new"
            element={<ProtectedRoute><CreateEventPage /></ProtectedRoute>}
          />
          <Route
            path="/events/:id/edit"
            element={<ProtectedRoute><EditEventPage /></ProtectedRoute>}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
          />

          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <div className="text-center py-24">
                <p className="text-6xl mb-4">🤷</p>
                <h2 className="text-2xl font-bold text-gray-700">Page Not Found</h2>
                <a href="/" className="text-blue-600 mt-4 inline-block hover:underline">Go back home</a>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-400 mt-auto">
        © {new Date().getFullYear()} LocalEvents Finder — Built with React, Express &amp; PostgreSQL
      </footer>
    </div>
  </AuthProvider>
);

export default App;
