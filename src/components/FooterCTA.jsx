import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import "./FooterCTA.css";

export default function FooterCTA() {
  const { t } = useTranslation();
  const email = "support@soar.ps";
  const phone = "+972592750346";
  const phoneDisplay = "+972 59-275-0346";

  return (
    <footer className="footer" id="contact">
      <div className="orb orb-cyan footer__orb-left" />
      <div className="orb orb-purple footer__orb-right" />

      {/* CTA Section */}
      <div className="container">
        <div className="footer__cta glass">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="footer__cta-content"
          >
            <span className="section-label">{t("cta.label")}</span>
            <h2 className="section-title footer__cta-title">
              {t("cta.title")}{" "}
              <span className="gradient-text">{t("cta.title_accent")}</span>
            </h2>
            <p className="footer__cta-desc">{t("cta.desc")}</p>

            <div className="footer__contacts">
              <a
                href={`mailto:${email}`}
                className="footer__contact-item glass glass-hover"
              >
                <div className="footer__contact-icon footer__contact-icon--cyan">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="footer__contact-label">
                    {t("cta.contact_email")}
                  </span>
                  <span className="footer__contact-value">{email}</span>
                </div>
                <ArrowRight size={16} className="footer__contact-arrow" />
              </a>

              <a
                href={`https://wa.me/${phone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-item glass glass-hover"
              >
                <div className="footer__contact-icon footer__contact-icon--purple">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <span className="footer__contact-label">
                    {t("cta.contact_whatsapp")}
                  </span>
                  <span className="footer__contact-value">{phoneDisplay}</span>
                </div>
                <ArrowRight size={16} className="footer__contact-arrow" />
              </a>

              <a
                href={`tel:${phone}`}
                className="footer__contact-item glass glass-hover"
              >
                <div className="footer__contact-icon footer__contact-icon--cyan">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="footer__contact-label">
                    {t("cta.contact_call")}
                  </span>
                  <span className="footer__contact-value">{phoneDisplay}</span>
                </div>
                <ArrowRight size={16} className="footer__contact-arrow" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <div className="footer__logo">
            <span className="footer__logo-text">
              Soar
            </span>
            <span className="footer__tagline">{t("cta.tagline")}</span>
          </div>

          <div className="footer__links">
            <a href="#services" className="footer__link">
              {t("cta.nav_services")}
            </a>
            <a href="#process" className="footer__link">
              {t("cta.nav_process")}
            </a>
            <a href="#casestudy" className="footer__link">
              {t("cta.nav_work")}
            </a>
            <a href="#faq" className="footer__link">
              {t("cta.nav_faq")}
            </a>
          </div>

          <p className="footer__copy">{t("cta.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
