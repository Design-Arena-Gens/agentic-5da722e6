'use client';

import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitQuestion, firebaseAvailable } from '@/lib/firebase';

type AskFormValues = {
  name: string;
  question: string;
};

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export function AskForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AskFormValues>();

  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [attachmentData, setAttachmentData] = useState<string | undefined>();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = handleSubmit(async data => {
    setFeedback(null);
    setError(null);

    try {
      if (firebaseAvailable) {
        await submitQuestion({
          ...data,
          attachmentUrl: attachmentData,
        });
      } else if (typeof window !== 'undefined') {
        const pending =
          JSON.parse(
            window.localStorage.getItem('offline-questions') ?? '[]',
          ) || [];
        pending.push({
          ...data,
          attachmentUrl: attachmentData,
          createdAt: new Date().toISOString(),
        });
        window.localStorage.setItem(
          'offline-questions',
          JSON.stringify(pending),
        );
      }

      setFeedback(
        firebaseAvailable
          ? 'تم استلام سؤالك بنجاح وسيجيب عليه أحد المختصين قريباً.'
          : 'تم حفظ سؤالك محلياً، قم بتهيئة Firebase لإرساله إلى قاعدة البيانات.',
      );
      reset();
      setAttachmentData(undefined);
      setAttachmentName(null);
    } catch (err) {
      console.error(err);
      setError('تعذر إرسال السؤال حالياً. يرجى المحاولة لاحقاً.');
    }
  });

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) {
        setAttachmentData(undefined);
        setAttachmentName(null);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError('الملف المرفق يتجاوز الحجم المسموح (2 ميجابايت).');
        event.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = e => {
        const result = e.target?.result;
        if (typeof result === 'string') {
          setAttachmentData(result);
          setAttachmentName(file.name);
        }
      };
      reader.readAsDataURL(file);
    },
    [],
  );

  return (
    <section className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border/60 bg-white/90 p-8 shadow-sm">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-primary">أرسل سؤالك الشرعي</h1>
        <p className="text-sm text-muted">
          اكتب سؤالك بوضوح حتى يتمكن فريق الإفتاء من الإجابة عليه بدقة. يمكنك
          إرفاق صورة أو مستند داعم إن توفر.
        </p>
      </div>

      <form className="space-y-5" onSubmit={onSubmit}>
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-semibold text-foreground">
            الاسم الكامل
          </label>
          <input
            id="name"
            type="text"
            className="w-full rounded-2xl border border-border/60 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            placeholder="مثال: محمد بن أحمد"
            {...register('name', { required: 'الاسم مطلوب.' })}
          />
          {errors.name && (
            <p className="text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="question"
            className="text-sm font-semibold text-foreground"
          >
            نص السؤال
          </label>
          <textarea
            id="question"
            rows={6}
            className="w-full rounded-2xl border border-border/60 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
            placeholder="اكتب سؤالك الشرعي بالتفصيل..."
            {...register('question', {
              required: 'نص السؤال مطلوب.',
              minLength: {
                value: 20,
                message: 'يرجى كتابة سؤال يحتوي على 20 حرفاً على الأقل.',
              },
            })}
          />
          {errors.question && (
            <p className="text-xs text-red-500">{errors.question.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-foreground">
            مرفق اختياري
          </label>
          <input
            type="file"
            accept="image/*,.pdf,.doc,.docx"
            onChange={handleFileChange}
            className="w-full rounded-2xl border border-dashed border-border/60 bg-accent/80 px-4 py-3 text-sm text-muted file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-5 file:py-2 file:text-xs file:font-semibold file:text-white"
          />
          {attachmentName && (
            <p className="text-xs text-primary">تم إرفاق: {attachmentName}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isSubmitting ? 'جاري الإرسال...' : 'إرسال السؤال'}
        </button>

        {feedback && (
          <p className="rounded-2xl bg-accent/60 px-4 py-3 text-xs text-primary">
            {feedback}
          </p>
        )}
        {error && (
          <p className="rounded-2xl bg-red-100 px-4 py-3 text-xs text-red-600">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}
