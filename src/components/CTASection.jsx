import { motion } from "framer-motion";
import Section from "./Section";
import WhatsAppButton from "./WhatsAppButton";

export default function CTASection() {
  return (
    <Section
      id='final-cta'
      className='bg-gradient-to-br from-[#f9eef6] via-[#fff4fb] to-[#f7e2f3] py-16'
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className='mx-auto max-w-4xl rounded-[2.5rem] border border-[#f7d8f2] bg-white/95 p-10 shadow-soft'
      >
        <div className='text-center'>
          <div className='inline-flex items-center justify-center gap-3 rounded-full bg-[#f7e1f5] px-5 py-3 text-sm font-semibold text-[#864f95] shadow-sm shadow-[#e8c3ec]/50'>
            Ready to join the team?
          </div>
          <h2 className='mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl'>
            Ready To Become A Distributor?
          </h2>
          <p className='mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
            Message us directly on WhatsApp and we'll show you how to get
            started.
          </p>
          <div className='mt-10 flex justify-center'>
            <WhatsAppButton />
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
