'use client';

import { useCallback, useState } from 'react';
import { useFatwas } from '@/hooks/useFatwas';
import { useFavorites } from '@/hooks/useFavorites';
import type { FatwaCategory } from '@/types';
import { Sidebar } from '@/components/layout/Sidebar';
import { Topbar } from '@/components/layout/Topbar';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FatwaSection } from '@/components/fatwa/FatwaSection';
import { NotificationToggle } from '@/components/shared/NotificationToggle';

export function HomeShell() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<FatwaCategory | 'الكل'>('الكل');

  const { favorites, toggleFavorite } = useFavorites();
  const { loading, error, latest, mostRead, featured, categories } = useFatwas({
    search,
    category,
  });

  const handleCategoryChange = useCallback(
    (value: FatwaCategory | 'الكل') => {
      setCategory(value);
    },
    [],
  );

  return (
    <div className="min-h-screen bg-[#f4fbf6]">
      <Topbar
        onSearch={setSearch}
        onCategoryChange={handleCategoryChange}
        selectedCategory={category}
      />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 lg:flex-row">
        <Sidebar />
        <div className="flex-1 space-y-6">
          <CategoryGrid selected={category} onSelect={handleCategoryChange} />

          {loading && (
            <p className="rounded-3xl border border-border/40 bg-white/60 px-6 py-10 text-center text-sm text-muted">
              جار تحميل الفتاوى من قاعدة البيانات...
            </p>
          )}

          {error && (
            <p className="rounded-3xl border border-red-200 bg-red-50 px-6 py-4 text-sm text-red-700">
              لم نتمكن من الوصول إلى قاعدة البيانات حالياً. يتم عرض بيانات
              تجريبية مؤقتاً.
            </p>
          )}

          <NotificationToggle />

          <FatwaSection
            title="الفتاوى المميزة"
            description="إجابات مختارة بعناية من كبار العلماء."
            fatwas={featured}
            highlight
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
            emptyMessage="سيتم عرض الفتاوى المميزة حال إضافتها."
          />

          <FatwaSection
            title="الفتاوى الجديدة"
            description="آخر ما تم نشره من فتاوى شرعية موثوقة."
            fatwas={latest}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          <FatwaSection
            title="الفتاوى الأكثر قراءة"
            description="فتاوى تحظى باهتمام واسع من الزوار."
            fatwas={mostRead}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          {category !== 'الكل' && (
            <FatwaSection
              title={`قسم ${category}`}
              description="جميع الفتاوى المتعلقة بهذا القسم."
              fatwas={categories[category]}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          )}
        </div>
      </main>
      <footer className="bg-white/80 py-6 text-center text-xs text-muted">
        <p>© {new Date().getFullYear()} موسوعة الفتاوى. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
}
