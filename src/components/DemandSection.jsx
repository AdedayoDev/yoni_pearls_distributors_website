import { motion } from "framer-motion";
import Section from "./Section";

export default function DemandSection() {
  return (
    <Section
      title='Why This Opportunity Makes Sense'
      subtitle='Strong profit margins, consistent demand, and repeat customer potential.'
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className='mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]'
      >
        <div className='rounded-[2rem] border border-[#f0e4f4] bg-[#fcf5fb] p-8 shadow-soft'>
          <p className='text-base leading-8 text-slate-600 sm:text-lg'>
            We currently sell Yoni Pearls at{" "}
            <span className='font-semibold text-[#8c4f96]'>
              ₦1,500 per pair
            </span>{" "}
            and customers continue to purchase consistently.
          </p>
          <div className='mt-8 space-y-6'>
            <div className='rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-[#ebd4f0]'>
              <div className='text-sm font-semibold uppercase tracking-[0.24em] text-[#7b4891]'>
                Profit Example
              </div>
              <div className='mt-4 grid gap-4 sm:grid-cols-3'>
                <div className='rounded-3xl bg-[#faf1fb] p-4 text-sm text-slate-700'>
                  Purchase Price:{" "}
                  <span className='font-semibold text-[#8c4f96]'>₦500</span>
                </div>
                <div className='rounded-3xl bg-[#f6e4f6] p-4 text-sm text-slate-700'>
                  Your Selling Price:{" "}
                  <span className='font-semibold text-[#8c4f96]'>₦1,000</span>
                </div>
                <div className='rounded-3xl bg-[#fde7f3] p-4 text-sm text-slate-700'>
                  Profit Per Pair:{" "}
                  <span className='font-semibold text-[#8c4f96]'>₦500</span>
                </div>
              </div>
            </div>
            <div className='rounded-[1.5rem] bg-gradient-to-r from-[#f8e0f7] to-[#faeff5] p-6 shadow-md shadow-[#d9b1de]/30 ring-1 ring-[#f3d7ef]'>
              <div className='text-sm font-semibold uppercase tracking-[0.22em] text-[#7d4b91]'>
                Monthly Goal
              </div>
              <div className='mt-4 text-2xl font-semibold text-[#5b3170]'>
                200 Pairs Sold × ₦500 Profit = ₦100,000 Monthly Profit
              </div>
            </div>
          </div>
        </div>

        <div className='rounded-[2rem] border border-[#f0e4f4] bg-white p-7 shadow-soft'>
          <div className='mt-8 space-y-5 text-slate-600'>
          
            <div className='grid gap-4 sm:grid-cols-2'>
              {[
                "High demand for women’s wellness",
                "Simple retail margins",
                "Repeat purchase potential",
                "Fast reorder cycles",
              ].map((item) => (
                <div
                  key={item}
                  className='rounded-3xl bg-[#faf5fe] p-4 text-sm text-slate-700 shadow-sm'
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
