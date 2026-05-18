import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Play,
  ChevronDown,
  CheckCircle,
  Award,
  Users,
  Zap,
  Code2,
  Cpu,
  Palette,
  Network,
  GraduationCap,
  TrendingUp,
  Shield,
  Clock,
  Globe,
  HeartHandshake,
  Lightbulb,
  BarChart3,
  ExternalLink,
  Linkedin,
  Twitter,
  Mail,
  Star,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Send,
  Bot,
  Search,
  Pencil,
  Rocket,
  Wrench,
  Plus,
  Minus,
  BookOpen,
  Calendar,
  MessageCircle,
} from "lucide-react";

import { companyInfo } from "../constants/company";
import { formatSentenceCase } from "../utils/formatStrings";

// ─── CountUp hook ────────────────────────────────────────────
function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const num = parseInt(target.replace(/\D/g, ""), 10);
    const suffix = target.replace(/[0-9]/g, "");
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * num) + suffix);
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count || "0";
}

// ─── Hero data ───────────────────────────────────────────────
const heroStats = [
  { value: "6+", label: "Years Experience" },
  { value: "40+", label: "Projects Delivered" },
  { value: "60+", label: "Happy Clients" },
  { value: "5+", label: "Team Members" },
];

// ─── About data ──────────────────────────────────────────────
const highlights = [
  { icon: Award, text: "CAC Incorporated — November 2025" },
  { icon: Users, text: "Team of 5–10 skilled professionals" },
  { icon: Zap, text: "Pioneering AI & Robotics innovation" },
  { icon: CheckCircle, text: "Serving Nigerian & global markets" },
];

const values = [
  {
    label: "Innovation",
    desc: "Pushing the boundaries of technology to deliver smarter solutions.",
  },
  {
    label: "Excellence",
    desc: "Upholding the highest standards in every project we undertake.",
  },
  {
    label: "Integrity",
    desc: "Operating with full transparency, honesty, and accountability.",
  },
  {
    label: "Customer-Centricity",
    desc: "Designing with client growth and satisfaction at the core.",
  },
  {
    label: "Collaboration",
    desc: "Teamwork that sparks creativity and drives real results.",
  },
  {
    label: "Future-Driven",
    desc: "Preparing for the next wave in AI and emerging technologies.",
  },
];

// ─── Services data ───────────────────────────────────────────
const services = [
  {
    icon: Code2,
    color: "#29c4f8",
    title: "Custom Software Development",
    short: "Mobile, web & enterprise solutions built for scale.",
    desc: "We design and build cutting-edge mobile applications (Android, iOS, Cross-Platform), web applications, and enterprise software solutions tailored to your unique business needs.",
    items: [
      "Mobile App Development (Android, iOS, Cross-Platform)",
      "Web Application Development",
      "Enterprise Software Solutions",
      "API Design & Integration",
    ],
  },
  {
    icon: Cpu,
    color: "#ffb007",
    title: "Technology Consultancy",
    short: "Strategic IT guidance for digital transformation.",
    desc: "Our expert consultants help you navigate complex technology landscapes, define IT strategies, and implement systems that align with your business goals and long-term vision.",
    items: [
      "IT Strategy & Digital Transformation",
      "System Architecture & Integration",
      "Business Process Automation",
      "Technology Audits & Advisory",
    ],
  },
  {
    icon: Palette,
    color: "#1171b4",
    title: "Graphics & Creative Design",
    short: "Compelling visuals that tell your brand story.",
    desc: "From brand identity to UI/UX design and marketing graphics, our creative team delivers visuals that communicate powerfully and leave a lasting impression.",
    items: [
      "Brand Identity Design",
      "UI/UX Design & Prototyping",
      "Marketing & Promotional Graphics",
      "Print & Digital Media Design",
    ],
  },
  {
    icon: Network,
    color: "#29c4f8",
    title: "Computer Networking",
    short: "Reliable infrastructure for seamless connectivity.",
    desc: "We plan, deploy, and manage network infrastructure that keeps your organization connected, secure, and operating at peak performance.",
    items: [
      "Network Setup & Management",
      "Infrastructure Deployment",
      "Cybersecurity Solutions",
      "Remote Access & VPN Setup",
    ],
  },
  {
    icon: GraduationCap,
    color: "#ffb007",
    title: "Trainings & Capacity Building",
    short: "Empowering teams with tomorrow's tech skills.",
    desc: "Our training programs equip individuals and organizations with the digital skills, knowledge, and tools needed to thrive in today's technology-driven world.",
    items: [
      "Digital Skills Development",
      "Corporate IT Training",
      "Emerging Tech Workshops",
      "Certified Professional Courses",
    ],
  },
  {
    icon: Bot,
    color: "#29c4f8",
    title: "AI Integration & Training",
    short: "Helping organizations embed AI into their daily workflows.",
    desc: "We guide businesses and teams through the practical adoption of artificial intelligence — from understanding AI tools to implementing custom workflows, automating processes, and upskilling staff for the AI-driven economy.",
    items: [
      "AI Workflow Integration for Organizations",
      "Staff AI Literacy & Upskilling Programs",
      "Custom AI Tool Implementation & Setup",
      "AI Strategy & Readiness Assessment",
    ],
  },
  {
    icon: TrendingUp,
    color: "#1171b4",
    title: "Digital Marketing",
    short: "Data-driven campaigns that grow your brand.",
    desc: "We craft and execute data-driven digital marketing strategies that increase your online visibility, engage your target audience, and drive measurable results.",
    items: [
      "Social Media Marketing & Management",
      "SEO & Online Advertising",
      "Data-Driven Marketing Campaigns",
      "Content Strategy & Creation",
    ],
  },
];

