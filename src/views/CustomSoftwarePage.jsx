"use client";

import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";
import { Link } from "@/lib/link";
import "../css/PagesCss/customSoftware.css";
import {
  Briefcase, PenTool, ArrowRight, ArrowUpRight, Star,
  Car, Truck, Route, HeartPulse, Bot, Sparkles,
  Layers, Headset, Bug, ShieldCheck, Wallet, Flag, CalendarCheck,
  Search, ClipboardList, Code2, LifeBuoy,
  CheckCircle2, Mail, Clock, MessageSquare,
} from "lucide-react";

/* ── Section ids (used by the in-page nav + CTAs) ── */
const SECTION_NAV = [
  { id: "our-work", label: "Our work" },
  { id: "businesses", label: "For businesses" },
  { id: "studios", label: "For studios and agencies" },
];
const BOOK_ID = "book-a-call";
const CALENDLY_URL = "https://calendly.com/ayeshaamin";
const OBSERVED_IDS = ["businesses", "our-work", "studios", "process", BOOK_ID];

/* Main site navbar height (src/css/navbar.css: 74px + 1px border) */
const MAIN_NAV_H = 75;

/* ── Content ── */
const AUDIENCES = [
  {
    icon: Briefcase,
    title: "I run a business",
    desc: "See how we fix manual processes, scattered systems and missed enquiries.",
    target: "businesses",
  },
  {
    icon: PenTool,
    title: "I run a design studio or agency",
    desc: "See how we turn your Figma designs into working products, under your brand.",
    target: "studios",
  },
];

const INDUSTRIES = [
  {
    icon: Car,
    title: "Automotive",
    desc: "Vehicle inventory, dealership workflows, enquiry follow-up and vehicle-level profit and loss reporting.",
  },
  {
    icon: Truck,
    title: "Trucking and fleet",
    desc: "Driver recruitment and applications, dispatch and job management, fleet and maintenance dashboards.",
  },
  {
    icon: Route,
    title: "Transport and logistics",
    desc: "Shipment tracking, customer updates, route, order and document workflows.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Appointment booking, patient enquiries, reminders and digital intake.",
  },
  {
    icon: Bot,
    title: "AI and automation",
    desc: "Website chatbots, lead qualification, CRM updates and document processing.",
  },
];

const PROJECTS = [
  {
    name: "Noorrix Motors",
    category: "Automotive web development",
    stack: ["Next.js", "React", "Python", "Django", "Node.js", "PostgreSQL"],
    link: "https://www.noorrixmotors.co.uk/",
  },
  {
    name: "MEG Logistics",
    category: "Transportation and trucking",
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    link: "https://www.meglogistic.com/",
  },
  {
    name: "UP Trucking LLC",
    category: "AI CRM and driver hiring",
    stack: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL"],
  },

];

const STUDIO_SERVICES = [
  {
    icon: Layers,
    title: "White-label builds",
    desc: "Websites and apps built from your designs. You keep the client relationship and set the price.",
  },
  {
    icon: Headset,
    title: "On-call engineers",
    desc: "A specialist you can bring in when a project is too complex or technical to handle alone.",
  },
  {
    icon: Bug,
    title: "Bug rescue and code review",
    desc: "Stuck on a bug, or about to launch? We find the cause and flag risks in the code.",
  },
];

const STUDIO_TERMS = [
  { icon: ShieldCheck, label: "NDA on request" },
  { icon: Wallet, label: "Fixed-price or hourly" },
  { icon: Flag, label: "Milestone payments" },
  { icon: CalendarCheck, label: "Weekly progress updates" },
];

const STEPS = [
  { icon: Search, title: "Discover", desc: "We set goals and learn what your users need." },
  { icon: ClipboardList, title: "Plan", desc: "We agree scope and milestones." },
  { icon: Code2, title: "Build", desc: "We develop and test the product." },
  { icon: LifeBuoy, title: "Support", desc: "We deploy and keep improving it." },
];

const BOOK_POINTS = [
  { icon: MessageSquare, text: "Tell us where time is being lost in your business or project." },
  { icon: Clock, text: "We talk it through on a call at a time that suits you." },
  { icon: CheckCircle2, text: "You get a clear plan, timeline and quote. No obligation." },
];

