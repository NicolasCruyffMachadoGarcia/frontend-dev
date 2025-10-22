import { useState, useEffect } from 'react';

// Este hook toma un valor (lo que el usuario escribe) y un delay (cuánto esperar)
export function useDebounce<T>(value: T, delay: number): T {
const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value); //  actualiza el valor cuando el tiempo pasa
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // El efecto se reinicia cada vez que el valor cambia

  return debouncedValue;
}