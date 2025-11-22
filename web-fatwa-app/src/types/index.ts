export type FatwaCategory =
  | "العبادات"
  | "المعاملات"
  | "الأسرة"
  | "العقيدة"
  | "الأخلاق"
  | "فتاوى عامة";

export type Fatwa = {
  id: string;
  title: string;
  question: string;
  answer: string;
  category: FatwaCategory;
  viewCount: number;
  createdAt: string;
  tags?: string[];
  isFeatured?: boolean;
};

export type QuestionPayload = {
  name: string;
  question: string;
  attachmentUrl?: string;
};
