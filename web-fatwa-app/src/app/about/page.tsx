import Link from 'next/link';

const infoSections = [
  {
    title: 'رسالتنا',
    content:
      'تقديم مرجع موثوق للفتاوى الإسلامية المعاصرة، بإشراف علماء مختصين، مع واجهة عربية سهلة تسهّل الوصول إلى المعلومة الشرعية الصحيحة.',
  },
  {
    title: 'رؤيتنا',
    content:
      'أن تكون المنصة الخيار الأول للباحثين عن الفتاوى الموثوقة، مع دعم كامل للهواتف الذكية وتكامل مع خدمات التنبيهات الحديثة.',
  },
  {
    title: 'فريق العمل',
    content:
      'يتكون الفريق من باحثين شرعيين، ومطورين تقنيين، ومحررين لغويين لضمان صحة المحتوى وسلامة اللغة ووضوح التصميم.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f4fbf6] px-4 py-10">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-primary">حول التطبيق</h1>
          <Link
            href="/"
            className="rounded-full border border-border/50 bg-white px-4 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
          >
            ← العودة
          </Link>
        </div>
        <p className="text-sm leading-7 text-muted">
          صُممت موسوعة الفتاوى لتسهيل الوصول إلى الفتوى الشرعية الصحيحة،
          وتوفير تجربة استخدام عربية حديثة تراعي احتياجات المستخدم المسلم في
          كل أنحاء العالم.
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {infoSections.map(section => (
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
          <h3 className="mb-2 text-lg font-semibold text-primary">
            تواصل معنا
          </h3>
          <p>
            للاستفسارات والشراكات، راسلنا على البريد:
            <a
              href="mailto:support@fatwa.app"
              className="mx-1 font-semibold text-primary"
            >
              support@fatwa.app
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
