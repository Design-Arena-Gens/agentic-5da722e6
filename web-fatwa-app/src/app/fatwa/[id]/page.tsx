import { FatwaDetail } from '@/components/fatwa/FatwaDetail';

type FatwaPageProps = {
  params: { id: string };
};

export default function FatwaPage({ params }: FatwaPageProps) {
  return <FatwaDetail id={params.id} />;
}
