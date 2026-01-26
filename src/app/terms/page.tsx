import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <div className="mb-10">
          <Link href="/" className="text-[var(--color-primary)] hover:underline text-sm uppercase tracking-wider font-bold">
            ← Back to Home
          </Link>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 font-oswald uppercase tracking-wide text-white">Terms of Service</h1>
        <p className="text-gray-500 mb-12">Last Updated: {new Date().toLocaleDateString()}</p>
        
        <div className="space-y-10 text-gray-300 leading-relaxed text-lg">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">1. Acceptance of Terms</h2>
            <p className="mb-4">
              Welcome to RizzPics.ai. These Terms of Service ("Terms") govern your use of our website and services. By accessing or using RizzPics.ai, you agree to be bound by these Terms and our Privacy Policy. If you disagree with any part of the terms, then you may not access the Service.
            </p>
            <p>
              These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">2. Refund Policy</h2>
            <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-xl">
              <h3 className="text-xl font-bold text-red-400 mb-3 uppercase flex items-center gap-2">
                <span className="text-2xl">⚠️</span> Strict No Refund Policy
              </h3>
              <p className="mb-4 text-white">
                <strong>Please read this section carefully.</strong>
              </p>
              <p className="mb-4">
                Due to the significant infrastructure costs associated with high-performance GPU computation and generative AI processing, <strong>all sales are final</strong>. We do not offer refunds for purchased credits once they have been used or for subscription periods that have already commenced.
              </p>
              <p>
                RizzPics.ai generates images based on probabilistic AI models. While we strive for high quality, we cannot guarantee that every generated image will meet your specific subjective expectations. Dissatisfaction with the aesthetic style or composition of an AI-generated image does not constitute valid grounds for a refund. If you encounter a technical failure (e.g., the system errors out and does not deliver an image), we will restore your credits upon verification.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">3. Prohibited Uses</h2>
            <p className="mb-4">
              You agree not to use the Service for any unlawful purpose or any purpose prohibited under this clause. You agree not to use the Service in any way that could damage the Service, the services, or the general business of RizzPics.ai.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>You must not upload images of minors (individuals under the age of 18).</li>
              <li>You must not upload content that is illegal, hateful, violent, harassing, defamatory, or sexually explicit (NSFW).</li>
              <li>You must not use the Service to create "deepfakes" of real people without their explicit consent.</li>
              <li>You must not attempt to reverse engineer, decompile, or disassemble any aspect of our Service.</li>
              <li>You must not use the Service to infringe upon the intellectual property rights of others.</li>
            </ul>
            <p className="mt-4 text-red-400">
              <strong>Violation of these terms will result in immediate termination of your account without refund.</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">4. Intellectual Property</h2>
            <p className="mb-4">
              <strong>Your Content:</strong> You retain all rights and ownership of the photos you upload to RizzPics.ai. By uploading content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and process your content solely for the purpose of providing the Service to you (i.e., generating your AI photos).
            </p>
            <p>
              <strong>Generated Images:</strong> Subject to the terms of the underlying AI models (e.g., Replicate, Flux), you are generally granted commercial ownership rights to the images you generate using our platform. RizzPics.ai does not claim copyright ownership over your generated results.
            </p>
            <p>
              <strong>Platform IP:</strong> The Service and its original content (excluding Content provided by users), features, and functionality are and will remain the exclusive property of RizzPics.ai and its licensors.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">5. Limitation of Liability</h2>
            <p className="uppercase text-sm tracking-wider font-bold text-gray-400 mb-4">
              Please read this section carefully as it limits the liability of RizzPics.ai to you.
            </p>
            <p className="mb-4">
              IN NO EVENT SHALL RIZZPICS.AI, NOR ITS DIRECTORS, EMPLOYEES, PARTNERS, AGENTS, SUPPLIERS, OR AFFILIATES, BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM (I) YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICE; (II) ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICE; (III) ANY CONTENT OBTAINED FROM THE SERVICE; AND (IV) UNAUTHORIZED ACCESS, USE OR ALTERATION OF YOUR TRANSMISSIONS OR CONTENT, WHETHER BASED ON WARRANTY, CONTRACT, TORT (INCLUDING NEGLIGENCE) OR ANY OTHER LEGAL THEORY, WHETHER OR NOT WE HAVE BEEN INFORMED OF THE POSSIBILITY OF SUCH DAMAGE.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">6. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">7. Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, you are no longer authorized to use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 font-oswald uppercase">8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us:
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
