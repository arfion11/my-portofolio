import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';

// Admin pages pull in Firebase; load them only when an admin route is opened.
const Login = lazy(() => import('./pages/admin/Login'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Messages = lazy(() => import('./pages/admin/Messages'));
const Certificates = lazy(() => import('./pages/admin/Certificates'));
const Journey = lazy(() => import('./pages/admin/Journey'));

// Old multi-page URLs now point at sections of the single page.
function ToSection({ id }) {
  return <Navigate to={`/#${id}`} replace />;
}

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Suspense fallback={<p className="p-8 text-graphite">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<ToSection id="about" />} />
          <Route path="/contact" element={<ToSection id="contact" />} />
          <Route path="/portfolio/*" element={<ToSection id="case-studies" />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/messages" element={<Messages />} />
          <Route path="/admin/certificates" element={<Certificates />} />
          <Route path="/admin/journey" element={<Journey />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}
