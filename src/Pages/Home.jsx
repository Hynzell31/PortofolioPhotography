import React, { useState, useEffect, useCallback, memo } from "react"
import { Helmet } from "react-helmet-async"
import { Mail, ExternalLink, Instagram, Sparkles } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'

/* ── WhatsApp icon SVG ─────────────────────────────── */
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

/* ── Camera Animation — auto-shoots every 6s ─────────── */
const CameraAnimation = memo(() => {
  const [shooting, setShooting] = React.useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShooting(true);
      setTimeout(() => setShooting(false), 1200);
    }, 6000);
    // fire once immediately after 1s
    const first = setTimeout(() => { setShooting(true); setTimeout(() => setShooting(false), 1200); }, 1000);
    return () => { clearInterval(interval); clearTimeout(first); };
  }, []);

  return (
  <div className="relative w-full h-full flex items-center justify-center select-none">
    {/* Ambient glow */}
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: 320, height: 320,
        background: `radial-gradient(circle, ${shooting ? 'rgba(217,119,6,0.22)' : 'rgba(120,70,10,0.09)'} 0%, transparent 70%)`,
        transform: shooting ? 'scale(1.2)' : 'scale(1)',
        transition: 'all 0.5s ease',
      }}
    />

    {/* Camera body */}
    <div
      className="relative"
      style={{
        filter: shooting ? 'drop-shadow(0 0 28px rgba(217,119,6,0.4))' : 'drop-shadow(0 8px 32px rgba(0,0,0,0.5))',
        transform: shooting ? 'scale(1.03) rotate(-0.5deg)' : 'scale(1) rotate(0deg)',
        transition: 'all 0.4s ease',
      }}
    >
      <svg
        viewBox="0 0 340 260"
        width="340"
        height="260"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        {/* Defs */}
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d2d3f" />
            <stop offset="100%" stopColor="#18182a" />
          </linearGradient>
          <linearGradient id="lensGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="50%" stopColor="#0d0d1a" />
            <stop offset="100%" stopColor="#1a1a2e" />
          </linearGradient>
          <linearGradient id="lensShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
          <radialGradient id="lensCore" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#92400e" stopOpacity="0.5" />
            <stop offset="40%" stopColor="#78350f" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0d0d0a" stopOpacity="1" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <clipPath id="bodyClip">
            <rect x="30" y="60" width="280" height="175" rx="18" />
          </clipPath>
        </defs>

        {/* Camera body */}
        <rect x="30" y="60" width="280" height="175" rx="18" fill="url(#bodyGrad)" stroke="#3d3d5c" strokeWidth="1.5" />

        {/* Top ridge */}
        <rect x="50" y="42" width="120" height="22" rx="8" fill="#252538" stroke="#3d3d5c" strokeWidth="1" />

        {/* Shutter button */}
        <circle cx="90" cy="53" r="10" fill="#1a1a2e" stroke="#5a5a8a" strokeWidth="1" />
        <circle cx="90" cy="53" r="6" fill={shooting ? '#f59e0b' : '#d97706'} opacity="0.9" />
        {shooting && (
          <circle cx="90" cy="53" r="9" fill="none" stroke="#f59e0b" strokeWidth="1.5" opacity="0.7">
            <animate attributeName="r" values="6;14;6" dur="0.6s" repeatCount="1" />
            <animate attributeName="opacity" values="0.7;0;0.7" dur="0.6s" repeatCount="1" />
          </circle>
        )}

        {/* Mode dial */}
        <circle cx="135" cy="50" r="8" fill="#1e1e30" stroke="#4a4a6a" strokeWidth="1" />
        <line x1="135" y1="43" x2="135" y2="47" stroke="#d97706" strokeWidth="1.5" />

        {/* Flash hotshoe */}
        <rect x="160" y="44" width="50" height="10" rx="3" fill="#1e1e30" stroke="#3d3d5c" strokeWidth="1" />

        {/* Lens barrel outer */}
        <circle cx="155" cy="148" r="80" fill="#1a1a2e" stroke="#3d3d5c" strokeWidth="2" />
        <circle cx="155" cy="148" r="72" fill="#141425" stroke="#2d2d4a" strokeWidth="1" />
        {/* Lens rings */}
        <circle cx="155" cy="148" r="65" fill="none" stroke="#252540" strokeWidth="2" />
        <circle cx="155" cy="148" r="55" fill="none" stroke="#1e1e35" strokeWidth="1.5" />
        <circle cx="155" cy="148" r="48" fill="url(#lensGrad)" stroke="#2d2d50" strokeWidth="1.5" />
        {/* Lens inner */}
        <circle cx="155" cy="148" r="40" fill="url(#lensCore)" />
        {/* Lens reflection */}
        <ellipse cx="143" cy="136" rx="12" ry="8" fill="url(#lensShine)" opacity="0.7" transform="rotate(-20 143 136)" />
        <circle cx="168" cy="158" r="4" fill="white" opacity="0.07" />
        {/* Lens front element */}
        <circle cx="155" cy="148" r="32" fill="none" stroke="#3d3d70" strokeWidth="1" />
        <circle cx="155" cy="148" r="22" fill="none" stroke="#4a4a80" strokeWidth="0.8" />

        {/* Focus ring texture marks */}
        {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const r1 = 68, r2 = 72;
          return (
            <line
              key={i}
              x1={155 + r1 * Math.cos(rad)} y1={148 + r1 * Math.sin(rad)}
              x2={155 + r2 * Math.cos(rad)} y2={148 + r2 * Math.sin(rad)}
              stroke="#3a3a5a" strokeWidth="1.5"
            />
          );
        })}

        {/* Viewfinder */}
        <rect x="250" y="80" width="42" height="32" rx="5" fill="#12121e" stroke="#3d3d5c" strokeWidth="1" />
        <rect x="254" y="84" width="34" height="24" rx="3" fill="#0a0a18" />
        {shooting && (
          <rect x="254" y="84" width="34" height="24" rx="3" fill="#d97706" opacity="0.12">
            <animate attributeName="opacity" values="0.12;0.25;0.12" dur="0.4s" repeatCount="1" />
          </rect>
        )}
        {/* Viewfinder crosshair */}
        <line x1="271" y1="88" x2="271" y2="104" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />
        <line x1="258" y1="96" x2="284" y2="96" stroke="#ffffff" strokeWidth="0.5" opacity="0.3" />

        {/* Control buttons right */}
        <circle cx="300" cy="130" r="6" fill="#1e1e30" stroke="#4a4a6a" strokeWidth="1" />
        <circle cx="317" cy="118" r="5" fill="#1e1e30" stroke="#4a4a6a" strokeWidth="1" />
        <circle cx="317" cy="143" r="5" fill="#1e1e30" stroke="#4a4a6a" strokeWidth="1" />

        {/* LCD Screen */}
        <rect x="240" y="155" width="68" height="52" rx="5" fill="#080810" stroke="#2d2d2a" strokeWidth="1" />
        <rect x="244" y="159" width="60" height="44" rx="3" fill="#0a0a0c" />
        {shooting ? (
          <>
            <rect x="244" y="159" width="60" height="44" rx="3" fill="#1a0f00" />
            <text x="274" y="181" textAnchor="middle" fill="#d97706" fontSize="6" fontFamily="monospace">f/1.8  1/500  ISO200</text>
          </>
        ) : (
          <>
            <text x="274" y="178" textAnchor="middle" fill="#5a4a1a" fontSize="6.5" fontFamily="monospace">ARKFRS</text>
            <text x="274" y="191" textAnchor="middle" fill="#3a2a0a" fontSize="5.5" fontFamily="monospace">PHOTOGRAPHY</text>
            <rect x="258" y="196" width="32" height="4" rx="2" fill="#1e1500" />
          </>
        )}

        {/* Grip texture */}
        {[0,1,2,3,4].map(i => (
          <line key={i} x1="32" y1={80 + i*12} x2="32" y2={87 + i*12} stroke="#3d3d5c" strokeWidth="1.5" />
        ))}

        {/* strap lugs */}
        <rect x="30" y="75" width="8" height="20" rx="4" fill="#252538" stroke="#3d3d5c" strokeWidth="1" />
        <rect x="302" y="75" width="8" height="20" rx="4" fill="#252538" stroke="#3d3d5c" strokeWidth="1" />

        {/* Flash burst on shoot */}
        {shooting && (
          <ellipse cx="185" cy="65" rx="18" ry="5" fill="#fbbf24" opacity="0">
            <animate attributeName="opacity" values="0;0.8;0" dur="0.3s" repeatCount="1" />
          </ellipse>
        )}

        {/* Shutter blink */}
        {shooting && (
          <rect x="30" y="60" width="280" height="175" rx="18" fill="white" opacity="0" clipPath="url(#bodyClip)">
            <animate attributeName="opacity" values="0;0.08;0" dur="0.25s" repeatCount="1" />
          </rect>
        )}
      </svg>
    </div>

    {/* Particles on shoot */}
    {shooting && (
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              background: i % 2 === 0 ? 'rgba(251,191,36,0.7)' : 'rgba(217,119,6,0.6)',
              left: `${25 + i * 11}%`,
              top: `${40 + (i % 3) * 12}%`,
              animation: `shoot-particle 1s ease-out forwards`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
    )}

    <style>{`
      @keyframes shoot-particle {
        0%   { transform: translateY(0) scale(1); opacity: 0.8; }
        100% { transform: translateY(-30px) scale(0); opacity: 0; }
      }
    `}</style>
  </div>
  );
});

