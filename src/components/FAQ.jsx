import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./FAQ.css";

function FAQItem({ q, a, isOpen, onClick }) {
  return (
    <div
      className={`faq__item glass ${isOpen ? "faq__item--open" : ""}`}
      onClick={onClick}
    >
      <div className="faq__question">
        <span>{q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="faq__chevron"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="faq__answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const stats = [
    { value: "3", label: t("faq.stats.platforms") },
    { value: "< 48hrs", label: t("faq.stats.response") },
    { value: "100%", label: t("faq.stats.delivery") },
  ];

  const faqs = [
    {
      q: t("faq.items.q1.q"),
      a: t("faq.items.q1.a"),
    },
    {
      q: t("faq.items.q2.q"),
      a: t("faq.items.q2.a"),
    },
    {
      q: t("faq.items.q3.q"),
      a: t("faq.items.q3.a"),
    },
    {
      q: t("faq.items.q4.q"),
      a: t("faq.items.q4.a"),
    },
  ];

  return (
    <section className="section faq" id="faq">
      <div className="orb orb-purple faq__orb-left" />
      <div className="orb orb-cyan faq__orb-right" />
      <div className="container">
        {/* Stats */}
        <motion.div
          className="faq__stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="faq__stat glass">
              <span className="faq__stat-value gradient-text">
                {stat.value}
              </span>
              <span className="faq__stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        <div className="divider" style={{ margin: "80px 0" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="faq__header"
        >
          <span className="section-label">{t("faq.label")}</span>
          <h2 className="section-title">
            {t("faq.title")}{" "}
            <span className="gradient-text">{t("faq.title_accent")}</span>
          </h2>
        </motion.div>

        <div className="faq__list">
          {faqs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <FAQItem
                q={item.q}
                a={item.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
