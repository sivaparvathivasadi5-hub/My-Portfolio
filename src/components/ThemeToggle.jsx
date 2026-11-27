import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

function readSavedTheme() {
  try {
    return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(readSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f7fc' : '#080b16');
    try { window.localStorage.setItem('portfolio-theme', theme); } catch { /* Keep theme usable when storage is unavailable. */ }
  }, [theme]);

  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  return <button type="button" className="theme-toggle" aria-label={`Switch to ${nextTheme} theme`} aria-pressed={theme === 'light'} title={`Switch to ${nextTheme} theme`} onClick={() => setTheme(nextTheme)}>
    {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
  </button>;
}