// ─── Why Us data ─────────────────────────────────────────────
const reasons = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We bring fresh, creative thinking to every challenge — delivering solutions that are smarter, faster, and more impactful.",
  },
  {
    icon: Shield,
    title: "Trusted & Secure",
    desc: "We operate with full transparency, honesty, and accountability. Your data, your business, your trust — always protected.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We respect your timelines and deliver projects on schedule without compromising quality or cutting corners.",
  },
  {
    icon: Globe,
    title: "Local Insight, Global Vision",
    desc: "Deep understanding of African market dynamics combined with global technology standards and best practices.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Partnership",
    desc: "We don't just deliver projects — we build lasting relationships that continue to add value beyond project completion.",
  },
  {
    icon: BarChart3,
    title: "Measurable Results",
    desc: "Every solution we build is designed with clear outcomes in mind. We track progress and ensure real business impact.",
  },
];

// ─── Portfolio data ──────────────────────────────────────────
const portfolioFilters = [
  "All",
  "Mobile App",
  "Web App",
  "Full Stack",
  "ERP & Admin",
];

const projects = [
  {
    title: "SewPRO",
    client: "Andrew Ogbeh",
    cat: "Full Stack",
    tags: ["Flutter", "React", "Laravel"],
    color: "#29c4f8",
    emoji: "🧵",
    link: "https://sewpro.app",
    desc: "Africa's tailoring-tech platform — a Flutter mobile app and ReactJS web platform backed by Laravel, helping tailors manage clients, measurements, orders, and payments.",
  },
  {
    title: "BiOSO Security App",
    client: "Bincike International",
    cat: "Mobile App",
    tags: ["Flutter", "Firebase"],
    color: "#1171b4",
    emoji: "🔐",
    link: "#",
    desc: "A real-time mobile security application built on Flutter and Firebase, delivering monitoring and security management capabilities to users across Nigeria.",
  },
  {
    title: "GonaMarket",
    client: "Bincike International",
    cat: "Mobile App",
    tags: ["Flutter", "Laravel"],
    color: "#ffb007",
    emoji: "🛒",
    link: "https://gonamarket.app",
    desc: "A full-featured marketplace mobile app connecting buyers and sellers, built on Flutter with a robust Laravel backend for product listings, orders, and payments.",
  },
  {
    title: "Bincike International",
    client: "Bincike International",
    cat: "Web App",
    tags: ["React", "Vite"],
    color: "#29c4f8",
    emoji: "🌍",
    link: "https://bincikeint.org",
    desc: "NGO website for a research and community development organization — built with React and Vite, featuring content management and a clean, professional digital presence.",
  },
  {
    title: "SD Garkida Platform",
    client: "Engr. Saminu Mshelbula",
    cat: "ERP & Admin",
    tags: ["Web App", "ERP", "Laravel"],
    color: "#1171b4",
    emoji: "🏗️",
    link: "https://sdgarkida.com",
    desc: "Full website and ERP system for a real estate and construction company — property listings, client management, transaction tracking, and an internal operations dashboard.",
  },
  {
    title: "Mino NIC Platform",
    client: "Nyam A. Michael",
    cat: "ERP & Admin",
    tags: ["Web App", "Admin System"],
    color: "#ffb007",
    emoji: "🌾",
    link: "https://mino.com.ng",
    desc: "Website and admin system for an Agro-Tech company connecting 300+ small holder farmers across Nigeria to structured funding, coaching, and agricultural support.",
  },
];

