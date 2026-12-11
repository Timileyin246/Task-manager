import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // Runs once on first render: read saved data, or fall back to the default
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Runs whenever the value changes: save it
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or blocked; the app still works without saving
    }
  }, [key, value]);

  return [value, setValue];
}