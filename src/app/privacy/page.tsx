import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | ज्ञान सेतू',
  description: 'Privacy Policy for Dnyan Setu — Marathi ebook portal.',
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-surface min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">

          <div className="mb-8 pb-6 border-b border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
            <p className="text-sm text-gray-400">Last updated: 12 December 2026</p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Dnyan Setu ("we", "us") operates this website at <strong>dnyansetu.in</strong>, including all related
              information, content, features, digital products and services (the "Services"). This Privacy Policy
              describes how we collect, use and disclose your personal information when you visit, use or make a
              purchase through the Services or otherwise communicate with us. By using the Services you acknowledge
              that you have read this Privacy Policy.
            </p>
          </div>

          <div className="space-y-8 text-gray-700 leading-relaxed text-[15px]">

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Personal information we collect</h2>
              <p className="mb-3">Depending on how you interact with the Services, we may collect:</p>
              <ul className="space-y-2.5">
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Contact details</strong> — your email address and mobile number provided at checkout for paid products.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Transaction information</strong> — the products you view or purchase, order IDs, amounts and payment status. Payments are processed by SuperProfile (CosmofeedTech Pvt. Ltd.); we never receive or store your card, UPI or bank details.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Communications</strong> — messages you send us by email or WhatsApp.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Device and usage information</strong> — IP address, approximate location (state), browser and device type, pages visited and download activity, collected automatically through the Services and cookies.</span></li>
              </ul>
              <p className="mt-3 text-sm text-gray-500 bg-gray-50 rounded-xl p-4">
                Free ebooks on Dnyan Setu do not require any registration or login. No personal information is collected for free downloads.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">How we use your information</h2>
              <ul className="space-y-2.5">
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>To provide the Services</strong> — process your order, deliver your digital downloads and send order confirmation after payment.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Tax and legal compliance</strong> — we record the Indian state of purchase for GST reporting and keep order records as required by law.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Marketing</strong> — with your consent or as permitted by law, we may send you updates about new books or offers by email or WhatsApp. You can opt out at any time by replying STOP or using the unsubscribe link.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span><strong>Security and fraud prevention</strong> — to protect the Services, prevent abuse of download links, and investigate suspicious activity.</span></li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">How we share information</h2>
              <p className="mb-3">
                We share personal information only with service providers who help us operate the Services:
                <strong> Hostinger</strong> (hosting and storage), <strong>SuperProfile / CosmofeedTech Pvt. Ltd.</strong> (payment processing),
                and <strong>Google</strong> (fonts and analytics). We may also disclose information to comply with
                law, enforce our terms, or protect our rights.
              </p>
              <p className="font-semibold text-gray-800">We do not sell your personal information.</p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Cookies</h2>
              <p>
                We use a small number of cookies to improve website performance and understand usage patterns.
                You can control cookies through your browser settings, though disabling them may affect some features.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Security and retention</h2>
              <p>
                We use industry-standard measures to protect your information, including encrypted connections.
                No method of transmission is perfectly secure. We retain order records for as long as needed to
                provide access to your purchases and to meet legal and tax obligations.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Children</h2>
              <p>
                Dnyan Setu is an educational portal available to all age groups. However, we do not knowingly
                collect personal information from children under 13 without parental consent.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Your rights</h2>
              <p>
                You may request access to, correction of, or deletion of your personal information, and you may
                opt out of marketing communications at any time. To exercise these rights, contact us at{' '}
                <a href="mailto:orvixatechnologiesmum@gmail.com" className="text-primary hover:underline">orvixatechnologiesmum@gmail.com</a>.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Changes</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes take effect when posted on this page.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-5">
              <h2 className="text-lg font-bold text-gray-900 mb-2">Contact</h2>
              <p className="text-sm text-gray-600">
                📧 <a href="mailto:orvixatechnologiesmum@gmail.com" className="text-primary hover:underline">orvixatechnologiesmum@gmail.com</a>
              </p>
            </section>

          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-primary">
            <Link href="/terms" className="hover:underline">Terms of Service →</Link>
            <Link href="/" className="hover:underline">Home →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
