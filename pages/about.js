import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackEvent, setUserProperties } from '../lib/amplitude';

export default function About() {
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!hasTracked.current) {
      trackEvent('about_page_viewed', {
        timestamp: new Date().toISOString(),
      });
      hasTracked.current = true;
    }
  }, []);

  const handleSetUserProperty = () => {
    setUserProperties({
      visited_about_page: true,
      last_visit: new Date().toISOString(),
    });
  };

  return (
    <div className="container">
      <main className="main">
        <h1 className="title">About Page</h1>

        <p className="description">
          This page demonstrates Amplitude tracking on route changes
        </p>

        <nav className="nav">
          <Link href="/?utm_campaign=internal_navigation&utm_source=web&utm_medium=nav_link">Home</Link>
          <Link href="/about?utm_campaign=internal_navigation&utm_source=web&utm_medium=nav_link">About</Link>
        </nav>

        <div style={{ margin: '2rem 0' }}>
          <button className="button" onClick={handleSetUserProperty}>
            Set User Property
          </button>
        </div>

      </main>
    </div>
  );
}
