import { useCallback, useEffect, useState } from 'react';

export function useFetch(url, fallbackData = []) {
  const [data, setData] = useState(fallbackData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const refetch = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const json = await response.json();
        if (active) {
          setData(Array.isArray(json) ? json : json.items || fallbackData);
        }
      } catch (err) {
        if (err.name === 'AbortError' || !active) return;
        setError(err.message || 'Ошибка загрузки данных');
        setData(fallbackData);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, reloadKey]);

  return { data, loading, error, refetch };
}