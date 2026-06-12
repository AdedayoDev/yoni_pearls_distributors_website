import { motion } from "framer-motion";
import Section from "./Section";

const packages = [
  { title: "50 Pearls", subtitle: "Minimum Distributor Order", accent: "soft" },
  {
    title: "100 Pearls",
    subtitle: "Growing Distributor Package",
    accent: "medium",
  },
  {
    title: "200 Pearls",
    subtitle: "Serious Business Package",
    accent: "strong",
  },
];

export default function MOQSection() {
  return (
    <Section
      title='Distributor Packages'
      subtitle='Choose the quantity that fits your goals.'
      className='bg-[#fbf5fc]'
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className='mt-10 grid gap-6 lg:grid-cols-3'
      >
        {packages.map((pack, index) => (
          <div
            key={pack.title}
            className='rounded-[2rem] border border-[#ebdef0] bg-white p-7 shadow-soft'
          >
            <div className='mb-5 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-[#f7e3f7] text-2xl text-[#9f5ea5]'>
              {index + 1}
            </div>
            <h3 className='text-2xl font-semibold text-slate-950'>
              {pack.title}
            </h3>
            <p className='mt-3 text-sm text-slate-600'>{pack.subtitle}</p>
            <div className='mt-6 rounded-[1.5rem] bg-gradient-to-br from-[#fbebf8] to-[#f4e4f7] p-4 text-sm font-semibold text-[#7b4a90] shadow-sm'>
              Start with confidence and move to higher volume as sales grow.
            </div>
          </div>
        ))}
      </motion.div>
      <div className='mt-10 rounded-[2rem] border border-[#ecd4ed] bg-[#fff4fb] p-6 text-sm text-slate-600 shadow-sm'>
        <strong className='text-[#814c94]'>Notice:</strong> All distributor
        orders are processed after payment confirmation and shipped promptly.
      </div>
    </Section>
  );
}