// ─── Team data ───────────────────────────────────────────────
const team = [
  {
    name: "Founder & CEO",
    initials: "MS",
    role: "Leadership",
    color: "#29c4f8",
    bio: "Visionary entrepreneur and technology enthusiast driving Mehens Technologies' mission to empower businesses across Africa with innovative digital solutions.",
  },
  {
    name: "Lead Developer",
    initials: "LD",
    role: "Engineering",
    color: "#ffb007",
    bio: "Full-stack expert building scalable web and mobile solutions with modern frameworks and best practices in software engineering.",
  },
  {
    name: "Creative Director",
    initials: "CD",
    role: "Design",
    color: "#1171b4",
    bio: "Crafting compelling brand identities and user experiences that resonate with audiences and drive measurable business results.",
  },
  {
    name: "IT Consultant",
    initials: "IC",
    role: "Consultancy",
    color: "#29c4f8",
    bio: "Strategic technology advisor helping organizations navigate digital transformation and optimize their IT infrastructure.",
  },
  {
    name: "Digital Marketer",
    initials: "DM",
    role: "Marketing",
    color: "#ffb007",
    bio: "Data-driven marketing specialist who grows brands online through strategic SEO, social media, and performance campaigns.",
  },
  {
    name: "Network Engineer",
    initials: "NE",
    role: "Networking",
    color: "#1171b4",
    bio: "Infrastructure specialist deploying secure, high-performance network solutions for enterprises across Nigeria.",
  },
];

// ─── Testimonials data ───────────────────────────────────────
const testimonials = [
  {
    name: "Elisha Bello (Ph.D)",
    title: "Executive Director, Bincike International",
    initials: "EB",
    color: "#29c4f8",
    rating: 5,
    text: "Over seven years, Mehens has been our most trusted technology partner. They built our NGO website, our BiOSO security app on Flutter and Firebase, and GonaMarket — a full marketplace platform on Flutter and Laravel. What sets them apart is that they truly understand we are not just building products; we are building systems designed to outlive us and serve communities for generations. I am proud to call them partners.",
  },
  {
    name: "Andrew Ogbeh",
    title: "Founder & CEO, SewPRO",
    initials: "AO",
    color: "#ffb007",
    rating: 5,
    text: "I started tailoring at 14 to pay my own school fees. I know better than anyone what it means to run a tailoring business with nothing but a notebook and sheer will. Mehens Technologies built SewPRO from the ground up — the Flutter mobile app, the ReactJS web platform, and the entire Laravel backend. They did not just write code; they understood the mission. Today, tailors across Africa use SewPRO to manage measurements, track orders, and run real businesses. None of that exists without Mehens. They are the technology backbone of a dream I have carried since 2005.",
  },
  {
    name: "Nyam A. Michael",
    title: "Co-Founder & CEO, Mino NIC Nig. Ltd.",
    initials: "NM",
    color: "#1171b4",
    rating: 5,
    text: "Our mission at Mino NIC is to connect small holder farmers across Nigeria to the funding and support they deserve. To do that credibly, we needed a digital presence that matched that vision. Mehens Technologies delivered exactly that — a professional website and a fully functional admin system that keeps our operations structured and our team aligned. We now serve over 300 farmers and counting, and the platform behind that is entirely their work. They understood our mission, not just our requirements.",
  },
  {
    name: "Engr. Saminu Mshelbula",
    title: "CEO, SD Garkida Nig. Ltd.",
    initials: "SM",
    color: "#29c4f8",
    rating: 5,
    text: "At SD Garkida, we are building Africa's first fully integrated digital real estate company — and that ambition demands technology that can match it. Mehens built our entire web presence and the ERP system that powers our operations behind the scenes: property listings, client management, transaction tracking, and more. What impressed me most was how quickly they grasped the complexity of real estate and translated it into a clean, functional system. They did not deliver a generic solution — they delivered infrastructure built for where we are going.",
  },
];

// ─── Contact data ────────────────────────────────────────────
const contactInfo = [
  { icon: MapPin, label: "Address", value: companyInfo.address },
  { icon: Phone, label: "Phone", value: companyInfo.phone },
  { icon: Mail, label: "Email", value: companyInfo.email },
  { icon: Globe, label: "Website", value: companyInfo.website },
];

const contactServices = [
  "Custom Software Development",
  "Technology Consultancy",
  "Graphics & Creative Design",
  "Computer Networking",
  "AI Integration & Training",
  "IT Training",
  "Digital Marketing",
  "Other",
];

