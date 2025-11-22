'use client';

import { memo } from 'react';
import type { Fatwa } from '@/types';
import { FatwaCard } from './FatwaCard';

type FatwaSectionProps = {
  title: string;
  description?: string;
  fatwas: Fatwa[];
  emptyMessage?: string;
  highlight?: boolean;
  onToggleFavorite?: (id: string) => void;
  favorites?: Set<string>;
};

export const FatwaSection = memo(
  ({
    title,
    description,
    fatwas,
    emptyMessage = 'لا توجد فتاوى متاحة حالياً.',
    highlight,
    onToggleFavorite,
    favorites,
  }: FatwaSectionProps) => {
    return (
      <section className="space-y-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          {description && (
            <p className="text-sm text-muted">{description}</p>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {fatwas.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-border/70 bg-white/60 px-6 py-10 text-center text-sm text-muted">
              {emptyMessage}
            </p>
          ) : (
            fatwas.map(fatwa => (
              <FatwaCard
                key={fatwa.id}
                fatwa={fatwa}
                highlight={highlight && fatwa.isFeatured}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites?.has(fatwa.id)}
              />
            ))
          )}
        </div>
      </section>
    );
  },
);

FatwaSection.displayName = 'FatwaSection';
