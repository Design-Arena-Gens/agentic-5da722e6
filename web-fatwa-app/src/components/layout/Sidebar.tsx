'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const menuItems = [
  { href: '/', label: 'الرئيسية' },
  { href: '/favorites', label: 'المفضلة' },
  { href: '/about', label: 'حول التطبيق' },
  { href: '/privacy', label: 'سياسة الخصوصية' },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden shrink-0 lg:block lg:w-72">
      <nav className="sticky top-6 space-y-4 rounded-3xl border border-border/60 bg-white/80 p-6 shadow-sm backdrop-blur">
        <div className="mb-6 space-y-1">
          <h2 className="text-lg font-semibold text-primary">موسوعة الفتاوى</h2>
          <p className="text-sm text-muted">
            ابحث في الفتاوى، واحفظ ما يهمك، وتابع الجديد لحظة بلحظة.
          </p>
        </div>
        <ul className="space-y-2 text-sm">
          {menuItems.map(item => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={clsx(
                  'flex items-center justify-between rounded-2xl px-4 py-3 transition-colors',
                  pathname === item.href
                    ? 'bg-primary text-white shadow'
                    : 'text-foreground hover:bg-accent hover:text-primary',
                )}
              >
                <span>{item.label}</span>
                {pathname === item.href && (
                  <span aria-hidden className="h-2 w-2 rounded-full bg-white" />
                )}
              </Link>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-dashed border-primary/40 bg-accent/60 p-4 text-sm text-muted">
          <p className="font-semibold text-primary">تنبيه الفتاوى الجديدة</p>
          <p>فعّل الإشعارات لتصلك أحدث الفتاوى فور نشرها.</p>
        </div>
      </nav>
    </aside>
  );
}
