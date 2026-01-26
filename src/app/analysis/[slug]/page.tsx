import { celebrities } from "@/data/celebs";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export async function generateStaticParams() {
  return celebrities.map((celeb) => ({
    slug: celeb.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const celeb = celebrities.find((c) => c.slug === params.slug);
  if (!celeb) return { title: "Celebrity Not Found" };
  
  return {
    title: `${celeb.name} Face Analysis & Jawline Score - RizzPics`,
    description: `Is ${celeb.name} a mogger? Detailed analysis of his face shape, jawline, and canthal tilt. See why he ranks high on the looksmaxxing scale.`,
  };
}

export default function CelebrityAnalysisPage({ params }: { params: { slug: string } }) {
  const celeb = celebrities.find((c) => c.slug === params.slug);

  if (!celeb) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Breadcrumb / Back Link */}
      <div className="mb-8">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">
          ← Back to Home
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Left Column: Image & Stats */}
        <div className="space-y-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl glass-panel border-primary/20 box-glow group">
            {/* Using standard img tag for external URLs to avoid next/image configuration issues for now, or we could use Image if domains are configured */}
            <img 
              src={celeb.image} 
              alt={celeb.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter drop-shadow-lg">
                {celeb.name}
              </h1>
            </div>
          </div>
          
          {/* Quick Stats (Mocked for now as data only has text) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 rounded-xl text-center">
              <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Face Shape</div>
              <div className="text-xl font-bold text-primary">Diamond</div>
            </div>
            <div className="glass-panel p-4 rounded-xl text-center">
              <div className="text-muted-foreground text-xs uppercase tracking-widest mb-1">Jawline</div>
              <div className="text-xl font-bold text-primary">9.8/10</div>
            </div>
          </div>
        </div>

        {/* Right Column: Analysis & CTA */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-primary text-glow">
              Face Analysis Report
            </h2>
            <div className="glass-panel p-6 rounded-2xl space-y-4 text-lg leading-relaxed text-gray-300">
              <p>{celeb.analysis}</p>
              <p>
                {celeb.name}'s features demonstrate the importance of low body fat percentage and proper tongue posture (mewing). 
                His harmony scores suggest elite genetics combined with excellent maintenance.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center space-y-6">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
             
             <h3 className="relative text-2xl font-bold text-white">
               How Do YOU Compare?
             </h3>
             <p className="relative text-muted-foreground">
               Upload your photo to get a detailed face analysis, a 1-10 rating, and personalized advice to improve your looks.
             </p>
             
             <Link 
               href="/" 
               className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black uppercase tracking-widest bg-primary hover:bg-primary-dark transition-all rounded-full hover:scale-105 box-glow"
             >
               Analyze My Face Now
             </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
