import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackEvent, identifyUser } from '../lib/amplitude';

export default function Home() {
  const [userId, setUserId] = useState('');
  const hasTracked = useRef(false);

  useEffect(() => {
    if (!hasTracked.current) {
      trackEvent('home_page_viewed', {
        timestamp: new Date().toISOString(),
      });
      hasTracked.current = true;
    }
  }, []);

  const handleButtonClick = () => {
    trackEvent('button_clicked', {
      button_name: 'example_button',
      page: 'home',
    });
  };

  const handleIdentifyUser = () => {
    if (userId) {
      identifyUser(userId, {
        platform: 'web',
        page: 'home',
      });
    }
  };

  return (
    <div className="container">
      <main className="main">
        <h1 className="title">
          Welcome to Next.js with Amplitude!
        </h1>

        <nav className="nav">
          <Link href="/?utm_campaign=internal_navigation&utm_source=web&utm_medium=nav_link">Home</Link>
          <Link href="/about?utm_campaign=internal_navigation&utm_source=web&utm_medium=nav_link">About</Link>
        </nav>

        <div style={{ margin: '2rem 0' }}>
          <button className="button" onClick={handleButtonClick}>
            Track Event
          </button>
        </div>

        <div style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <input
            type="text"
            placeholder="Enter User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            style={{
              padding: '0.5rem 1rem',
              fontSize: '1rem',
              borderRadius: '5px',
              border: '1px solid #ccc',
              width: '250px',
            }}
          />
          <button className="button" onClick={handleIdentifyUser}>
            Identify User
          </button>
        </div>
      </main>
    </div>
  );
}
