import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <div className="mb-10">
          <Link href="/" className="text-[var(--color-primary)] hover:underline text-sm uppercase tracking-wider font-bold">
            ← Back to Home
          </Link>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-oswald uppercase tracking-wide text-white">Privacy Policy</h1>
        <p className="text-gray-500 mb-12">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-10 text-gray-300 leading-relaxed text-lg">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">1. Introduction</h2>
            <p className="mb-4">
              Welcome to <strong>RizzPics.ai</strong> ("Company", "we", "our", "us"). We respect your privacy and are committed to protecting your personal data. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <strong>rizzpics.ai</strong> (the "Service").
            </p>
            <p>
              By accessing or using our Service, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">2. Information We Collect</h2>
            <p className="mb-4">
              We collect information that identifies, relates to, describes, references, is capable of being associated with, or could reasonably be linked, directly or indirectly, with a particular consumer or device ("personal information").
            </p>
            
            <h3 className="text-xl font-bold text-white mt-6 mb-2">A. Personal Data</h3>
            <p className="mb-4">
              While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you, including but not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4">
              <li><strong>Email Address:</strong> Required for account creation, delivering your AI-generated results, and communicating order status.</li>
              <li><strong>Payment Information:</strong> We do not store your credit card details. All payment data is handled by our third-party payment processor, Lemon Squeezy.</li>
              <li><strong>Uploaded Content:</strong> Photos or images you upload for the purpose of generating AI enhancements.</li>
            </ul>

            <h3 className="text-xl font-bold text-white mt-6 mb-2">B. Usage Data</h3>
            <p className="mb-4">
              We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g., IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers, and other diagnostic data.
            </p>

            <h3 className="text-xl font-bold text-white mt-6 mb-2">C. Cookies and Tracking Technologies</h3>
            <p>
              We use cookies and similar tracking technologies to track the activity on our Service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">3. How We Use Your Data</h2>
            <p className="mb-4">
              RizzPics.ai uses the collected data for various purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide and maintain the Service, including monitoring the usage of our Service.</li>
              <li>To manage your account and registration as a user of the Service.</li>
              <li>To perform the contract: the development, compliance, and undertaking of the purchase contract for the products, items, or services you have purchased.</li>
              <li>To contact you: To contact you by email regarding updates or informative communications related to the functionalities, products, or contracted services, including security updates.</li>
              <li>To provide you with news, special offers, and general information about other goods, services, and events which we offer that are similar to those that you have already purchased or enquired about unless you have opted not to receive such information.</li>
              <li>To manage your requests: To attend and manage your requests to us.</li>
              <li>To detect, prevent, and address technical issues and fraud.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">4. Data Retention & Image Processing</h2>
            <p className="mb-4">
              We will retain your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
            </p>
            <div className="bg-[var(--color-card)] p-6 rounded-xl border border-[var(--color-border)]">
              <h3 className="text-xl font-bold text-[var(--color-primary)] mb-2">Important: Image Processing</h3>
              <p>
                Your uploaded images are processed securely using third-party AI infrastructure (Replicate Inc.). 
                <strong>We do not use your private photos to train our public AI models.</strong> 
                Source images are typically deleted from the processing servers shortly after the generation is complete. 
                The generated images may be stored for a limited time to allow you to download them, but we do not guarantee indefinite storage.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">5. Third-Party Service Providers</h2>
            <p className="mb-4">
              We may employ third-party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services, or to assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Lemon Squeezy:</strong> Our Merchant of Record for processing payments. Their Privacy Policy governs your payment data.</li>
              <li><strong>Supabase:</strong> Used for secure database storage and authentication management.</li>
              <li><strong>Replicate:</strong> Used for running the AI models for image generation.</li>
              <li><strong>Vercel:</strong> Used for hosting the web application and analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">6. GDPR & CCPA Rights</h2>
            <p className="mb-4">
              <strong>GDPR (General Data Protection Regulation):</strong> If you are from the European Economic Area (EEA), our legal basis for collecting and using the personal information described in this Privacy Policy depends on the Personal Data we collect and the specific context in which we collect it. You have the right to access, correct, update, or delete the information we have on you.
            </p>
            <p>
              <strong>CCPA (California Consumer Privacy Act):</strong> If you are a California resident, you have specific rights regarding your personal information, including the right to request that we disclose certain information to you about our collection and use of your personal information over the past 12 months and the right to request that we delete your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">7. Security of Data</h2>
            <p>
              The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security. We utilize standard SSL/TLS encryption for all data transmission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">8. Children's Privacy</h2>
            <p>
              Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your Children has provided us with Personal Data, please contact us. If we become aware that we have collected Personal Data from children without verification of parental consent, we take steps to remove that information from our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">9. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <p className="mt-4">
              By email: <a href="mailto:support@rizzpics.ai" className="text-[var(--color-primary)] hover:underline font-bold">support@rizzpics.ai</a>
            </p>
          </section>

        </div>
      </div>
    </main>
  );
}
