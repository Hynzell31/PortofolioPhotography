import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

/* ─── Shutter / Aperture SVG ─────────────────────────── */
const ApertureIcon = ({ size = 80, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="46" stroke="white" strokeWidth="1.5" strokeOpacity="0.3" />
    <circle cx="50" cy="50" r="18" stroke="white" strokeWidth="2" strokeOpacity="0.9" />
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <line
        key={i}
        x1="50"
        y1="50"
        x2={50 + 44 * Math.cos((angle * Math.PI) / 180)}
        y2={50 + 44 * Math.sin((angle * Math.PI) / 180)}
        stroke="white"
        strokeWidth="1"
        strokeOpacity="0.25"
      />
    ))}
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const r1 = 22, r2 = 44;
      const a1 = ((angle - 20) * Math.PI) / 180;
      const a2 = ((angle + 20) * Math.PI) / 180;
      const x1 = 50 + r1 * Math.cos(a1), y1 = 50 + r1 * Math.sin(a1);
      const x2 = 50 + r2 * Math.cos(a1), y2 = 50 + r2 * Math.sin(a1);
      const x3 = 50 + r2 * Math.cos(a2), y3 = 50 + r2 * Math.sin(a2);
      const x4 = 50 + r1 * Math.cos(a2), y4 = 50 + r1 * Math.sin(a2);
      return (
        <polygon
          key={i}
          points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
          fill="white"
          fillOpacity="0.12"
          stroke="white"
          strokeWidth="0.5"
          strokeOpacity="0.4"
        />
      );
    })}
  </svg>
);

/* ─── Film Grain overlay ──────────────────────────────── */
const FilmGrain = () => (
  <div
    className="pointer-events-none fixed inset-0 z-10 opacity-[0.04]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundSize: '128px 128px',
    }}
  />
);

/* ─── Animated shutter lines ─────────────────────────── */
const ShutterLines = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute left-0 right-0 h-px bg-white/5"
        style={{ top: `${(i + 1) * (100 / 7)}%` }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
      />
    ))}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={`v-${i}`}
        className="absolute top-0 bottom-0 w-px bg-white/5"
        style={{ left: `${(i + 1) * (100 / 7)}%` }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ delay: i * 0.08, duration: 0.6, ease: 'easeOut' }}
      />
    ))}
  </div>
);

/* ─── Corner brackets ────────────────────────────────── */
const CornerBrackets = () => {
  const bracket = 'w-8 h-8 border-white/30';
  return (
    <div className="absolute inset-6 pointer-events-none hidden sm:block">
      <div className={`absolute top-0 left-0 border-t border-l ${bracket}`} />
      <div className={`absolute top-0 right-0 border-t border-r ${bracket}`} />
      <div className={`absolute bottom-0 left-0 border-b border-l ${bracket}`} />
      <div className={`absolute bottom-0 right-0 border-b border-r ${bracket}`} />
    </div>
  );
};

/* ─── Typewriter ─────────────────────────────────────── */
const Typewriter = ({ text, delay = 0 }) => {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const start = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(start);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const id = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        i++;
      } else {
        clearInterval(id);
      }
    }, 80);
    return () => clearInterval(id);
  }, [started, text]);

  return (
    <span>
      {displayed}
      <span className="animate-pulse opacity-70">|</span>
    </span>
  );
};

/* ─── Loading bar ────────────────────────────────────── */
const LoadingBar = () => (
  <div className="w-40 sm:w-56 h-px bg-white/10 overflow-hidden rounded-full">
    <motion.div
      className="h-full bg-gradient-to-r from-amber-400/80 via-orange-400/80 to-amber-300/80"
      initial={{ width: '0%' }}
      animate={{ width: '100%' }}
      transition={{ duration: 3, ease: 'easeInOut' }}
    />
  </div>
);

