import Link from 'next/link';

const sections = [
  {
    title: 'جمع البيانات',
    content:
      'نقوم بجمع البيانات التي يوفّرها المستخدم عند إرسال الأسئلة، بما في ذلك الاسم والبريد الإلكتروني والمرفقات، وذلك لتحليل السؤال والرد عليه بدقة.',
  },
  {
    title: 'استخدام البيانات',
    content:
      'تُستخدم البيانات لتحسين الخدمات، وإرسال التنبيهات حول الفتاوى الجديدة، والتواصل مع المستخدم حال الحاجة إلى توضيح إضافي.',
  },
  {
    title: 'حماية المعلومات',
    content:
      'نلتزم بتأمين قاعدة البيانات باستخدام خدمات Firebase من خلال تشفير الاتصال وتحديد الصلاحيات، ولا نشارك بيانات المستخدمين مع أي جهات خارجية.',
  },
  {
    title: 'الحقوق والطلبات',
    content:
      'يمكن للمستخدم طلب حذف بياناته أو تحديثها عبر التواصل معنا، وسيتم تنفيذ الطلب خلال فترة لا تتجاوز 7 أيام عمل.',
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#f4fbf6] px-4 py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">سياسة الخصوصية</h1>
          <Link
            href="/"
            className="rounded-full border border-border/50 bg-white px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
          >
            ← العودة
          </Link>
        </div>
        <p className="text-sm text-muted">
          توضح هذه السياسة كيفية تعاملنا مع بيانات المستخدمين لحماية الخصوصية
          وضمان الاستخدام الآمن للتطبيق.
        </p>
        <div className="space-y-4">
          {sections.map(section => (
            <div
              key={section.title}
              className="rounded-3xl border border-border/50 bg-white/90 p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{section.content}</p>
            </div>
          ))}
        </div>
        <section className="rounded-3xl border border-dashed border-primary/40 bg-accent/70 p-6 text-sm text-muted">
          <h3 className="mb-2 text-lg font-semibold text-primary">تواصل معنا</h3>
          <p>
            لأي استفسار حول الخصوصية، راسلنا على:
            <a
              href="mailto:privacy@fatwa.app"
              className="mx-1 font-semibold text-primary"
            >
              privacy@fatwa.app
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
