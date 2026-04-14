import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";
import img1 from "../assets/1.webp"; // Advertising efficiency
import img2 from "../assets/2.webp"; // App conversion
import "./Showcase.css";

export default function Showcase() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const blocks = [
    {
      id: "ads",
      img: img1,
      reverse: false,
    },
    {
      id: "app",
      img: img2,
      reverse: true,
    },
  ];

  return (
    <section className="showcase">
      <div className="container">
        {blocks.map((block, i) => (
          <div 
            key={block.id} 
            className={`showcase__row ${block.reverse ? "showcase__row--rev" : ""}`}
          >
            <motion.div 
              className="showcase__image-wrapper"
              initial={{ opacity: 0, x: block.reverse ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="showcase__img-container">
                <img src={block.img} alt={t(`showcase.${block.id}.title`)} />
                <div className="showcase__img-overlay"></div>
              </div>
            </motion.div>

            <motion.div 
              className="showcase__content"
              initial={{ opacity: 0, x: block.reverse ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <span className="section-label">{t(`showcase.${block.id}.label`)}</span>
              <h2 className="showcase__title">{t(`showcase.${block.id}.title`)}</h2>
              <p className="showcase__desc">{t(`showcase.${block.id}.desc`)}</p>
              
              <ul className="showcase__list">
                {t(`showcase.${block.id}.features`, { returnObjects: true }).map((feat, idx) => (
                  <li key={idx}>
                    <CheckCircle2 className="showcase__list-icon" size={20} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
