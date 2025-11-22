'use client';

import Link from 'next/link';
import { useFavorites } from '@/hooks/useFavorites';
import { useFatwas } from '@/hooks/useFatwas';
import { FatwaCard } from '@/components/fatwa/FatwaCard';

export function FavoritesView() {
  const { favorites, toggleFavorite } = useFavorites();
  const { all } = useFatwas();

  const favoriteFatwas = all.filter(item => favorites.has(item.id));

  return (
    <div className="min-h-screen bg-[#f4fbf6] px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">قائمة المفضلة</h1>
          <Link
            href="/"
            className="rounded-full border border-border/50 bg-white px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
          >
            ← العودة للرئيسية
          </Link>
        </div>
        <p className="text-sm text-muted">
          جميع الفتاوى التي قمت بحفظها للرجوع إليها لاحقاً.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {favoriteFatwas.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-border/70 bg-white/70 px-6 py-10 text-center text-sm text-muted">
              لم تقم بإضافة أي فتوى إلى المفضلة حتى الآن.
            </p>
          ) : (
            favoriteFatwas.map(fatwa => (
              <FatwaCard
                key={fatwa.id}
                fatwa={fatwa}
                isFavorite
                onToggleFavorite={toggleFavorite}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