/* ─── Main WelcomeScreen ──────────────────────────────── */
const WelcomeScreen = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [shutterOpen, setShutterOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900, once: false });

    // Shutter opens first
    const openTimer = setTimeout(() => setShutterOpen(true), 300);

    // After 3.8s start exit
    const doneTimer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => onLoadingComplete?.(), 900);
    }, 3800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onLoadingComplete]);

  const containerExit = {
    opacity: 0,
    scale: 1.05,
    filter: 'blur(12px)',
    transition: { duration: 0.9, ease: 'easeInOut' },
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0d0d0d 100%)' }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={containerExit}
        >
          {/* Film grain */}
          <FilmGrain />

          {/* Ambient light blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(180,100,20,0.08) 0%, transparent 70%)',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div
              className="absolute bottom-0 left-0 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(100,60,10,0.06) 0%, transparent 70%)' }}
            />
            <div
              className="absolute top-0 right-0 w-80 h-80 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(60,40,10,0.05) 0%, transparent 70%)' }}
            />
          </div>

          {/* Grid lines */}
          <ShutterLines />

          {/* Corner brackets */}
          <CornerBrackets />

          {/* Main flex layout container */}
          <div className="relative z-10 flex flex-col justify-between items-center min-h-screen py-8 sm:py-10 px-6 overflow-y-auto">

            {/* Top Spacer to balance the layout */}
            <div className="h-4 sm:h-8" />

            {/* Center content */}
            <div className="flex flex-col items-center justify-center gap-6 sm:gap-8 my-auto w-full max-w-lg">

              {/* Aperture icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
                animate={shutterOpen ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-center justify-center"
              >
                {/* Glow ring */}
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: 100, height: 100,
                    background: 'radial-gradient(circle, rgba(217,119,6,0.25) 0%, transparent 70%)',
                  }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <ApertureIcon size={88} />
                </motion.div>
              </motion.div>

              {/* Tag line */}
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={shutterOpen ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-xs sm:text-sm tracking-[0.35em] uppercase text-amber-400/70 font-light"
              >
                — Visual Stories —
              </motion.p>

              {/* Main title */}
              <motion.div
                className="text-center space-y-3 px-4"
                initial={{ opacity: 0, y: 30 }}
                animate={shutterOpen ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1
                  className="font-bold leading-tight tracking-tight pb-2"
                  style={{ fontSize: 'clamp(2rem, 6vw, 4rem)' }}
                >
                  <span className="relative inline-block">
                    <span className="relative" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                      Photography
                    </span>
                    <span className="relative" style={{ background: 'linear-gradient(180deg, #ffffff 30%, #f59e0b 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> &</span>
                  </span>
                  <br />
                  <span className="relative text-white inline-block mt-1">
                    Videography
                  </span>
                </h1>
                <h2
                  className="font-light tracking-[0.25em] uppercase"
                  style={{
                    fontSize: 'clamp(0.9rem, 2.5vw, 1.6rem)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #e5e5e5 45%, #f59e0b 85%, #d97706 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Portofolio
                </h2>
              </motion.div>

              {/* Divider */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={shutterOpen ? { opacity: 1, scaleX: 1 } : {}}
                transition={{ delay: 1.0, duration: 0.7 }}
              >
                <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-amber-500/50" />
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500/60" />
                <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-amber-500/50" />
              </motion.div>

              {/* Typewriter subtitle */}
              <motion.p
                className="text-sm sm:text-base text-white/40 tracking-widest font-light"
                initial={{ opacity: 0 }}
                animate={shutterOpen ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.6 }}
              >
                <Typewriter text="Capturing moments that last forever" delay={1400} />
              </motion.p>

            </div>

            {/* Bottom unified section (loading bar + footer) */}
            <div className="flex flex-col items-center gap-6 mt-auto w-full">
              {/* Loading bar */}
              <motion.div
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0 }}
                animate={shutterOpen ? { opacity: 1 } : {}}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <LoadingBar />
                <span className="text-[10px] tracking-[0.3em] uppercase text-white/20">
                  Loading Experience
                </span>
              </motion.div>

              {/* Bottom meta info */}
              <motion.div
                className="flex justify-center items-center gap-4 px-6"
                initial={{ opacity: 0, y: 10 }}
                animate={shutterOpen ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.6, duration: 0.6 }}
              >
                <span className="text-[10px] tracking-[0.25em] uppercase text-white/20">© 2026 Arkfrs Photography</span>
              </motion.div>
            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;