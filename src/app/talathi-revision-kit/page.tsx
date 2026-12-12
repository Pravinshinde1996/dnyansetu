import type { Metadata } from 'next';
import Link from 'next/link';
import TalathiLandingClient from './LandingClient';

export const metadata: Metadata = {
  title: 'Talathi Revision Kit – संपूर्ण पुनरावृत्ती संच | ज्ञान सेतू',
  description:
    '८ विषयांची तयारी, ८००+ पाने, ४,९००+ सराव प्रश्न — फक्त ₹१४९ मध्ये! तलाठी भरती २०२६–२७ साठी खास Revision Kit.',
  openGraph: {
    title: 'Talathi Revision Kit – फक्त ₹१४९',
    description: '८ विषय | ८०० पाने | ४९०० सराव प्रश्न',
    type: 'website',
  },
};

export default function TalathiLandingPage() {
  return <TalathiLandingClient />;
}
