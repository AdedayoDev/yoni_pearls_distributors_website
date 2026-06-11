export default function Section({
  id,
  title,
  subtitle,
  children,
  className = "",
}) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-6xl px-5 py-16 md:px-8 ${className}`}
    >
      <div className='mx-auto max-w-3xl text-center'>
        {title && (
          <h2 className='text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl'>
            {title}
          </h2>
        )}
        {subtitle && (
          <p className='mt-4 text-sm text-slate-600 sm:text-base'>{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}
