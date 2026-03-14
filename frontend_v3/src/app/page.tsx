import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/sections/Hero";
import FeaturedTours from "@/components/sections/FeaturedTours";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BlogPreview from "@/components/sections/BlogPreview";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      
      {/* Featured Tours Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">
                Handpicked Experiences
              </span>
              <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase italic leading-[0.9]">
                Featured <span className="text-accent not-italic">Packages.</span>
              </h2>
            </div>
            <button className="text-sm font-black uppercase italic tracking-widest flex items-center gap-2 group text-muted hover:text-foreground transition-colors">
              View All Tours
              <span className="w-12 h-[2px] bg-muted group-hover:bg-accent group-hover:w-16 transition-all" />
            </button>
          </div>
          
          <FeaturedTours />
        </div>
      </section>

      <WhyChooseUs />
      <BlogPreview />

      {/* Newsletter Section */}
      <section className="py-24 px-6 bg-accent flex items-center justify-center text-center">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl font-heading font-black tracking-tighter uppercase italic text-primary leading-tight mb-8">
            Join the <span className="text-white not-italic">Elite circle.</span>
          </h2>
          <p className="text-primary font-bold mb-10 opacity-80">
            Subscribe to get exclusive early access to luxury tours and corporate travel insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-8 py-5 rounded-2xl bg-white/20 border-white/20 placeholder:text-primary/60 text-primary font-bold focus:outline-none focus:bg-white/40 transition-all" 
            />
            <button className="px-10 py-5 bg-primary text-white rounded-2xl font-black uppercase italic tracking-widest shadow-xl hover:scale-105 transition-transform active:scale-95">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Simple Footer Placeholder */}
      <footer className="py-12 px-6 border-t border-border-premium text-center">
        <p className="text-muted text-xs font-bold uppercase tracking-widest">
          &copy; 2026 UMA INTERNATIONAL TRAVEL. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </main>
  );
}
