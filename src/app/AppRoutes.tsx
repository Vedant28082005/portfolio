import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router';
import App from './App';
import { ProjectPage } from './components/ProjectPage';
import { AdminLogin } from './admin/AdminLogin';
import { AdminDashboard } from './admin/AdminDashboard';
import { ProtectedRoute } from './admin/ProtectedRoute';
import { getRouteMeta } from './seo';

function setMeta(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

// Keeps <head> correct on client-side navigation (prerendered HTML already has it on first load).
function RouteMetaSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith('/admin')) {
      document.title = 'Admin | Vedant Sutariya';
      let robots = document.head.querySelector('meta[name="robots"]');
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
      return;
    }
    setMeta('meta[name="robots"]', 'content', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', meta.canonical);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', meta.canonical);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);
  return null;
}

const SCROLL_KEY = 'scroll_positions';

function readPositions(): Record<string, number> {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}');
  } catch {
    return {};
  }
}

// Opening a page starts at the top; going back restores the exact scroll position (or jumps to a #hash).
function ScrollManager() {
  const location = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    let ticking = false;
    const save = () => {
      ticking = false;
      try {
        const all = readPositions();
        all[location.key] = window.scrollY;
        sessionStorage.setItem(SCROLL_KEY, JSON.stringify(all));
      } catch {
        // ignore
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(save);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.key]);

  useEffect(() => {
    let target = 0;
    let hashId = '';
    if (navType === 'POP') {
      target = readPositions()[location.key] ?? 0;
    } else if (location.hash) {
      hashId = location.hash.slice(1);
    }
    let frame = 0;
    const started = Date.now();
    const tick = () => {
      if (hashId) {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView();
          return;
        }
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.min(target, Math.max(max, 0)));
        if (max >= target) return;
      }
      if (Date.now() - started < 1500) frame = window.requestAnimationFrame(tick);
    };
    tick();
    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.hash, navType]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <RouteMetaSync />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/projects/:slug" element={<ProjectPage />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
