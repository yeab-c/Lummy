import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Header */}
      <section className="section-dark py-16 md:py-20 px-6">
        <div className="max-w-[800px] mx-auto text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-cream mb-4">
            Privacy Policy
          </h1>
          <p className="text-cream/70 text-sm">
            Last updated: January 2025
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16 px-6">
        <div className="max-w-[800px] mx-auto space-y-8 text-black/80">
          <p className="text-base leading-relaxed">
            This Privacy Policy explains how Lummy ("we," "us," or "our") collects, uses, and protects information when you use our website and services. By using Lummy, you agree to the practices described here.
          </p>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">1. Who We Are</h2>
            <p className="leading-relaxed">
              Lummy is a music discovery tool. It connects to your Spotify account to read your playlists, then uses an AI model to suggest new songs that match the mood and style of what you already listen to, without limiting suggestions to songs you have already heard.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">2. Information We Collect</h2>
            <p className="leading-relaxed">
              <strong>Information from Spotify.</strong> When you connect your Spotify account, we request access to certain data through Spotify's official API. Depending on the feature you use, this may include your public profile information, the playlists you choose to analyze, and the tracks and artists within those playlists. We only request the access needed to run the specific feature you are using.
            </p>
            <p className="leading-relaxed">
              <strong>Information you provide directly.</strong> If you contact us, sign up for updates, or search for a song, we collect the information you type in, such as an email address or a search query.
            </p>
            <p className="leading-relaxed">
              <strong>Usage information.</strong> We may collect basic technical information about how you use the site, such as pages visited, the type of device or browser used, and general timestamps. This helps us understand what parts of the site work well and what needs fixing.
            </p>
            <p className="leading-relaxed">
              We do not collect payment information, government identification, or any data unrelated to running the features described above.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">3. How We Use Your Information</h2>
            <p className="leading-relaxed">We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fetch and read the playlist you ask us to analyze</li>
              <li>Send relevant song and artist details to our AI provider so it can generate new recommendations</li>
              <li>Display your results back to you</li>
              <li>Maintain and improve the reliability of the site</li>
              <li>Respond to questions or support requests you send us</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">4. How AI Analysis Works</h2>
            <p className="leading-relaxed">
              When you ask Lummy to analyze a playlist or a song, the relevant track and artist information is sent to Google's Gemini API for that single request. Gemini processes the information to produce a set of recommendations, and the result is returned to you. This is a one time request made on your behalf. We do not use your Spotify data to train, retrain, or fine tune any AI model, and Gemini is not given ongoing or standing access to your Spotify account.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">5. Sharing of Information</h2>
            <p className="leading-relaxed">
              We do not sell your personal information. We share information only in the following cases:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong>Spotify.</strong> To read your playlists, we communicate with Spotify's API under your authorization.</li>
              <li><strong>Google Gemini.</strong> To generate recommendations, relevant song data is sent to Google's Gemini API as described above.</li>
              <li><strong>Service providers.</strong> We may use hosting or infrastructure providers to keep the site running. These providers only process data on our instructions.</li>
              <li><strong>Legal requirements.</strong> We may disclose information if required by law or to protect the rights, safety, or property of Lummy or others.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">6. Data Retention</h2>
            <p className="leading-relaxed">
              We keep the minimum amount of data needed to provide the service. Playlist and track data used for a single analysis is not stored longer than necessary to generate and display your results. If you create an account with us in the future, we will retain account related information only for as long as your account remains active, or as required by law.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">7. Disconnecting Your Spotify Account</h2>
            <p className="leading-relaxed">
              You can disconnect your Spotify account from Lummy at any time. Once you disconnect, we stop accessing your Spotify data and delete any Spotify related data we were storing on our end. You can also manage or revoke Lummy's access directly from your Spotify account settings.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">8. Your Rights</h2>
            <p className="leading-relaxed">
              Depending on where you live, you may have rights to access, correct, delete, or receive a copy of your personal information, and to object to or restrict certain uses of it. To exercise any of these rights, contact us using the details below. We will respond within a reasonable timeframe and in line with applicable law.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">9. Cookies</h2>
            <p className="leading-relaxed">
              We may use a small number of cookies or similar technologies to keep the site functioning correctly, such as remembering your session while you browse. We do not use cookies for advertising.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">10. Data Security</h2>
            <p className="leading-relaxed">
              We take reasonable technical and organizational steps to protect your information from unauthorized access, alteration, or loss. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">11. Children's Privacy</h2>
            <p className="leading-relaxed">
              Lummy is not directed at children under 13, and we do not knowingly collect personal information from children under that age. If you believe a child has provided us with personal information, please contact us so we can remove it.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">12. International Users</h2>
            <p className="leading-relaxed">
              If you access Lummy from outside the country where our servers are located, your information may be transferred to and processed in a different country. We take steps to ensure this data is handled in line with this policy.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">13. Changes to This Policy</h2>
            <p className="leading-relaxed">
              We may update this Privacy Policy from time to time. If we make material changes, we will update the "Last updated" date at the top of this page. Continued use of Lummy after changes are posted means you accept the updated policy.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-serif text-black">14. Contact Us</h2>
            <p className="leading-relaxed">
              If you have questions about this Privacy Policy or how your data is handled, contact us at{' '}
              <Link href="/contact" className="text-rust hover:text-rust-mid underline">
                our contact page
              </Link>
              .
            </p>
          </div>

          {/* Back to Home */}
          <div className="pt-8 border-t border-border-light">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-rust hover:text-rust-mid transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
