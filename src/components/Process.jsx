import { motion } from "framer-motion";
import { Search, PenTool, Terminal, Rocket } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./Process.css";

export default function Process() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const steps = [
    {
      icon: Search,
      number: "01",
      title: t("process.items.discovery.title"),
      description: t("process.items.discovery.desc"),
      accent: "cyan",
    },
    {
      icon: PenTool,
      number: "02",
      title: t("process.items.design.title"),
      description: t("process.items.design.desc"),
      accent: "purple",
    },
    {
      icon: Terminal,
      number: "03",
      title: t("process.items.engineering.title"),
      description: t("process.items.engineering.desc"),
      accent: "cyan",
    },
    {
      icon: Rocket,
      number: "04",
      title: t("process.items.deployment.title"),
      description: t("process.items.deployment.desc"),
      accent: "purple",
    },
  ];

  return (
    <section className="section process" id="process">
      <div className="orb orb-cyan process__orb" />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="process__header"
        >
          <span className="section-label">{t("process.label")}</span>
          <h2 className="section-title">
            {t("process.title")}{" "}
            <span className="gradient-text">{t("process.title_accent")}</span>
          </h2>
          <p className="section-subtitle">{t("process.subtitle")}</p>
        </motion.div>

        <div className="process__timeline">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                className="process__step"
                initial={{ opacity: 0, x: (i % 2 === 0 ? -40 : 40) * (isAr ? -1 : 1) }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: i * 0.1 }}
              >
                <div
                  className={`process__step-icon process__step-icon--${step.accent}`}
                >
                  <Icon size={22} />
                  <span className="process__step-number">{step.number}</span>
                </div>
                <div className="process__step-content glass">
                  <h3 className="process__step-title">{step.title}</h3>
                  <p className="process__step-desc">{step.description}</p>
                </div>
                {i < steps.length - 1 && <div className="process__connector" />}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
