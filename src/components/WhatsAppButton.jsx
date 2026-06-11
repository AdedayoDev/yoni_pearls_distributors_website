import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      href='https://wa.me/2347050704719?text=I%20want%20to%20be%20a%20distributor'
      target='_blank'
      rel='noreferrer noopener'
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className='inline-flex items-center justify-center gap-3 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white shadow-soft shadow-[#25d366]/20 transition-transform duration-300 hover:-translate-y-0.5'
    >
      <span className='inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10'>
        <svg
          viewBox='0 0 24 24'
          fill='currentColor'
          className='h-4 w-4'
          aria-hidden='true'
        >
          <path d='M20.52 3.48a11.93 11.93 0 00-16.91 0 11.94 11.94 0 000 16.91l-1.5 5.49 5.74-1.51a11.93 11.93 0 0016.91-16.91zm-4.89 12.02c-.32.89-1.9 1.69-2.6 1.78-.7.1-1.52.14-3.18-.51a12.39 12.39 0 01-3.66-2.4 12.26 12.26 0 01-2.4-3.66c-.65-1.66-.61-2.48-.5-3.18.1-.71.92-2.28 1.78-2.6.39-.14.82-.2 1.25-.2.48 0 .95.08 1.39.24.68.24 1.06.53 1.23.7.15.15.25.33.31.5.07.18.06.35.01.52-.07.24-.24.55-.42.79-.18.25-.37.44-.56.63-.18.18-.33.34-.18.66.16.33.7 1.16.76 1.25.08.12.14.26.03.44-.12.18-.18.28-.36.45-.18.16-.38.35-.53.53-.17.2-.34.4-.16.71.16.28.74 1.22 1.6 1.98 1.1.99 2.03 1.27 2.34 1.41.31.14.49.12.67-.07.18-.18.78-.91.98-1.23.2-.33.39-.3.67-.18.28.12 1.77.84 2.08.99.31.16.52.24.6.38.1.16.1.99-.22 1.89z' />
        </svg>
      </span>
      Become A Distributor On WhatsApp
    </motion.a>
  );
}
