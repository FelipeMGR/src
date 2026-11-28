// @ts-ignore - React is provided by the Expo application runtime.
import { useEffect, useState } from 'react';

/**
 * To support static rendering, this value needs to be re-calculated on the client side for web
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const updateColorScheme = () => setColorScheme(mediaQuery.matches ? 'dark' : 'light');

    updateColorScheme();
    setHasHydrated(true);
    mediaQuery.addEventListener('change', updateColorScheme);

    return () => mediaQuery.removeEventListener('change', updateColorScheme);
  }, []);

  if (hasHydrated) {
    return colorScheme;
  }

  return 'light';
}
