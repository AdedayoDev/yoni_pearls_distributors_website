import { motion } from "framer-motion";
import Button from "./Button";

export default function Hero() {
  return (
    <section className='relative overflow-hidden bg-gradient-to-br from-[#f9eff6] via-[#fff9fb] to-[#f5e2f0] px-5 pb-16 pt-16 sm:px-8 lg:px-12'>
      <div className='absolute inset-x-0 top-0 h-72 bg-hero-glow opacity-90' />
      <div className='relative mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:gap-16'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className='max-w-2xl rounded-[2rem] border border-white/60 bg-white/80 p-8 shadow-soft backdrop-blur-xl sm:p-10 lg:p-12'
        >
          <div className='inline-flex items-center gap-3 rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold text-[#8e4c92] shadow-sm shadow-[#d8b6d9]/40'>
            Distributor Opportunity
          </div>
          <h1 className='mt-8 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl'>
            Women, Did You Know You Can Earn An Extra{" "}
            <span className='bg-gradient-to-r from-[#b24ea1] via-[#9e53b4] to-[#7c3d9d] bg-clip-text text-transparent'>
              ₦100,000 Monthly
            </span>{" "}
            In This Economy?
          </h1>
          <p className='mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg'>
            Without opening a shop, hiring staff, or spending your entire day
            selling.
          </p>
          <p className='mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base'>
            Join our growing network of Yoni Pearls distributors and earn from a
            product that women are already buying every day.
          </p>
          <div className='mt-10 flex flex-col gap-4 sm:flex-row'>
            <Button href='#final-cta' className='w-full sm:w-auto'>
              Become A Distributor
            </Button>
            <div className='flex items-center rounded-full bg-[#fbe7f4] px-4 py-3 text-sm font-medium text-[#7d4f85] shadow-sm shadow-[#d5b4d2]/20'>
              No inventory risk. Built for women entrepreneurs.
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className='relative mx-auto w-full max-w-md rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:max-w-lg'
        >
          <div className='absolute -left-10 top-8 h-20 w-20 rounded-full bg-[#f8d6ee]/80 blur-3xl' />
          <div className='absolute -right-10 bottom-8 h-20 w-20 rounded-full bg-[#c79bd5]/70 blur-3xl' />
          <div className='relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#fde8f7] via-[#fff6fb] to-[#efdbf1] p-8 text-center'>
            <div className='mx-auto w-full max-w-4xl'>
              <div className='hidden sm:block'>
                <div className='relative h-[360px]'>
                  <div className='absolute left-0 top-10 h-64 w-44 overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-xl shadow-[#d8b0d8]/20 transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.02]'>
                    <img
                      src='/about-2.jpeg'
                      alt='Yoni Pearls product preview 1'
                      className='h-full w-full object-cover'
                    />
                  </div>
                  <div className='absolute left-1/2 top-0 h-[360px] w-72 -translate-x-1/2 overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_30px_80px_rgba(140,66,140,0.18)] transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.03]'>
                    <img
                      src='/WhatsApp Image 2026-05-29 at 19.11.35.jpeg'
                      alt='Yoni Pearls product preview 2'
                      className='h-full w-full object-cover'
                    />
                  </div>
                </div>
              </div>

              <div className='sm:hidden grid gap-4'>
                {[
                  "/about-2.jpeg",
                  "/WhatsApp Image 2026-05-29 at 19.11.35.jpeg",
                  
                ].map((src, index) => (
                  <div
                    key={src}
                    className='overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-xl shadow-[#d8b0d8]/20 transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.01]'
                  >
                    <img
                      src={src}
                      alt={`Yoni Pearls preview ${index + 1}`}
                      className='h-64 w-full object-cover'
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className='mt-8 text-left'>
            <div className='inline-flex items-center gap-3 rounded-full bg-[#f9e7f2] px-4 py-3 text-lg font-semibold text-[#7e3e8e] shadow-sm shadow-[#e6c7e7]/60 sm:text-xl'>
              <span className='grid h-11 w-11 place-items-center rounded-3xl bg-[#f3d8ea] text-xl text-[#8f4c8d]'>
                ✓
              </span>
              Yoni Pearls Helps With The Following Gynecological Issues
            </div>
            <div className='mt-6 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3'>
              {[
                "PCOS",
                "Cyst",
                "Irregular Menstrual Cycle",
                "Cramps",
                "Foul Odour",
                "Yeast Infection",
                "STDs",
                "Fibroids",
                "Endometriosis",
                "Vaginal Dryness",
                "Blocked Tubes",
                "Bladder Issues",
                "UTI",
                "Infertility",
              ].map((condition) => (
                <div
                  key={condition}
                  className='flex items-center gap-3 rounded-full border border-[#f1d4e6] bg-white/90 px-4 py-3 text-base font-semibold text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#fbf0f8]'
                >
                  <span className='inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f8def1] text-sm text-[#a65cae]'>
                    ✓
                  </span>
                  {condition}
                </div>
              ))}
            </div>
            <div className='mt-6 rounded-3xl bg-[#faf1fb] px-4 py-3 text-slate-500 shadow-sm'>
              Professional support, flexible packaging, and bonuses for early
              registrants.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