// ─── Process data ────────────────────────────────────────────
const processSteps = [
  {
    icon: Search,
    num: "01",
    color: "#29c4f8",
    title: "Discover",
    desc: "We start by deeply understanding your business, goals, audience, and challenges. No assumptions — just clear, honest discovery.",
    items: ["Requirements gathering", "Market & user research", "Feasibility scoping", "Project roadmap"],
  },
  {
    icon: Pencil,
    num: "02",
    color: "#ffb007",
    title: "Design",
    desc: "We craft intuitive UI/UX wireframes and system architecture blueprints before a single line of code is written.",
    items: ["UI/UX wireframes & prototypes", "System architecture design", "Database & API planning", "Client approval & sign-off"],
  },
  {
    icon: Wrench,
    num: "03",
    color: "#1171b4",
    title: "Build",
    desc: "Our engineers develop, test, and iterate in agile sprints — keeping you in the loop with regular demos and progress updates.",
    items: ["Agile sprint development", "Quality assurance & testing", "Regular progress demos", "Feedback integration"],
  },
  {
    icon: Rocket,
    num: "04",
    color: "#29c4f8",
    title: "Launch & Support",
    desc: "We deploy your solution, monitor performance, and stay on as your long-term technology partner — even after go-live.",
    items: ["Production deployment", "Performance monitoring", "Post-launch support", "Ongoing iterations"],
  },
];

// ─── Tech Stack data ─────────────────────────────────────────
const techStack = [
  { name: "Flutter", emoji: "🦋", cat: "Mobile" },
  { name: "React", emoji: "⚛️", cat: "Frontend" },
  { name: "Laravel", emoji: "🔴", cat: "Backend" },
  { name: "Node.js", emoji: "🟢", cat: "Backend" },
  { name: "Firebase", emoji: "🔥", cat: "Cloud" },
  { name: "MySQL", emoji: "🐬", cat: "Database" },
  { name: "PostgreSQL", emoji: "🐘", cat: "Database" },
  { name: "Figma", emoji: "🎨", cat: "Design" },
  { name: "Python", emoji: "🐍", cat: "AI / Data" },
  { name: "AWS", emoji: "☁️", cat: "Cloud" },
  { name: "Vite", emoji: "⚡", cat: "Frontend" },
  { name: "Tailwind CSS", emoji: "🌊", cat: "Frontend" },
];

// ─── FAQ data ────────────────────────────────────────────────
const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Project timelines vary based on scope. A simple website takes 2–4 weeks, a mobile app typically 6–14 weeks, and a full enterprise ERP system can take 3–6 months. We give you a detailed timeline estimate after the discovery phase.",
  },
  {
    q: "Do you work with startups and early-stage businesses?",
    a: "Absolutely. Some of our best work has been with founders building from scratch. We're used to working with lean budgets and moving fast — and we love helping an idea grow into a real product.",
  },
  {
    q: "What does your pricing look like?",
    a: "We price based on project scope, complexity, and timeline — not arbitrary hourly rates. After a free consultation, we provide a transparent, fixed-price proposal so there are no surprises. We have solutions for businesses at every stage.",
  },
  {
    q: "Do you offer post-launch support and maintenance?",
    a: "Yes — and we consider it part of our responsibility. We offer retainer-based maintenance plans for bug fixes, updates, security patches, and feature additions. Your product doesn't stop evolving at launch.",
  },
  {
    q: "Can you work with clients outside Nigeria?",
    a: "Definitely. We serve clients across Africa and internationally. All our communication, project management, and delivery processes are fully remote-friendly. Time zone differences have never been a blocker.",
  },
  {
    q: "What technologies do you specialize in?",
    a: "Our core stack is Flutter (mobile), React (web frontend), and Laravel / Node.js (backend). We also work with Firebase, PostgreSQL, MySQL, Python for AI/data workflows, and AWS / cloud deployments. We choose the right tool for each job.",
  },
];

// ─── Blog / Insights data ────────────────────────────────────
const blogPosts = [
  {
    emoji: "🤖",
    cat: "AI & Innovation",
    color: "#29c4f8",
    title: "How AI is Transforming Small Businesses in Nigeria",
    excerpt: "From customer service chatbots to inventory automation — discover how African SMEs are using AI tools to compete at a global level without enterprise budgets.",
    date: "May 2025",
    readTime: "5 min read",
  },
  {
    emoji: "📱",
    cat: "Mobile Development",
    color: "#ffb007",
    title: "5 Signs Your Business Needs a Custom Mobile App",
    excerpt: "Generic tools only get you so far. If your team is living in spreadsheets and WhatsApp groups, it might be time to build something tailored to how you actually work.",
    date: "April 2025",
    readTime: "4 min read",
  },
  {
    emoji: "🌍",
    cat: "Tech in Africa",
    color: "#1171b4",
    title: "Why Mobile-First Development Matters for African Markets",
    excerpt: "With over 80% of African internet users accessing the web via mobile, designing desktop-first is no longer an option — it's a strategic mistake.",
    date: "March 2025",
    readTime: "6 min read",
  },
];

