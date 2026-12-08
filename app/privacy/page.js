import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = { title: 'Privacy policy' };

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream-100">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 text-ink-900 sm:px-6 sm:py-16">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Privacy policy</h1>
        <div className="mt-8 space-y-8 leading-relaxed">
          <section>
            <h2 className="mb-2 text-xl font-bold">Public submissions</h2>
            <p>Hospital listings, ratings, review comments, display names, and photos you submit can appear publicly on Rate My Hospital Food. Keep patient names, medical details, and other private information out of submissions.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-bold">Cookies and browser storage</h2>
            <p>We use cookies to verify photo uploads and remember reactions. Some games store high scores in your browser. We use a hashed version of your IP address to limit repeated submissions and reduce abuse.</p>
          </section>
          <section>
            <h2 className="mb-2 text-xl font-bold">Advertising</h2>
            <p>Google and its advertising partners may use cookies and similar technologies to serve and measure ads. These cookies can help show ads based on prior visits to this site or other websites.</p>
            <p className="mt-3">You can manage or turn off personalized Google ads in <a className="underline" href="https://myadcenter.google.com/">My Ad Center</a>. Learn more about <a className="underline" href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites and apps that use its services</a>.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
