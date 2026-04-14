import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import "./QuickSteps.css";

export default function QuickSteps() {
  const { t } = useTranslation();

  const steps = t("steps.items", { returnObjects: true });

  return (
    <section className="quick-steps">
      <div className="container">
        <div className="quick-steps__header text-center">
          <motion.span 
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t("steps.label")}
          </motion.span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {t("steps.title")}
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {t("steps.subtitle")}
          </motion.p>
        </div>

        <div className="quick-steps__grid">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="step-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div className="step-card__number-wrapper">
                <span className="step-card__number">{index + 1}</span>
              </div>
              <span className="step-card__label">{step.label}</span>
              <h3 className="step-card__title">{step.title}</h3>
              
              {index < steps.length - 1 && (
                <div className="step-card__arrow">
                  <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
                    <path d="M0 6H38M38 6L33 1M38 6L33 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
