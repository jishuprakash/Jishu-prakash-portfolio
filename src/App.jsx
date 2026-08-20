import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

// Code-split the secondary pages — they aren't needed for the initial
// homepage paint, so keep them out of the main bundle.
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const LetsMeetPage = lazy(() => import('./pages/LetsMeetPage'));

function PageLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-void">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-glow border-t-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="relative min-h-screen overflow-x-hidden">
          <ScrollProgress />
          <ScrollToTop />
          <Navbar />
          <main>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/meet" element={<LetsMeetPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <BackToTop />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
