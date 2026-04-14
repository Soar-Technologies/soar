import { motion } from "framer-motion";
import {
  ExternalLink,
  Smartphone,
  LayoutDashboard,
  Monitor,
  ArrowRight,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import img3 from "../assets/3.webp";
import img1 from "../assets/1.webp";
import "./FeaturedCaseStudy.css";

export default function FeaturedCaseStudy() {
  const { t } = useTranslation();

  const platforms = [
    {
      icon: Smartphone,
      label: t("casestudy.platforms.app"),
      desc: t("casestudy.platforms.app_desc"),
      color: "cyan",
    },
    {
      icon: LayoutDashboard,
      label: t("casestudy.platforms.admin"),
      desc: t("casestudy.platforms.admin_desc"),
      color: "purple",
    },
    {
      icon: Monitor,
      label: t("casestudy.platforms.kiosk"),
      desc: t("casestudy.platforms.kiosk_desc"),
      color: "cyan",
    },
  ];

  const highlights = [
    { value: "3", label: t("casestudy.highlights.platforms") },
    { value: "1", label: t("casestudy.highlights.backend") },
    { value: "Real-time", label: t("casestudy.highlights.realtime") },
    { value: "Multi-branch", label: t("casestudy.highlights.multibranch") },
  ];

  return (
    <section className="section casestudy" id="casestudy">
      <div className="orb orb-cyan casestudy__orb-tl" />
      <div className="orb orb-purple casestudy__orb-br" />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="casestudy__header"
        >
          <span className="section-label">{t("casestudy.label")}</span>
          <h2 className="section-title">
            {t("casestudy.title")}{" "}
            <span className="gradient-text">{t("casestudy.title_accent")}</span>
          </h2>
          <p className="section-subtitle">{t("casestudy.subtitle")}</p>
        </motion.div>

        {/* Platform cards */}
        <div className="casestudy__platforms">
          {platforms.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.label}
                className={`casestudy__platform glass casestudy__platform--${p.color}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              >
                <div
                  className={`casestudy__platform-icon casestudy__platform-icon--${p.color}`}
                >
                  <Icon size={28} />
                </div>
                <div>
                  <h3 className="casestudy__platform-name">{p.label}</h3>
                  <p className="casestudy__platform-sub">{p.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main feature card */}
        <motion.div
          className="casestudy__feature glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Visual Mockup Area */}
          <div className="casestudy__mockup-area">
            <div className="casestudy__mockup-bg" />

            {/* Left Phone */}
            <div className="casestudy__device casestudy__device--side-left">
              <div className="casestudy__device-inner">
                <img
                  src={img1}
                  alt="X-Burger App Screen 1"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Center Phone (Menu) */}
            <div className="casestudy__device casestudy__device--phone">
              <div className="casestudy__device-inner">
                <img
                  src="https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/f3/52/71/f3527163-4534-06a8-6c18-b4189a477074/menu.png/600x1300bb.webp"
                  alt="X-Burger App Menu"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Right Phone */}
            <div className="casestudy__device casestudy__device--side-right">
              <div className="casestudy__device-inner">
                <img
                  src={img3}
                  alt="X-Burger App Screen 2"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="casestudy__details">
            <h3 className="casestudy__details-title">
              {t("casestudy.details.title")}
              <br />
              <span className="gradient-text">
                {t("casestudy.details.title_accent")}
              </span>
            </h3>
            <p className="casestudy__details-desc">
              {t("casestudy.details.desc")}
            </p>

            <div className="casestudy__highlights">
              {highlights.map((h) => (
                <div key={h.label} className="casestudy__highlight">
                  <span className="casestudy__highlight-value gradient-text">
                    {h.value}
                  </span>
                  <span className="casestudy__highlight-label">{h.label}</span>
                </div>
              ))}
            </div>

            <div className="casestudy__tech-stack">
              {[
                "Flutter",
                "React",
                "Spring Boot",
                "MongoDB",
                "Firebase",
                "Cloudinary",
                "Docker",
              ].map((t) => (
                <span key={t} className="casestudy__tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="casestudy__store-buttons">
              <a
                href="https://apps.apple.com/us/app/xburger-ps/id6760947067"
                target="_blank"
                rel="noopener noreferrer"
                className="casestudy__store-badge"
              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                  alt="Download on the App Store" 
                  className="store-badge-img"
                />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.xburger.app"
                target="_blank"
                rel="noopener noreferrer"
                className="casestudy__store-badge"
              >
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                  alt="Get it on Google Play" 
                  className="store-badge-img store-badge-img--play"
                />
              </a>
            </div>

            <a
              href="#contact"
              className="casestudy__secondary-cta"
              style={{ marginTop: "32px", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              {t("casestudy.button")} <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
