import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import PageLoader from './components/PageLoader';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ServicesPage from './pages/ServicesPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import DesignStudioPage from './pages/DesignStudioPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import { getCurrentUser, subscribeAuth } from './utils/auth';
import { initGoogleTranslate } from './utils/translator';

function RequireAuth() {
  const [user, setUser] = useState(() => getCurrentUser());

  useEffect(() => {
    return subscribeAuth(() => setUser(getCurrentUser()));
  }, []);

  if (!user) {
    return <Navigate to="/register" replace />;
  }

  return <Outlet />;
}

function GuestOnly() {
  const [user, setUser] = useState(() => getCurrentUser());

  useEffect(() => {
    initGoogleTranslate();
    return subscribeAuth(() => setUser(getCurrentUser()));
  }, []);

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <div id="google_translate_element" aria-hidden="true" />
      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PageLoader />
      <BrowserRouter>
        <Routes>
          {/* Public Auth Entry Routes (Register opens immediately when not signed in) */}
          <Route element={<GuestOnly />}>
            <Route path="register" element={<RegisterPage />} />
            <Route path="login" element={<LoginPage />} />
          </Route>

          {/* Main Studio Website (Accessible after Registration / Sign In) */}
          <Route element={<RequireAuth />}>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="projects" element={<ProjectsPage />} />
              <Route path="projects/:id" element={<ProjectDetailPage />} />
              <Route path="services" element={<ServicesPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="studio" element={<DesignStudioPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

