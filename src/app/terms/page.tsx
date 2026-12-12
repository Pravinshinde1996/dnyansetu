import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service | ज्ञान सेतू',
  description: 'Terms of Service for Dnyan Setu — Marathi ebook portal.',
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-surface min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12">

          <div className="mb-8 pb-6 border-b border-gray-100">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
            <p className="text-sm text-gray-400">Last updated: 12 December 2026</p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Welcome to Dnyan Setu. These Terms of Service govern your use of our website at <strong>dnyansetu.in</strong> and
              the purchase of digital products from us. By accessing our website or purchasing from Dnyan Setu,
              you agree to be bound by these terms.
            </p>
          </div>

          <div className="space-y-8 text-gray-700 leading-relaxed text-[15px]">

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">1. General conditions</h2>
              <p>
                By using this website, you confirm that you are at least the age of majority in your jurisdiction
                or have permission from a legal guardian. You agree to use our services only for lawful purposes.
                We reserve the right to refuse service to anyone for any reason at any time.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">2. Digital products & delivery</h2>
              <p className="mb-3">All paid products available on Dnyan Setu are digital products including PDF ebooks, notes and study material.</p>
              <ul className="space-y-2">
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>Digital products are delivered instantly after successful payment via download link.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>No physical items are shipped.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>Access to digital files is provided via download link delivered on screen and by email to the address given at checkout.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>Free ebooks are available without registration and can be downloaded directly from the website.</span></li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">3. Pricing & payments</h2>
              <ul className="space-y-2">
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>All prices are listed in Indian Rupees (INR) and are subject to change without notice.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>Payments are processed through SuperProfile (CosmofeedTech Pvt. Ltd.), a secure third-party payment gateway.</span></li>
                <li className="flex gap-2"><span className="text-gray-400 mt-1">—</span><span>Dnyan Setu does not store your payment card, UPI or banking details.</span></li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">4. No returns or refunds</h2>
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-3">
                <p className="font-semibold text-orange-800">
                  Due to the nature of digital products, all sales are final. Returns, exchanges or refunds are
                  not offered once a digital product has been accessed or downloaded.
                </p>
              </div>
              <p className="text-sm text-gray-500">
                If you experience a technical issue with your download (e.g., broken link, file not received),
                please contact us at <a href="mailto:orvixatechnologiesmum@gmail.com" className="text-primary hover:underline">orvixatechnologiesmum@gmail.com</a> and
                we will resolve it promptly.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">5. Intellectual property</h2>
              <p className="mb-3">
                All original content on Dnyan Setu — including paid study material, notes, designs, logos and branding —
                is protected by applicable copyright and intellectual property laws.
              </p>
              <p>
                Purchased digital products are for <strong>personal, non-commercial use only</strong>.
                Redistribution, resale, sharing, uploading or commercial use without permission is strictly prohibited
                and may result in legal action.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">6. Educational purpose</h2>
              <p>
                The content provided on Dnyan Setu is intended for educational and informational purposes only.
                Study material does not guarantee any specific exam result or outcome. Users are responsible for
                how they use the information.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">7. Accuracy of information</h2>
              <p>
                We strive to ensure that all product descriptions and content are accurate. However, we do not
                guarantee that all information will be error-free, complete or current. Dnyan Setu reserves the
                right to correct any errors or omissions at any time.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">8. User conduct</h2>
              <p>
                You agree not to misuse the website or its content, attempt unauthorized access to our systems,
                or copy, distribute or exploit digital products unlawfully. Any violation may result in
                termination of access without notice.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">9. Limitation of liability</h2>
              <p>
                Dnyan Setu shall not be liable for any direct, indirect, incidental or consequential damages
                arising from the use of our website or digital products. Use of the website and its content is
                at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">10. Governing law</h2>
              <p>
                These Terms are governed by the laws of Maharashtra, India. Any disputes shall be subject to
                the exclusive jurisdiction of the courts in Maharashtra.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3">11. Changes to terms</h2>
              <p>
                We reserve the right to update or modify these Terms of Service at any time. Changes will be
                effective immediately upon posting on the website. It is your responsibility to review these
                terms periodically.
              </p>
            </section>

            <section className="bg-gray-50 rounded-xl p-5">
              <h2 className="text-lg font-bold text-gray-900 mb-2">12. Contact information</h2>
              <p className="text-sm text-gray-600">
                For any questions regarding these Terms of Service, please contact us:<br /><br />
                📧 <a href="mailto:orvixatechnologiesmum@gmail.com" className="text-primary hover:underline">orvixatechnologiesmum@gmail.com</a>
              </p>
            </section>

          </div>

          <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap gap-4 text-sm text-primary">
            <Link href="/privacy" className="hover:underline">Privacy Policy →</Link>
            <Link href="/" className="hover:underline">Home →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
