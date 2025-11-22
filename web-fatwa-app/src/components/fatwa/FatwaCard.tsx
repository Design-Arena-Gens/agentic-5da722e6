'use client';

import Link from 'next/link';
import clsx from 'clsx';
import type { Fatwa } from '@/types';

type FatwaCardProps = {
  fatwa: Fatwa;
  highlight?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
};

export function FatwaCard({
  fatwa,
  highlight = false,
  isFavorite = false,
  onToggleFavorite,
}: FatwaCardProps) {
  const createdAt = new Date(fatwa.createdAt);
  const formattedDate = createdAt.toLocaleDateString('ar-EG', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  });

  return (
    <article
      className={clsx(
        'group flex flex-col gap-3 rounded-3xl border border-border/60 bg-white/90 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg',
        highlight && 'border-primary bg-accent/80',
      )}
    >
      <div className="flex items-center justify-between text-xs text-muted">
        <span className="rounded-full bg-accent px-3 py-1 text-primary">
          {fatwa.category}
        </span>
        <time dateTime={fatwa.createdAt}>{formattedDate}</time>
      </div>
      <Link href={`/fatwa/${fatwa.id}`}>
        <h3 className="text-lg font-semibold text-foreground transition group-hover:text-primary">
          {fatwa.title}
        </h3>
      </Link>
      <p className="line-clamp-3 text-sm text-muted leading-7">
        {fatwa.answer}
      </p>
      <div className="mt-auto flex items-center justify-between text-xs text-muted">
        <div className="flex items-center gap-2">
          <span>👁️ {fatwa.viewCount.toLocaleString('ar-EG')}</span>
          {fatwa.tags && fatwa.tags.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-2">
              {fatwa.tags.slice(0, 2).map(tag => (
                <span
                  key={tag}
                  className="rounded-full bg-accent px-2 py-0.5 text-primary"
                >
                  #{tag}
                </span>
              ))}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Link
            href={`/fatwa/${fatwa.id}`}
            className="rounded-full bg-primary/10 px-3 py-1 text-primary transition hover:bg-primary hover:text-white"
          >
            قراءة الفتوى
          </Link>
          {onToggleFavorite && (
            <button
              type="button"
              className={clsx(
                'rounded-full border px-3 py-1 transition',
                isFavorite
                  ? 'border-primary bg-primary text-white'
                  : 'border-border hover:border-primary/60 hover:text-primary',
              )}
              onClick={() => onToggleFavorite(fatwa.id)}
            >
              {isFavorite ? 'إزالة' : 'مفضلة'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
