import Link from 'next/link';
import { AskForm } from '@/components/forms/AskForm';

export default function AskPage() {
  return (
    <div className="min-h-screen bg-[#f4fbf6] px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="rounded-full border border-border/50 bg-white px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
          >
            ← العودة
          </Link>
          <span className="text-sm text-muted">
            ندعم ملفات بصيغة PDF و صور حتى 2 ميجابايت
          </span>
        </div>
        <AskForm />
      </div>
    </div>
  );
}
