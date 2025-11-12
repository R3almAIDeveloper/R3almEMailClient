import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Skeleton } from './components/Skeleton';

const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Logs = lazy(() => import('./pages/Logs'));

function App() {
  const { user, loading } = useAuth();

  if (loading) return <Skeleton />;

  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        {user && <Header />}
        <Suspense fallback={<Skeleton />}>
          <Routes>
            <Route path="/" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            <Route path="/logs" element={user ? <Logs /> : <Navigate to="/login" />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;