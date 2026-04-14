import { motion } from "framer-motion";
import { Code2, Palette, Smartphone, Monitor } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./CoreServices.css";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function CoreServices() {
  const { t } = useTranslation();

  const services = [
    {
      icon: Code2,
      title: t("services.items.software.title"),
      description: t("services.items.software.desc"),
      accent: "cyan",
    },
    {
      icon: Palette,
      title: t("services.items.ux.title"),
      description: t("services.items.ux.desc"),
      accent: "purple",
    },
    {
      icon: Smartphone,
      title: t("services.items.apps.title"),
      description: t("services.items.apps.desc"),
      accent: "cyan",
    },
    {
      icon: Monitor,
      title: t("services.items.kiosk.title"),
      description: t("services.items.kiosk.desc"),
      accent: "purple",
    },
  ];

  return (
    <section className="section services" id="services">
      <div className="orb orb-purple services__orb" />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="services__header"
        >
          <span className="section-label">{t("services.label")}</span>
          <h2 className="section-title">
            {t("services.title")}
            <br />
            <span className="gradient-text">{t("services.title_accent")}</span>
          </h2>
          <p className="section-subtitle">{t("services.subtitle")}</p>
        </motion.div>

        <div className="services__grid">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className={`services__card glass glass-hover services__card--${service.accent}`}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
              >
                <div
                  className={`services__icon services__icon--${service.accent}`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.description}</p>
                <div
                  className={`services__card-glow services__card-glow--${service.accent}`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
