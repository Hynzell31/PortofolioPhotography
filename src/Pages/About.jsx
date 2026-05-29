import React, { useEffect, memo, useMemo } from "react"
import { Code, Award, Globe, ArrowUpRight, Sparkles, Camera, Video, MessageCircle } from "lucide-react"
import AOS from 'aos'
import 'aos/dist/aos.css'

/* ── WhatsApp Icon ─────────────────────────────────── */
const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

/* ── Header ─────────────────────────────────────────── */
const Header = memo(() => (
  <div className="text-center lg:mb-10 mb-4 px-[5%]">
    <div className="inline-block relative group">
      <h2
        className="text-4xl md:text-5xl font-bold"
        style={{ background: 'linear-gradient(135deg, #ffffff 0%, #e5e5e5 50%, #d1d5db 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        About We
      </h2>
    </div>
    <p
      className="mt-2 text-white/35 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-4 h-4 text-amber-400/60" />
      Transforming ideas into visual experiences
      <Sparkles className="w-4 h-4 text-amber-400/60" />
    </p>
  </div>
));

/* ── Profile Avatar placeholder ─────────────────────── */
const AvatarPlaceholder = memo(({ initials }) => (
  <div className="w-full h-full flex items-center justify-center"
    style={{ background: 'linear-gradient(135deg, #1a0f00 0%, #2d1a00 50%, #1a0f00 100%)' }}>
    <span className="text-6xl font-bold" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
      {initials}
    </span>
  </div>
));

/* ── Profile Card ────────────────────────────────────── */
const ProfileCard = memo(({ name, role, roleIcon: RoleIcon, description, quote, waNumber, photoSrc, initials, objectPosition, delay }) => (
  <div
    className="relative group bg-black/30 backdrop-blur-xl rounded-3xl border border-amber-500/10 overflow-hidden transition-all duration-500 hover:border-amber-500/25 hover:shadow-[0_0_40px_rgba(180,100,20,0.1)]"
    data-aos="fade-up"
    data-aos-duration="900"
    data-aos-delay={delay}
  >
    {/* Subtle gradient bg */}
    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/5 via-transparent to-orange-900/5 pointer-events-none" />

    {/* Photo */}
    <div className="relative h-56 sm:h-64 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 z-10" />
      {photoSrc ? (
        <img
          src={photoSrc}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: objectPosition || 'center' }}
          loading="lazy"
        />
      ) : (
        <AvatarPlaceholder initials={initials} />
      )}
      {/* Role badge */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/20">
        <RoleIcon className="w-3.5 h-3.5 text-amber-400" />
        <span className="text-xs tracking-widest uppercase text-amber-400/80 font-medium">{role}</span>
      </div>
      {/* Glow ring on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top, rgba(217,119,6,0.08) 0%, transparent 70%)' }} />
    </div>

    {/* Content */}
    <div className="p-6 sm:p-8 space-y-4">
      {/* Name */}
      <div>
        <h3
          className="text-2xl sm:text-3xl font-bold"
          style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f0d0a0 40%, #f59e0b 80%, #d97706 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
        >
          {name}
        </h3>
        <div className="mt-1 w-12 h-px bg-gradient-to-r from-amber-500/60 to-transparent" />
      </div>

      {/* Description */}
      <p className="text-sm sm:text-base text-white/40 leading-relaxed">
        {description}
      </p>

      {/* Quote */}
      <div className="relative bg-black/20 border border-amber-500/10 rounded-xl p-4">
        <div className="absolute top-2 left-3 text-amber-500/25">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
          </svg>
        </div>
        <p className="text-xs text-white/30 italic font-light pl-4 tracking-wide">"{quote}"</p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        {/* WhatsApp */}
        <a
          href={`https://wa.me/62${waNumber.replace(/^0/, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1"
        >
          <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 border border-amber-500/30 hover:border-amber-400/50 hover:bg-amber-500/10 text-amber-400/80">
            <WhatsAppIcon className="w-4 h-4" />
            {waNumber}
          </button>
        </a>
        {/* View Gallery */}
        <a href="#Portofolio" className="flex-1">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-white transition-all duration-300 hover:scale-105 border border-amber-500/30 hover:border-amber-400/50"
            style={{ background: 'linear-gradient(135deg, #92400e 0%, #d97706 100%)' }}>
            <Code className="w-4 h-4" />
            View Gallery
          </button>
        </a>
      </div>
    </div>
  </div>
));

/* ── Stat Card ───────────────────────────────────────── */
const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration={1300} className="relative group">
    <div className="relative z-10 bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-amber-500/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
      <div className="flex items-center justify-between mb-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center bg-amber-500/10 border border-amber-500/20 transition-transform group-hover:rotate-6">
          <Icon className="w-8 h-8 text-amber-400/80" />
        </div>
        <span className="text-4xl font-bold text-white" data-aos="fade-up-left" data-aos-duration="1500" data-aos-anchor-placement="top-bottom">
          {value}
        </span>
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-amber-400/60 mb-2" data-aos="fade-up" data-aos-duration="800" data-aos-anchor-placement="top-bottom">
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p className="text-xs text-white/30" data-aos="fade-up" data-aos-duration="1000" data-aos-anchor-placement="top-bottom">
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-amber-400/40 group-hover:text-amber-300 transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

/* ── Main AboutPage ───────────────────────────────────── */
const AboutPage = () => {
  const { totalProjects, totalCertificates, YearExperience } = useMemo(() => {
    const storedProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    const storedCertificates = JSON.parse(localStorage.getItem("certificates") || "[]");
    const startDate = new Date("2021-11-06");
    const today = new Date();
    const experience = today.getFullYear() - startDate.getFullYear() -
      (today < new Date(today.getFullYear(), startDate.getMonth(), startDate.getDate()) ? 1 : 0);
    return { totalProjects: storedProjects.length, totalCertificates: storedCertificates.length, YearExperience: experience };
  }, []);

  useEffect(() => {
    const initAOS = () => AOS.init({ once: false });
    initAOS();
    let resizeTimer;
    const handleResize = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(initAOS, 250); };
    window.addEventListener('resize', handleResize);
    return () => { window.removeEventListener('resize', handleResize); clearTimeout(resizeTimer); };
  }, []);

  const statsData = useMemo(() => [
    { icon: Code, color: "from-[#92400e] to-[#d97706]", value: totalProjects, label: "Total Projects", description: "Visual stories crafted", animation: "fade-right" },
    { icon: Award, color: "from-[#d97706] to-[#92400e]", value: totalCertificates, label: "Certificates", description: "Professional skills validated", animation: "fade-up" },
    { icon: Globe, color: "from-[#92400e] to-[#d97706]", value: `${YearExperience}+`, label: "Years of Experience", description: "Capturing moments", animation: "fade-left" },
  ], [totalProjects, totalCertificates, YearExperience]);

  return (
    <div
      className="relative h-auto pb-[10%] text-white overflow-visible px-[5%] sm:px-[5%] lg:px-[10%] pt-10 mt-10"
      id="About"
      itemScope
      itemType="https://schema.org/Organization"
    >

      {/* Header */}
      <Header />

      {/* Intro tagline */}
      <div className="relative z-10 text-center mb-10" data-aos="fade-up" data-aos-duration="700">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
          <span className="text-white">HELLO,</span>
          {" "}
          <span style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>WE</span>
          <span className="block mt-1" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f0d0a0 40%, #f59e0b 80%, #d97706 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            ARKFRS PHOTOGRAPHY
          </span>
          <span className="block mt-1">
            <span className="text-white">VIDEO</span><span style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #fbbf24 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>GRAPHY</span>
          </span>
        </h2>
        <p className="mt-4 text-white/35 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
          Kami adalah tim fotografer dan videografer yang berdedikasi untuk mengabadikan setiap momen berharga dalam hidup Anda menjadi karya visual yang timeless dan penuh cerita.
        </p>
      </div>

      {/* Two Profile Cards */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <ProfileCard
          name="M.Faridz Senoputra"
          role="Photographer"
          roleIcon={Camera}
          description="Fotografer profesional dengan mata yang tajam terhadap setiap detail dan momen. Spesialisasi dalam wedding photography, portrait, dan dokumentasi event. Setiap frame yang diabadikan Faridz menceritakan sebuah kisah yang mendalam dan penuh emosi — dari senyum pertama di pagi hari hingga tawa hangat di penghujung malam."
          quote="A great photograph is one that fully expresses what one feels."
          waNumber="085869786858"
          photoSrc="/Photo.jpg"
          objectPosition="50% 70%"
          delay="0"
        />
        <ProfileCard
          name="Arkana Pijar Mantari"
          role="Videographer"
          roleIcon={Video}
          description="Videografer berbakat yang mahir dalam sinematografi, colour grading, dan storytelling visual. Dengan teknik pencahayaan sinematik dan narasi yang kuat, Arkana mengubah setiap momen menjadi sebuah karya film pendek yang menakjubkan — memadukan estetika, ritme, dan cerita dalam satu frame yang tak terlupakan."
          quote="Cinema is a matter of what's in the frame and what's out."
          waNumber="082350530089"
          photoSrc="/ArkanaPhoto.jpg"
          initials="AK"
          objectPosition="50% 20%"
          delay="150"
        />
      </div>

      {/* Stats */}
      <a href="#Portofolio">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 cursor-pointer">
          {statsData.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </a>

      <style>{`
        @keyframes spin-slower { to { transform: rotate(360deg); } }
        .animate-pulse-slow { animation: pulse 3s infinite; }
        .animate-spin-slower { animation: spin-slower 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);