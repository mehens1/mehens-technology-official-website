import React, { useEffect, useRef } from "react";
import { ArrowRight, Play, ChevronDown } from "lucide-react";
import "./Hero.css";

const stats = [
  { value: "6+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "10+", label: "Team Members" },
];

export default function Hero() {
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
              onClick={() =>
                document
                  .querySelector("#services")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Services <ArrowRight size={16} />
            </button>
            <button
              className="btn-outline"
              onClick={() =>
                document
                  .querySelector("#contact")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              <span className="play-circle">
                <Play size={12} fill="currentColor" />
              </span>
              Let's Talk
            </button>
          </div>

          <div className="hero-stats">
            {stats.map((s) => (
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
            {/* <span className="visual-label">Mehens boy</span> */}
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

      <div
        className="hero-scroll-hint"
        onClick={() =>
          document
            .querySelector("#about")
            .scrollIntoView({ behavior: "smooth" })
        }
      >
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
