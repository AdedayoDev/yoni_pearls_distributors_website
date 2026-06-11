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
            
            <div className='h-[280px] rounded-[1.5rem] bg-[radial-gradient(circle_at_top,_rgba(188,100,160,0.16),_transparent_40%),linear-gradient(180deg,_rgba(255,255,255,0.95),_rgba(250,228,245,0.95))] p-6 shadow-inner shadow-[#f1d7eb]/60'>
              <div className='mx-auto flex h-full max-w-[240px] flex-col items-center justify-center rounded-[1.25rem] bg-[#fdf5fb] p-6 text-left shadow-lg shadow-[#d8b0d8]/20'>
                <div className='mb-4 inline-flex rounded-full bg-[#f3d8e9] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7e4d80]'>
                  Product Preview
                </div>
                <div className='flex h-52 w-full items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-[#f8d5ee] to-[#ecd3ed] p-4 text-slate-800'>
                  <img
                    src='/WhatsApp Image 2026-05-29 at 19.11.34.jpeg'
                    alt='WhatsApp preview'
                    className='h-full w-full rounded-[1.25rem] object-contain'
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='mt-8 space-y-3 text-left text-sm text-slate-600'>
            <p className='rounded-3xl bg-[#fff1f8] px-4 py-3 font-medium text-[#8f4c8d]'>
              Distributor program designed for confident women building a
              wellness business.
            </p>
            <p className='rounded-3xl bg-[#faf1fb] px-4 py-3 text-slate-500'>
              Professional support, flexible packaging, and bonuses for early
              registrants.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
