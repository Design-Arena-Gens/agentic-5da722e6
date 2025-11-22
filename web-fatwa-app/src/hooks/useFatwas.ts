'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Fatwa, FatwaCategory } from '@/types';
import { firebaseAvailable, observeFatwas } from '@/lib/firebase';
import { sampleFatwas } from '@/lib/sampleData';

type UseFatwasOptions = {
  category?: FatwaCategory | 'الكل';
  search?: string;
  limit?: number;
};

type FatwaBuckets = {
  all: Fatwa[];
  latest: Fatwa[];
  mostRead: Fatwa[];
  featured: Fatwa[];
  categories: Record<FatwaCategory, Fatwa[]>;
};

const createBuckets = (items: Fatwa[]): FatwaBuckets => {
  const sortedByDate = [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const sortedByViews = [...items].sort((a, b) => b.viewCount - a.viewCount);

  const baseCategories: Record<FatwaCategory, Fatwa[]> = {
    العبادات: [],
    المعاملات: [],
    الأسرة: [],
    العقيدة: [],
    الأخلاق: [],
    'فتاوى عامة': [],
  };

  const categories = items.reduce((acc, fatwa) => {
    acc[fatwa.category as FatwaCategory]?.push(fatwa);
    return acc;
  }, baseCategories);

  return {
    all: items,
    latest: sortedByDate.slice(0, 6),
    mostRead: sortedByViews.slice(0, 6),
    featured: items.filter(item => item.isFeatured),
    categories,
  };
};

export const useFatwas = (options: UseFatwasOptions = {}) => {
  const { category = 'الكل', search = '', limit } = options;

  const [fatwas, setFatwas] = useState<Fatwa[]>(() => sampleFatwas);
  const [loading, setLoading] = useState<boolean>(firebaseAvailable);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!firebaseAvailable) {
      return;
    }

    const unsubscribe = observeFatwas(
      items => {
        setFatwas(items.length ? items : sampleFatwas);
        setLoading(false);
      },
      err => {
        setError(err.message);
        setFatwas(sampleFatwas);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  const filtered = useMemo(() => {
    let items = fatwas;

    if (category !== 'الكل') {
      items = items.filter(item => item.category === category);
    }

    if (search.trim()) {
      const q = search.trim();
      items = items.filter(
        item =>
          item.title.includes(q) ||
          item.answer.includes(q) ||
          item.question.includes(q) ||
          item.tags?.some(tag => tag.includes(q)),
      );
    }

    if (limit) {
      items = items.slice(0, limit);
    }

    return createBuckets(items);
  }, [fatwas, category, search, limit]);

  return {
    loading,
    error,
    ...filtered,
  };
};
