import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Ensures navigating to a new route (e.g. /projects, /meet) starts at the
// top of the page instead of preserving the previous scroll position.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
