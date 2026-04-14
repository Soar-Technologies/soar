import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Monitor, Palette, TrendingUp, Truck } from "lucide-react";
import "./KeyFeatures.css";

const icons = {
  pos: Monitor,
  design: Palette,
  sales: TrendingUp,
  logistics: Truck,
};

export default function KeyFeatures() {
  const { t } = useTranslation();

  const features = ["pos", "design", "sales", "logistics"];

  return (
    <section className="features-grid" id="features">
      <div className="container">
        <div className="features-grid__header">
          <motion.span 
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {t("features.label")}
          </motion.span>
          <motion.h2 
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {t("features.title")} <span className="text-gradient">{t("features.title_accent")}</span>
          </motion.h2>
          <motion.p 
            className="section-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {t("features.subtitle")}
          </motion.p>
        </div>

        <div className="features-grid__content">
          {features.map((key, index) => {
            const Icon = icons[key];
            return (
              <motion.div
                key={key}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
              >
                <div className="feature-card__icon-wrapper">
                  <Icon className="feature-card__icon" size={32} />
                </div>
                <h3 className="feature-card__title">{t(`features.items.${key}.title`)}</h3>
                <p className="feature-card__desc">{t(`features.items.${key}.desc`)}</p>
                <div className="feature-card__bg"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
