import type { FatwaCategory } from '@/types';

export const categories: { id: FatwaCategory; description: string }[] = [
  { id: 'العبادات', description: 'أحكام الصلاة والصوم والزكاة والحج.' },
  { id: 'المعاملات', description: 'ضوابط البيع والشراء والمعاملات المالية.' },
  { id: 'الأسرة', description: 'إرشادات الحياة الأسرية والزواج والتربية.' },
  { id: 'العقيدة', description: 'مسائل الإيمان والتوحيد واليقين.' },
  { id: 'الأخلاق', description: 'تهذيب النفس والآداب الإسلامية.' },
  { id: 'فتاوى عامة', description: 'أسئلة متنوعة في شؤون الحياة اليومية.' },
];
