import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Programs", "Resources", "Contact"];

const PACKAGES = [
  {
    name: "Starter",
    price: "₦150,000",
    installment: "₦90k today + ₦60k at week 6",
    tag: null,
    tagline: "For self-motivated candidates who need structure and materials.",
    features: [
      "Full CBT + OSCE digital study guide",
      "300+ question bank (online)",
      "4 weekly live webinars",
      "WhatsApp study community",
      "Email support (24hr response)",
    ],
    accent: "#1D6FA4",
    bg: "#f0f7ff",
  },
  {
    name: "Professional",
    price: "₦250,000",
    installment: "₦150k today + ₦100k at week 6",
    tag: "Most Popular",
    tagline: "The full hybrid experience — our most chosen package.",
    features: [
      "Everything in Starter",
      "Physical weekend boot camps in Lagos",
      "OSCE mock clinical sessions with feedback",
      "Recorded video class library",
      "2× one-on-one mentor sessions",
      "Progress tracking dashboard",
    ],
    accent: "#1A3A5C",
    bg: "#e8f4ff",
  },
  {
    name: "Elite",
    price: "₦380,000",
    installment: "₦228k today + ₦152k at week 6",
    tag: "Pass Guarantee",
    tagline: "Full immersive support for candidates who cannot afford to fail again.",
    features: [
      "Everything in Professional",
      "Daily check-ins + accountability coach",
      "Unlimited one-on-one mentoring",
      "Dedicated desk at our Lagos center",
      "OSCE simulation lab access",
      "Pass or repeat free — guaranteed",
    ],
    accent: "#0d2d47",
    bg: "#dceefa",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Enroll and choose your package",
    body: "Pick the package that fits your timeline and budget — Starter, Professional, or Elite. Pay in full or use our installment option. Your cohort place is confirmed immediately.",
  },
  {
    step: "02",
    title: "Train for 14 weeks",
    body: "Attend live classes at our Lagos center or join fully online. Master every CBT subject, practice real OSCE clinical stations, and sit multiple timed mock exams under exam conditions.",
  },
  {
    step: "03",
    title: "Pass the exam",
    body: "Walk into exam day fully prepared. Elite students: if you don't pass on your first attempt with us, your next full cycle is 50% free. No conditions. No fine print.",
  },
];

const FAQS = [
  { q: "Can I join if the cohort has already started?", a: "Yes — if we are less than 4 weeks in, you can join at a reduced rate and receive all past session recordings. Contact us to discuss." },
  { q: "Is online just as good as attending physically?", a: "For CBT preparation, yes — online students consistently achieve the same scores as physical students. For OSCE practice, we strongly recommend at least one physical boot camp if possible." },
  { q: "How does the pass guarantee work on Elite?", a: "If you complete the full Elite program and do not pass the MDCN exam on your first attempt after training with us, you are enrolled in our next full cycle at no additional cost. This applies once per candidate." },
  { q: "Do I need to be in Lagos to enroll?", a: "No. The Starter package is entirely online. Professional and Elite students can attend physical classes or join fully online — your choice." },
  { q: "How does installment payment work?", a: "You pay 60% of the package fee at enrollment to confirm your place. The remaining 40% is due at the start of week 6. We accept card, bank transfer, and USSD via Paystack." },
];

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return inView;
}

