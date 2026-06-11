import { motion } from "framer-motion";
import Section from "./Section";

const stats = [
  "Millions of women experience menstrual discomfort yearly",
  "Millions seek feminine wellness products annually",
  "Growing demand for alternative wellness solutions",
  "Increasing awareness of women’s intimate health",
];

export default function ProductIntro() {
  return (
    <Section
      title='Introducing Yoni Pearls'
      subtitle='A feminine wellness product built for modern women and high demand.'
      className='bg-white'
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className='mx-auto mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]'
      >
        <div className='space-y-6 rounded-[2rem] border border-[#f2e4f0] bg-[#fff9fb] p-8 shadow-soft'>
          <p className='text-base leading-8 text-slate-600 sm:text-lg'>
            Women’s wellness products continue to be one of the fastest-growing
            health and personal care categories worldwide. Many women actively
            seek products that support feminine wellness, comfort, hygiene, and
            confidence.
          </p>
          <p className='text-sm leading-7 text-slate-500'>
            Yoni Pearls has become a highly requested wellness product among
            women looking to support their feminine wellness journey. The
            growing demand creates a unique business opportunity for
            distributors.
          </p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          {stats.map((item, index) => (
            <div
              key={index}
              className='rounded-[1.75rem] border border-[#f2d7ef] bg-[#fdf5fb] p-5 text-sm text-slate-700 shadow-sm'
            >
              <div className='mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5daf1] text-xl font-bold text-[#a25aa7]'>
                {index + 1}
              </div>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
