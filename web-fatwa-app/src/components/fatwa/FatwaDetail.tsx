'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useFatwas } from '@/hooks/useFatwas';
import { useFavorites } from '@/hooks/useFavorites';

type FatwaDetailProps = {
  id: string;
};

export function FatwaDetail({ id }: FatwaDetailProps) {
  const router = useRouter();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { all } = useFatwas();

  const fatwa = useMemo(
    () => all.find(item => item.id === id),
    [all, id],
  );

  if (!fatwa) {
    return (
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center text-muted">
        <p>لم يتم العثور على هذه الفتوى.</p>
        <button
          type="button"
          onClick={() => router.push('/')}
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white"
        >
          العودة للرئيسية
        </button>
      </div>
    );
  }

  const shareFatwa = async () => {
    const shareData = {
      title: fatwa.title,
      text: fatwa.answer.slice(0, 120),
      url: window.location.href,
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(shareData.url);
    alert('تم نسخ رابط الفتوى للمشاركة.');
  };

  return (
    <div className="bg-[#f4fbf6]">
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-4 py-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-full border border-border/50 bg-white px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
          >
            ← العودة
          </Link>
          <span className="rounded-full bg-accent px-3 py-1 text-xs text-primary">
            {fatwa.category}
          </span>
        </div>

        <article className="space-y-6 rounded-3xl border border-border/50 bg-white/90 p-8 shadow-sm">
          <header className="space-y-3">
            <h1 className="text-2xl font-bold text-foreground">
              {fatwa.title}
            </h1>
            <p className="text-sm text-muted">
              السؤال: {fatwa.question}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
              <span>
                تاريخ الفتوى:{' '}
                {new Date(fatwa.createdAt).toLocaleDateString('ar-EG', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
              <span>عدد القراءات: {fatwa.viewCount.toLocaleString('ar-EG')}</span>
            </div>
          </header>
          <div className="space-y-4 leading-9 text-lg text-slate-700">
            {fatwa.answer.split('\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {fatwa.tags && (
            <div className="flex flex-wrap gap-2 text-xs text-primary">
              {fatwa.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-full bg-accent px-3 py-1"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </article>

        <div className="flex flex-col gap-3 rounded-3xl border border-border/60 bg-white/80 p-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p className="font-semibold text-primary">
            هل أفادتك هذه الفتوى؟ شاركها مع من تحب.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={shareFatwa}
              className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white shadow transition hover:-translate-y-0.5"
            >
              مشاركة الفتوى
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(fatwa.id)}
              className="rounded-full border border-primary px-5 py-2 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
            >
              {isFavorite(fatwa.id) ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
            </button>
          </div>
        </div>

        <section className="space-y-3 rounded-3xl border border-border/50 bg-white/80 p-6">
          <h2 className="text-lg font-semibold text-foreground">
            فتاوى ذات صلة
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {all
              .filter(item => item.category === fatwa.category && item.id !== fatwa.id)
              .slice(0, 4)
              .map(item => (
                <Link
                  key={item.id}
                  href={`/fatwa/${item.id}`}
                  className="rounded-2xl border border-transparent bg-accent/70 px-4 py-3 text-sm text-primary transition hover:border-primary/30 hover:text-primary"
                >
                  {item.title}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