// ─── Scroll helper ───────────────────────────────────────────
const scrollTo = (id) =>
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

// ─── Animated Stat ───────────────────────────────────────────
function AnimatedStat({ value, label }) {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const count = useCountUp(value, 1800, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="stat-item">
      <span className="stat-value">{count}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────
function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(41,196,248,${p.alpha})`;
        ctx.fill();
      });
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((q) => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(41,196,248,${0.06 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-bg-grid" />
      <div className="hero-gradient-orb orb1" />
      <div className="hero-gradient-orb orb2" />

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Based in Abuja, Nigeria · Serving Globally
          </div>

          <h1 className="hero-title">
            <span className="title-line">Powering the</span>
            <span className="title-line accent">Digital Future</span>
            <span className="title-line">of Africa</span>
          </h1>

          <p className="hero-desc">
            Mehens Technologies Limited delivers innovative, tailor-made digital
            solutions — from custom software and mobile apps to IT consultancy,
            design, and digital marketing. We build what moves your business
            forward.
          </p>

          <div className="hero-actions">
            <button
              className="btn-primary"
              onClick={() => scrollTo("#services")}
            >
              Explore Services <ArrowRight size={16} />
            </button>
            <button
              className="btn-outline"
              onClick={() => scrollTo("#contact")}
            >
              <span className="play-circle">
                <Play size={12} fill="currentColor" />
              </span>
              Let's Talk
            </button>
          </div>

          <div className="hero-stats">
            {heroStats.map((s) => (
              <AnimatedStat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-ring ring1" />
          <div className="visual-ring ring2" />
          <div className="visual-ring ring3" />
          <div className="visual-center">
            <img src="/assets/images/logos/logo.png" alt="" />
          </div>
          <div className="floating-card card1">
            <span className="fc-icon">🚀</span>
            <div>
              <div className="fc-title">Software Dev</div>
              <div className="fc-sub">Web & Mobile Apps</div>
            </div>
          </div>
          <div className="floating-card card2">
            <span className="fc-icon">🎨</span>
            <div>
              <div className="fc-title">Creative Design</div>
              <div className="fc-sub">Brand & UI/UX</div>
            </div>
          </div>
          <div className="floating-card card3">
            <span className="fc-icon">📡</span>
            <div>
              <div className="fc-title">Networking</div>
              <div className="fc-sub">Infrastructure</div>
            </div>
          </div>
          <div className="floating-card card4">
            <span className="fc-icon">📊</span>
            <div>
              <div className="fc-title">Digital Marketing</div>
              <div className="fc-sub">SEO & Social</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint" onClick={() => scrollTo("#about")}>
        <span>Scroll to explore</span>
        <ChevronDown size={16} />
      </div>

      <div className="hero-ticker">
        <div className="ticker-inner">
          {[
            "Software Development",
            "Mobile Apps",
            "IT Consultancy",
            "UI/UX Design",
            "Networking",
            "Digital Marketing",
            "IT Training",
            "Brand Identity",
            "Web Applications",
            "Cybersecurity",
          ].map((t, i) => (
            <React.Fragment key={i}>
              <span className="ticker-item">{t}</span>
              <span className="ticker-dot">·</span>
            </React.Fragment>
          ))}
          {[
            "Software Development",
            "Mobile Apps",
            "IT Consultancy",
            "UI/UX Design",
            "Networking",
            "Digital Marketing",
            "IT Training",
            "Brand Identity",
            "Web Applications",
            "Cybersecurity",
          ].map((t, i) => (
            <React.Fragment key={`b${i}`}>
              <span className="ticker-item">{t}</span>
              <span className="ticker-dot">·</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────
function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("visible"),
        ),
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container about-inner">
        <div className="about-left">
          <div className="about-image-wrap">
            <div className="about-image-bg" />
            <div className="about-image-card main-card">
              <div className="about-logo-display">
                <img
                  src="/assets/images/logos/full_logo_Colored_White.png"
                  alt=""
                />
              </div>
              <p className="about-card-text">
                "Empowering businesses with innovative, tailor-made digital
                solutions that drive growth and lasting impact."
              </p>
            </div>

            <div className="about-image-card float-card founded">
              <div className="fc-num">2018</div>
              <div className="fc-lbl">Founded</div>
            </div>

            <div className="about-image-card float-card mission">
              <div className="fc-icon-wrap">🌍</div>
              <div className="fc-lbl">Global Vision</div>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="section-tag">About Us</div>
          <h2 className="about-title">
            Transforming ideas into
            <br />
            <span className="title-accent">powerful digital realities</span>
          </h2>
          <p className="about-text">
            Mehens Technologies Limited is an Abuja-based technology and media
            company with a bold mission: to empower businesses, organizations,
            and individuals across Africa and beyond with innovative,
            affordable, and scalable digital solutions.
          </p>
          <p className="about-text">
            Founded in December 2018 and incorporated under the Corporate
            Affairs Commission in November 2025, we have grown from a creative
            technology business name into a fully incorporated Limited Liability
            Company — with our eyes firmly set on becoming a global leader in
            transformative technology, including AI and Robotics.
          </p>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, text }) => (
              <div key={text} className="highlight-item">
                <Icon size={16} color="#29c4f8" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="values-section">
        <div className="container">
          <div className="values-header">
            <div className="section-tag">Core Values</div>
            <h2 className="values-title">What drives us every day</h2>
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div
                key={v.label}
                className="value-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="value-num">0{i + 1}</div>
                <div className="value-label">{v.label}</div>
                <div className="value-desc">{v.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────
function Services() {
  const [active, setActive] = useState(null);

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <div className="section-tag">What We Do</div>
          <h2 className="services-title">
            End-to-end technology
            <br />
            solutions for every need
          </h2>
          <p className="services-sub">
            From ideation to deployment and beyond — we cover the full spectrum
            of digital services your business needs to grow and compete.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isActive = active === i;
            return (
              <div
                key={s.title}
                className={`service-card ${isActive ? "active" : ""}`}
                onClick={() => setActive(isActive ? null : i)}
                style={{ "--accent": s.color }}
              >
                <div className="sc-top">
                  <div
                    className="sc-icon"
                    style={{ background: `${s.color}18`, color: s.color }}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="sc-num">0{i + 1}</div>
                </div>
                <h3 className="sc-title">{s.title}</h3>
                <p className="sc-short">{s.short}</p>

                <div className={`sc-expand ${isActive ? "open" : ""}`}>
                  <p className="sc-desc">{s.desc}</p>
                  <ul className="sc-list">
                    {s.items.map((item) => (
                      <li key={item}>
                        <span
                          className="sc-bullet"
                          style={{ background: s.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="sc-cta">
                  <span>{isActive ? "Show less" : "Learn more"}</span>
                  <ArrowRight
                    size={14}
                    className={`sc-arrow ${isActive ? "rotated" : ""}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Why Us ──────────────────────────────────────────────────
function WhyUs() {
  return (
    <section className="whyus">
      <div className="whyus-bg-pattern" />
      <div className="container">
        <div className="whyus-layout">
          <div className="whyus-left">
            <div className="section-tag">Why Mehens Technology</div>
            <h2 className="whyus-title">
              Why businesses choose us
              <br />
              over the competition
            </h2>
            <p className="whyus-text">
              We are not just a technology company — we are your growth partner.
              Our multidisciplinary team combines deep technical expertise with
              creative problem-solving to deliver solutions that genuinely move
              the needle.
            </p>

            <div className="whyus-cta-wrap">
              <button
                className="whyus-cta-btn"
                onClick={() => scrollTo("#contact")}
              >
                Start a Project with Us
              </button>
              <div className="whyus-trust">
                <div className="trust-avatars">
                  {["M", "T", "A", "K"].map((l) => (
                    <div key={l} className="trust-av">
                      {l}
                    </div>
                  ))}
                </div>
                <div className="trust-text">
                  <strong>30+ happy clients</strong>
                  <span>and counting across Nigeria</span>
                </div>
              </div>
            </div>
          </div>

          <div className="whyus-right">
            {reasons.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="reason-card">
                <div className="reason-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="reason-title">{title}</div>
                  <div className="reason-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ───────────────────────────────────────────────
function Portfolio() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.cat === filter);

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <div className="section-tag">Our Work</div>
          <h2 className="portfolio-title">
            Projects that speak
            <br />
            for themselves
          </h2>
          <p className="portfolio-sub">
            A selection of projects we've delivered for clients across various
            industries.
          </p>
        </div>

        <div className="portfolio-filters">
          {portfolioFilters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((p) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-card"
            >
              <div
                key={p.title}
                className="project-card"
                style={{ "--pcolor": p.color }}
              >
                <div
                  className="pc-visual"
                  style={{ background: `${p.color}12` }}
                >
                  <span className="pc-emoji">{p.emoji}</span>
                  <div
                    className="pc-color-bar"
                    style={{ background: p.color }}
                  />
                </div>
                <div className="pc-body">
                  <div className="pc-cat">{p.cat}</div>
                  <h3 className="pc-title">{p.title}</h3>
                  <p className="pc-desc">{p.desc}</p>
                  <div className="pc-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="pc-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pc-hover-overlay">
                  <ExternalLink size={20} />
                  <span>View Project</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="portfolio-cta">
          <p>Have a project in mind?</p>
          <button onClick={() => scrollTo("#contact")}>
            Let's build it together →
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Team ────────────────────────────────────────────────────
function Team() {
  return (
    <section id="team" className="team">
      <div className="team-top">
        <div className="container">
          <div className="team-header">
            <div className="section-tag">Our Team</div>
            <h2 className="team-title">
              The minds behind
              <br />
              every great solution
            </h2>
            <p className="team-sub">
              A passionate, multidisciplinary team of 5–10 professionals united
              by a shared commitment to innovation, excellence, and impact.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="team-grid">
          {team.map((m) => (
            <div key={m.name} className="team-card" style={{ "--tc": m.color }}>
              <div
                className="tc-avatar"
                style={{ background: `${m.color}18`, color: m.color }}
              >
                {m.initials}
              </div>
              <div
                className="tc-role-badge"
                style={{ background: `${m.color}15`, color: m.color }}
              >
                {m.role}
              </div>
              <h3 className="tc-name">{m.name}</h3>
              <p className="tc-bio">{m.bio}</p>
              <div className="tc-socials">
                <button className="tc-social-btn" aria-label="LinkedIn">
                  <Linkedin size={15} />
                </button>
                <button className="tc-social-btn" aria-label="Twitter">
                  <Twitter size={15} />
                </button>
                <button className="tc-social-btn" aria-label="Email">
                  <Mail size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="team-join">
          <div className="tj-inner">
            <div>
              <h3>Want to join our team?</h3>
              <p>
                We're always looking for talented, passionate people who want to
                make an impact.
              </p>
            </div>
            <button onClick={() => scrollTo("#contact")}>Send Your CV →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ────────────────────────────────────────────
function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % testimonials.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const t = testimonials[current];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-header">
          <div className="section-tag">Testimonials</div>
          <h2 className="testimonials-title">What our clients say</h2>
        </div>

        <div className="testimonials-layout">
          <div className="testi-main">
            <div className="testi-quote">"</div>
            <p className="testi-text">{t.text}</p>
            <div className="testi-rating">
              {new Array(t.rating).fill(0).map((_, i) => (
                <Star key={i} size={16} fill="#ffb007" color="#ffb007" />
              ))}
            </div>
            <div className="testi-author">
              <div
                className="testi-av"
                style={{ background: `${t.color}20`, color: t.color }}
              >
                {t.initials}
              </div>
              <div>
                <div className="testi-name">{t.name}</div>
                <div className="testi-role">{t.title}</div>
              </div>
            </div>
            <div className="testi-controls">
              <button className="testi-btn" onClick={prev}>
                <ChevronLeft size={18} />
              </button>
              <div className="testi-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`testi-dot ${i === current ? "active" : ""}`}
                    onClick={() => setCurrent(i)}
                  />
                ))}
              </div>
              <button className="testi-btn" onClick={next}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="testi-side">
            {testimonials.map((t2, i) => (
              <div
                key={i}
                className={`testi-mini ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
              >
                <div
                  className="testi-mini-av"
                  style={{ background: `${t2.color}20`, color: t2.color }}
                >
                  {t2.initials}
                </div>
                <div>
                  <div className="testi-mini-name">{t2.name}</div>
                  <div className="testi-mini-role">{t2.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <div className="section-tag">Get In Touch</div>
          <h2 className="contact-title">
            Ready to build something
            <br />
            remarkable together?
          </h2>
          <p className="contact-sub">
            Tell us about your project. We'll get back to you within 24 hours.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-left">
            <div className="contact-info-cards">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="contact-info-card">
                  <div className="ci-icon">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="ci-label">{label}</div>
                    <div className="ci-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-map-placeholder">
              <MapPin size={32} color="#29c4f8" />
              <div className="map-label">Guzape, Abuja</div>
              <div className="map-sub">Federal Capital Territory, Nigeria</div>
            </div>

            <div className="contact-social-row">
              {Object.entries(companyInfo.socialMedia).map(
                ([platform, url]) => (
                  <a key={platform} href={url} className="social-chip">
                    {formatSentenceCase(platform)}
                  </a>
                ),
              )}
            </div>
          </div>

          <div className="contact-right">
            {submitted ? (
              <div className="contact-success">
                <CheckCircle size={56} color="#29c4f8" />
                <h3>Message Sent!</h3>
                <p>
                  Thank you for reaching out. Our team will contact you within
                  24 hours.
                </p>
                <button onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h3 className="form-title">Send us a message</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      name="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      placeholder="+234 000 000 0000"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Service Needed *</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a service</option>
                      {contactServices.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    placeholder="Tell us about your project, goals, timeline, and budget..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && (
                  <p
                    style={{
                      color: "#f87171",
                      fontSize: "14px",
                      margin: "0 0 12px",
                    }}
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="form-submit"
                  disabled={loading}
                >
                  {loading ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How We Work ─────────────────────────────────────────────
function HowWeWork() {
  return (
    <section id="process" className="process">
      <div className="container">
        <div className="process-header">
          <div className="section-tag">How We Work</div>
          <h2 className="process-title">
            From idea to launch —<br />
            <span className="title-accent">a proven 4-step process</span>
          </h2>
          <p className="process-sub">
            We follow a structured, transparent process that keeps you informed
            at every stage and ensures your project is delivered on time and to
            spec.
          </p>
        </div>

        <div className="process-steps">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="process-step" style={{ "--pcolor": step.color }}>
                <div className="ps-connector" />
                <div className="ps-icon-wrap" style={{ background: `${step.color}18`, color: step.color }}>
                  <Icon size={26} />
                </div>
                <div className="ps-num" style={{ color: step.color }}>{step.num}</div>
                <h3 className="ps-title">{step.title}</h3>
                <p className="ps-desc">{step.desc}</p>
                <ul className="ps-items">
                  {step.items.map((item) => (
                    <li key={item}>
                      <CheckCircle size={13} color={step.color} />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ps-step-badge">{i + 1}</div>
              </div>
            );
          })}
        </div>

        <div className="process-cta">
          <p>Ready to start your project?</p>
          <button onClick={() => scrollTo("#contact")}>
            Let's kick things off <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Tech Stack ──────────────────────────────────────────────
function TechStack() {
  return (
    <section className="techstack">
      <div className="container">
        <div className="techstack-header">
          <div className="section-tag">Our Tools</div>
          <h2 className="techstack-title">Technologies we trust</h2>
          <p className="techstack-sub">
            We pick the right tool for every job — from mobile to cloud, design
            to data.
          </p>
        </div>
        <div className="techstack-grid">
          {techStack.map((t) => (
            <div key={t.name} className="tech-card">
              <span className="tech-emoji">{t.emoji}</span>
              <span className="tech-name">{t.name}</span>
              <span className="tech-cat">{t.cat}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="faq">
      <div className="container">
        <div className="faq-header">
          <div className="section-tag">FAQ</div>
          <h2 className="faq-title">
            Questions we get asked<br />
            <span className="title-accent">all the time</span>
          </h2>
          <p className="faq-sub">
            Can't find your answer? Reach out — we're happy to talk.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div
              key={item.q}
              className={`faq-item ${open === i ? "open" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <span className="faq-icon">
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="faq-contact-nudge">
          <MessageCircle size={20} color="#29c4f8" />
          <span>
            Still have questions?{" "}
            <button onClick={() => scrollTo("#contact")}>
              Send us a message →
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Blog / Insights ─────────────────────────────────────────
function BlogInsights() {
  return (
    <section className="blog">
      <div className="container">
        <div className="blog-header">
          <div className="section-tag">Insights</div>
          <h2 className="blog-title">
            Thoughts from our team
          </h2>
          <p className="blog-sub">
            Ideas, perspectives, and practical guides on technology, digital
            transformation, and building in Africa.
          </p>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div key={post.title} className="blog-card" style={{ "--bcolor": post.color }}>
              <div className="bc-visual" style={{ background: `${post.color}12` }}>
                <span className="bc-emoji">{post.emoji}</span>
                <div className="bc-color-bar" style={{ background: post.color }} />
              </div>
              <div className="bc-body">
                <div className="bc-cat" style={{ color: post.color }}>{post.cat}</div>
                <h3 className="bc-title">{post.title}</h3>
                <p className="bc-excerpt">{post.excerpt}</p>
                <div className="bc-meta">
                  <span className="bc-date">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="bc-read">
                    <BookOpen size={12} /> {post.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="blog-cta">
          <p>Want insights delivered to your inbox?</p>
          <button onClick={() => scrollTo("#contact")}>
            Get in touch →
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── WhatsApp Button ─────────────────────────────────────────
function WhatsAppButton() {
  const waNumber = companyInfo.phone?.replace(/\D/g, "");
  const waLink = `https://wa.me/${waNumber}?text=Hi%20Mehens%20Technologies%2C%20I%27d%20like%20to%20discuss%20a%20project.`;
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat on WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      <span className="whatsapp-label">Chat with us</span>
    </a>
  );
}

// ─── Home page ───────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <HowWeWork />
      <TechStack />
      <Portfolio />
      <Team />
      <Testimonials />
      <BlogInsights />
      <FAQ />
      <Contact />
      <WhatsAppButton />
    </main>
  );
}
