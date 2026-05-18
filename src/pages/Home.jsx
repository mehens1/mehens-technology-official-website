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
} from "lucide-react";

import { companyInfo } from "../constants/company";
import { formatSentenceCase } from "../utils/formatStrings";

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

// ─── Scroll helper ───────────────────────────────────────────
const scrollTo = (id) =>
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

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
              <div key={s.label} className="stat-item">
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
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
            <div className="section-tag">Why Mehens</div>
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
                  <p style={{ color: "#f87171", fontSize: "14px", margin: "0 0 12px" }}>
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

// ─── Home page ───────────────────────────────────────────────
export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Portfolio />
      <Team />
      <Testimonials />
      <Contact />
    </main>
  );
}