const StatusBadge = memo(() => (
  <div className="inline-block lg:mx-0" data-aos="zoom-in" data-aos-delay="400">
    <div className="flex flex-row items-center gap-3">
      {/* Brand Badge */}
      <div className="relative px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25">
        <span className="bg-gradient-to-r from-[#d97706] to-[#fbbf24] text-transparent bg-clip-text sm:text-sm text-[0.7rem] font-bold tracking-widest uppercase">
          Arkfrs
        </span>
      </div>

      {/* Action Badge */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#d97706] to-[#f59e0b] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        <div className="relative px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-amber-500/20">
          <span className="bg-gradient-to-r from-[#d97706] to-[#fbbf24] text-transparent bg-clip-text sm:text-sm text-[0.7rem] font-medium flex items-center tracking-widest uppercase">
            <Sparkles className="sm:w-3.5 sm:h-3.5 w-3 h-3 mr-2 text-amber-400" />
            Ready to Capture Your Story!
          </span>
        </div>
      </div>
    </div>
  </div>
));

const MainTitle = memo(() => (
  <div className="space-y-1" data-aos="fade-up" data-aos-delay="600">
    <h1 className="font-bold tracking-tight leading-tight" style={{ fontSize: 'clamp(1.8rem, 4.5vw, 3.2rem)' }}>
      <span className="relative inline-block">
        <span
          className="absolute -inset-1 -z-10 rounded-md blur-xl"
          style={{ background: 'rgba(180, 90, 10, 0.20)' }}
        ></span>
        <span className="relative" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          Photography
        </span>
        <span className="relative" style={{ background: 'linear-gradient(180deg, #ffffff 30%, #f59e0b 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> &</span>
      </span>
      <br />
      <span className="relative inline-block mt-1">
        <span
          className="absolute -inset-1 -z-10 rounded-md blur-xl"
          style={{ background: 'rgba(217, 119, 6, 0.20)' }}
        ></span>
        <span className="relative text-white">
          Videography
        </span>
      </span>
    </h1>
  </div>
));

const TechStack = memo(({ tech }) => (
  <div className="px-4 py-1.5 hidden sm:block rounded-full bg-amber-500/5 backdrop-blur-sm border border-amber-500/15 text-xs text-amber-300/70 hover:bg-amber-500/10 hover:border-amber-500/30 tracking-widest uppercase transition-all duration-300">
    {tech}
  </div>
));

const CTAButton = memo(({ href, text, icon: Icon }) => (
  <a href={href}>
    <button className="group relative w-[150px]">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#92400e] to-[#d97706] rounded-xl opacity-40 blur-md group-hover:opacity-80 transition-all duration-700"></div>
      <div className="relative h-11 bg-[#030014] backdrop-blur-xl rounded-lg border border-amber-500/20 leading-none overflow-hidden">
        <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r from-[#92400e]/20 to-[#d97706]/20"></div>
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-sm group-hover:gap-3 transition-all duration-300">
          <span className="text-amber-200/80 group-hover:text-amber-100 font-medium z-10 tracking-wide">
            {text}
          </span>
          <Icon className={`w-4 h-4 text-amber-400/70 group-hover:text-amber-300 ${text === 'Contact' ? 'group-hover:translate-x-1' : 'group-hover:rotate-45'} transform transition-all duration-300 z-10`} />
        </span>
      </div>
    </button>
  </a>
));

const SocialLink = memo(({ icon: Icon, link, label }) => (
  <a href={link} target="_blank" rel="noopener noreferrer" aria-label={label}>
    <button className="group relative p-3" aria-label={label}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#92400e] to-[#d97706] rounded-xl blur opacity-15 group-hover:opacity-40 transition duration-300"></div>
      <div className="relative rounded-xl bg-black/50 backdrop-blur-xl p-2 flex items-center justify-center border border-amber-500/15 group-hover:border-amber-400/30 transition-all duration-300">
        <Icon className="w-5 h-5 text-amber-400/60 group-hover:text-amber-300 transition-colors" />
      </div>
    </button>
  </a>
));

const TYPING_SPEED = 100;
const ERASING_SPEED = 50;
const PAUSE_DURATION = 2000;
const WORDS = ["Capturing Life's Precious Moments", "Creating Timeless Visual Stories"];
const TECH_STACK = ["Timeless", "Cinematic", "Aesthetic", "Storytelling"];
const SOCIAL_LINKS = [
  {
    icon: Instagram,
    link: "https://www.instagram.com/fridzsnputraa?igsh=MXFsMnAyNGpyN2Robw==",
    label: "Instagram fridzsnputraa"
  },
  {
    icon: Instagram,
    link: "https://www.instagram.com/arkans._?igsh=MTdiczVjMnNieHFuMg==",
    label: "Instagram arkans"
  },
  {
    icon: WhatsAppIcon,
    link: "https://wa.me/62085869786858",
    label: "WhatsApp 085869786858"
  },
  {
    icon: WhatsAppIcon,
    link: "https://wa.me/6282350530089",
    label: "WhatsApp 082350530089"
  },
];

const Home = () => {
  const [text, setText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const initAOS = () => {
      AOS.init({ once: true, offset: 10 });
    };
    initAOS();
    window.addEventListener('resize', initAOS);
    return () => window.removeEventListener('resize', initAOS);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    return () => setIsLoaded(false);
  }, []);

  const handleTyping = useCallback(() => {
    if (isTyping) {
      if (charIndex < WORDS[wordIndex].length) {
        setText(prev => prev + WORDS[wordIndex][charIndex]);
        setCharIndex(prev => prev + 1);
      } else {
        setTimeout(() => setIsTyping(false), PAUSE_DURATION);
      }
    } else {
      if (charIndex > 0) {
        setText(prev => prev.slice(0, -1));
        setCharIndex(prev => prev - 1);
      } else {
        setWordIndex(prev => (prev + 1) % WORDS.length);
        setIsTyping(true);
      }
    }
  }, [charIndex, isTyping, wordIndex]);

  useEffect(() => {
    const timeout = setTimeout(handleTyping, isTyping ? TYPING_SPEED : ERASING_SPEED);
    return () => clearTimeout(timeout);
  }, [handleTyping]);

  return (
    <>
      <Helmet>
        <title>Arkfrs — Photography & Videography Service</title>
        <meta name="description" content="Arkfrs Photography & Videography Service — We freeze every precious second of your life and immortalize it into a visual story that will be remembered forever." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://arkfrs.com" />
        <meta property="og:title" content="Arkfrs — Photography & Videography Service" />
        <meta property="og:description" content="Capturing moments that last forever. Professional photography and videography service." />
        <meta property="og:url" content="https://arkfrs.com" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="relative min-h-screen overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%]" id="Home">

        <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
          <div className="container mx-auto min-h-screen">
            <div className="flex flex-col lg:flex-row items-center justify-center h-screen md:justify-between gap-0 sm:gap-12 lg:gap-20">
              {/* Left Column */}
              <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8 text-left lg:text-left order-1 lg:order-1 pt-28 lg:pt-0"
                data-aos="fade-right"
                data-aos-delay="200">
                <div className="space-y-5">
                  <StatusBadge />
                  <MainTitle />

                  {/* Divider line */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-px bg-gradient-to-r from-amber-500/60 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50"></div>
                    <div className="w-10 h-px bg-gradient-to-l from-amber-500/60 to-transparent"></div>
                  </div>

                  {/* Typing Effect */}
                  <div className="h-8 flex items-center" data-aos="fade-up" data-aos-delay="800">
                    <span className="text-lg md:text-xl text-white/40 font-light tracking-wide">
                      {text}
                    </span>
                    <span className="w-[2px] h-5 bg-amber-400/50 ml-1 animate-pulse"></span>
                  </div>

                  {/* Description */}
                  <p className="text-sm md:text-base text-white/35 max-w-xl leading-relaxed font-light"
                    data-aos="fade-up"
                    data-aos-delay="1000">
                    Kami hadir untuk membekukan setiap detik berharga dalam hidup Anda, dan mengabadikannya menjadi sebuah cerita visual yang akan dikenang sepanjang masa.
                  </p>

                  {/* Style Tags */}
                  <div className="flex flex-wrap gap-3 justify-start" data-aos="fade-up" data-aos-delay="1200">
                    {TECH_STACK.map((tech, index) => (
                      <TechStack key={index} tech={tech} />
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-row gap-3 w-full justify-start" data-aos="fade-up" data-aos-delay="1400">
                    <CTAButton href="#Portofolio" text="Gallery" icon={ExternalLink} />
                    <CTAButton href="#Contact" text="Contact" icon={Mail} />
                  </div>

                  {/* Social Links */}
                  <div className="hidden sm:flex gap-4 justify-start" data-aos="fade-up" data-aos-delay="1600">
                    {SOCIAL_LINKS.map((social, index) => (
                      <SocialLink key={index} {...social} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Camera Animation */}
              <div
                className="w-full py-0 md:py-[10%] sm:py-0 lg:w-1/2 h-[260px] sm:h-[400px] lg:h-[600px] xl:h-[750px] relative flex items-center justify-center order-2 lg:order-2 mt-5 sm:mt-0"
                data-aos="fade-left"
                data-aos-delay="600"
              >
                <div className="relative w-full h-full opacity-90">
                  <div className="absolute inset-0 rounded-3xl blur-3xl opacity-25" style={{ background: 'radial-gradient(circle, rgba(180,100,20,0.12) 0%, transparent 70%)' }} />
                  <div className="relative lg:left-12 z-10 w-full h-full opacity-90">
                    <CameraAnimation />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(Home);