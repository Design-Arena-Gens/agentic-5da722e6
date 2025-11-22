'use client';

import { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { SearchBar } from '@/components/shared/SearchBar';
import type { FatwaCategory } from '@/types';
import { categories } from '@/constants/categories';

type TopbarProps = {
  onSearch: (value: string) => void;
  onCategoryChange: (category: FatwaCategory | 'الكل') => void;
  selectedCategory: FatwaCategory | 'الكل';
};

const mobileMenuItems = [
  { href: '/favorites', label: 'المفضلة' },
  { href: '/about', label: 'حول التطبيق' },
  { href: '/privacy', label: 'سياسة الخصوصية' },
];

export function Topbar({
  onSearch,
  onCategoryChange,
  selectedCategory,
}: TopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full items-center justify-between gap-4 sm:w-auto">
          <div>
            <h1 className="text-xl font-bold text-primary md:text-2xl">
              موسوعة الفتاوى
            </h1>
            <p className="text-xs text-muted md:text-sm">
              مرجعك اليومي للأسئلة الشرعية المعاصرة
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(prev => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-white text-primary shadow-sm transition-colors hover:bg-accent lg:hidden"
            aria-label="فتح القائمة"
          >
            <span className="text-2xl">☰</span>
          </button>
        </div>
        <div className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <SearchBar placeholder="ابحث في الفتاوى" onSearch={onSearch} />
          <Link
            href="/ask"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow transition-transform hover:-translate-y-0.5"
          >
            اسأل سؤالاً جديداً
          </Link>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-2 rounded-2xl border border-border/60 bg-white p-4 text-sm text-muted lg:hidden">
            {mobileMenuItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 hover:bg-accent hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <p className="mb-2 text-xs font-semibold text-primary">
                الأقسام
              </p>
              <div className="flex flex-wrap gap-2">
                {(['الكل', ...categories.map(c => c.id)] as const).map(
                  category => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onCategoryChange(category)}
                      className={clsx(
                        'rounded-full border px-3 py-1 text-xs transition-colors',
                        selectedCategory === category
                          ? 'border-primary bg-primary text-white'
                          : 'border-border hover:border-primary/60 hover:text-primary',
                      )}
                    >
                      {category}
                    </button>
                  ),
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
