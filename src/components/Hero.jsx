import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./Hero.css";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero section" id="home">
      {/* Background Orbs */}
      <div className="orb orb-cyan hero__orb-left" />
      <div className="orb orb-purple hero__orb-right" />

      {/* Animated grid */}
      <div className="hero__grid" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__content">
          <motion.div {...fadeUp(0.1)}>
            <span className="section-label">{t("hero.label")}</span>
          </motion.div>

          <motion.h1 className="hero__title" {...fadeUp(0.2)}>
            {t("hero.headline1")} <br />
            <span className="gradient-text">{t("hero.headline2")}</span>
          </motion.h1>

          <motion.p className="hero__subtitle" {...fadeUp(0.35)}>
            {t("hero.desc")}
          </motion.p>

          <motion.div className="hero__actions" {...fadeUp(0.5)}>
            <a href="#casestudy" className="btn-primary">
              {t("hero.cta_secondary")} <ArrowRight size={18} />
            </a>
            <a href="#services" className="btn-secondary">
              {t("hero.cta_primary")}
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div className="hero__stats" {...fadeUp(0.65)}>
            {[
              { value: "3+", label: t("hero.stat1_label") },
              { value: "99.9%", label: t("hero.stat2_label") },
              { value: "100K+", label: t("hero.stat3_label") },
            ].map((stat, idx) => (
              <div key={idx} className="hero__stat">
                <span className="hero__stat-value gradient-text">
                  {stat.value}
                </span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <div className="hero__orb-wrapper">
            <div className="hero__core-orb" />
            <div className="hero__ring hero__ring--1" />
            <div className="hero__ring hero__ring--2" />
            <div className="hero__ring hero__ring--3" />
            <div className="hero__particle hero__particle--1" />
            <div className="hero__particle hero__particle--2" />
            <div className="hero__particle hero__particle--3" />
            <div className="hero__particle hero__particle--4" />
            <div className="hero__particle hero__particle--5" />
            <div className="hero__particle hero__particle--6" />
            {/* Inner glow */}
            <div className="hero__inner-glow" />
            {/* Center icon */}
            <div className="hero__center-icon">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 4L44 16V32L24 44L4 32V16L24 4Z"
                  stroke="url(#grad1)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M24 12L36 19V33L24 40L12 33V19L24 12Z"
                  fill="url(#grad2)"
                  fillOpacity="0.2"
                />
                <circle cx="24" cy="24" r="5" fill="url(#grad1)" />
                <defs>
                  <linearGradient
                    id="grad1"
                    x1="4"
                    y1="4"
                    x2="44"
                    y2="44"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#00F0FF" />
                    <stop offset="1" stopColor="#8A2BE2" />
                  </linearGradient>
                  <linearGradient
                    id="grad2"
                    x1="12"
                    y1="12"
                    x2="36"
                    y2="40"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#00F0FF" />
                    <stop offset="1" stopColor="#8A2BE2" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={20} color="var(--cyan)" />
      </motion.div>
    </section>
  );
}
