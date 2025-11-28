import { useEffect } from 'react';
import { initAmplitude } from '../lib/amplitude';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    initAmplitude();
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;