/* ── Helpers ── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const subnav = document.querySelector(".cs-subnav");
  const subnavH = subnav ? subnav.offsetHeight : 0;
  const targetY = el.getBoundingClientRect().top + window.scrollY;
  // Scrolling down past the first viewport hides the main navbar,
  // scrolling up reveals it — offset for whichever bars will be visible.
  const mainNavHidden = targetY > window.scrollY && targetY >= window.innerHeight;
  const offset = subnavH + (mainNavHidden ? 0 : MAIN_NAV_H) + 12;

  window.scrollTo({ top: Math.max(targetY - offset, 0), behavior: "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

function SectionLink({ id, className, children, ...props }) {
  return (
    <a
      href={`#${id}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(id);
      }}
      {...props}
    >
      {children}
    </a>
  );
}

/* ── In-page sticky nav ── */
function SectionNav() {
  const [shifted, setShifted] = useState(false);
  const [active, setActive] = useState("");
  const lastY = useRef(0);

  // Mirror the main Navbar's hide-on-scroll logic so this bar
  // slides up into its place when it hides.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight) setShifted(false);
      else setShifted(y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section currently in view
  useEffect(() => {
    const els = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          } else if (entry.target.id === OBSERVED_IDS[0] && entry.boundingClientRect.top > 0) {
            // scrolled back up into the hero — nothing active
            setActive("");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`cs-subnav ${shifted ? "cs-subnav--shifted" : ""}`}>
      <div className="cs-subnav-inner">
        <span className="cs-subnav-brand">
          <span className="cs-dot" />
          Two Core Global
        </span>
        <nav className="cs-subnav-links" aria-label="Page sections">
          {SECTION_NAV.map(({ id, label }) => (
            <SectionLink
              key={id}
              id={id}
              className={`cs-subnav-link ${active === id ? "is-active" : ""}`}
            >
              {label}
            </SectionLink>
          ))}
        </nav>
        <SectionLink id={BOOK_ID} className="cs-subnav-cta">
          Book a call
        </SectionLink>
      </div>
    </div>
  );
}

/* ── Page ── */
export default function CustomSoftwarePage() {
  return (
    <div className="cs-page">
      <Navbar />
      <SectionNav />

      {/* ═════════ HERO ═════════ */}
      <section className="cs-hero">
        <div className="cs-hero-grid-bg" aria-hidden="true" />
        <div className="cs-hero-glow cs-hero-glow--green" aria-hidden="true" />
        <div className="cs-hero-glow cs-hero-glow--cyan" aria-hidden="true" />

        <div className="cs-container">
          <div className="cs-hero-copy">
            <Breadcrumb
              className="cs-breadcrumb"
              items={[{ label: "Home", to: "/" }, { label: "Custom Software" }]}
            />
            <span className="cs-eyebrow">
              <span className="cs-dot" />
              Web apps · Integrations · AI workflows
            </span>
            <h1 className="cs-hero-title">
              Software that replaces your{" "}
              <span className="cs-highlight">manual work.</span>
            </h1>
            <p className="cs-hero-sub">
              We build custom web apps, integrations and AI workflows for growing
              businesses, and we work as the development team behind design studios
              and agencies.
            </p>
          </div>

          <div className="cs-audience">
            {AUDIENCES.map(({ icon: Icon, title, desc, target }) => (
              <SectionLink key={target} id={target} className="cs-audience-card">
                <span className="cs-icon-box">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <span className="cs-audience-text">
                  <span className="cs-audience-title">{title}</span>
                  <span className="cs-audience-desc">{desc}</span>
                </span>
                <span className="cs-audience-arrow">
                  <ArrowRight size={18} />
                </span>
              </SectionLink>
            ))}
          </div>

          <div className="cs-rating">
            <span className="cs-stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span>
              <strong>5.0 rating</strong> from 1k Google reviews
            </span>
          </div>
        </div>
      </section>

      {/* ═════════ FOR BUSINESSES ═════════ */}
      <section id="businesses" className="cs-section">
        <div className="cs-container">
          <span className="cs-label">For businesses</span>
          <h2 className="cs-title">
            For businesses that have outgrown{" "}
            <span className="cs-highlight">spreadsheets and inboxes</span>
          </h2>
          <p className="cs-desc">
            Areas we build for. Tell us where time is being lost and we&apos;ll build
            the tool that removes it.
          </p>

          <div className="cs-industry-grid">
            {INDUSTRIES.map(({ icon: Icon, title, desc }) => (
              <article className="cs-card" key={title}>
                <span className="cs-icon-box">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="cs-card-title">{title}</h3>
                <p className="cs-card-desc">{desc}</p>
              </article>
            ))}

            <SectionLink id={BOOK_ID} className="cs-card cs-card--cta">
              <span className="cs-icon-box">
                <Sparkles size={22} strokeWidth={1.6} />
              </span>
              <h3 className="cs-card-title">Something else?</h3>
              <p className="cs-card-desc">
                If a process in your business is repetitive, we can probably build
                around it. Start with a call.
              </p>
              <span className="cs-card-link">
                Start with a call <ArrowRight size={16} />
              </span>
            </SectionLink>
          </div>

          <SectionLink id={BOOK_ID} className="cs-btn">
            Book a call <ArrowRight size={18} />
          </SectionLink>
        </div>
      </section>

      {/* ═════════ RECENT WORK ═════════ */}
      <section id="our-work" className="cs-section cs-section--alt">
        <div className="cs-container">
          <div className="cs-head-row">
            <div>
              <span className="cs-label">Our work</span>
              <h2 className="cs-title">
                Recent <span className="cs-highlight">work</span>
              </h2>
            </div>
            <Link to="/portfolio" className="cs-text-link">
              View full portfolio <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="cs-work-list">
            {PROJECTS.map((p, i) => {
              const Row = p.link ? "a" : "div";
              const rowProps = p.link
                ? { href: p.link, target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <Row className="cs-work-row" key={p.name} {...rowProps}>
                  <span className="cs-work-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cs-work-name">{p.name}</span>
                  <span className="cs-work-cat">{p.category}</span>
                  <span className="cs-work-stack">
                    {p.stack.map((t) => (
                      <span className="cs-chip" key={t}>{t}</span>
                    ))}
                  </span>
                  <span className="cs-work-arrow" aria-hidden="true">
                    {p.link && <ArrowUpRight size={20} />}
                  </span>
                </Row>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═════════ FOR STUDIOS & AGENCIES ═════════ */}
      <section id="studios" className="cs-section">
        <div className="cs-container">
          <div className="cs-split-head">
            <div>
              <span className="cs-label">For studios and agencies</span>
              <h2 className="cs-title">
                For design studios <span className="cs-highlight">and agencies</span>
              </h2>
            </div>
            <p className="cs-desc cs-desc--flush">
              You own the client and the design. When the project needs to be built,
              we build it from your Figma files, with clean hand-written code, under
              your brand.
            </p>
          </div>

          <div className="cs-studio-grid">
            {STUDIO_SERVICES.map(({ icon: Icon, title, desc }, i) => (
              <article className="cs-card cs-card--studio" key={title}>
                <span className="cs-card-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="cs-icon-box cs-icon-box--accent">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <h3 className="cs-card-title">{title}</h3>
                <p className="cs-card-desc">{desc}</p>
              </article>
            ))}
          </div>

          <div className="cs-terms">
            {STUDIO_TERMS.map(({ icon: Icon, label }) => (
              <span className="cs-term" key={label}>
                <Icon size={16} strokeWidth={1.8} />
                {label}
              </span>
            ))}
          </div>

          <SectionLink id={BOOK_ID} className="cs-btn">
            Talk about a partnership <ArrowRight size={18} />
          </SectionLink>
        </div>
      </section>

      {/* ═════════ PROCESS ═════════ */}
      <section id="process" className="cs-section cs-section--alt">
        <div className="cs-container">
          <span className="cs-label">Process</span>
          <h2 className="cs-title">
            How a project <span className="cs-highlight">runs</span>
          </h2>

          <ol className="cs-steps">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <li className="cs-step" key={title}>
                <div className="cs-step-marker">
                  <span className="cs-step-num">{i + 1}</span>
                </div>
                <div className="cs-step-body">
                  <span className="cs-step-icon">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  <h3 className="cs-step-title">{title}</h3>
                  <p className="cs-step-desc">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═════════ BOOK A CALL ═════════ */}
      <section id={BOOK_ID} className="cs-section cs-book">
        <div className="cs-hero-glow cs-hero-glow--green cs-book-glow" aria-hidden="true" />
        <div className="cs-container">
          <div className="cs-book-panel">
            <span className="cs-label">Book a call</span>
            <h2 className="cs-title">
              Let&apos;s find the work your team{" "}
              <span className="cs-highlight">shouldn&apos;t be doing</span>
            </h2>
            <p className="cs-desc">
              Whether you run a business or a studio, a short call is the fastest way
              to see what we can build for you.
            </p>

            <ul className="cs-book-points">
              {BOOK_POINTS.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <span className="cs-icon-box cs-icon-box--sm">
                    <Icon size={18} strokeWidth={1.8} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <div className="cs-book-actions">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cs-btn"
              >
                Book a call <ArrowRight size={18} />
              </a>
              <a href="mailto:twocoreglobal@gmail.com" className="cs-book-mail">
                <Mail size={18} strokeWidth={1.8} />
                twocoreglobal@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
