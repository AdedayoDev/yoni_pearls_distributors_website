import { motion } from "framer-motion";
import Section from "./Section";

const items = [
  "Sales training",
  "Marketing guidance",
  "Customer acquisition tips",
  "WhatsApp selling strategies",
  "Ongoing support",
];

export default function TrainingBonus() {
  return (
    <Section className='bg-white py-16'>
      <div className='mx-auto max-w-5xl rounded-[2rem] border border-[#f1d9f1] bg-gradient-to-br from-[#fff2fb] via-[#f9eeff] to-[#f6e5f7] p-10 shadow-soft'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className='flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between'
        >
          <div className='space-y-5 lg:max-w-xl'>
            <div className='inline-flex items-center gap-3 rounded-full bg-[#f7dcf2] px-4 py-2 text-sm font-semibold text-[#8a4d95] shadow-sm shadow-[#e8c7e6]/40'>
              <span className='text-lg'>📣</span>
              Announcement-style support
            </div>
            <div>
              <h2 className='text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl'>
                Don't Know How To Sell? We'll Show You.
              </h2>
              <p className='mt-4 text-base leading-8 text-slate-600'>
                You don't need previous sales experience. We provide guidance,
                sales tips, customer acquisition strategies, and practical
                support to help distributors confidently market and sell Yoni
                Pearls.
              </p>
            </div>
          </div>

          <div className='rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-[#f3d7ef]'>
            <div className='text-sm font-semibold uppercase tracking-[0.24em] text-[#7f4e94]'>
              What you get
            </div>
            <div className='mt-6 space-y-4'>
              {items.map((item) => (
                <div
                  key={item}
                  className='flex items-start gap-3 rounded-3xl bg-[#fbf1fd] px-5 py-4 text-sm text-slate-700'
                >
                  <span className='mt-1 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-[#f3d7ef] text-[#8c4e98]'>
                    ✓
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
