"use client";

import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  Github, Linkedin, Mail, MapPin, Phone,
  ArrowRight, MessageSquare, Quote
} from 'lucide-react';
import ClientProjectsSection, { Project } from "@/components/ProjectsSection";
import SpotifyNowPlaying from "@/components/SpotifyNowPlaying";
import TypeWriter from "@/components/TypeWriter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SiteContent } from "@/types/content";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_xxxxxxx';
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_xxxxxxx';
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'aBcDeFgHiJ123456';

const DEFAULT_TYPEWRITER_TEXTS = ['Full-Stack Engineer', 'SaaS Builder', 'Problem Solver'];

const DEFAULT_SKILL_CATEGORIES = [
  {
    title: 'Backend',
    skills: [
      { name: 'Python', iconClass: 'devicon-python-plain colored' },
      { name: 'Django', iconClass: 'devicon-django-plain' },
      { name: 'FastAPI', iconClass: 'devicon-fastapi-plain colored' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'JavaScript', iconClass: 'devicon-javascript-plain colored' },
      { name: 'TypeScript', iconClass: 'devicon-typescript-plain colored' },
      { name: 'React', iconClass: 'devicon-react-original colored' },
      { name: 'Next.js', iconClass: 'devicon-nextjs-plain' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored' },
      { name: 'MongoDB', iconClass: 'devicon-mongodb-plain colored' },
      { name: 'Supabase', iconClass: 'devicon-supabase-plain colored' },
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      { name: 'Docker', iconClass: 'devicon-docker-plain colored' },
      { name: 'Git', iconClass: 'devicon-git-plain colored' },
      { name: 'AWS', iconClass: 'devicon-amazonwebservices-plain-wordmark colored' },
      { name: 'Linux', iconClass: 'devicon-linux-plain' },
    ],
  },
  {
    title: 'Design & Product',
    skills: [
      { name: 'Figma', iconClass: 'devicon-figma-plain colored' },
    ],
  },
];

const DEFAULT_TESTIMONIALS = [
  {
    quote: "Winner has a rare ability to move fast without breaking things. He built and maintained critical features on our platform while keeping the codebase clean and the CI/CD pipeline airtight. Exactly the kind of engineer you want on a production system.",
    name: "Team lead",
    role: "Career On Track",
  },
  {
    quote: "I went from zero to building and deploying my own full-stack app in three months under Winner's mentorship. He doesn't just teach syntax, he teaches how to think like an engineer. Best investment I've made in my career.",
    name: "Private student",
    role: "BuildWithWinner",
  },
  {
    quote: "Winner delivered a complete school management system on time and on budget. He handled everything: backend, frontend, server setup, and was communicative throughout. We still use it daily with zero issues.",
    name: "Client",
    role: "Serverlink",
  },
];

const DEFAULT_EXPERIENCES = [
  {
    company: 'Metricoid',
    role: 'Software Engineer',
    duration: 'Jul 2026 - Present',
    current: true,
    impact: 'Building a Next.js superadmin portal, anti-corruption data layer, and automated Bitbucket CI/CD across a multi-repo setup.'
  },
  {
    company: 'QuickCarts (acquired, now siiqo.com)',
    role: 'Founder & Full-Stack Engineer',
    duration: 'Feb 2024 - Aug 2026',
    current: false,
    impact: 'Built and exited a multi-tenant e-commerce SaaS on Django REST, React, PostgreSQL, Flutterwave escrow, and AWS.'
  },
  {
    company: 'Career On Track',
    role: 'Full-Stack Developer',
    duration: 'Oct 2025 - May 2026',
    current: false,
    impact: 'Architected LLM-powered resume analysis pipelines and RBAC/JWT APIs on Next.js and Supabase with 99%+ uptime.'
  },
  {
    company: 'Serverlink',
    role: 'Web Developer & Systems Engineer',
    duration: 'Jan 2025 - Jul 2025',
    current: false,
    impact: 'Shipped an Inventory Management System (60% less manual overhead), a School Management System, and MailRu CRM.'
  },
  {
    company: 'Rivers State ICT Department',
    role: 'IT Support & Web Developer',
    duration: '2022 - 2023',
    current: false,
    impact: 'Designed and launched the Rivers State Ministry of Agriculture portal and maintained ICT infrastructure.'
  },
];

type PortfolioClientProps = {
  initialProjects?: Project[];
  initialContent?: SiteContent | null;
};

const PortfolioClient = ({ initialProjects, initialContent }: PortfolioClientProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');
  const pageRef = useScrollReveal();

  const heroTitle = initialContent?.hero_title || "I'm Winner.";
  const heroTagline = initialContent?.hero_tagline || "Software Engineer building and deploying SaaS products.";
  const typewriterTexts = initialContent?.typewriter_texts?.length ? initialContent.typewriter_texts : DEFAULT_TYPEWRITER_TEXTS;
  const avatarUrl = initialContent?.avatar_url || "/winners image.jpeg";
  const resumeUrl = initialContent?.resume_url || "/WinnerOrluVictor_CV.pdf";

  const aboutQuote = initialContent?.about_quote || "If it's complex, tedious, or critical, that's my lane.";
  const aboutParagraphs = initialContent?.about_paragraphs?.length ? initialContent.about_paragraphs : [
    "I'm a Software Engineer with 5+ years of experience building production systems. Not side projects, real products with real users. I've shipped a multi-tenant SaaS platform (QuickCarts) handling escrow payments via Flutterwave, and Paystack. I've built and maintained school management systems, CRMs, and inventory platforms at companies in Nigeria.",
    "I work across the full stack: Python and Django on the backend, React and Next.js on the frontend, PostgreSQL and Supabase for data, and AWS EC2 for deployment. I also run BuildWithWinner, a coding school where I mentor developers from zero to their first deployed application.",
    "If it involves building something complex, maintaining it under pressure, or shipping it fast, that's exactly what I do."
  ];
  const aboutTags = initialContent?.about_tags?.length ? initialContent.about_tags : ['#Backend', '#Python', '#React', '#DevOps'];

  const skillCategories = initialContent?.skill_categories?.length ? initialContent.skill_categories : DEFAULT_SKILL_CATEGORIES;
  const testimonials = initialContent?.testimonials?.length ? initialContent.testimonials : DEFAULT_TESTIMONIALS;
  const experiences = initialContent?.experiences?.length ? initialContent.experiences : DEFAULT_EXPERIENCES;

  const contactEmail = initialContent?.contact_email || "winnerbrown9@gmail.com";
  const contactPhone = initialContent?.contact_phone || "+234 814 231 0497";
  const contactLocation = initialContent?.contact_location || "Rivers State, Nigeria";
  const whatsappNumber = initialContent?.whatsapp_number || "+2348142310497";
  const githubUrl = initialContent?.github_url || "https://github.com/winnerdebest";
  const linkedinUrl = initialContent?.linkedin_url || "https://linkedin.com/in/winner-orluvictor-944175333";
  const xUrl = initialContent?.x_url || "https://x.com/buildwithwinner";

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setFormStatus('loading');
    setFormError('');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setFormStatus('success');
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setFormStatus('error');
      setFormError(`Failed to send. Please email me directly at ${contactEmail}`);
    }
  };

  return (
    <div ref={pageRef as React.RefObject<HTMLDivElement>} className="min-h-screen bg-[#050505] text-[#A1A1AA] overflow-x-hidden font-body">

      {/* Nav is rendered globally via layout.tsx — IslandNav component */}

      {/* ── Hero ── */}
      <section id="home" className="min-h-screen flex items-center dot-grid relative overflow-hidden">

        {/* Ambient orange glow — subtle background orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6B00]/[0.04] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-20 relative z-10 flex flex-col items-center text-center">

          {/* ── Avatar ── */}
          <div className="mb-8">
            <div className="relative group cursor-default">
              {/* Spinning dashed ring */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-[#FF6B00]/30 animate-spin" style={{ animationDuration: '12s' }} />
              {/* Outer glow */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#FF6B00]/50 to-[#FFB800]/20 blur-md opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              {/* Image circle */}
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-[#FF6B00]/40 shadow-2xl shadow-[#FF6B00]/10 bg-[#111113]">
                <img
                  src={avatarUrl}
                  alt={heroTitle}
                  className="w-full h-full object-cover object-top scale-110 transition-transform duration-700 group-hover:scale-115"
                  style={{ filter: 'grayscale(100%) contrast(1.15) brightness(0.85)' }}
                />
                {/* Orange tint on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FF6B00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>

          {/* ── Heading ── */}
          <div className="space-y-3 mb-10">
            <h1 className="font-heading font-black text-white leading-[1.05] tracking-tight"
                style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4rem)' }}>
              {heroTitle}
            </h1>
            <p className="font-heading font-bold text-[#A1A1AA] leading-snug"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
              {heroTagline}
            </p>
            {/* Typewriter role */}
            <div className="text-lg sm:text-xl lg:text-2xl font-body text-[#FF6B00] font-medium flex items-center justify-center gap-2">
              <TypeWriter texts={typewriterTexts} />
            </div>
          </div>

          {/* ── CTAs ── */}
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3 rounded-xl bg-[#FF6B00] text-white font-semibold text-sm hover:bg-[#FF8533] hover:shadow-xl hover:shadow-[#FF6B00]/30 hover:scale-105 transition-all flex items-center gap-2"
            >
              Download Resume <ArrowRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-7 py-3 rounded-xl border border-white/[0.12] text-[#A1A1AA] bg-white/[0.03] text-sm font-medium hover:bg-white/[0.07] hover:text-white hover:border-white/[0.22] transition-all backdrop-blur-sm"
            >
              Contact Me
            </button>
          </div>

          <SpotifyNowPlaying />

        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505] relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <div className="section-number">01</div>
          <div className="mb-12 md:mb-16 relative z-10 pt-4 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white">About Me</h2>
          </div>
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            <div className="lg:w-2/5 space-y-8">
              <div className="border-l-4 border-[#FF6B00] pl-6 py-2 scroll-reveal delay-100">
                <p className="font-heading italic text-2xl md:text-3xl text-white leading-tight">
                  &quot;{aboutQuote}&quot;
                </p>
              </div>
              <div className="flex flex-wrap gap-3 scroll-reveal delay-200">
                {aboutTags.map(tag => (
                  <span key={tag}
                    className="font-code text-sm px-4 py-2 border border-white/[0.08] rounded-full text-[#A1A1AA] hover:border-[#FF6B00] hover:text-[#FF6B00] transition-all cursor-default bg-white/[0.02]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:w-3/5 space-y-12">
              <div className="space-y-6 text-lg text-[#A1A1AA] leading-relaxed scroll-reveal delay-200">
                {aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505] relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16 scroll-reveal">
            <span className="section-label">02 - EXPERTISE</span>
            <h2 className="font-heading font-black text-white leading-tight"
              style={{ fontSize: 'clamp(36px, 6vw, 72px)' }}>
              Technologies I work with
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skillCategories.map((category, index) => (
              <div
                key={category.title || index}
                className={`scroll-reveal bg-[#111113] border border-white/[0.06] rounded-xl p-5 sm:p-6 card-shadow transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/30 glow-ring ${['delay-0','delay-100','delay-200','delay-300','delay-400'][index % 5]}`}
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="font-heading text-lg font-bold text-white">{category.title}</h3>
                  <span className="font-code text-xs text-[#71717A]">
                    {String(category.skills?.length || 0).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills?.map((skill, sIdx) => (
                    <div
                      key={skill.name || sIdx}
                      className="group flex min-h-12 items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/10"
                    >
                      <i className={`${skill.iconClass || 'devicon-terminal-plain'} text-2xl leading-none text-[#71717A] transition-transform duration-300 group-hover:scale-110`} />
                      <span className="text-sm font-semibold text-white">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ── */}
      <ClientProjectsSection endpoint="/projects/" limit={4} initialProjects={initialProjects} />

      {/* ── Testimonials ── */}
      <section id="testimonials" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative">
          <div className="section-number">04</div>
          <div className="mb-12 md:mb-16 relative z-10 pt-4 scroll-reveal">
            <span className="section-label">04 — TESTIMONIALS</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white mb-4">
              What people say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative z-10">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`bg-[#111113] rounded-2xl border border-white/[0.06] p-6 md:p-8 card-shadow border-l-4 border-l-[#FF6B00] hover:-translate-y-1 hover:border-white/[0.12] transition-all duration-300 scroll-reveal ${['delay-100','delay-200','delay-300'][i % 3]}`}
              >
                <Quote className="w-8 h-8 text-[#FF6B00]/30 mb-4" />
                <p className="text-[#A1A1AA] text-sm md:text-base leading-relaxed mb-6 font-body italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-heading font-bold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-[#FF6B00] font-code tracking-wide">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience ── */}
      <section id="experience" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0A0A0C] relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative">
          <div className="section-number">05</div>

          <div className="mb-12 md:mb-16 relative z-10 pt-4 scroll-reveal">
            <span className="section-label">05 — JOURNEY</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white mb-4">
              Career Journey
            </h2>
            <p className="text-lg text-[#71717A]">Professional experience and growth in the tech industry</p>
          </div>

          {/* Timeline */}
          <div className="relative pl-8 md:pl-14">
            <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-[2px] bg-white/[0.06]" />

            <div className="space-y-8 sm:space-y-10">
              {experiences.map((exp, index) => (
                <div key={index} className={`relative group scroll-reveal ${['delay-0','delay-100','delay-200','delay-300'][index % 4]}`}>
                  {/* Dot */}
                  <div className={`absolute -left-[35px] md:-left-[43px] top-7 w-5 h-5 rounded-full bg-[#050505] border-2 z-10 transition-all duration-300 group-hover:scale-110 ${exp.current
                    ? 'border-[#FF6B00] shadow-[0_0_0_4px_rgba(255,107,0,0.15)]'
                    : 'border-[#333] group-hover:border-[#FF6B00]'
                  }`}>
                    {exp.current && (
                      <span className="absolute inset-[3px] rounded-full bg-[#FF6B00] animate-pulse" />
                    )}
                  </div>

                  {/* Card */}
                  <div className="bg-[#111113] rounded-2xl border border-white/[0.06] p-6 md:p-8 card-shadow transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/30 hover:shadow-lg glow-ring">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-code text-[#FF6B00] tracking-widest uppercase mb-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] inline-block animate-pulse" />
                            Current Role
                          </span>
                        )}
                        <h3 className="text-xl md:text-2xl font-bold font-heading text-white">{exp.company}</h3>
                        <p className="text-[#FF6B00] font-medium text-sm mt-1 tracking-wide">{exp.role}</p>
                      </div>
                      <span className="inline-flex items-center px-3 py-1.5 bg-white/[0.03] text-[#71717A] rounded-full text-xs font-code tracking-wide border border-white/[0.06] self-start">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-[#A1A1AA] text-sm md:text-base leading-relaxed mb-0 font-body">
                      {exp.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#050505] relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#FF6B00]/[0.03] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative">
          <div className="section-number" style={{ color: 'rgba(255,255,255,0.02)' }}>06</div>
          <div className="mb-12 md:mb-16 relative z-10 pt-4 text-center scroll-reveal">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              Feel free to reach out for collaborations or just a friendly hello.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            <div className="w-full lg:w-1/3 space-y-6 scroll-reveal delay-100">
              {[
                { href: `mailto:${contactEmail}`, icon: <Mail className="w-6 h-6" />, label: 'Email', value: contactEmail },
                { href: `tel:${contactPhone.replace(/\s+/g, '')}`, icon: <Phone className="w-6 h-6" />, label: 'Phone', value: contactPhone },
              ].map(c => (
                <a key={c.label} href={c.href}
                  className="flex items-center gap-4 bg-[#111113] p-5 rounded-xl border border-white/[0.06] card-shadow hover:-translate-y-1 transition-all group glow-ring">
                  <div className="w-12 h-12 bg-white/[0.03] rounded-lg flex items-center justify-center group-hover:bg-[#FF6B00] transition-colors text-[#71717A] group-hover:text-white">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-sm text-[#71717A] mb-1">{c.label}</div>
                    <div className="font-medium text-white">{c.value}</div>
                  </div>
                </a>
              ))}
              <div className="flex items-center gap-4 bg-[#111113] p-5 rounded-xl border border-white/[0.06] card-shadow">
                <div className="w-12 h-12 bg-white/[0.03] rounded-lg flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-[#71717A]" />
                </div>
                <div>
                  <div className="text-sm text-[#71717A] mb-1">Location</div>
                  <div className="font-medium text-white">{contactLocation}</div>
                </div>
              </div>
              <div className="pt-6">
                <h4 className="font-heading font-bold text-lg text-white mb-4">Connect with me</h4>
                <div className="flex gap-4">
                  {[
                    { href: githubUrl, icon: <Github className="w-6 h-6" /> },
                    { href: linkedinUrl, icon: <Linkedin className="w-6 h-6" /> },
                    {
                      href: xUrl, icon: (
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      )
                    },
                  ].filter(s => !!s.href).map((s, i) => (
                    <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#111113] border border-white/[0.06] rounded-lg flex items-center justify-center card-shadow hover:-translate-y-1 hover:border-[#FF6B00]/50 hover:text-[#FF6B00] transition-all text-[#71717A] glow-ring">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/3 scroll-reveal delay-200">
              <form ref={formRef} onSubmit={handleContactSubmit} className="bg-[#111113] p-6 md:p-8 rounded-xl border border-white/[0.06] card-shadow space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="floating-label-group">
                    <input type="text" id="name" name="from_name" placeholder=" " required />
                    <label htmlFor="name">Name</label>
                  </div>
                  <div className="floating-label-group">
                    <input type="email" id="email" name="from_email" placeholder=" " required />
                    <label htmlFor="email">Email</label>
                  </div>
                </div>
                <div className="floating-label-group">
                  <input type="text" id="subject" name="subject" placeholder=" " required />
                  <label htmlFor="subject">Subject</label>
                </div>
                <div className="floating-label-group">
                  <textarea id="message" name="message" rows={5} placeholder=" " required></textarea>
                  <label htmlFor="message">Message...</label>
                </div>

                {formStatus === 'success' && (
                  <div className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                    <span className="text-emerald-400 text-lg">✅</span>
                    <div>
                      <p className="text-emerald-400 font-semibold text-sm">Message sent!</p>
                      <p className="text-emerald-400/70 text-xs mt-0.5">I&apos;ll get back to you as soon as possible.</p>
                    </div>
                  </div>
                )}

                {formStatus === 'error' && (
                  <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <span className="text-red-400 text-lg">❌</span>
                    <p className="text-red-400 text-sm">{formError}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus === 'loading'}
                  className="w-full sm:w-auto px-8 py-4 bg-[#FF6B00] text-white rounded-lg font-semibold hover:bg-[#FF8533] transition-all card-shadow hover:shadow-lg hover:shadow-[#FF6B00]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {formStatus === 'loading' ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </>
                  ) : formStatus === 'success' ? '✅ Sent!' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#050505] text-[#71717A] text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p>© 2026 @buildwithwinner. All rights reserved.</p>
            <p className="text-xs text-[#52525B] mt-1">Building production software from Nigeria for the world.</p>
          </div>
          <div className="flex items-center gap-6">
            {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors"><Github className="w-5 h-5" /></a>}
            {linkedinUrl && <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors"><Linkedin className="w-5 h-5" /></a>}
            {xUrl && (
              <a href={xUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF6B00] transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            )}
          </div>
        </div>
      </footer>

      {/* ── WhatsApp FAB ── */}
      {whatsappNumber && (
        <a href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#FF6B00] rounded-full flex items-center justify-center shadow-lg shadow-[#FF6B00]/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#FF6B00]/40 transition-all duration-300">
          <MessageSquare className="w-6 h-6 text-white" />
        </a>
      )}
    </div>
  );
};

export default PortfolioClient;
