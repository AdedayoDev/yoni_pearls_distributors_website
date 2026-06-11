import { motion } from "framer-motion";

export default function Button({
  href,
  children,
  className = "",
  target,
  onClick,
  type = "button",
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#d66bb9] via-[#a755b2] to-[#7b41a1] px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#d6b0df]/30";

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer noopener" : undefined}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={`${baseClasses} ${className}`}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${className}`}
    >
      {children}
    </motion.button>
  );
}
