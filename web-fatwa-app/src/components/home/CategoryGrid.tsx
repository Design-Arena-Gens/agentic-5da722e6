'use client';

import clsx from 'clsx';
import type { FatwaCategory } from '@/types';
import { categories } from '@/constants/categories';

type CategoryGridProps = {
  selected: FatwaCategory | 'الكل';
  onSelect: (category: FatwaCategory | 'الكل') => void;
};

export function CategoryGrid({ selected, onSelect }: CategoryGridProps) {
  return (
    <div className="rounded-3xl border border-border/60 bg-white/90 p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {(['الكل', ...categories.map(item => item.id)] as const).map(
          category => (
            <button
              key={category}
              type="button"
              onClick={() => onSelect(category)}
              className={clsx(
                'rounded-full border px-4 py-2 text-sm transition-colors',
                selected === category
                  ? 'border-primary bg-primary text-white shadow'
                  : 'border-border hover:border-primary/50 hover:text-primary',
              )}
            >
              {category}
            </button>
          ),
        )}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {categories.map(category => (
          <div
            key={category.id}
            className="rounded-2xl border border-transparent bg-accent/80 p-4 text-sm text-muted transition hover:border-primary/20 hover:shadow"
          >
            <p className="text-base font-semibold text-primary">
              {category.id}
            </p>
            <p>{category.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
