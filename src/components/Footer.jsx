import React from "react";
import { MapPin, Phone, Mail, Globe, Heart } from "lucide-react";
import { companyInfo } from "../constants/company";

const footerLinks = {
  Services: [
    "Software Development",
    "Technology Consultancy",
    "Creative Design",
    "Networking",
    "IT Training",
    "Digital Marketing",
  ],
  Company: [
    "About Us",
    "Our Team",
    "Portfolio",
    "Testimonials",
    "Careers",
    "Blog",
  ],
  Contact: [
    companyInfo.address,
    companyInfo.phone,
    companyInfo.email,
    companyInfo.website,
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top-stripe" />

      <div className="footer-main">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img
                src="/assets/images/logos/full_logo_Colored_White.png"
                width={250}
                alt="Mehens Technologies Logo"
              />
            </div>
            <p className="footer-brand-desc">
              Empowering businesses, organizations, and individuals with
              innovative, tailor-made digital solutions. Building the future of
              Africa's digital economy.
            </p>
            <div className="footer-badge">
              <span className="fb-dot" />
              CAC Incorporated · November 2025
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group} className="footer-col">
              <h4 className="footer-col-title">{group}</h4>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <a className="footer-link">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-copy">
            © {year} Mehens Technologies Limited. All rights reserved.
          </div>
          <div className="footer-legal">
            <a>Privacy Policy</a>
            <a>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
