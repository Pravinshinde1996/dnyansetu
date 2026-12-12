import type { Metadata } from 'next';
import PoliceLandingClient from './LandingClient';

export const metadata: Metadata = {
  title: 'पोलीस भरती साथी २०२७ – संपूर्ण पॅक (6 PDF + Bonus) | ज्ञान सेतू',
  description:
    'महाराष्ट्र पोलीस भरती २०२७ साठी संपूर्ण तयारी — 6 PDF पुस्तके, Bonus Simple Tricks, गणित, बुद्धिमत्ता, मराठी व्याकरण, GK, 10 Mock Tests. फक्त ₹149.',
  keywords: 'पोलीस भरती 2027, police bharti, Maharashtra Police, शिपाई भरती, पोलीस परीक्षा PDF',
  openGraph: {
    title: 'पोलीस भरती साथी २०२७ – संपूर्ण पॅक',
    description: '6 PDF + Bonus Simple Tricks — फक्त ₹149 मध्ये',
    images: ['/images/police-bharti-cover.jpg'],
  },
};

export default function PoliceBhartiPage() {
  return <PoliceLandingClient />;
}