function AnimSection({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

export default function PasspointTutors() {
  const [activePage, setActivePage] = useState("Home");
  const [openFaq, setOpenFaq] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [enrollStep, setEnrollStep] = useState(1);
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [payMode, setPayMode] = useState("full");
  const [formData, setFormData] = useState({});

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Source Sans Pro', 'Lato', sans-serif", color: "#1a1a2e", background: "#fff", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;600;700;800&family=Source+Sans+Pro:wght@300;400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow-x: hidden; }
        .nav-link { font-size: 14px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: #1A3A5C; cursor: pointer; padding: 6px 2px; border-bottom: 2px solid transparent; transition: border-color 0.2s, color 0.2s; text-decoration: none; background: none; border-left: none; border-right: none; border-top: none; }
        .nav-link:hover, .nav-link.active { color: #1D6FA4; border-bottom-color: #1D6FA4; }
        .btn-primary { background: #1A3A5C; color: #fff; border: none; padding: 14px 28px; border-radius: 6px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: inherit; letter-spacing: 0.02em; transition: background 0.2s, transform 0.15s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-primary:hover { background: #1D6FA4; transform: translateY(-1px); }
        .btn-outline { background: transparent; color: #1A3A5C; border: 2px solid #1A3A5C; padding: 12px 26px; border-radius: 6px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: inherit; letter-spacing: 0.02em; transition: all 0.2s; display: inline-flex; align-items: center; gap: 8px; }
        .btn-outline:hover { background: #1A3A5C; color: #fff; }
        .btn-ghost { background: rgba(255,255,255,0.12); color: #fff; border: 1.5px solid rgba(255,255,255,0.35); padding: 12px 24px; border-radius: 6px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit; transition: background 0.2s; }
        .btn-ghost:hover { background: rgba(255,255,255,0.22); }
        .pill { background: rgba(29,111,164,0.12); color: #1D6FA4; border: 1px solid rgba(29,111,164,0.25); padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
        .section { padding: 80px 0; }
        .section-sm { padding: 56px 0; }
        .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }
        .section-tag { font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #1D6FA4; margin-bottom: 12px; display: block; }
        h2.section-title { font-family: 'Raleway', sans-serif; font-size: clamp(28px, 4vw, 42px); font-weight: 800; color: #1A3A5C; line-height: 1.18; }
        .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 32px; }
        .card { background: #fff; border: 1px solid #e2ecf5; border-radius: 12px; padding: 28px; }
        .card:hover { box-shadow: 0 8px 32px rgba(26,58,92,0.09); }
        .divider { height: 1px; background: #e8eef5; margin: 0; }
        .faq-item { border-bottom: 1px solid #e2ecf5; }
        .faq-q { padding: 20px 0; font-size: 16px; font-weight: 600; color: #1A3A5C; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px; background: none; border: none; width: 100%; text-align: left; font-family: inherit; }
        .faq-q:hover { color: #1D6FA4; }
        .faq-a { font-size: 15px; line-height: 1.7; color: #4a5568; padding-bottom: 20px; }
        .stat-pill { background: #f0f7ff; border: 1px solid #c3ddf0; padding: 8px 16px; border-radius: 24px; font-size: 13px; font-weight: 600; color: #1A3A5C; display: inline-flex; align-items: center; gap: 6px; }
        input, select, textarea { width: 100%; padding: 12px 14px; border: 1.5px solid #d0dce8; border-radius: 8px; font-size: 15px; font-family: inherit; color: #1a1a2e; background: #fff; transition: border-color 0.2s; outline: none; }
        input:focus, select:focus, textarea:focus { border-color: #1D6FA4; box-shadow: 0 0 0 3px rgba(29,111,164,0.1); }
        label { display: block; font-size: 13px; font-weight: 600; color: #1A3A5C; margin-bottom: 6px; }
        .pkg-card { border: 2px solid #e2ecf5; border-radius: 12px; padding: 24px; cursor: pointer; transition: all 0.2s; position: relative; }
        .pkg-card.selected { border-color: #1A3A5C; background: #f0f7ff; }
        .pkg-card:hover { border-color: #1D6FA4; }
        .step-indicator { display: flex; gap: 8px; margin-bottom: 32px; }
        .step-dot { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; }
        .step-dot.done { background: #1D6FA4; color: #fff; }
        .step-dot.active { background: #1A3A5C; color: #fff; }
        .step-dot.todo { background: #e2ecf5; color: #8a9db5; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .hero-animate { animation: fadeUp 0.7s ease forwards; }
        .hero-animate-2 { animation: fadeUp 0.7s ease 0.15s both; }
        .hero-animate-3 { animation: fadeUp 0.7s ease 0.3s both; }
        .hero-animate-4 { animation: fadeUp 0.7s ease 0.45s both; }
        .whatsapp-btn { position: fixed; bottom: 28px; right: 28px; background: #25D366; color: #fff; border: none; width: 56px; height: 56px; border-radius: 50%; font-size: 26px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 16px rgba(37,211,102,0.4); z-index: 9999; transition: transform 0.2s; }
        .whatsapp-btn:hover { transform: scale(1.1); }
        @media (max-width: 768px) { .section { padding: 56px 0; } h2.section-title { font-size: 26px; } .desktop-nav { display: none !important; } .mobile-menu-btn { display: flex !important; } }
        @media (min-width: 769px) { .mobile-menu-btn { display: none !important; } .mobile-nav { display: none !important; } }
      `}</style>

      {/* NAVBAR */}
      <nav style={{ position: "sticky", top: 0, zIndex: 1000, background: "rgba(255,255,255,0.97)", borderBottom: "1px solid #e2ecf5", backdropFilter: "blur(8px)" }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setActivePage("Home")}>
            <div style={{ width: 36, height: 36, background: "#1A3A5C", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fff", fontFamily: "Raleway", fontWeight: 800, fontSize: 16 }}>P</span>
            </div>
            <div>
              <div style={{ fontFamily: "Raleway", fontWeight: 800, fontSize: 15, color: "#1A3A5C", letterSpacing: "-0.01em" }}>PASSPOINT TUTORS</div>
              <div style={{ fontSize: 10, color: "#6b8299", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>MDCN Prep Academy</div>
            </div>
          </div>
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {NAV_LINKS.map(l => (
              <button key={l} className={`nav-link ${activePage === l ? "active" : ""}`} onClick={() => setActivePage(l)}>{l}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="btn-outline" style={{ padding: "9px 18px", fontSize: 13, display: window.innerWidth < 600 ? "none" : "inline-flex" }} onClick={() => setActivePage("Portal")}>Log in</button>
            <button className="btn-primary" style={{ padding: "9px 18px", fontSize: 13 }} onClick={() => setActivePage("Enroll")}>Enroll now →</button>
            <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", fontSize: 22, color: "#1A3A5C" }}>☰</button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-nav" style={{ background: "#fff", borderTop: "1px solid #e2ecf5", padding: "16px 24px" }}>
            {NAV_LINKS.map(l => (
              <button key={l} className="nav-link" style={{ display: "block", width: "100%", textAlign: "left", padding: "12px 0", borderBottom: "1px solid #f0f4f8" }} onClick={() => { setActivePage(l); setMenuOpen(false); }}>{l}</button>
            ))}
          </div>
        )}
      </nav>

      {/* PAGE ROUTER */}
      {activePage === "Home" && <HomePage setActivePage={setActivePage} openFaq={openFaq} setOpenFaq={setOpenFaq} scrollTo={scrollTo} />}
      {activePage === "About" && <AboutPage setActivePage={setActivePage} />}
      {activePage === "Programs" && <ProgramsPage setActivePage={setActivePage} openFaq={openFaq} setOpenFaq={setOpenFaq} />}
      {activePage === "Resources" && <ResourcesPage />}
      {activePage === "Contact" && <ContactPage />}
      {activePage === "Enroll" && <EnrollPage enrollStep={enrollStep} setEnrollStep={setEnrollStep} selectedPkg={selectedPkg} setSelectedPkg={setSelectedPkg} payMode={payMode} setPayMode={setPayMode} formData={formData} setFormData={setFormData} setActivePage={setActivePage} />}
      {activePage === "Portal" && <PortalPage setActivePage={setActivePage} />}

      {/* FOOTER */}
      <footer style={{ background: "#0d1f35", color: "#a8bdd1", padding: "60px 0 28px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ fontFamily: "Raleway", fontWeight: 800, fontSize: 17, color: "#fff", marginBottom: 10 }}>PASSPOINT TUTORS</div>
              <div style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 16, maxWidth: 240 }}>Your first attempt. Your last tutorial.</div>
              <div style={{ display: "flex", gap: 12 }}>
                {["Instagram", "Facebook", "LinkedIn", "YouTube"].map(s => (
                  <span key={s} style={{ fontSize: 12, background: "rgba(255,255,255,0.08)", padding: "4px 10px", borderRadius: 4, cursor: "pointer", color: "#c8dce9" }}>{s}</span>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Quick links</div>
              {["Home", "About", "Programs", "Resources", "Enroll"].map(l => (
                <div key={l} style={{ fontSize: 14, marginBottom: 8, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "#a8bdd1"}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Legal</div>
              {["Privacy Policy", "Terms of Service", "Refund Policy"].map(l => (
                <div key={l} style={{ fontSize: 14, marginBottom: 8, cursor: "pointer" }}>{l}</div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Contact us</div>
              <div style={{ fontSize: 14, marginBottom: 8 }}>📞 +234 706 554 0236</div>
              <div style={{ fontSize: 14, marginBottom: 8 }}>✉️ info@mdcnpreplagos.com</div>
              <div style={{ fontSize: 14, marginBottom: 8 }}>📍 Lagos, Nigeria</div>
              <div style={{ fontSize: 14, color: "#6bce9e", fontWeight: 600 }}>Physical + Online</div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ fontSize: 13 }}>© 2026 PassPoint Tutors Ltd. All rights reserved.</div>
            <div style={{ fontSize: 13, color: "#6b8299" }}>Lagos's only dedicated MDCN exam prep institution</div>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp */}
      <button className="whatsapp-btn" title="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.551 4.099 1.514 5.818L.057 23.704a.5.5 0 0 0 .606.63l6.094-1.595A11.948 11.948 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.785 9.785 0 0 1-4.946-1.34l-.354-.21-3.668.96.976-3.567-.23-.366A9.785 9.785 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z"/></svg>
      </button>
    </div>
  );
}

/* ── HOME PAGE ─────────────────────────────────────────────────── */
function HomePage({ setActivePage }) {
  const [openFaq, setOpenFaq] = useState(null);
  const howRef = useRef(null);

  return (
    <>
      {/* HERO */}
      <section style={{ background: "linear-gradient(135deg, #0d1f35 0%, #1A3A5C 55%, #1D6FA4 100%)", color: "#fff", padding: "96px 0 80px", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 70% 30%, rgba(29,111,164,0.25) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="hero-animate">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
              <span className="stat-pill" style={{ background: "rgba(255,255,255,0.12)", color: "#b8d8f0", border: "1px solid rgba(255,255,255,0.2)" }}>🏥 Lagos HQ — physical + online</span>
              <span className="stat-pill" style={{ background: "rgba(255,255,255,0.12)", color: "#b8d8f0", border: "1px solid rgba(255,255,255,0.2)" }}>💳 Installment payment available</span>
            </div>
          </div>
          <div className="hero-animate-2">
            <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(38px, 6vw, 68px)", fontWeight: 800, lineHeight: 1.08, marginBottom: 24, maxWidth: 720 }}>
              Pass the MDCN exam.<br />
              <span style={{ color: "#7ec8e3" }}>First attempt.</span>
            </h1>
          </div>
          <div className="hero-animate-3">
            <p style={{ fontSize: "clamp(16px, 2vw, 19px)", color: "#b8d8f0", maxWidth: 620, lineHeight: 1.65, marginBottom: 36 }}>
              Lagos's only dedicated MDCN prep academy — small cohorts, real OSCE simulation, flexible payment, and a pass guarantee. Not just a tutorial. Your full path from exam to housemanship.
            </p>
          </div>
          <div className="hero-animate-4" style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 32 }}>
            <button className="btn-primary" style={{ background: "#fff", color: "#1A3A5C", fontSize: 16, padding: "15px 32px" }} onClick={() => setActivePage("Enroll")}>
              Enroll in next cohort →
            </button>
            <button className="btn-ghost" style={{ fontSize: 15 }} onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}>
              See how it works
            </button>
          </div>
          <div className="hero-animate-4" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "14px 20px", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 14, color: "#c8e4f4" }}>
            <span>🗓</span> Next cohort starts <strong style={{ color: "#fff" }}>September 2026</strong> — only <strong style={{ color: "#f9c74f" }}>12 seats remaining.</strong>&nbsp; <span style={{ cursor: "pointer", color: "#7ec8e3", fontWeight: 700 }} onClick={() => setActivePage("Enroll")}>Enroll now →</span>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF BAR */}
      <section style={{ background: "#f0f7ff", padding: "40px 0", borderBottom: "1px solid #dde8f5" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <AnimSection>
            <span className="section-tag">Doctors who passed — and never looked back</span>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
              {["RU", "UA", "CN", "IN", "SD", "BY", "CU"].map((c, i) => (
                <div key={i} style={{ width: 52, height: 52, borderRadius: "50%", background: `hsl(${210 + i * 12}, 55%, ${40 + i * 5}%)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 12, border: "2px solid #fff", boxShadow: "0 2px 8px rgba(0,0,0,0.12)" }}>{c}</div>
              ))}
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#1A3A5C", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 11, border: "2px solid #fff" }}>+97</div>
            </div>
            <p style={{ fontSize: 14, color: "#4a6280" }}>Join foreign-trained doctors who used PASSPOINT TUTORS to pass the exam and begin practicing in Nigeria.</p>
          </AnimSection>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" id="how-it-works">
        <div className="container">
          <AnimSection>
            <span className="section-tag">The process</span>
            <h2 className="section-title" style={{ marginBottom: 48 }}>From enrollment to license —<br />here's exactly what happens</h2>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
            {HOW_IT_WORKS.map((step, i) => (
              <AnimSection key={i} delay={i * 100}>
                <div style={{ position: "relative", padding: "32px 28px", background: "#fff", border: "1px solid #e2ecf5", borderRadius: 12, height: "100%" }}>
                  <div style={{ fontFamily: "Raleway", fontSize: 48, fontWeight: 800, color: "#e8f0f8", lineHeight: 1, marginBottom: 16 }}>{step.step}</div>
                  <h3 style={{ fontFamily: "Raleway", fontSize: 18, fontWeight: 700, color: "#1A3A5C", marginBottom: 12 }}>{step.title}</h3>
                  <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.7 }}>{step.body}</p>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div style={{ position: "absolute", right: -16, top: "50%", transform: "translateY(-50%)", fontSize: 22, color: "#c3d9ed", zIndex: 1 }}>→</div>
                  )}
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag">Packages</span>
            <h2 className="section-title" style={{ marginBottom: 12 }}>Choose your preparation level</h2>
            <p style={{ fontSize: 16, color: "#4a6280", marginBottom: 48 }}>All packages include online access. Physical Lagos classes available for Professional and Elite students.</p>
          </AnimSection>
          <div className="grid-3">
            {PACKAGES.map((pkg, i) => (
              <AnimSection key={pkg.name} delay={i * 80}>
                <div style={{ background: "#fff", border: `2px solid ${i === 1 ? "#1A3A5C" : "#e2ecf5"}`, borderRadius: 14, padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
                  {pkg.tag && (
                    <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: i === 2 ? "#1A3A5C" : "#1D6FA4", color: "#fff", padding: "4px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>{pkg.tag}</div>
                  )}
                  <div style={{ marginBottom: 4, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a9db5" }}>{pkg.name}</div>
                  <div style={{ fontFamily: "Raleway", fontSize: 30, fontWeight: 800, color: "#1A3A5C", marginBottom: 4 }}>{pkg.price}</div>
                  <div style={{ fontSize: 12, color: "#6b8299", marginBottom: 16 }}>Installment: {pkg.installment}</div>
                  <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.6, marginBottom: 20 }}>{pkg.tagline}</p>
                  <ul style={{ listStyle: "none", flex: 1, marginBottom: 24 }}>
                    {pkg.features.map((f, fi) => (
                      <li key={fi} style={{ fontSize: 14, color: "#2d4a62", padding: "7px 0", borderBottom: "1px solid #f0f4f8", display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span style={{ color: "#1D6FA4", fontWeight: 700, marginTop: 1 }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center", background: i === 1 ? "#1A3A5C" : "#1D6FA4" }} onClick={() => setActivePage("Enroll")}>
                    Enroll in {pkg.name} →
                  </button>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection delay={200}>
            <div style={{ textAlign: "center", marginTop: 32, padding: "16px", background: "#e8f4ff", borderRadius: 8, fontSize: 14, color: "#1A3A5C", fontWeight: 600 }}>
              💳 All packages available in installments — pay 60% today, then 40% at week 6.
            </div>
          </AnimSection>
        </div>
      </section>

      {/* MDCN CONTEXT */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
            <AnimSection>
              <span className="section-tag">About the exam</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>What is the MDCN Assessment Exam?</h2>
              <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, marginBottom: 20 }}>
                The MDCN Assessment Examination is the mandatory licensing exam administered by the Medical and Dental Council of Nigeria. Every doctor or dentist who trained outside Nigeria must pass this exam before they are permitted to practice in the country.
              </p>
              <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, marginBottom: 24 }}>The exam is held twice per year and covers three areas:</p>
              {[["CBT", "Multiple choice questions across all clinical and basic science subjects"],
                ["OSCE", "Objective structured clinical examination — patient clerking, counselling, physical exams"],
                ["Practical / Clinical", "Additional stations for dental candidates"]].map(([t, d]) => (
                <div key={t} style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                  <div style={{ background: "#1A3A5C", color: "#fff", padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 700, alignSelf: "flex-start", whiteSpace: "nowrap" }}>{t}</div>
                  <div style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.6 }}>{d}</div>
                </div>
              ))}
            </AnimSection>
            <AnimSection delay={100}>
              <div style={{ background: "#1A3A5C", color: "#fff", borderRadius: 16, padding: "40px 36px", textAlign: "center" }}>
                <div style={{ fontFamily: "Raleway", fontSize: 64, fontWeight: 800, color: "#f9c74f", lineHeight: 1, marginBottom: 8 }}>72%</div>
                <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 16, lineHeight: 1.4 }}>of candidates fail the MDCN exam on their first attempt without structured preparation.</div>
                <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "20px 0" }} />
                <div style={{ fontSize: 14, color: "#b8d8f0", lineHeight: 1.7 }}>PASSPOINT TUTORS exists to change that statistic — with real structure, real OSCE simulation, and real accountability.</div>
                <button className="btn-primary" style={{ background: "#fff", color: "#1A3A5C", marginTop: 24, width: "100%", justifyContent: "center" }} onClick={() => setActivePage("Enroll")}>
                  Don't be a statistic →
                </button>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <AnimSection>
            <span className="section-tag">Common questions</span>
            <h2 className="section-title" style={{ marginBottom: 36 }}>Got questions?</h2>
          </AnimSection>
          {FAQS.slice(0, 4).map((faq, i) => (
            <AnimSection key={i} delay={i * 60}>
              <div className="faq-item">
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span style={{ fontSize: 20, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                </button>
                {openFaq === i && <div className="faq-a">{faq.a}</div>}
              </div>
            </AnimSection>
          ))}
          <AnimSection delay={300}>
            <div style={{ textAlign: "center", marginTop: 32 }}>
              <button className="btn-outline" onClick={() => setActivePage("Programs")}>See all FAQs on Programs page →</button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ background: "linear-gradient(135deg, #1A3A5C 0%, #1D6FA4 100%)", padding: "72px 0", textAlign: "center", color: "#fff" }}>
        <div className="container">
          <AnimSection>
            <h2 style={{ fontFamily: "Raleway", fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, marginBottom: 16, maxWidth: 600, margin: "0 auto 16px" }}>Your next MDCN exam cycle starts soon.</h2>
            <p style={{ fontSize: 17, color: "#b8d8f0", marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>Secure your place before the cohort fills. Seats are limited per cycle.</p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn-primary" style={{ background: "#fff", color: "#1A3A5C", fontSize: 16, padding: "15px 36px" }} onClick={() => setActivePage("Enroll")}>Enroll in next cohort →</button>
              <button className="btn-ghost" style={{ fontSize: 15 }} onClick={() => setActivePage("Programs")}>Compare packages</button>
            </div>
          </AnimSection>
        </div>
      </section>
    </>
  );
}

/* ── ABOUT PAGE ─────────────────────────────────────────────────── */
function AboutPage({ setActivePage }) {
  const differentiators = [
    "Lagos headquarters — not a satellite center",
    "Installment payment — pay in parts, no pressure",
    "Pass guarantee on Elite package — pass or repeat free",
    "One unified platform — no juggling multiple websites",
    "Dedicated dental MDCN track",
    "Post-pass housemanship guidance",
    "Institution brand — not a one-person show",
  ];

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, #0d1f35 0%, #1A3A5C 100%)", color: "#fff", padding: "80px 0 60px" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag" style={{ color: "#7ec8e3" }}>About us</span>
            <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(32px, 5vw, 54px)", fontWeight: 800, marginBottom: 16 }}>We exist to bring doctors home.</h1>
            <p style={{ fontSize: 18, color: "#b8d8f0", maxWidth: 580, lineHeight: 1.65 }}>PASSPOINT TUTORS was built because too many qualified doctors were being held back by an exam they had no proper preparation for.</p>
          </AnimSection>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <AnimSection>
              <span className="section-tag">Our story</span>
              <h2 className="section-title" style={{ marginBottom: 20 }}>Why we built this</h2>
              <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, marginBottom: 16 }}>
                <strong>Dr. Saviour Udo Eyo</strong> is a Certified Medical Doctor. After witnessing friends and colleagues — qualified doctors who had studied abroad — being blocked from practicing medicine in their own country by an exam they had never properly prepared for, the gap became undeniable.
              </p>
              <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, marginBottom: 24 }}>
                Thousands of qualified doctors trying to return home to practice, with no serious, structured preparation option in Lagos. Every other tutorial was either too generic, too far away, or too expensive with no payment flexibility.
              </p>
              <blockquote style={{ borderLeft: "4px solid #1D6FA4", paddingLeft: 20, margin: "24px 0", fontStyle: "italic", fontSize: 16, color: "#1A3A5C", fontWeight: 600, lineHeight: 1.6 }}>
                "Our mission is simple: make the MDCN exam the final step in a doctor's journey home — not a wall that stops them."
              </blockquote>
            </AnimSection>
            <AnimSection delay={100}>
              <div style={{ background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 16, padding: "36px 32px" }}>
                <div style={{ fontFamily: "Raleway", fontSize: 20, fontWeight: 800, color: "#1A3A5C", marginBottom: 24 }}>What makes us different</div>
                <ul style={{ listStyle: "none" }}>
                  {differentiators.map((d, i) => (
                    <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderBottom: i < differentiators.length - 1 ? "1px solid #dde8f5" : "none" }}>
                      <span style={{ background: "#1D6FA4", color: "#fff", width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>✓</span>
                      <span style={{ fontSize: 15, color: "#2d4a62" }}>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag">Our center</span>
            <h2 className="section-title" style={{ marginBottom: 16 }}>Lagos is where your career begins. We're already here.</h2>
            <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, maxWidth: 680, marginBottom: 40 }}>
              Unlike national platforms operating from Abuja with a single satellite tutor in Lagos, PASSPOINT TUTORS is headquartered here. Our center is permanently staffed. Our tutors live and work in Lagos. We know Lagos hospitals, Lagos housemanship opportunities, and the local medical networks you will need after you pass.
            </p>
          </AnimSection>
          <div className="grid-3">
            {[
              ["🏫", "Dedicated Classrooms", "Purpose-built classrooms for CBT review, group sessions, and intensive study."],
              ["🩺", "OSCE Simulation Lab", "Fully equipped with clinical manikins, examination equipment, and real cases — the closest you'll get to the actual exam before exam day."],
              ["📚", "Study & Reading Room", "A quiet, focused space for independent study and question bank practice."],
            ].map(([icon, title, desc]) => (
              <AnimSection key={title}>
                <div className="card">
                  <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
                  <h3 style={{ fontFamily: "Raleway", fontSize: 17, fontWeight: 700, color: "#1A3A5C", marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.65 }}>{desc}</p>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#1A3A5C", padding: "56px 0", textAlign: "center" }}>
        <div className="container">
          <AnimSection>
            <h2 style={{ fontFamily: "Raleway", fontSize: 30, fontWeight: 800, color: "#fff", marginBottom: 12 }}>Ready to join the cohort?</h2>
            <p style={{ color: "#b8d8f0", fontSize: 16, marginBottom: 28 }}>Spots are limited. The next exam cycle is already counting down.</p>
            <button className="btn-primary" style={{ background: "#fff", color: "#1A3A5C", fontSize: 16, padding: "14px 36px" }} onClick={() => setActivePage("Enroll")}>Enroll now →</button>
          </AnimSection>
        </div>
      </section>
    </>
  );
}

/* ── PROGRAMS PAGE ─────────────────────────────────────────────── */
function ProgramsPage({ setActivePage }) {
  const [openFaq, setOpenFaq] = useState(null);

  const cbts = ["Internal Medicine", "Surgery", "Paediatrics", "Obstetrics & Gynaecology", "Community Health", "Pharmacology", "Anatomy, Physiology & Biochemistry", "Radiology & Imaging", "Picture-based questions"];
  const osces = ["History taking — Medical, Surgical, Paediatric, OBGYN", "Counselling — HIV, Diabetes, Hypertension, Contraception", "Physical examination — Cardiovascular, Respiratory, Abdominal, Neurological", "Procedures — IV cannulation, Catheterisation, Suturing", "Data interpretation — ECG, ABG, blood results", "Emergency scenarios — BLS/ACLS, Acute chest pain, Seizure management", "Communication skills — Breaking bad news, Consent, Angry patient"];

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, #0d1f35 0%, #1D6FA4 100%)", color: "#fff", padding: "80px 0 60px" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag" style={{ color: "#7ec8e3" }}>Packages & Pricing</span>
            <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800, marginBottom: 16 }}>Find your preparation level.</h1>
            <p style={{ fontSize: 18, color: "#b8d8f0", maxWidth: 560 }}>Three packages. One goal: pass the MDCN exam first time. All packages include online access and installment payment options.</p>
          </AnimSection>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimSection>
            <p style={{ fontSize: 15, color: "#4a6280", marginBottom: 40, maxWidth: 600 }}>Compare all three packages below. Not sure which to choose? Take our free diagnostic mock exam first to understand where you stand.</p>
          </AnimSection>
          <div className="grid-3">
            {PACKAGES.map((pkg, i) => (
              <AnimSection key={pkg.name} delay={i * 80}>
                <div style={{ background: "#fff", border: `2px solid ${i === 1 ? "#1A3A5C" : "#e2ecf5"}`, borderRadius: 14, padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
                  {pkg.tag && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: i === 2 ? "#1A3A5C" : "#1D6FA4", color: "#fff", padding: "4px 18px", borderRadius: 20, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>{pkg.tag}</div>}
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#8a9db5", marginBottom: 4 }}>{pkg.name}</div>
                  <div style={{ fontFamily: "Raleway", fontSize: 28, fontWeight: 800, color: "#1A3A5C", marginBottom: 2 }}>{pkg.price}</div>
                  <div style={{ fontSize: 12, color: "#6b8299", marginBottom: 16 }}>Installment: {pkg.installment}</div>
                  <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.6, marginBottom: 20 }}>{pkg.tagline}</p>
                  <ul style={{ listStyle: "none", flex: 1, marginBottom: 24 }}>
                    {pkg.features.map((f, fi) => (
                      <li key={fi} style={{ fontSize: 13, color: "#2d4a62", padding: "6px 0", borderBottom: "1px solid #f0f4f8", display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: "#1D6FA4", fontWeight: 700 }}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center", background: i === 1 ? "#1A3A5C" : "#1D6FA4", fontSize: 14 }} onClick={() => setActivePage("Enroll")}>
                    Enroll in {pkg.name} →
                  </button>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag">Curriculum</span>
            <h2 className="section-title" style={{ marginBottom: 36 }}>What you will study</h2>
          </AnimSection>
          <div className="grid-2">
            <AnimSection>
              <div className="card">
                <h3 style={{ fontFamily: "Raleway", fontWeight: 700, fontSize: 17, color: "#1A3A5C", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ background: "#1D6FA4", color: "#fff", padding: "3px 10px", borderRadius: 4, fontSize: 12 }}>CBT</span> Subjects (all packages)
                </h3>
                <ul style={{ listStyle: "none" }}>
                  {cbts.map((c, i) => (
                    <li key={i} style={{ fontSize: 14, color: "#2d4a62", padding: "8px 0", borderBottom: i < cbts.length - 1 ? "1px solid #f0f4f8" : "none", display: "flex", gap: 8 }}>
                      <span style={{ color: "#1D6FA4", fontWeight: 700 }}>—</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimSection>
            <AnimSection delay={100}>
              <div className="card">
                <h3 style={{ fontFamily: "Raleway", fontWeight: 700, fontSize: 17, color: "#1A3A5C", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ background: "#1A3A5C", color: "#fff", padding: "3px 10px", borderRadius: 4, fontSize: 12 }}>OSCE</span> Clinical Stations (Professional + Elite)
                </h3>
                <ul style={{ listStyle: "none" }}>
                  {osces.map((c, i) => (
                    <li key={i} style={{ fontSize: 14, color: "#2d4a62", padding: "8px 0", borderBottom: i < osces.length - 1 ? "1px solid #f0f4f8" : "none", display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <span style={{ color: "#1D6FA4", fontWeight: 700, flexShrink: 0 }}>—</span> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* DENTAL TRACK */}
      <section className="section">
        <div className="container">
          <AnimSection>
            <div style={{ background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 14, padding: "40px 36px" }}>
              <div className="grid-2" style={{ alignItems: "center" }}>
                <div>
                  <span className="section-tag">For dentists</span>
                  <h2 className="section-title" style={{ marginBottom: 16 }}>Dedicated MDCN prep for dentists (BDS graduates)</h2>
                  <p style={{ fontSize: 15, color: "#4a5568", lineHeight: 1.75, marginBottom: 20 }}>The MDCN Assessment Exam for dentists includes specific dental clinical examinations not covered in the standard medical track. We offer a fully dedicated dental preparation program.</p>
                  {["Restorative Dentistry", "Oral Surgery", "Child Dental Health", "Dental OSCE stations"].map((d, i) => (
                    <div key={i} style={{ fontSize: 14, color: "#2d4a62", padding: "6px 0", display: "flex", gap: 8 }}>
                      <span style={{ color: "#1D6FA4", fontWeight: 700 }}>✓</span> {d}
                    </div>
                  ))}
                </div>
                <div style={{ background: "#fff", border: "1px solid #d0dce8", borderRadius: 12, padding: "28px 24px", textAlign: "center" }}>
                  <div style={{ fontFamily: "Raleway", fontSize: 32, fontWeight: 800, color: "#1A3A5C", marginBottom: 4 }}>₦180,000</div>
                  <div style={{ fontSize: 13, color: "#6b8299", marginBottom: 16 }}>Installment: ₦108k today + ₦72k at week 6</div>
                  <div style={{ fontSize: 14, color: "#4a5568", marginBottom: 8 }}>📍 Online + physical Lagos sessions</div>
                  <div style={{ fontSize: 14, color: "#4a5568", marginBottom: 24 }}>🦷 Dental-specific curriculum</div>
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => setActivePage("Contact")}>
                    Inquire about dental track →
                  </button>
                </div>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* DIAGNOSTIC MOCK */}
      <section className="section" style={{ background: "#1A3A5C", color: "#fff" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <AnimSection>
            <span className="section-tag" style={{ color: "#7ec8e3" }}>Free tool</span>
            <h2 style={{ fontFamily: "Raleway", fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>Not sure where you stand? Take the diagnostic mock first.</h2>
            <p style={{ color: "#b8d8f0", fontSize: 16, maxWidth: 560, margin: "0 auto 24px", lineHeight: 1.7 }}>120-question CBT-style timed exam + full score report showing your performance by subject, strongest areas, and what to prioritise before exam day.</p>
            <div style={{ display: "inline-flex", gap: 24, alignItems: "center", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "20px 32px", marginBottom: 28, flexWrap: "wrap", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Raleway", fontSize: 28, fontWeight: 800, color: "#f9c74f" }}>₦5,000</div>
                <div style={{ fontSize: 12, color: "#b8d8f0" }}>one-time fee</div>
              </div>
              <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.15)" }} />
              <div style={{ textAlign: "left", fontSize: 14, color: "#c8e4f4" }}>
                <div>✓ 120 MCQ timed CBT exam</div>
                <div>✓ Full subject score breakdown</div>
                <div>✓ Recommended prep package</div>
              </div>
            </div>
            <br />
            <button className="btn-primary" style={{ background: "#f9c74f", color: "#1A3A5C", fontSize: 15, padding: "14px 32px" }}>Take the diagnostic mock →</button>
          </AnimSection>
        </div>
      </section>

      {/* FAQS */}
      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <AnimSection>
            <span className="section-tag">FAQs</span>
            <h2 className="section-title" style={{ marginBottom: 36 }}>Frequently asked questions</h2>
          </AnimSection>
          {FAQS.map((faq, i) => (
            <AnimSection key={i} delay={i * 50}>
              <div className="faq-item">
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  {faq.q}
                  <span style={{ fontSize: 20, transition: "transform 0.2s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)", flexShrink: 0 }}>+</span>
                </button>
                {openFaq === i && <div className="faq-a">{faq.a}</div>}
              </div>
            </AnimSection>
          ))}
        </div>
      </section>
    </>
  );
}

/* ── RESOURCES PAGE ─────────────────────────────────────────────── */
function ResourcesPage() {
  const downloads = [
    { title: "The MDCN OSCE Masterlist: Every station you must prepare for", desc: "A complete checklist of every OSCE station that has appeared in the MDCN exam, with the key marks awarded per action. 24 stations covered.", icon: "📋" },
    { title: "MDCN CBT Subject Priority Guide", desc: "We analysed recall questions from 12 past exam cycles to identify the highest-yield subjects and question patterns. This guide tells you exactly what to prioritise.", icon: "📊" },
    { title: "The MDCN Exam Registration Guide 2026", desc: "A step-by-step walkthrough of how to register for the MDCN Assessment Exam — documents required, fees, timeline, and common pitfalls.", icon: "📝" },
  ];
  const articles = [
    { title: "How to pass the MDCN Assessment Exam: a complete guide (2026)", keyword: "mdcn-exam-prep" },
    { title: "MDCN OSCE exam: every station explained with tips", keyword: "mdcn-osce" },
    { title: "MDCN CBT past questions: what to expect and how to prepare", keyword: "mdcn-cbt" },
    { title: "What happens if you fail the MDCN exam?", keyword: "failed-mdcn" },
    { title: "How to register for the MDCN exam in Nigeria: step-by-step (2026)", keyword: "mdcn-registration" },
    { title: "MDCN exam vs PLAB: key differences for foreign-trained doctors", keyword: "mdcn-plab" },
    { title: "How I passed the MDCN exam after failing twice", keyword: "student-story" },
    { title: "Best MDCN prep courses in Nigeria: an honest comparison (2026)", keyword: "best-prep" },
  ];
  const [email, setEmail] = useState("");
  const [downloading, setDownloading] = useState(null);

  return (
    <>
      <section style={{ background: "linear-gradient(135deg, #0d1f35 0%, #1D6FA4 100%)", color: "#fff", padding: "80px 0 60px" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag" style={{ color: "#7ec8e3" }}>Resources</span>
            <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800, marginBottom: 16 }}>Free MDCN exam resources.</h1>
            <p style={{ fontSize: 18, color: "#b8d8f0", maxWidth: 540 }}>Articles, guides, and tools to help you understand and pass the MDCN Assessment Exam — whether you're enrolled with us or not.</p>
          </AnimSection>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimSection>
            <span className="section-tag">Free downloads</span>
            <h2 className="section-title" style={{ marginBottom: 40 }}>Essential study guides</h2>
          </AnimSection>
          <div className="grid-3">
            {downloads.map((d, i) => (
              <AnimSection key={i} delay={i * 80}>
                <div className="card" style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: 32, marginBottom: 16 }}>{d.icon}</div>
                  <h3 style={{ fontFamily: "Raleway", fontSize: 16, fontWeight: 700, color: "#1A3A5C", marginBottom: 10, lineHeight: 1.4 }}>{d.title}</h3>
                  <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.65, flex: 1, marginBottom: 20 }}>{d.desc}</p>
                  {downloading === i ? (
                    <div>
                      <label style={{ marginBottom: 6 }}>Enter your email to download</label>
                      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ marginBottom: 10 }} />
                      <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 14 }} onClick={() => { alert("Check your email for the download link!"); setDownloading(null); setEmail(""); }}>
                        Send download link →
                      </button>
                    </div>
                  ) : (
                    <button className="btn-outline" style={{ fontSize: 14 }} onClick={() => setDownloading(i)}>Download free →</button>
                  )}
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#f4f8fc" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag">Blog</span>
            <h2 className="section-title" style={{ marginBottom: 12 }}>MDCN exam guides & articles</h2>
            <p style={{ fontSize: 15, color: "#4a6280", marginBottom: 40 }}>Written by doctors who have passed the exam.</p>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {articles.map((a, i) => (
              <AnimSection key={i} delay={(i % 4) * 60}>
                <div className="card" style={{ cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={e => e.currentTarget.style.borderColor = "#1D6FA4"} onMouseLeave={e => e.currentTarget.style.borderColor = "#e2ecf5"}>
                  <div style={{ width: 32, height: 4, background: "#1D6FA4", borderRadius: 2, marginBottom: 14 }} />
                  <h3 style={{ fontSize: 15, fontWeight: 600, color: "#1A3A5C", lineHeight: 1.5, marginBottom: 12 }}>{a.title}</h3>
                  <div style={{ fontSize: 12, color: "#1D6FA4", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>Read article →</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AnimSection>
            <span className="section-tag">Video series</span>
            <h2 className="section-title" style={{ marginBottom: 40 }}>Free YouTube videos</h2>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {[
              "What is the MDCN exam? Everything you need to know (2026)",
              "MDCN OSCE: how to pass a counselling station (live demo)",
              "Top 10 MDCN CBT past questions explained",
              "How to take a history in the MDCN OSCE — step by step",
              "MDCN exam day: what to expect and how to prepare",
              "Student story: I passed the MDCN exam after 3 attempts",
            ].map((v, i) => (
              <AnimSection key={i} delay={(i % 3) * 60}>
                <div style={{ background: "#1A3A5C", borderRadius: 12, overflow: "hidden", cursor: "pointer" }}>
                  <div style={{ background: "rgba(0,0,0,0.2)", height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 48, height: 48, background: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, paddingLeft: 3 }}>▶</div>
                  </div>
                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ fontSize: 14, color: "#c8e4f4", lineHeight: 1.5 }}>{v}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ── CONTACT PAGE ─────────────────────────────────────────────── */
function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section style={{ background: "linear-gradient(135deg, #1A3A5C 0%, #1D6FA4 100%)", color: "#fff", padding: "80px 0 60px" }}>
        <div className="container">
          <AnimSection>
            <span className="section-tag" style={{ color: "#7ec8e3" }}>Contact</span>
            <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 800 }}>Talk to us.</h1>
            <p style={{ fontSize: 18, color: "#b8d8f0", maxWidth: 480, marginTop: 12 }}>We respond within a few hours — by WhatsApp, email, or phone.</p>
          </AnimSection>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 48 }}>
            <AnimSection>
              <h2 className="section-title" style={{ marginBottom: 28 }}>Send us a message</h2>
              {sent ? (
                <div style={{ background: "#e8f8f0", border: "1px solid #a3d9bc", borderRadius: 10, padding: "28px", textAlign: "center" }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>✅</div>
                  <div style={{ fontFamily: "Raleway", fontSize: 20, fontWeight: 700, color: "#1A3A5C", marginBottom: 8 }}>Message sent!</div>
                  <div style={{ fontSize: 15, color: "#4a5568" }}>We'll get back to you within a few hours.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div><label>Full name</label><input placeholder="Dr. First name Last name" /></div>
                  <div><label>Email address</label><input placeholder="your@email.com" /></div>
                  <div><label>WhatsApp number</label><input placeholder="+234 xxx xxx xxxx" /></div>
                  <div><label>What's your inquiry about?</label>
                    <select><option>Enrollment inquiry</option><option>Dental track inquiry</option><option>Installment payment</option><option>Diagnostic mock exam</option><option>Other</option></select>
                  </div>
                  <div><label>Message</label><textarea rows={4} placeholder="Tell us what you need..." /></div>
                  <button className="btn-primary" style={{ alignSelf: "flex-start" }} onClick={() => setSent(true)}>Send message →</button>
                </div>
              )}
            </AnimSection>
            <AnimSection delay={100}>
              <h2 className="section-title" style={{ marginBottom: 28 }}>Or reach us directly</h2>
              {[
                ["📞", "Phone / WhatsApp", "+234 706 554 0236", "Call or WhatsApp us during business hours (Mon–Sat, 8am–6pm Lagos time)"],
                ["✉️", "Email", "info@mdcnpreplagos.com", "For enrollment, payment, or any general inquiry"],
                ["📍", "Physical Center", "Lagos, Nigeria", "Our center is permanently staffed. DM us for the specific address before visiting."],
              ].map(([icon, label, value, note]) => (
                <div key={label} style={{ display: "flex", gap: 16, padding: "20px 0", borderBottom: "1px solid #e2ecf5" }}>
                  <div style={{ width: 44, height: 44, background: "#f0f7ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#8a9db5", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#1A3A5C", marginBottom: 2 }}>{value}</div>
                    <div style={{ fontSize: 13, color: "#6b8299" }}>{note}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 28, background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 10, padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#1A3A5C", marginBottom: 12 }}>Prefer WhatsApp? Chat with us instantly.</div>
                <button className="btn-primary" style={{ background: "#25D366", width: "100%", justifyContent: "center", fontSize: 15 }}>
                  💬 Open WhatsApp Chat
                </button>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── ENROLL PAGE ─────────────────────────────────────────────── */
function EnrollPage({ enrollStep, setEnrollStep, selectedPkg, setSelectedPkg, payMode, setPayMode, setActivePage }) {
  const [form, setForm] = useState({});
  const [completed, setCompleted] = useState(false);

  const pkgPrices = { Starter: { full: "₦150,000", down: "₦90,000", remainder: "₦60,000" }, Professional: { full: "₦250,000", down: "₦150,000", remainder: "₦100,000" }, Elite: { full: "₦380,000", down: "₦228,000", remainder: "₦152,000" } };

  if (completed) return (
    <section className="section">
      <div className="container" style={{ maxWidth: 600, textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <h1 style={{ fontFamily: "Raleway", fontSize: 32, fontWeight: 800, color: "#1A3A5C", marginBottom: 12 }}>You're in, Dr. {form.name?.split(" ")[0] || "[Name]"}. Welcome to the cohort.</h1>
        <p style={{ fontSize: 16, color: "#4a5568", lineHeight: 1.7, marginBottom: 32 }}>Your enrollment is confirmed. Check your email — portal login details have been sent. Your WhatsApp cohort group link is in the email too.</p>
        <div style={{ background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 12, padding: "24px", textAlign: "left", marginBottom: 28 }}>
          {["Log in to your student portal to see your schedule, study materials, and question bank access.", "Join your cohort WhatsApp group — link is in your confirmation email.", "Your first class is in September 2026. We'll send you a reminder 24 hours before."].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", fontSize: 15, color: "#2d4a62" }}>
              <span style={{ background: "#1D6FA4", color: "#fff", width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
              {s}
            </div>
          ))}
        </div>
        <button className="btn-primary" style={{ marginRight: 12 }} onClick={() => setActivePage("Portal")}>Log in to portal →</button>
        <button className="btn-outline" onClick={() => setActivePage("Home")}>Back to home</button>
      </div>
    </section>
  );

  return (
    <>
      <section style={{ background: "#1A3A5C", color: "#fff", padding: "56px 0 40px" }}>
        <div className="container">
          <h1 style={{ fontFamily: "Raleway", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 800, marginBottom: 8 }}>Reserve your place in the next cohort.</h1>
          <p style={{ color: "#b8d8f0", fontSize: 16 }}>Your place is confirmed the moment payment clears. The entire process takes under 5 minutes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 700 }}>
          {/* Step indicators */}
          <div className="step-indicator">
            {["Choose package", "Your details", "Payment"].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div className={`step-dot ${enrollStep > i + 1 ? "done" : enrollStep === i + 1 ? "active" : "todo"}`}>{enrollStep > i + 1 ? "✓" : i + 1}</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: enrollStep === i + 1 ? "#1A3A5C" : "#8a9db5" }}>{s}</span>
                {i < 2 && <span style={{ color: "#d0dce8", margin: "0 4px" }}>›</span>}
              </div>
            ))}
          </div>

          {enrollStep === 1 && (
            <AnimSection>
              <h2 style={{ fontFamily: "Raleway", fontSize: 22, fontWeight: 700, color: "#1A3A5C", marginBottom: 8 }}>Step 1 of 3 — Choose your package</h2>
              <p style={{ fontSize: 14, color: "#6b8299", marginBottom: 24 }}>Not sure which package? <span style={{ color: "#1D6FA4", cursor: "pointer", fontWeight: 600 }} onClick={() => setActivePage("Programs")}>See full comparison →</span></p>
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                  <button onClick={() => setPayMode("full")} style={{ padding: "8px 18px", borderRadius: 6, border: "1.5px solid", borderColor: payMode === "full" ? "#1A3A5C" : "#d0dce8", background: payMode === "full" ? "#1A3A5C" : "#fff", color: payMode === "full" ? "#fff" : "#4a5568", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Pay in full</button>
                  <button onClick={() => setPayMode("installment")} style={{ padding: "8px 18px", borderRadius: 6, border: "1.5px solid", borderColor: payMode === "installment" ? "#1A3A5C" : "#d0dce8", background: payMode === "installment" ? "#1A3A5C" : "#fff", color: payMode === "installment" ? "#fff" : "#4a5568", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>Pay in installments</button>
                </div>
                {PACKAGES.map((pkg) => (
                  <div key={pkg.name} className={`pkg-card ${selectedPkg === pkg.name ? "selected" : ""}`} style={{ marginBottom: 12 }} onClick={() => setSelectedPkg(pkg.name)}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                      <div>
                        <span style={{ fontFamily: "Raleway", fontWeight: 700, fontSize: 16, color: "#1A3A5C" }}>{pkg.name}</span>
                        {pkg.tag && <span style={{ marginLeft: 8, background: "#1D6FA4", color: "#fff", padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{pkg.tag}</span>}
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "Raleway", fontWeight: 800, fontSize: 18, color: "#1A3A5C" }}>
                          {payMode === "full" ? pkg.price : pkgPrices[pkg.name]?.down}
                        </div>
                        {payMode === "installment" && <div style={{ fontSize: 12, color: "#6b8299" }}>Then {pkgPrices[pkg.name]?.remainder} at week 6</div>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {payMode === "installment" && <div style={{ background: "#fff3cd", border: "1px solid #ffc107", borderRadius: 8, padding: "12px 16px", fontSize: 14, color: "#856404", marginBottom: 20 }}>💳 Pay 60% today to confirm your place. Remaining 40% is due at the start of week 6.</div>}
              <button className="btn-primary" disabled={!selectedPkg} style={{ opacity: selectedPkg ? 1 : 0.5, cursor: selectedPkg ? "pointer" : "not-allowed" }} onClick={() => setEnrollStep(2)}>
                Continue → Select details
              </button>
            </AnimSection>
          )}

          {enrollStep === 2 && (
            <AnimSection>
              <h2 style={{ fontFamily: "Raleway", fontSize: 22, fontWeight: 700, color: "#1A3A5C", marginBottom: 24 }}>Step 2 of 3 — Your details</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div><label>Full name *</label><input placeholder="Dr. First name Last name" onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
                <div><label>Email address *</label><input placeholder="your@email.com" type="email" /><small style={{ fontSize: 12, color: "#6b8299" }}>Your portal login will be sent here</small></div>
                <div><label>WhatsApp number *</label><input placeholder="+234 xxx xxx xxxx" /><small style={{ fontSize: 12, color: "#6b8299" }}>We'll add you to the cohort WhatsApp group</small></div>
                <div><label>Country trained in *</label>
                  <select><option value="">Select country</option>{["Russia", "Ukraine", "China", "India", "Sudan", "Belarus", "Cuba", "Other"].map(c => <option key={c}>{c}</option>)}</select>
                </div>
                <div><label>Medical school name</label><input placeholder="Name of your medical school" /></div>
                <div className="grid-2" style={{ gap: 12 }}>
                  <div><label>Year of graduation</label><input placeholder="e.g. 2022" /></div>
                  <div><label>Current location</label>
                    <select><option value="">Select</option>{["Lagos", "Abuja", "Port Harcourt", "Other Nigeria", "Outside Nigeria"].map(l => <option key={l}>{l}</option>)}</select>
                  </div>
                </div>
                <div><label>Learning preference</label>
                  <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
                    {["Physical (Lagos center)", "Online", "Both"].map(p => (
                      <label key={p} style={{ display: "flex", gap: 6, alignItems: "center", fontWeight: 400, fontSize: 15, cursor: "pointer" }}>
                        <input type="radio" name="pref" value={p} style={{ width: "auto" }} /> {p}
                      </label>
                    ))}
                  </div>
                </div>
                <div><label>How did you hear of us?</label>
                  <select><option value="">Select</option>{["WhatsApp group", "Facebook", "Google", "Referral from a friend", "Instagram", "YouTube", "Other"].map(s => <option key={s}>{s}</option>)}</select>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <input type="checkbox" style={{ width: "auto", marginTop: 3 }} />
                  <span style={{ fontSize: 14, color: "#4a5568" }}>I agree to the <span style={{ color: "#1D6FA4", cursor: "pointer" }}>Terms of Service</span> and <span style={{ color: "#1D6FA4", cursor: "pointer" }}>Refund Policy</span></span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                <button className="btn-outline" onClick={() => setEnrollStep(1)}>← Back</button>
                <button className="btn-primary" onClick={() => setEnrollStep(3)}>Continue → Payment</button>
              </div>
            </AnimSection>
          )}

          {enrollStep === 3 && (
            <AnimSection>
              <h2 style={{ fontFamily: "Raleway", fontSize: 22, fontWeight: 700, color: "#1A3A5C", marginBottom: 24 }}>Step 3 of 3 — Secure your payment</h2>
              <div style={{ background: "#f4f8fc", border: "1px solid #dde8f5", borderRadius: 10, padding: "20px 24px", marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#8a9db5", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Order summary</div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2ecf5", fontSize: 15 }}>
                  <span style={{ color: "#4a5568" }}>Package</span>
                  <span style={{ fontWeight: 600, color: "#1A3A5C" }}>{selectedPkg}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e2ecf5", fontSize: 15 }}>
                  <span style={{ color: "#4a5568" }}>Payment plan</span>
                  <span style={{ fontWeight: 600, color: "#1A3A5C" }}>{payMode === "full" ? "Pay in full" : "Installment"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0 0", fontSize: 17 }}>
                  <span style={{ fontWeight: 700, color: "#1A3A5C" }}>Amount due today</span>
                  <span style={{ fontWeight: 800, fontFamily: "Raleway", color: "#1D6FA4" }}>{payMode === "full" ? pkgPrices[selectedPkg]?.full : pkgPrices[selectedPkg]?.down}</span>
                </div>
                {payMode === "installment" && (
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 14, color: "#6b8299" }}>
                    <span>Due at week 6</span>
                    <span>{pkgPrices[selectedPkg]?.remainder}</span>
                  </div>
                )}
              </div>
              <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.65, marginBottom: 16 }}>Payments processed securely via Paystack. We accept card (Visa, Mastercard), bank transfer, and USSD. International cards accepted for diaspora students.</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 8, padding: "12px 16px", marginBottom: 28, fontSize: 14, color: "#2d4a62" }}>
                🔒 Your payment is encrypted and secured by Paystack. We do not store your card details.
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button className="btn-outline" onClick={() => setEnrollStep(2)}>← Back</button>
                <button className="btn-primary" style={{ flex: 1, justifyContent: "center", fontSize: 16, padding: "15px 28px" }} onClick={() => setCompleted(true)}>
                  Pay {payMode === "full" ? pkgPrices[selectedPkg]?.full : pkgPrices[selectedPkg]?.down} and confirm enrollment →
                </button>
              </div>
            </AnimSection>
          )}
        </div>
      </section>
    </>
  );
}

/* ── PORTAL PAGE ─────────────────────────────────────────────── */
function PortalPage({ setActivePage }) {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) return (
    <section className="section" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ maxWidth: 420 }}>
        <AnimSection>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 52, height: 52, background: "#1A3A5C", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <span style={{ color: "#fff", fontFamily: "Raleway", fontWeight: 800, fontSize: 22 }}>P</span>
            </div>
            <h1 style={{ fontFamily: "Raleway", fontSize: 26, fontWeight: 800, color: "#1A3A5C", marginBottom: 8 }}>Welcome back, doctor.</h1>
            <p style={{ fontSize: 14, color: "#6b8299" }}>Log in to access your classes, study materials, question bank, and progress.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, background: "#fff", border: "1px solid #e2ecf5", borderRadius: 14, padding: "32px 28px" }}>
            <div><label>Email address</label><input placeholder="your@email.com" type="email" /></div>
            <div><label>Password</label><input placeholder="••••••••" type="password" /></div>
            <div style={{ textAlign: "right" }}><span style={{ fontSize: 13, color: "#1D6FA4", cursor: "pointer", fontWeight: 600 }}>Forgot your password?</span></div>
            <button className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 15, padding: "13px" }} onClick={() => setLoggedIn(true)}>Log in →</button>
            <div style={{ textAlign: "center", fontSize: 14, color: "#6b8299" }}>Don't have an account? <span style={{ color: "#1D6FA4", cursor: "pointer", fontWeight: 600 }} onClick={() => setActivePage("Enroll")}>Enroll first →</span></div>
          </div>
        </AnimSection>
      </div>
    </section>
  );

  const metrics = [
    { label: "CBT Mock Average", value: "74%", change: "↑ 6% from last week", good: true },
    { label: "OSCE Stations Completed", value: "8 / 24", change: "Keep going!", good: null },
    { label: "Questions This Week", value: "142", change: "↑ On track", good: true },
    { label: "Attendance Rate", value: "91%", change: "Excellent", good: true },
  ];

  return (
    <>
      <section style={{ background: "#f4f8fc", borderBottom: "1px solid #e2ecf5", padding: "24px 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "Raleway", fontSize: 22, fontWeight: 800, color: "#1A3A5C" }}>Welcome back, Dr. Chukwuemeka.</div>
            <div style={{ fontSize: 14, color: "#6b8299", marginTop: 2 }}>September 2026 Cohort — Professional Package</div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn-outline" style={{ fontSize: 14, padding: "9px 18px" }} onClick={() => setLoggedIn(false)}>Log out</button>
            <button className="btn-primary" style={{ fontSize: 14, padding: "9px 18px" }}>Go to Question Bank →</button>
          </div>
        </div>
      </section>
      <section style={{ padding: "32px 0" }}>
        <div className="container">
          <div style={{ background: "#fff3cd", border: "1px solid #ffc107", borderRadius: 8, padding: "12px 20px", marginBottom: 24, fontSize: 14, color: "#856404", display: "flex", alignItems: "center", gap: 8 }}>
            <span>⚠️</span> <strong>MDCN exam in 42 days.</strong> Your focus areas this week: Pharmacology (58%), Community Health (61%). Go to question bank to practice.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 32 }}>
            {metrics.map((m, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #e2ecf5", borderRadius: 10, padding: "20px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#8a9db5", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontFamily: "Raleway", fontSize: 26, fontWeight: 800, color: "#1A3A5C", marginBottom: 4 }}>{m.value}</div>
                <div style={{ fontSize: 12, color: m.good ? "#1D9E75" : "#8a9db5", fontWeight: 600 }}>{m.change}</div>
              </div>
            ))}
          </div>
          <div className="grid-2">
            <div className="card">
              <h3 style={{ fontFamily: "Raleway", fontSize: 16, fontWeight: 700, color: "#1A3A5C", marginBottom: 16 }}>Next class</h3>
              <div style={{ background: "#f0f7ff", border: "1px solid #c3ddf0", borderRadius: 8, padding: "16px" }}>
                <div style={{ fontWeight: 700, color: "#1A3A5C", marginBottom: 4 }}>Internal Medicine — Cardiology</div>
                <div style={{ fontSize: 14, color: "#4a5568", marginBottom: 8 }}>Thursday, 22 May 2026 · 9:00 AM</div>
                <div style={{ fontSize: 13, color: "#6b8299", marginBottom: 12 }}>Dr. Oladapo Akin · Online (Zoom)</div>
                <button className="btn-primary" style={{ fontSize: 13, padding: "8px 16px" }}>Join Zoom →</button>
              </div>
            </div>
            <div className="card">
              <h3 style={{ fontFamily: "Raleway", fontSize: 16, fontWeight: 700, color: "#1A3A5C", marginBottom: 16 }}>Recent progress</h3>
              {[["Surgery", 82], ["Paediatrics", 77], ["Pharmacology", 58], ["Community Health", 61]].map(([subj, score]) => (
                <div key={subj} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                    <span style={{ color: "#2d4a62", fontWeight: 600 }}>{subj}</span>
                    <span style={{ color: score >= 70 ? "#1D9E75" : "#e04f4f", fontWeight: 700 }}>{score}%</span>
                  </div>
                  <div style={{ height: 6, background: "#e2ecf5", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${score}%`, background: score >= 70 ? "#1D6FA4" : "#e04f4f", borderRadius: 3, transition: "width 0.8s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
