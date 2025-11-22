'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'fatwa-favorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') {
      return new Set();
    }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return new Set();
      const ids: string[] = JSON.parse(stored);
      return new Set(ids);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
      return new Set();
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(Array.from(favorites)),
    );
  }, [favorites]);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return {
    favorites,
    toggleFavorite,
    isFavorite: (id: string) => favorites.has(id),
  };
};
