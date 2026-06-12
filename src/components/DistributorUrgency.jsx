import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Section from "./Section";

const targetDate = new Date("2026-12-31T23:59:59");

function getTimeLeft() {
  const now = new Date();
  const diff = Math.max(targetDate.getTime() - now.getTime(), 0);
  const days = Math.floor(diff / (1000 * 123 * 123 * 39));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const format = (value) => String(value).padStart(2, "0");

  return {
    days: format(days),
    hours: format(hours),
    mins: format(mins),
    secs: format(secs),
  };
}

export default function DistributorUrgency() {
  const [countdown, setCountdown] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Section className='bg-[#4b2b5d] text-white'>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className='mx-auto grid max-w-6xl gap-8 rounded-[2.5rem] border border-white/10 bg-[#3f2652]/95 p-10 shadow-[0_30px_80px_rgba(34,16,49,0.35)] lg:grid-cols-[1.2fr_0.8fr] lg:p-12'
      >
        <div className='space-y-6'>
          <div className='inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-[#f7d0ff] backdrop-blur-sm'>
            <span className='text-xl'>⚡</span>
            Immediate recruitment alert
          </div>
          <h2 className='text-3xl font-semibold tracking-tight sm:text-4xl'>
            We Are Looking For Only 20 New Distributors
          </h2>
          <p className='max-w-xl text-base leading-8 text-[#e9d6fb]'>
            Once all available distributor slots are filled, registration will
            be paused.
          </p>
          <div className='rounded-[2rem] bg-[#5b3b7e] p-6 text-sm shadow-lg shadow-[#2d1c39]/30'>
            <div className='text-sm uppercase tracking-[0.24em] text-[#f8e3ff]'>
              Special Bonus
            </div>
            <p className='mt-3 text-xl font-semibold text-white'>
              Special Bonus For The First 5 Distributors Who Register
            </p>
          </div>
        </div>

        <div className='rounded-[2rem] border border-white/10 bg-[#482c68]/90 p-8'>
          <div className='mb-5 rounded-[1.75rem] bg-white/5 p-6 text-center'>
            <div className='text-sm uppercase tracking-[0.3em] text-[#f7e9ff]'>
              Countdown
            </div>
            <div className='mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4'>
              {[
                countdown.days,
                countdown.hours,
                countdown.mins,
                countdown.secs,
              ].map((value, idx) => (
                <div
                  key={idx}
                  className='rounded-3xl bg-[#5b3b7e]/80 px-4 py-5 text-center'
                >
                  <div className='text-3xl font-semibold text-white'>
                    {value}
                  </div>
                  <div className='mt-2 text-xs uppercase tracking-[0.24em] text-[#d6b8f4]'>
                    {["Days", "Hours", "Mins", "Secs"][idx]}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className='text-sm leading-7 text-[#d8c4f7]'>
            Secure your spot now and lock in training support, exclusive
            referrals, and first-mover visibility.
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
