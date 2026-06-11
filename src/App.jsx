import Hero from "./components/Hero";
import ProductIntro from "./components/ProductIntro";
import DemandSection from "./components/DemandSection";
import MOQSection from "./components/MOQSection";
import TrainingBonus from "./components/TrainingBonus";
import DistributorUrgency from "./components/DistributorUrgency";
import CTASection from "./components/CTASection";

function App() {
  return (
    <div className='min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,214,229,0.28),_transparent_35%),linear-gradient(180deg,_#fff_eff,_#f8eaf3)] text-slate-950'>
      <div className='mx-auto max-w-7xl'>
        <header className='sticky top-0 z-40 bg-white/90 border-b border-pink-100/80 backdrop-blur-md'>
          <div className='mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8'>
            <div>
              <p className='text-sm font-semibold uppercase tracking-[0.3em] text-[#8e4c8f]'>
                Yoni Pearls
              </p>
              <p className='text-xs text-slate-500'>
                Distributor Recruitment Program
              </p>
            </div>
            <nav className='hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex'>
              <a
                href='#introducing'
                className='transition hover:text-[#8e4c8f]'
              >
                Introducing
              </a>
              <a href='#demand' className='transition hover:text-[#8e4c8f]'>
                Why It Works
              </a>
              <a href='#packages' className='transition hover:text-[#8e4c8f]'>
                Packages
              </a>
            </nav>
          </div>
        </header>

        <main>
          <Hero />
          <section id='introducing'>
            <ProductIntro />
          </section>
          <section id='demand'>
            <DemandSection />
          </section>
          <section id='packages'>
            <MOQSection />
          </section>
          <TrainingBonus />
          <DistributorUrgency />
          <CTASection />
        </main>

        <footer className='border-t border-pink-100/80 bg-white/80 py-8 text-center text-sm text-slate-600 backdrop-blur-sm'>
          <p className='font-semibold text-slate-900'>
            Yoni Pearls Distributor Program
          </p>
          <p className='mt-2'>Empowering women through opportunity.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
